/**
 * seasonSchedule.js
 * KST(Asia/Seoul) 기준으로 매월 1일 지난달을 자동 제거하고
 * 이번 달 및 향후 시즌 일정/필터 옵션을 자동 생성하는 유틸리티
 */

const MONTH_SEASON_SUBTITLES = {
  1: '신년 음악회 · 겨울 시즌',
  2: '겨울 시즌 · 실내악',
  3: '봄 시즌 · 개막 연주회',
  4: '교향악축제 · 봄 시즌',
  5: '가정의 달 · 실내악',
  6: '초여름 · 페스티벌',
  7: '여름 시즌 · 협주곡',
  8: '한여름 · 페스티벌',
  9: '가을 시즌 · 정기연주회',
  10: '가을 · 해외 악단 내한',
  11: '늦가을 · 명문 악단 내한',
  12: '송년 · 제야 음악회'
};

/**
 * KST(한국 표준시) 기준 현재 연도·월 반환
 */
export function getKSTYearMonth(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit'
    }).formatToParts(d);
    const year = Number(parts.find((p) => p.type === 'year')?.value);
    const month = Number(parts.find((p) => p.type === 'month')?.value);
    if (year && month) {
      return { year, month };
    }
  } catch {
    // Intl 미지원 환경 폴백
  }
  const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
  const kst = new Date(utcMs + 9 * 3600000);
  return {
    year: kst.getFullYear(),
    month: kst.getMonth() + 1
  };
}

function addMonths(year, month, offset) {
  const total = year * 12 + (month - 1) + offset;
  return {
    year: Math.floor(total / 12),
    month: (total % 12) + 1
  };
}

function formatMonthValue(year, month) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

/**
 * 첫 페이지 '시즌 일정' 카드용 자동 롤링 목록 생성
 * - 매월 1일 지난달 자동 삭제
 * - 이번 달(M), 다음 달(M+1), 다다음 달(M+2) 제공
 * - 10~12월에는 차년도 연간 시즌 항목, 1~9월에는 M+3 월간 항목 추가 제공
 */
export function getRollingSeasonQuickDates(date = new Date()) {
  const { year, month } = getKSTYearMonth(date);
  const items = [];

  for (let offset = 0; offset < 3; offset++) {
    const target = addMonths(year, month, offset);
    items.push({
      label: `${target.year}년 ${target.month}월`,
      sub: MONTH_SEASON_SUBTITLES[target.month] || '정기연주회 · 리사이틀',
      value: formatMonthValue(target.year, target.month)
    });
  }

  if (month >= 10) {
    items.push({
      label: `${year + 1}년 시즌`,
      sub: '신년 · 연간 일정',
      value: String(year + 1)
    });
  } else {
    const fourth = addMonths(year, month, 3);
    items.push({
      label: `${fourth.year}년 ${fourth.month}월`,
      sub: MONTH_SEASON_SUBTITLES[fourth.month] || '정기연주회 · 리사이틀',
      value: formatMonthValue(fourth.year, fourth.month)
    });
  }

  return items;
}

/**
 * 필터바 '공연 시기' 드롭다운용 자동 롤링 옵션 목록 생성
 * - 전체 일정 + 현재 달 기준 향후 6개월 + (필요 시 차년도 전체) + 날짜 직접 선택
 */
export function getRollingFilterDateOptions(date = new Date()) {
  const { year, month } = getKSTYearMonth(date);
  const options = [{ label: '전체 일정', value: 'all' }];

  let spansNextYear = false;
  for (let offset = 0; offset < 6; offset++) {
    const target = addMonths(year, month, offset);
    if (target.year > year) spansNextYear = true;
    options.push({
      label: `${target.year}년 ${target.month}월`,
      value: formatMonthValue(target.year, target.month)
    });
  }

  if (spansNextYear || month >= 10) {
    options.push({
      label: `${year + 1}년 전체`,
      value: String(year + 1)
    });
  }

  options.push({ label: '날짜 직접 선택', value: 'custom' });
  return options;
}

/**
 * KST 기준 오늘(YYYY-MM-DD)과 이번 주말(다가오는 토요일, 일요일 YYYY-MM-DD 배열) 반환
 */
export function getKstTodayAndWeekend(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const utcMs = d.getTime() + d.getTimezoneOffset() * 60000;
  const kst = new Date(utcMs + 9 * 3600000);
  const pad = (n) => String(n).padStart(2, '0');
  const toIso = (dt) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;

  const today = toIso(kst);
  const day = kst.getDay(); // 0=일, 6=토
  const weekendDates = [];

  if (day === 0) {
    weekendDates.push(today);
  } else if (day === 6) {
    weekendDates.push(today);
    const sun = new Date(kst);
    sun.setDate(sun.getDate() + 1);
    weekendDates.push(toIso(sun));
  } else {
    const sat = new Date(kst);
    sat.setDate(sat.getDate() + (6 - day));
    const sun = new Date(sat);
    sun.setDate(sun.getDate() + 1);
    weekendDates.push(toIso(sat), toIso(sun));
  }

  return { today, weekendDates };
}

