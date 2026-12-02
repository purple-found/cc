import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Heart,
  CalendarPlus,
  Download,
  Share2,
  MapPin,
  MessageSquare,
  Music
} from 'lucide-react';
import { formatKoreanDate, getDisplayStatus, extractVenueAndHall } from '../utils/parser.js';
import { getVenueOfficialUrl, getTicketProviderLabel } from '../utils/venueUrls.js';
import { buildGoogleCalendarUrl, downloadConcertIcs } from '../utils/calendarExport.js';
import { buildConcertShareUrl } from '../utils/urlState.js';
import { analyticsService } from '../services/analyticsService.js';

export default function ConcertDetailModal({
  concert,
  isOpen,
  isFavorite = false,
  reviewCount = 0,
  onClose,
  onToggleFavorite,
  onOpenReview,
  onShareSuccess
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [concert?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !concert) return null;

  const officialUrl = getVenueOfficialUrl(concert);
  const providerLabel = getTicketProviderLabel(officialUrl);
  const displayStatus = getDisplayStatus(concert);
  const { cleanVenue, hallName, showHallBadge } = extractVenueAndHall(concert);
  const piecesList = Array.isArray(concert.pieces) && concert.pieces.length > 0
    ? concert.pieces
    : (typeof concert.program === 'string' && concert.program.trim()
        ? concert.program.split('\n').map((p) => p.trim()).filter(Boolean)
        : []);

  const validComposers = Array.isArray(concert.composers)
    ? concert.composers.filter((c) => c && c !== '클래식 명작' && c !== '클래식')
    : [];

  const mapQuery = encodeURIComponent(`${cleanVenue} ${hallName || ''}`.trim());
  const naverMapUrl = `https://map.naver.com/p/search/${mapQuery}`;
  const kakaoMapUrl = `https://map.kakao.com/link/search/${mapQuery}`;
  const googleCalUrl = buildGoogleCalendarUrl(concert, officialUrl);

  const handleShare = async () => {
    const shareUrl = buildConcertShareUrl(concert.id);
    try {
      if (navigator.share) {
        await navigator.share({
          title: concert.title,
          text: `${formatKoreanDate(concert.date)} · ${cleanVenue}`,
          url: shareUrl
        });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        if (onShareSuccess) onShareSuccess('공연 상세 링크가 클립보드에 복사되었습니다.');
      }
    } catch {
      // 사용자가 공유 창을 취소한 경우 무시
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={concert.title}
    >
      <div
        className="bg-white dark:bg-hall-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-hall-750 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-3.5 bg-white/95 dark:bg-hall-900/95 backdrop-blur-md border-b border-stone-100 dark:border-hall-800">
          <div className="flex items-center gap-2 flex-wrap">
            {displayStatus === '오늘공연' && (
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-semibold bg-concert-700 text-white">
                오늘 공연
              </span>
            )}
            {displayStatus === '공연예정' && (
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-medium bg-stone-100 dark:bg-hall-850 text-stone-600 dark:text-stone-300">
                공연 예정
              </span>
            )}
            {displayStatus === '지나간공연' && (
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-medium bg-stone-100 dark:bg-hall-850 text-stone-400">
                지난 공연
              </span>
            )}
            <span className="px-2 py-0.5 rounded-sm text-[11px] font-semibold bg-[#f5efe6] dark:bg-hall-800 text-[#6e4726] dark:text-concert-300">
              {concert.performerType || '클래식'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {onToggleFavorite && (
              <button
                type="button"
                onClick={() => onToggleFavorite(concert.id)}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-400'
                    : 'border-stone-200 dark:border-hall-700 text-stone-500 hover:text-rose-500'
                }`}
                aria-label={isFavorite ? '관심 공연 해제' : '관심 공연 찜하기'}
                title={isFavorite ? '관심 공연 해제' : '관심 공연 찜하기'}
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-lg border border-stone-200 dark:border-hall-700 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
              aria-label="공연 링크 공유"
              title="공연 링크 공유"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-hall-800 text-stone-500 cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Poster + Core Info */}
          <div className="flex flex-col sm:flex-row gap-5">
            <div className="w-full sm:w-40 shrink-0">
              {concert.imageUrl && !imgFailed ? (
                <img
                  src={concert.imageUrl}
                  alt={`${concert.title} 포스터`}
                  onError={() => setImgFailed(true)}
                  className="w-full sm:w-40 h-56 object-cover rounded-xl border border-stone-200 dark:border-hall-800 bg-stone-100 dark:bg-hall-850"
                />
              ) : (
                <div className="w-full sm:w-40 h-56 rounded-xl border border-stone-200 dark:border-hall-800 bg-stone-100 dark:bg-hall-850 flex flex-col items-center justify-center text-stone-400 dark:text-stone-500 gap-2">
                  <Music className="w-7 h-7" />
                  <span className="text-[11px] font-serif">CLASSICALENDER</span>
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0 space-y-3">
              <h2 className="font-serif font-bold text-lg sm:text-xl text-stone-900 dark:text-stone-50 leading-snug">
                {concert.title}
              </h2>

              {validComposers.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {validComposers.map((comp, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-sm text-[11px] font-medium bg-stone-100 dark:bg-hall-850 text-stone-600 dark:text-stone-300"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              )}

              <dl className="space-y-2 text-xs pt-1">
                <div className="flex items-baseline gap-3">
                  <dt className="text-[11px] text-stone-400 w-10 shrink-0">일시</dt>
                  <dd className="font-semibold text-stone-800 dark:text-stone-200">
                    {formatKoreanDate(concert.date)} · {concert.time || '19:30'}
                  </dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="text-[11px] text-stone-400 w-10 shrink-0">장소</dt>
                  <dd className="text-stone-700 dark:text-stone-200 space-y-1">
                    <div className="flex items-center gap-1.5 flex-wrap font-medium">
                      <span>{cleanVenue || '공식 공연장'}</span>
                      {showHallBadge && (
                        <span className="px-1.5 py-0.5 rounded-sm text-[10px] bg-stone-100 dark:bg-hall-800 border border-stone-200/80 dark:border-hall-700">
                          {hallName}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-stone-500">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <a
                        href={naverMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-concert-700 dark:text-concert-300"
                      >
                        네이버 지도
                      </a>
                      <span>·</span>
                      <a
                        href={kakaoMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline text-concert-700 dark:text-concert-300"
                      >
                        카카오맵
                      </a>
                    </div>
                  </dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="text-[11px] text-stone-400 w-10 shrink-0">출연</dt>
                  <dd className="text-stone-700 dark:text-stone-300 leading-relaxed">
                    {Array.isArray(concert.performers) ? concert.performers.join(', ') : (concert.performers || '출연진 정보')}
                  </dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="text-[11px] text-stone-400 w-10 shrink-0">티켓</dt>
                  <dd className="text-stone-700 dark:text-stone-300 leading-relaxed">
                    {concert.price || '예매처 안내 참조'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Program Pieces */}
          <div className="p-4 rounded-xl bg-stone-50/70 dark:bg-hall-850 border border-stone-200/70 dark:border-hall-800 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-600 dark:text-stone-300">
              <span>연주 프로그램</span>
              {piecesList.length > 0 && (
                <span className="text-[11px] font-normal text-stone-400">{piecesList.length}곡</span>
              )}
            </div>
            {piecesList.length > 0 ? (
              <ul className="space-y-1.5">
                {piecesList.map((piece, idx) => (
                  <li key={idx} className="font-serif text-xs text-stone-800 dark:text-stone-200 leading-relaxed flex items-start gap-2">
                    <span className="text-stone-300 dark:text-stone-600 select-none shrink-0">—</span>
                    <span className="break-keep">{piece}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="font-serif text-xs text-stone-500 dark:text-stone-400">
                주최 측 세부 곡목 미공개 (공개 시 자동 업데이트)
              </p>
            )}
          </div>

          {/* Description */}
          {concert.description && concert.description.length > 20 && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold text-stone-500 dark:text-stone-400">공연 안내</h3>
              <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-line">
                {concert.description}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-3 border-t border-stone-100 dark:border-hall-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-hall-700 bg-white dark:bg-hall-850 hover:bg-stone-50 dark:hover:bg-hall-800 text-xs font-medium text-stone-700 dark:text-stone-200 transition-colors"
              >
                <CalendarPlus className="w-3.5 h-3.5 text-concert-600" />
                <span>구글 캘린더</span>
              </a>
              <button
                type="button"
                onClick={() => downloadConcertIcs(concert, officialUrl)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-hall-700 bg-white dark:bg-hall-850 hover:bg-stone-50 dark:hover:bg-hall-800 text-xs font-medium text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-stone-500" />
                <span>.ics 저장</span>
              </button>
              {onOpenReview && (
                <button
                  type="button"
                  onClick={() => onOpenReview(concert)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-200 dark:border-hall-700 bg-white dark:bg-hall-850 hover:bg-stone-50 dark:hover:bg-hall-800 text-xs font-medium text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                  <span>후기 작성{reviewCount > 0 ? ` (${reviewCount})` : ''}</span>
                </button>
              )}
            </div>

            <a
              href={officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => analyticsService.trackTicketClick(concert, officialUrl)}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-concert-500 dark:hover:bg-concert-600 text-white text-xs font-bold transition-colors shrink-0"
            >
              <span>{providerLabel} 예매하기</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
