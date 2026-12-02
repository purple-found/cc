/**
 * urlState.js
 * 브라우저 URL 쿼리 파라미터와 앱 탭/필터/보기모드/상세공연 상태 양방향 동기화
 */

export const DEFAULT_FILTERS = {
  search: '',
  venue: 'all',
  region: 'all',
  performerType: 'all',
  composer: 'all',
  performer: 'all',
  dateRange: 'all',
  customDate: '',
  quickChip: 'none' // 'none' | 'today' | 'weekend' | 'free' | 'tour' | 'favorites'
};

const VALID_TABS = new Set(['concerts', 'community', 'tip', 'inquiry', 'admin']);
const VALID_VIEWS = new Set(['cards', 'compact', 'calendar']);
const VALID_CHIPS = new Set(['none', 'today', 'weekend', 'free', 'tour', 'favorites']);

export function parseUrlState(searchString = typeof window !== 'undefined' ? window.location.search : '') {
  const params = new URLSearchParams(searchString || '');

  const rawTab = params.get('tab') || 'concerts';
  const activeTab = VALID_TABS.has(rawTab) ? rawTab : 'concerts';

  const rawView = params.get('view') || 'cards';
  const viewMode = VALID_VIEWS.has(rawView) ? rawView : 'cards';

  const rawChip = params.get('chip') || 'none';
  const quickChip = VALID_CHIPS.has(rawChip) ? rawChip : 'none';

  const filters = {
    search: params.get('q') || '',
    venue: params.get('venue') || 'all',
    region: params.get('region') || 'all',
    performerType: params.get('type') || 'all',
    composer: params.get('composer') || 'all',
    performer: 'all',
    dateRange: params.get('date') || 'all',
    customDate: params.get('customDate') || '',
    quickChip
  };

  return {
    activeTab,
    viewMode,
    showAllConcerts: params.get('all') === '1',
    selectedConcertId: params.get('concert') || '',
    filters
  };
}

export function serializeUrlState({
  activeTab = 'concerts',
  viewMode = 'cards',
  showAllConcerts = false,
  selectedConcertId = '',
  filters = DEFAULT_FILTERS
}) {
  const params = new URLSearchParams();

  if (activeTab && activeTab !== 'concerts') params.set('tab', activeTab);
  if (viewMode && viewMode !== 'cards') params.set('view', viewMode);
  if (showAllConcerts) params.set('all', '1');
  if (selectedConcertId) params.set('concert', selectedConcertId);

  if (filters.search) params.set('q', filters.search);
  if (filters.venue && filters.venue !== 'all') params.set('venue', filters.venue);
  if (filters.region && filters.region !== 'all') params.set('region', filters.region);
  if (filters.performerType && filters.performerType !== 'all') params.set('type', filters.performerType);
  if (filters.composer && filters.composer !== 'all') params.set('composer', filters.composer);
  if (filters.dateRange && filters.dateRange !== 'all') params.set('date', filters.dateRange);
  if (filters.customDate) params.set('customDate', filters.customDate);
  if (filters.quickChip && filters.quickChip !== 'none') params.set('chip', filters.quickChip);

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function buildConcertShareUrl(concertId) {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.search = serializeUrlState({
    activeTab: 'concerts',
    selectedConcertId: concertId
  });
  return url.toString();
}
