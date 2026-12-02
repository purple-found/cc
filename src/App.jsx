import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import ConcertCard from './components/ConcertCard';
import ConcertCompactList from './components/ConcertCompactList';
import InitialDiscoveryGuide from './components/InitialDiscoveryGuide';
import AdminAuthModal from './components/AdminAuthModal';
import Toast from './components/Toast';
import ErrorFallback from './components/ErrorFallback';
import Footer from './components/Footer';
import { storageService } from './services/storageService';
import { adminAuthService } from './services/adminAuthService';
import { backendClient } from './services/backendClient';
import { kopisMonitoringService } from './services/kopisMonitoringService.js';
import { kopisCrawlerService } from './services/kopisCrawlerService.js';
import { isPastConcert } from './utils/parser.js';
import { matchesBilingualConcert, prewarmSearchIndex } from './utils/bilingualSearch.js';
import { matchesVenueFilter } from './utils/venueMatcher.js';
import { getKstTodayAndWeekend } from './utils/seasonSchedule.js';
import { DEFAULT_FILTERS, parseUrlState, serializeUrlState } from './utils/urlState.js';
import { analyticsService } from './services/analyticsService.js';
import { AlertCircle } from 'lucide-react';

// Code-split secondary views & modals for faster initial bundle load
const ConcertCalendar = lazy(() => import('./components/ConcertCalendar'));
const CommunityBoard = lazy(() => import('./components/CommunityBoard'));
const TipInquiryPage = lazy(() => import('./components/TipInquiryPage'));
const AdminCenter = lazy(() => import('./components/AdminCenter'));
const ConcertDetailModal = lazy(() => import('./components/ConcertDetailModal'));

const TOUR_REGEX = /(내한|초청|빈\s*필|베를린\s*필|런던\s*심포니|로열\s*콘세르트|바이에른|라이프치히|필하모니아|philharmonic|symphony\s+orchestra)/i;
const FREE_REGEX = /(무료|전석\s*초대|전석\s*무료|초대권|\b0원)/i;

function matchesRegionFilter(concert, targetRegion) {
  if (!targetRegion || targetRegion === 'all') return true;
  const city = (concert.city || '').trim();
  const venue = (concert.venue || '').trim();
  const text = `${city} ${venue}`;

  switch (targetRegion) {
    case '서울':
      return city.includes('서울') || /예술의전당\s*\[서울\]|롯데콘서트홀|세종문화회관|금호아트홀|영산아트홀|일신홀|강동아트센터|마포아트센터|노원문화|구로아트밸리|충무아트센터|꿈의숲|국립극장/.test(venue);
    case '경기/인천':
      return /경기|인천|부천|수원|고양|성남|용인|안양|의정부|하남|과천|구리|안산|화성|파주/.test(text);
    case '부산/경남':
      return /부산|울산|경남|경상남도|통영|창원|진주|김해|양산/.test(text);
    case '대구/경북':
      return /대구|경북|경상북도|포항|경주|안동|구미|수성/.test(text);
    case '대전/충청':
      return /대전|세종|충남|충북|충청|청주|천안|제천|계룡|아산/.test(text);
    case '광주/전라':
      return /광주|전남|전북|전라|전주|익산|군산|여수|목포/.test(text);
    case '강원/제주':
      return /강원|제주|서귀포|강릉|춘천|원주/.test(text);
    default:
      return true;
  }
}

function TabSuspenseFallback() {
  return (
    <div className="bg-white dark:bg-hall-900 rounded-xl border border-stone-200/80 dark:border-hall-800 p-10 text-center text-xs text-stone-400">
      화면을 불러오는 중입니다...
    </div>
  );
}

