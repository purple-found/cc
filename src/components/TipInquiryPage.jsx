import React, { useState, useEffect } from 'react';
import { Sparkles, Send, MessageSquare, CheckCircle2, ArrowLeft } from 'lucide-react';
import { storageService } from '../services/storageService.js';
import { sanitizeText } from '../utils/parser.js';
import { isRemoteBackendEnabled } from '../services/backendClient.js';

const INITIAL_FORM_STATE = {
  title: '',
  date: '',
  time: '19:30',
  venue: '예술의전당 콘서트홀',
  performers: '',
  ticketUrl: '',
  note: ''
};

export default function TipInquiryPage({ mode = 'tip', onSubmitTip, onBackToConcerts }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [submittedNotice, setSubmittedNotice] = useState('');

  useEffect(() => {
    setFormData(INITIAL_FORM_STATE);
    setSubmittedNotice('');
  }, [mode]);

  const isInquiry = mode === 'inquiry';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isInquiry) {
      if (!formData.title.trim() || !formData.note.trim()) {
        alert('문의 제목과 상세 내용을 입력해주세요.');
        return;
      }
    } else {
      if (!formData.title.trim() || !formData.date) {
        alert('공연명과 공연 날짜를 입력해주세요.');
        return;
      }
    }

    const rateCheck = storageService.checkTipRateLimit();
    if (!rateCheck.allowed) {
      alert(
        `[도배 방지 안내]\n${
          isInquiry ? '문의는' : '공연 제보는'
        } 1분에 1회만 등록하실 수 있습니다.\n잠시 후 다시 시도해주세요. (${rateCheck.remainingSeconds}초 남음)`
      );
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);

    if (isInquiry) {
      onSubmitTip({
        type: 'inquiry',
        title: sanitizeText(formData.title).slice(0, 120),
        date: todayStr,
        time: '-',
        venue: '일반 문의 / 정보 수정 요청',
        performers: formData.performers.trim() ? [sanitizeText(formData.performers).slice(0, 80)] : ['익명 이용자'],
        ticketUrl: '',
        note: sanitizeText(formData.note).slice(0, 2000)
      });
      setSubmittedNotice('문의가 정상적으로 접수되었습니다. 확인 후 신속히 반영하겠습니다.');
    } else {
      onSubmitTip({
        type: 'tip',
        title: sanitizeText(formData.title).slice(0, 120),
        date: formData.date,
        time: sanitizeText(formData.time || '19:30').slice(0, 20),
        venue: sanitizeText(formData.venue || '공식 공연장').slice(0, 100),
        performers: formData.performers.trim() ? [sanitizeText(formData.performers).slice(0, 120)] : ['출연진 제보 확인 중'],
        ticketUrl: formData.ticketUrl.trim().slice(0, 500),
        note: sanitizeText(formData.note).slice(0, 2000)
      });
      setSubmittedNotice('공연 제보가 정상적으로 접수되었습니다. 검토 후 공식 일정으로 등록됩니다.');
    }

    setFormData(INITIAL_FORM_STATE);
  };

  return (
    <section className="max-w-2xl mx-auto space-y-5">
      <div className="bg-white dark:bg-hall-900 rounded-xl border border-stone-200/90 dark:border-hall-800 p-6 sm:p-8 space-y-6 transition-colors">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-100 dark:border-hall-800">
          <div>
            <span className="text-[11px] font-serif tracking-widest uppercase text-stone-400 dark:text-stone-500 block mb-1">
              {isInquiry ? 'Contact & Feedback' : 'Concert Submission'}
            </span>
            <h2 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-50 flex items-center gap-2">
              {isInquiry ? (
                <MessageSquare className="w-5 h-5 text-concert-500 shrink-0" />
              ) : (
                <Sparkles className="w-5 h-5 text-concert-500 shrink-0" />
              )}
              <span>{isInquiry ? '문의' : '공연 제보'}</span>
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 leading-relaxed">
              {isInquiry
                ? '공연 정보 오류 수정 요청, 잘못된 예매처 링크 신고, 사이트 이용 문의를 관리자에게 전달합니다.'
                : '캘린더에 누락된 클래식 공연 일정이 있다면 알려주세요. 관리자 검토 후 공식 일정으로 등록됩니다.'}
            </p>
          </div>

          {onBackToConcerts && (
            <button
              type="button"
              onClick={onBackToConcerts}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-300 text-xs font-medium transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>공연 일정</span>
            </button>
          )}
        </div>

        {!isRemoteBackendEnabled() && (
          <div className="px-3.5 py-2.5 rounded-lg bg-stone-50 dark:bg-hall-850 border border-stone-200/80 dark:border-hall-800 text-[11px] text-stone-500 dark:text-stone-400">
            현재 브라우저 로컬 저장 모드로 동작 중입니다. 서버 DB(Supabase) 환경변수가 연결되면 모든 접수 내역이 중앙 서버에 실시간 저장됩니다.
          </div>
        )}

        {submittedNotice && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 text-xs text-emerald-900 dark:text-emerald-200 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{submittedNotice}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isInquiry ? (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  공연 명칭 *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="예: 클라라 주미 강 & 손열음 듀오 콘서트"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                    공연 날짜 *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                    시작 시간
                  </label>
                  <input
                    type="text"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    placeholder="예: 19:30"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  공연장 / 홀
                </label>
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                  placeholder="예: 부산콘서트홀, 예술의전당, 롯데콘서트홀 등"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  출연진 / 연주자
                </label>
                <input
                  type="text"
                  value={formData.performers}
                  onChange={(e) => setFormData({ ...formData, performers: e.target.value })}
                  placeholder="예: 임윤찬, 조성진, 서울시향 등"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  개별 공연 예매처 링크 (또는 안내 URL)
                </label>
                <input
                  type="url"
                  value={formData.ticketUrl}
                  onChange={(e) => setFormData({ ...formData, ticketUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  제보자 메모 (프로그램 · 추가 정보)
                </label>
                <textarea
                  rows={4}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="연주 프로그램이나 특별히 전하고 싶은 정보가 있다면 남겨주세요."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  문의 제목 *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="예: 공연 프로그램 정보 수정 요청 / 예매처 링크 오류 / 사이트 이용 문의"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  작성자 닉네임 또는 회신 연락처 (선택)
                </label>
                <input
                  type="text"
                  value={formData.performers}
                  onChange={(e) => setFormData({ ...formData, performers: e.target.value })}
                  placeholder="예: 클래식 애호가 (또는 회신받을 이메일)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1.5">
                  문의 및 요청 상세 내용 *
                </label>
                <textarea
                  rows={6}
                  required
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="수정이 필요한 공연 정보나 서비스 관련 문의 사항을 자유롭게 작성해주세요."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>
            </>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-stone-100 dark:border-hall-800">
            <button
              type="button"
              onClick={() => {
                setFormData(INITIAL_FORM_STATE);
                setSubmittedNotice('');
              }}
              className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              입력 초기화
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-concert-500 dark:hover:bg-concert-600 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isInquiry ? '문의 전송하기' : '공연 제보 전송하기'}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