export default function App() {
  const initialUrl = useMemo(() => parseUrlState(), []);

  const [activeTab, setActiveTab] = useState(initialUrl.activeTab);
  const [theme, setTheme] = useState(() => storageService.getTheme());
  const [viewMode, setViewMode] = useState(initialUrl.viewMode);

  // Core Data States
  const [concerts, setConcerts] = useState([]);
  const [posts, setPosts] = useState([]);
  const [tips, setTips] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(() => storageService.getFavoriteIds());
  const [blockedIps, setBlockedIps] = useState(() => storageService.getBlockedIps());
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [hasFatalError, setHasFatalError] = useState(false);

  // Filters & Pagination state
  const [filters, setFilters] = useState(initialUrl.filters);
  const [showAllConcerts, setShowAllConcerts] = useState(initialUrl.showAllConcerts);
  const [visibleLimit, setVisibleLimit] = useState(24);
  const [selectedConcertId, setSelectedConcertId] = useState(initialUrl.selectedConcertId);

  const hasActiveCondition = Boolean(
    filters.search ||
    filters.venue !== 'all' ||
    (filters.region && filters.region !== 'all') ||
    (filters.performerType && filters.performerType !== 'all') ||
    filters.composer !== 'all' ||
    filters.performer !== 'all' ||
    filters.dateRange !== 'all' ||
    filters.customDate ||
    (filters.quickChip && filters.quickChip !== 'none')
  );

  const shouldShowConcerts = hasActiveCondition || showAllConcerts;

  // Modal & Target states
  const [reviewTargetConcert, setReviewTargetConcert] = useState(null);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => adminAuthService.isSessionValid());

  const [toast, setToast] = useState(null);

  // URL 쿼리 상태 동기화 (뒤로가기/공유 링크 지원)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const nextSearch = serializeUrlState({
      activeTab,
      viewMode,
      showAllConcerts,
      selectedConcertId,
      filters
    });
    if (window.location.search !== nextSearch) {
      const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
      window.history.replaceState(null, '', nextUrl);
    }
  }, [activeTab, viewMode, showAllConcerts, selectedConcertId, filters]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const parsed = parseUrlState(window.location.search);
      setActiveTab(parsed.activeTab);
      setViewMode(parsed.viewMode);
      setShowAllConcerts(parsed.showAllConcerts);
      setSelectedConcertId(parsed.selectedConcertId);
      setFilters(parsed.filters);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // 필터나 뷰 모드 변경 시 점진적 표시 한도 초기화
  useEffect(() => {
    setVisibleLimit(viewMode === 'compact' ? 40 : 24);
  }, [filters, viewMode, showAllConcerts]);

  // 테마 클래스 반영
  useEffect(() => {
    storageService.saveTheme(theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // 초기 데이터 비동기 로드 (번들 분할 + Supabase 연동 지원)
  const loadData = async () => {
    try {
      const [c, remotePosts, remoteTips] = await Promise.all([
        storageService.loadConcertsAsync(),
        backendClient.fetchCommunityPosts(),
        backendClient.fetchTips()
      ]);

      const p = remotePosts || storageService.getPosts();
      const t = remoteTips || storageService.getTips();
      if (remotePosts) storageService.savePosts(remotePosts);
      if (remoteTips) storageService.saveTips(remoteTips);

      setConcerts(c);
      setPosts(p);
      setTips(t);
      setIsDataLoaded(true);
      setHasFatalError(false);

      setTimeout(() => {
        prewarmSearchIndex(c);
      }, 50);

      if (c.length === 0 && kopisCrawlerService.getServiceKey()) {
        try {
          const res = await kopisCrawlerService.crawlKopisConcerts();
          if (res.success && res.concerts && res.concerts.length > 0) {
            setConcerts(res.concerts);
            showToast(`KOPIS 공식 전산망에서 ${res.concerts.length}건의 실제 공연을 성공적으로 수집했습니다.`);
          }
        } catch (crawlErr) {
          console.warn('[KOPIS 자동 수집 알림]:', crawlErr.message);
        }
      }
    } catch (err) {
      console.error('데이터 초기화 중 오류 발생:', err);
      setHasFatalError(true);
    }
  };

  useEffect(() => {
    analyticsService.init();
    storageService.checkAndRunMonthlyCleanup();
    loadData();

    const timerId = kopisMonitoringService.initBackgroundTimer(() => {
      loadData();
      showToast('KOPIS 및 공식망 자동 모니터링 검사 완료 (최신 공연 일정 반영)');
    });

    return () => clearInterval(timerId);
  }, []);

  // 관리자 세션 TTL 주기 점검 (1분마다)
  useEffect(() => {
    if (!isAdminAuthenticated) return;
    const id = setInterval(() => {
      if (!adminAuthService.isSessionValid()) {
        setIsAdminAuthenticated(false);
        if (activeTab === 'admin') {
          setActiveTab('concerts');
        }
        showToast('관리자 세션이 만료되어 자동 로그아웃되었습니다.', 'info');
      }
    }, 60 * 1000);
    return () => clearInterval(id);
  }, [isAdminAuthenticated, activeTab]);

  // 탭 변경 시 GA4 가상 페이지뷰 추적
  useEffect(() => {
    const tabTitles = {
      concerts: '클래식 공연 탐색 | CLASSICALENDER',
      community: '클래식 커뮤니티 | CLASSICALENDER',
      tip: '공연 제보 | CLASSICALENDER',
      inquiry: '문의 | CLASSICALENDER',
      admin: '관리자 센터 | CLASSICALENDER'
    };
    analyticsService.trackPageView(`/${activeTab}`, tabTitles[activeTab] || 'CLASSICALENDER');
  }, [activeTab]);

  // 토스트 도우미
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleOpenAdminAuth = () => {
    if (isAdminAuthenticated && adminAuthService.isSessionValid()) {
      adminAuthService.touchSession();
      setActiveTab('admin');
      showToast('관리 센터로 이동했습니다.');
    } else {
      setIsAdminAuthenticated(false);
      setIsAdminAuthModalOpen(true);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a' || e.code === 'KeyA')) {
        e.preventDefault();
        handleOpenAdminAuth();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminAuthenticated]);

  const handleToggleFavorite = (concertId) => {
    const updated = storageService.toggleFavorite(concertId);
    const added = updated.includes(concertId);
    setFavoriteIds(updated);
    showToast(added ? '관심 공연에 찜했습니다.' : '관심 공연에서 해제했습니다.', 'info');
  };

  const handleOpenConcertDetail = (concert) => {
    if (!concert) return;
    setSelectedConcertId(concert.id);
    analyticsService.trackSelectConcert(concert);
  };

  // 일반 사용자의 문의 및 공연 제보 핸들러
  const handleSubmitTip = (tipData) => {
    const updatedTips = storageService.addTip(tipData);
    setTips(updatedTips);
    if (updatedTips[0]) {
      backendClient.createTip(updatedTips[0]);
    }
    analyticsService.trackTipSubmit(tipData);
    if (tipData.type === 'inquiry') {
      showToast('소중한 문의 및 요청이 관리자에게 전달되었습니다. 확인 후 신속히 반영하겠습니다.');
    } else {
      showToast('소중한 공연 제보가 관리자에게 전달되었습니다. 검토 후 공식 일정으로 등록됩니다.');
    }
  };

  const handleUpdateTip = (tipId, updatedData) => {
    const updatedTips = storageService.updateTip(tipId, updatedData);
    setTips(updatedTips);
    showToast('제보 내용이 수정되었습니다.');
  };

  const handleApproveTip = (tipId, overrideData = null) => {
    const { updatedTips, updatedConcerts, approvedConcert } = storageService.approveTip(tipId, overrideData);
    setTips(updatedTips);
    setConcerts(updatedConcerts);
    if (approvedConcert) {
      showToast(`제보 공연 '${approvedConcert.title}'이(가) 공식 일정으로 정식 등록되었습니다.`);
    }
  };

  const handleDeleteTip = (tipId) => {
    const updatedTips = storageService.deleteTip(tipId);
    setTips(updatedTips);
    showToast('항목이 정리되었습니다.', 'info');
  };

  const handleAddConcert = (newConcert) => {
    const updated = storageService.addConcert(newConcert);
    setConcerts(updated);
    showToast(`'${newConcert.title}' 공연이 성공적으로 등록되었습니다.`);
  };

  const handleUpdateConcert = (id, updatedData) => {
    const updated = storageService.updateConcert(id, updatedData);
    setConcerts(updated);
    showToast(`'${updatedData.title || '공연'}' 정보가 성공적으로 수정되었습니다.`);
  };

  const handleDeleteConcert = (id) => {
    const updated = storageService.deleteConcert(id);
    setConcerts(updated);
    showToast('공연이 삭제되었습니다.', 'info');
  };

  const handleClearAllConcerts = () => {
    const updated = storageService.clearAllConcerts();
    setConcerts(updated);
    showToast('모든 공연 데이터가 성공적으로 삭제되었습니다.', 'info');
  };

  const handleAddPost = (newPost) => {
    const updated = storageService.addPost(newPost);
    setPosts(updated);
    if (updated[0]) {
      backendClient.createCommunityPost(updated[0]);
    }
    analyticsService.trackCommunityPost(newPost.category, newPost.title);
    showToast('소중한 이야기가 등록되었습니다.');
  };

  const handleAddComment = (postId, comment) => {
    const updated = storageService.addComment(postId, comment);
    setPosts(updated);
    backendClient.createCommunityComment(postId, comment);
    showToast('댓글이 등록되었습니다.');
  };

  const handleToggleLike = (postId) => {
    const updated = storageService.toggleLike(postId);
    setPosts(updated);
    showToast('공감을 보냈습니다! ❤️');
  };

  const handleViewPost = (postId) => {
    const updated = storageService.incrementPostView(postId);
    setPosts(updated);
  };

  const handleUpdatePost = (postId, updatedData) => {
    const updated = storageService.updatePost(postId, updatedData);
    setPosts(updated);
    showToast('게시글이 성공적으로 수정되었습니다.');
  };

  const handleDeletePost = (postId) => {
    const updated = storageService.deletePost(postId);
    setPosts(updated);
    showToast('게시글이 삭제되었습니다.', 'info');
  };

  const handleUpdateComment = (postId, commentId, updatedData) => {
    const updated = storageService.updateComment(postId, commentId, updatedData);
    setPosts(updated);
    showToast('댓글이 성공적으로 수정되었습니다.');
  };

  const handleDeleteComment = (postId, commentId) => {
    const updated = storageService.deleteComment(postId, commentId);
    setPosts(updated);
    showToast('댓글이 삭제되었습니다.', 'info');
  };

  const handleBlockIp = (ip, reason) => {
    const updated = storageService.blockIp(ip, reason);
    setBlockedIps(updated);
    showToast('이용자 차단이 등록되었습니다.', 'info');
  };

  const handleUnblockIp = (ip) => {
    const updated = storageService.unblockIp(ip);
    setBlockedIps(updated);
    showToast('이용자 차단이 해제되었습니다.');
  };

  // 공연별 커뮤니티 후기 개수 맵
  const reviewCountByConcertId = useMemo(() => {
    const map = {};
    for (const post of posts) {
      if (post.concertId) {
        map[post.concertId] = (map[post.concertId] || 0) + 1;
      }
    }
    return map;
  }, [posts]);

  const selectedConcert = useMemo(() => {
    if (!selectedConcertId) return null;
    return concerts.find((c) => c.id === selectedConcertId) || null;
  }, [concerts, selectedConcertId]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  // 필터링된 공연 목록 계산
  const filteredConcerts = useMemo(() => {
    const { today, weekendDates } = getKstTodayAndWeekend();

    return concerts.filter((c) => {
      // 0. 빠른 탐색 칩 필터
      if (filters.quickChip && filters.quickChip !== 'none') {
        if (filters.quickChip === 'today' && c.date !== today) return false;
        if (filters.quickChip === 'weekend' && !weekendDates.includes(c.date)) return false;
        if (filters.quickChip === 'free' && !FREE_REGEX.test(c.price || '')) return false;
        if (filters.quickChip === 'tour' && !TOUR_REGEX.test(`${c.title || ''} ${c.description || ''}`)) return false;
        if (filters.quickChip === 'favorites' && !favoriteSet.has(c.id)) return false;
      }

      // 1. 한/영 양방향 통합 검색
      if (filters.search) {
        if (!matchesBilingualConcert(c, filters.search)) {
          return false;
        }
      }

      // 2. 권역(지역) 필터
      if (filters.region && filters.region !== 'all') {
        if (!matchesRegionFilter(c, filters.region)) {
          return false;
        }
      }

      // 3. 공연장 및 세부 홀 필터
      if (filters.venue !== 'all') {
        if (!matchesVenueFilter(c, filters.venue)) {
          return false;
        }
      }

      // 4. 연주 편성 필터
      if (filters.performerType && filters.performerType !== 'all') {
        const pt = c.performerType || '';
        const target = filters.performerType;
        if (target === '독주회') {
          if (pt !== '독주회' && pt !== '독주' && pt !== '솔리스트') return false;
        } else if (target === '오페라') {
          if (pt !== '오페라' && pt !== '오페라 / 성악') return false;
        } else if (target === '실내악') {
          if (pt !== '실내악' && pt !== '실내악 / 앙상블') return false;
        } else if (target === '오케스트라') {
          if (pt !== '오케스트라' && pt !== '협연 / 오케스트라') return false;
        } else if (pt !== target) {
          return false;
        }
      }

      // 5. 작곡가 필터
      if (filters.composer !== 'all') {
        const cQuery = filters.composer.toLowerCase();
        const hasComp =
          (c.composers || []).some((comp) => comp.toLowerCase().includes(cQuery)) ||
          matchesBilingualConcert({ composers: c.composers, pieces: c.pieces }, filters.composer);
        if (!hasComp) return false;
      }

      // 6. 날짜 필터
      if (filters.dateRange === 'custom' && filters.customDate) {
        if (c.date !== filters.customDate) return false;
      } else if (filters.dateRange !== 'all') {
        if (!c.date.startsWith(filters.dateRange)) return false;
      }

      return true;
    }).sort((a, b) => {
      const aPast = isPastConcert(a.date, a.time);
      const bPast = isPastConcert(b.date, b.time);

      if (!aPast && bPast) return -1;
      if (aPast && !bPast) return 1;

      if (!aPast && !bPast) {
        return a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '');
      }

      return b.date.localeCompare(a.date) || (b.time || '').localeCompare(a.time || '');
    });
  }, [concerts, filters, favoriteSet]);

  const visibleConcerts = useMemo(
    () => filteredConcerts.slice(0, visibleLimit),
    [filteredConcerts, visibleLimit]
  );

  if (hasFatalError) {
    return (
      <ErrorFallback
        onRetry={loadData}
        onReset={() => {
          storageService.resetAll();
          loadData();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-concert-50 dark:bg-hall-950 text-stone-900 dark:text-stone-100 transition-colors duration-200">
      {/* Global Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        setTheme={setTheme}
        isAdminAuthenticated={isAdminAuthenticated}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-6">
        {/* Tab 1: Concerts Discovery */}
        {activeTab === 'concerts' && (
          <section className="space-y-5">
            {/* Editorial Masthead with Velvet Texture */}
            <div className="velvet-banner relative overflow-hidden rounded-xl text-white px-7 py-8 sm:px-10 sm:py-9 border border-[#5e341f]/75">
              <div className="absolute right-0 top-0 bottom-0 w-full sm:w-3/5 lg:w-1/2 pointer-events-none overflow-hidden select-none">
                <img
                  src="/images/banner_cello_section.jpg?v=2"
                  alt="Orchestra Cello Section"
                  className="w-full h-full object-cover object-right opacity-32 mix-blend-screen"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 25%, black 100%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.35) 25%, black 100%)'
                  }}
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-[#8c4b27]/15 to-[#f5dfc0]/[0.07] pointer-events-none" />

              <div className="relative z-10 max-w-xl space-y-3">
                <div className="flex items-center gap-2.5 text-[11px] font-serif tracking-widest uppercase text-[#d8be9c]">
                  <span>Concert Archive</span>
                </div>
                <h1 className="font-serif font-bold text-xl sm:text-2xl md:text-[28px] leading-snug tracking-tight text-[#fdf8f2]">
                  숨죽인 홀 안의 침묵, 가슴 깊이 남겨질 선율의 순간
                </h1>
                <p className="text-xs sm:text-sm text-[#e6d5be] font-normal leading-relaxed">
                  전국 콘서트홀에서 펼쳐지는 클래식 연주회 일정을 정갈하게 기록합니다
                </p>
              </div>
            </div>

            {/* Smart Multi-Filter Bar */}
            <FilterBar
              filters={filters}
              setFilters={setFilters}
              viewMode={viewMode}
              setViewMode={setViewMode}
              totalCount={concerts.length}
              filteredCount={filteredConcerts.length}
              favoriteCount={favoriteIds.length}
              concerts={concerts}
              shouldShowConcerts={shouldShowConcerts}
              hasActiveCondition={hasActiveCondition}
              onReset={() => setShowAllConcerts(false)}
            />

            {/* View Mode: Initial Discovery Guide vs Cards vs Compact vs Calendar */}
            {!shouldShowConcerts ? (
              <InitialDiscoveryGuide
                onSelectVenue={(venue) => setFilters((prev) => ({ ...prev, venue }))}
                onSelectComposer={(composer) => setFilters((prev) => ({ ...prev, composer }))}
                onSelectDateRange={(dateRange) => setFilters((prev) => ({ ...prev, dateRange }))}
                onShowAll={() => setShowAllConcerts(true)}
              />
            ) : !isDataLoaded ? (
              <TabSuspenseFallback />
            ) : viewMode === 'cards' ? (
              filteredConcerts.length === 0 ? (
                <div className="p-14 text-center bg-white dark:bg-hall-900 rounded-xl border border-stone-200 dark:border-hall-800">
                  <h3 className="font-serif font-bold text-base text-stone-800 dark:text-stone-200">
                    선택한 조건에 해당하는 공연이 없습니다
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5">
                    필터 조건을 변경하거나 검색어를 다시 입력해 보세요.
                  </p>
                  <button
                    onClick={() => {
                      setFilters(DEFAULT_FILTERS);
                      setShowAllConcerts(true);
                    }}
                    className="mt-4 px-4 py-2 rounded-lg bg-stone-900 dark:bg-hall-800 text-stone-50 dark:text-stone-200 text-xs font-medium hover:bg-stone-800 transition-colors cursor-pointer"
                  >
                    전체 공연 일정 보기
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {visibleConcerts.map((concert) => (
                      <ConcertCard
                        key={concert.id}
                        concert={concert}
                        isFavorite={favoriteSet.has(concert.id)}
                        reviewCount={reviewCountByConcertId[concert.id] || 0}
                        onSelectConcert={handleOpenConcertDetail}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </div>
                  {filteredConcerts.length > visibleLimit && (
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setVisibleLimit((prev) => prev + 24)}
                        className="px-6 py-2.5 rounded-lg border border-stone-300 dark:border-hall-700 bg-white dark:bg-hall-900 hover:bg-stone-50 dark:hover:bg-hall-800 text-xs font-semibold text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
                      >
                        {hasActiveCondition
                          ? `공연 더 보기 (${visibleConcerts.length} / ${filteredConcerts.length}편)`
                          : '공연 더 보기'}
                      </button>
                    </div>
                  )}
                </div>
              )
            ) : viewMode === 'compact' ? (
              <div className="space-y-4">
                <ConcertCompactList
                  concerts={visibleConcerts}
                  favoriteIds={favoriteIds}
                  onSelectConcert={handleOpenConcertDetail}
                  onToggleFavorite={handleToggleFavorite}
                />
                {filteredConcerts.length > visibleLimit && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((prev) => prev + 40)}
                      className="px-6 py-2.5 rounded-lg border border-stone-300 dark:border-hall-700 bg-white dark:bg-hall-900 hover:bg-stone-50 dark:hover:bg-hall-800 text-xs font-semibold text-stone-800 dark:text-stone-200 transition-colors cursor-pointer"
                    >
                      {hasActiveCondition
                        ? `공연 더 보기 (${visibleConcerts.length} / ${filteredConcerts.length}편)`
                        : '공연 더 보기'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Suspense fallback={<TabSuspenseFallback />}>
                <ConcertCalendar
                  concerts={filteredConcerts}
                  onSelectConcert={handleOpenConcertDetail}
                />
              </Suspense>
            )}
          </section>
        )}

        {/* Tab 2: Community Board */}
        {activeTab === 'community' && (
          <Suspense fallback={<TabSuspenseFallback />}>
            <CommunityBoard
              posts={posts}
              concerts={concerts}
              onAddPost={handleAddPost}
              onAddComment={handleAddComment}
              onToggleLike={handleToggleLike}
              onViewPost={handleViewPost}
              initialTargetConcert={reviewTargetConcert}
              onConsumeTargetConcert={() => setReviewTargetConcert(null)}
              isAdmin={isAdminAuthenticated}
              blockedIps={blockedIps}
              onUpdatePost={handleUpdatePost}
              onDeletePost={handleDeletePost}
              onUpdateComment={handleUpdateComment}
              onDeleteComment={handleDeleteComment}
              onBlockIp={handleBlockIp}
              onUnblockIp={handleUnblockIp}
            />
          </Suspense>
        )}

        {/* Tab 3: Concert Tip & General Inquiry */}
        {(activeTab === 'tip' || activeTab === 'inquiry') && (
          <Suspense fallback={<TabSuspenseFallback />}>
            <TipInquiryPage
              mode={activeTab}
              onSubmitTip={handleSubmitTip}
              onBackToConcerts={() => setActiveTab('concerts')}
            />
          </Suspense>
        )}

        {/* Tab 4: Admin & Crawler Monitor */}
        {activeTab === 'admin' && (
          isAdminAuthenticated ? (
            <Suspense fallback={<TabSuspenseFallback />}>
              <AdminCenter
                concerts={concerts}
                tips={tips}
                posts={posts}
                blockedIps={blockedIps}
                onAddConcert={handleAddConcert}
                onUpdateConcert={handleUpdateConcert}
                onDeleteConcert={handleDeleteConcert}
                onClearAllConcerts={handleClearAllConcerts}
                onApproveTip={handleApproveTip}
                onUpdateTip={handleUpdateTip}
                onDeleteTip={handleDeleteTip}
                onRefreshConcerts={(newList) => setConcerts(newList)}
                onBlockIp={handleBlockIp}
                onUnblockIp={handleUnblockIp}
                onNavigateToCommunity={() => setActiveTab('community')}
                onLogout={() => {
                  adminAuthService.clearSession();
                  setIsAdminAuthenticated(false);
                  setActiveTab('concerts');
                  showToast('관리자 모드를 종료했습니다.', 'info');
                }}
              />
            </Suspense>
          ) : (
            <div className="bg-white dark:bg-hall-900 rounded-2xl border border-stone-200/90 dark:border-hall-800 p-12 text-center max-w-lg mx-auto space-y-4">
              <div className="w-12 h-12 rounded-full bg-concert-50 dark:bg-hall-800 text-concert-600 dark:text-concert-400 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-100">
                관리자 인증이 필요합니다
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 leading-relaxed">
                해당 페이지는 관리자 전용 공간입니다. 하단 비밀번호 인증 후 진입하실 수 있습니다.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('concerts')}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-stone-100 hover:bg-stone-200 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-300 transition-colors"
                >
                  메인으로 이동
                </button>
                <button
                  onClick={() => setIsAdminAuthModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-concert-500 hover:bg-concert-600 text-white transition-colors shadow-sm"
                >
                  비밀번호 입력하기
                </button>
              </div>
            </div>
          )
        )}
      </main>

      {/* Concert Detail Modal */}
      {selectedConcert && (
        <Suspense fallback={null}>
          <ConcertDetailModal
            concert={selectedConcert}
            isOpen={Boolean(selectedConcert)}
            isFavorite={favoriteSet.has(selectedConcert.id)}
            reviewCount={reviewCountByConcertId[selectedConcert.id] || 0}
            onClose={() => setSelectedConcertId('')}
            onToggleFavorite={handleToggleFavorite}
            onOpenReview={(concert) => {
              setSelectedConcertId('');
              setReviewTargetConcert(concert);
              setActiveTab('community');
            }}
            onShareSuccess={(msg) => showToast(msg)}
          />
        </Suspense>
      )}

      {/* Admin Authentication Modal */}
      <AdminAuthModal
        isOpen={isAdminAuthModalOpen}
        onClose={() => setIsAdminAuthModalOpen(false)}
        onAuthenticate={() => {
          setIsAdminAuthenticated(true);
          setActiveTab('admin');
          showToast('관리자 권한이 정상 인증되었습니다.');
        }}
      />

      {/* Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* Global Footer with hidden 5-tap admin trigger */}
      <Footer onOpenAdminAuth={handleOpenAdminAuth} />
    </div>
  );
}
