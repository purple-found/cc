import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Star,
  Heart,
  Eye,
  PenSquare,
  Search,
  Tag,
  Calendar,
  X,
  Send,
  MessageCircle,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  FileText,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Edit3,
  Trash2,
  Ban
} from 'lucide-react';
import { formatKSTDateTime, maskIpAddress, sanitizeText } from '../utils/parser.js';
import { ipService } from '../services/ipService.js';
import { storageService } from '../services/storageService.js';
import { matchesBilingualConcert } from '../utils/bilingualSearch.js';
import { isRemoteBackendEnabled } from '../services/backendClient.js';

export default function CommunityBoard({
  posts,
  concerts,
  onAddPost,
  onAddComment,
  onToggleLike,
  onViewPost,
  initialTargetConcert,
  onConsumeTargetConcert,
  isAdmin = false,
  blockedIps = [],
  onUpdatePost,
  onDeletePost,
  onUpdateComment,
  onDeleteComment,
  onBlockIp,
  onUnblockIp
}) {
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchInput, setSearchInput] = useState('');
  const [searchScope, setSearchScope] = useState('title_content'); // 'title_content', 'author', 'comments'
  const [appliedSearch, setAppliedSearch] = useState({ query: '', scope: 'title_content' });
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);
  const [isRulesExpanded, setIsRulesExpanded] = useState(false);
  const [activePost, setActivePost] = useState(null);

  // Admin inline/modal editing states
  const [editingPost, setEditingPost] = useState(null);
  const [editingComment, setEditingComment] = useState(null);

  // New post form state
  const [formData, setFormData] = useState({
    title: '',
    category: '클래식 수다',
    concertId: '',
    rating: 5,
    author: '',
    content: ''
  });

  // New comment input state
  const [commentInput, setCommentInput] = useState({
    author: '',
    content: ''
  });

  // initialTargetConcert가 있으면 글쓰기 모달을 열고 해당 공연을 관람 후기로 자동 세팅
  useEffect(() => {
    if (initialTargetConcert) {
      setFormData((prev) => ({
        ...prev,
        category: '관람 후기',
        concertId: initialTargetConcert.id
      }));
      setIsWriteModalOpen(true);
      if (onConsumeTargetConcert) onConsumeTargetConcert();
    }
  }, [initialTargetConcert, onConsumeTargetConcert]);

  // ESC 키로 상세 모달 / 글쓰기 모달 / 관리자 수정 모달 닫기
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (editingComment) setEditingComment(null);
        else if (editingPost) setEditingPost(null);
        else if (activePost) setActivePost(null);
        else if (isWriteModalOpen) setIsWriteModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost, isWriteModalOpen, editingPost, editingComment]);

  // 검색 실행 핸들러 (타이핑 완료 후 검색 버튼 클릭 또는 엔터 키)
  const handleExecuteSearch = (e) => {
    if (e) e.preventDefault();
    setAppliedSearch({
      query: searchInput.trim(),
      scope: searchScope
    });
  };

  // 검색 초기화
  const handleResetSearch = () => {
    setSearchInput('');
    setAppliedSearch({ query: '', scope: searchScope });
  };

  // 카테고리 필터링 및 검색 (제목+내용 / 작성자 / 댓글 구분 검색)
  const filteredPosts = posts.filter((p) => {
    const matchCat = selectedCategory === '전체' || p.category === selectedCategory;
    if (!matchCat) return false;

    if (!appliedSearch.query) return true;

    const query = appliedSearch.query.toLowerCase();

    // 1. 작성자 검색
    if (appliedSearch.scope === 'author') {
      return (p.author || '').toLowerCase().includes(query);
    }

    // 2. 댓글 검색
    if (appliedSearch.scope === 'comments') {
      return (p.comments || []).some(
        (c) =>
          (c.content || '').toLowerCase().includes(query) ||
          (c.author || '').toLowerCase().includes(query)
      );
    }

    // 3. 제목 + 내용 검색 (기본값)
    const titleMatch = (p.title || '').toLowerCase().includes(query);
    const contentMatch = (p.content || '').toLowerCase().includes(query);
    const concertTitleMatch = (p.concertTitle || '').toLowerCase().includes(query);
    const bilingualMatch = matchesBilingualConcert(
      {
        title: p.title,
        description: p.content,
        pieces: p.concertTitle ? [p.concertTitle] : [],
        performers: [p.author]
      },
      appliedSearch.query
    );

    return titleMatch || contentMatch || concertTitleMatch || bilingualMatch;
  });

  // 글 등록 핸들러 (IP 확인 및 도배 방지 레이트 리밋 검사)
  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      alert('제목과 내용을 입력해주세요.');
      return;
    }

    // 도배 방지: 게시글 10초 쿨다운
    const rateCheck = storageService.checkPostRateLimit();
    if (!rateCheck.allowed) {
      alert(`[도배 방지 안내]\n게시글은 10초에 1개만 작성하실 수 있습니다.\n잠시 후 다시 시도해주세요. (${rateCheck.remainingSeconds}초 남음)`);
      return;
    }

    const clientIp = await ipService.getMyIp();
    if (storageService.isIpBlocked(clientIp)) {
      alert(`[작성 제한 안내]\n현재 접속하신 IP(${clientIp})는 커뮤니티 이용 규칙 위반(정치 논쟁/비방 등)으로 인해 글 및 댓글 작성이 차단되었습니다.\n차단 해제는 관리 센터로 문의하시기 바랍니다.`);
      return;
    }

    const linkedConcert = concerts.find((c) => c.id === formData.concertId);

    onAddPost({
      title: sanitizeText(formData.title).slice(0, 150),
      category: formData.category,
      concertId: formData.concertId || null,
      concertTitle: linkedConcert ? linkedConcert.title : null,
      rating: formData.category === '관람 후기' ? Number(formData.rating) : null,
      author: sanitizeText(formData.author).slice(0, 40) || '클래식 메이트',
      content: sanitizeText(formData.content).slice(0, 4000),
      ip: clientIp
    });

    setFormData({
      title: '',
      category: '클래식 수다',
      concertId: '',
      rating: 5,
      author: '',
      content: ''
    });
    setIsWriteModalOpen(false);
  };

  // 댓글 등록 핸들러 (IP 확인 및 도배 방지 레이트 리밋 검사)
  const handleCreateComment = async (e) => {
    e.preventDefault();
    if (!commentInput.content.trim()) return;

    // 도배 방지: 댓글 5초 쿨다운
    const rateCheck = storageService.checkCommentRateLimit();
    if (!rateCheck.allowed) {
      alert(`[도배 방지 안내]\n댓글은 5초에 1개만 작성하실 수 있습니다.\n잠시 후 다시 시도해주세요. (${rateCheck.remainingSeconds}초 남음)`);
      return;
    }

    const clientIp = await ipService.getMyIp();
    if (storageService.isIpBlocked(clientIp)) {
      alert(`[작성 제한 안내]\n현재 접속하신 IP(${clientIp})는 커뮤니티 이용 규칙 위반으로 작성이 차단되었습니다.`);
      return;
    }

    const newComment = {
      id: `c-${Date.now()}`,
      author: sanitizeText(commentInput.author).slice(0, 40) || '클래식 청중',
      content: sanitizeText(commentInput.content).slice(0, 1000),
      ip: clientIp,
      createdAt: formatKSTDateTime(new Date())
    };

    onAddComment(activePost.id, newComment);

    // 로컬 액티브 포스트도 갱신
    setActivePost((prev) => ({
      ...prev,
      comments: [
        ...(prev.comments || []),
        newComment
      ]
    }));

    setCommentInput({ author: '', content: '' });
  };

  // 관리자 게시글 수정 저장 핸들러
  const handleAdminSavePost = (e) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title.trim() || !editingPost.content.trim()) return;
    if (onUpdatePost) {
      onUpdatePost(editingPost.id, {
        title: editingPost.title.trim(),
        category: editingPost.category,
        content: editingPost.content.trim()
      });
    }
    if (activePost && activePost.id === editingPost.id) {
      setActivePost((prev) => ({
        ...prev,
        title: editingPost.title.trim(),
        category: editingPost.category,
        content: editingPost.content.trim()
      }));
    }
    setEditingPost(null);
  };

  // 관리자 게시글 삭제 핸들러
  const handleAdminDeletePost = (post, e) => {
    if (e) e.stopPropagation();
    if (!confirm(`'${post.title}' 게시글을 삭제하시겠습니까?\n등록된 댓글도 함께 삭제됩니다.`)) return;
    if (onDeletePost) onDeletePost(post.id);
    if (activePost && activePost.id === post.id) {
      setActivePost(null);
    }
  };

  // 관리자 댓글 수정 저장 핸들러
  const handleAdminSaveComment = (e) => {
    e.preventDefault();
    if (!editingComment || !editingComment.content.trim()) return;
    if (onUpdateComment) {
      onUpdateComment(editingComment.postId, editingComment.commentId, editingComment.content.trim());
    }
    if (activePost && activePost.id === editingComment.postId) {
      setActivePost((prev) => ({
        ...prev,
        comments: (prev.comments || []).map((c) =>
          c.id === editingComment.commentId ? { ...c, content: editingComment.content.trim() } : c
        )
      }));
    }
    setEditingComment(null);
  };

  // 관리자 댓글 삭제 핸들러
  const handleAdminDeleteComment = (postId, commentId) => {
    if (!confirm('해당 댓글을 삭제하시겠습니까?')) return;
    if (onDeleteComment) onDeleteComment(postId, commentId);
    if (activePost && activePost.id === postId) {
      setActivePost((prev) => ({
        ...prev,
        comments: (prev.comments || []).filter((c) => c.id !== commentId)
      }));
    }
  };

  const categories = ['전체', '클래식 수다', '관람 후기'];

  return (
    <div className="space-y-5">
      {/* Admin Mode Live Indicator Banner */}
      {isAdmin && (
        <div className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>
              <strong>관리자 모드 활성화됨</strong> — 각 게시글 및 댓글에서 바로 수정·삭제·IP 차단 조치를 진행하실 수 있습니다.
            </span>
          </div>
        </div>
      )}

      {!isRemoteBackendEnabled() && (
        <div className="px-4 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-900 border border-stone-200/80 dark:border-hall-800 text-[11px] text-stone-500 dark:text-stone-400">
          현재 브라우저 로컬 저장 모드로 동작 중입니다. 서버 DB(Supabase) 환경변수가 연결되면 모든 방문자와 실시간으로 게시글이 공유됩니다.
        </div>
      )}

      {/* Board Top Header & Controls */}
      <div className="bg-white dark:bg-hall-900 rounded-xl border border-stone-200/90 dark:border-hall-800 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-50">
              커뮤니티
            </h2>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              공연 관람 후기와 클래식 음악에 관한 이야기를 나눕니다.
            </p>
          </div>

          <button
            onClick={() => setIsWriteModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-stone-900 hover:bg-stone-800 dark:bg-concert-500 dark:hover:bg-concert-600 text-stone-50 dark:text-white text-xs font-medium transition-colors shrink-0 cursor-pointer"
          >
            <PenSquare className="w-3.5 h-3.5" />
            <span>글쓰기</span>
          </button>
        </div>

        {/* Filter Tabs & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-3 border-t border-stone-100 dark:border-hall-800">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-stone-900 dark:bg-hall-700 text-stone-50 dark:text-stone-50'
                    : 'bg-stone-100/80 dark:bg-hall-850 text-stone-600 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-hall-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Multi-Scope Search Form */}
          <form
            onSubmit={handleExecuteSearch}
            className="flex items-center gap-1.5 w-full md:w-auto bg-stone-50/80 dark:bg-hall-850 p-1 rounded-lg border border-stone-200 dark:border-hall-700"
          >
            <select
              value={searchScope}
              onChange={(e) => setSearchScope(e.target.value)}
              className="bg-white dark:bg-hall-800 text-stone-700 dark:text-stone-300 text-xs font-medium px-2.5 py-1.5 rounded-md border border-stone-200/80 dark:border-hall-700 focus:outline-none cursor-pointer shrink-0"
              title="검색 범위 선택"
            >
              <option value="title_content">제목+내용</option>
              <option value="author">작성자</option>
              <option value="comments">댓글</option>
            </select>

            <div className="relative flex-1 min-w-[140px] sm:min-w-[180px]">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder={
                  searchScope === 'author'
                    ? '작성자 검색'
                    : searchScope === 'comments'
                    ? '댓글 내용 검색'
                    : '제목 또는 본문 검색'
                }
                className="w-full bg-transparent pl-2.5 pr-7 py-1 text-xs text-stone-800 dark:text-stone-200 placeholder:text-stone-400 focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={handleResetSearch}
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 rounded transition-colors"
                  title="검색어 지우기"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-stone-900 hover:bg-stone-800 dark:bg-hall-700 dark:hover:bg-hall-600 text-stone-50 text-xs font-medium transition-colors shrink-0 cursor-pointer"
              title="검색 실행"
            >
              <span>검색</span>
            </button>
          </form>
        </div>

        {/* Active Search Result Summary & Reset */}
        {appliedSearch.query && (
          <div className="flex items-center justify-between px-3.5 py-2 bg-stone-50 dark:bg-hall-850 rounded-lg border border-stone-200 dark:border-hall-700 text-xs">
            <span className="text-stone-700 dark:text-stone-200">
              <span className="font-semibold">
                {appliedSearch.scope === 'author'
                  ? '작성자'
                  : appliedSearch.scope === 'comments'
                  ? '댓글'
                  : '제목+내용'}
              </span>
              {' 검색 결과: '}
              <span className="font-semibold">"{appliedSearch.query}"</span>
              {` (${filteredPosts.length}건)`}
            </span>
            <button
              type="button"
              onClick={handleResetSearch}
              className="text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100 font-medium underline text-[11px]"
            >
              전체 보기
            </button>
          </div>
        )}
      </div>

      {/* Community Guidelines Banner */}
      <div className="bg-white dark:bg-hall-900 rounded-xl border border-stone-200/90 dark:border-hall-800 px-5 py-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-sm bg-stone-100 dark:bg-hall-800 text-stone-600 dark:text-stone-300">
              안내
            </span>
            <h3 className="font-serif font-bold text-xs sm:text-sm text-stone-800 dark:text-stone-200">
              커뮤니티 이용 규칙
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsRulesExpanded(!isRulesExpanded)}
            className="flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200 font-medium transition-colors cursor-pointer"
          >
            <span>{isRulesExpanded ? '접기' : '자세히 보기'}</span>
            {isRulesExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {isRulesExpanded && (
          <ol className="space-y-2 pt-3 border-t border-stone-100 dark:border-hall-800 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
            <li className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-stone-400 dark:text-stone-500 shrink-0">01.</span>
              <p>
                <strong className="font-semibold text-stone-900 dark:text-stone-100 mr-1.5">명예훼손·모욕 등 법적 분쟁 소지 발언 금지</strong>
                연주자, 지휘자, 악단 및 타 관람객을 향한 악의적 인신공격이나 허위사실 유포를 금지합니다. 건전한 연주 비평은 자유롭게 나누실 수 있습니다.
              </p>
            </li>
            <li className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-stone-400 dark:text-stone-500 shrink-0">02.</span>
              <p>
                <strong className="font-semibold text-stone-900 dark:text-stone-100 mr-1.5">정치·사회적 갈등 조장 발언 금지</strong>
                음악과 예술 본연의 향유를 위해 정치적 논쟁, 편가르기, 특정 집단 비하 게시물은 예고 없이 삭제 및 이용이 제한됩니다.
              </p>
            </li>
            <li className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-stone-400 dark:text-stone-500 shrink-0">03.</span>
              <p>
                <strong className="font-semibold text-stone-900 dark:text-stone-100 mr-1.5">허위사실 유포 및 불법 암표 거래 금지</strong>
                확인되지 않은 루머 유포나 공식 예매처 규정을 위반하는 웃돈 암표 거래 및 불법 양도를 금합니다.
              </p>
            </li>
            <li className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-stone-400 dark:text-stone-500 shrink-0">04.</span>
              <p>
                <strong className="font-semibold text-stone-900 dark:text-stone-100 mr-1.5">관계 법령 위반 게시물 금지</strong>
                음란물, 사기, 저작권 침해 등 실정법을 위반하는 게시물은 즉시 삭제 및 차단 조치됩니다.
              </p>
            </li>
            <li className="flex items-baseline gap-2">
              <span className="font-serif font-bold text-stone-400 dark:text-stone-500 shrink-0">05.</span>
              <p>
                <strong className="font-semibold text-stone-900 dark:text-stone-100 mr-1.5">공연장 관람 에티켓 존중</strong>
                악장 간 박수 자제, 연주 중 무음 유지, 무단 녹음·촬영 금지 등 성숙한 공연장 문화를 함께 만들어 갑니다.
              </p>
            </li>
          </ol>
        )}
      </div>

      {/* Post List */}
      <div className="grid grid-cols-1 gap-3.5">
        {filteredPosts.length === 0 ? (
          <div className="p-16 text-center bg-white dark:bg-hall-900 rounded-3xl border border-stone-200 dark:border-hall-800 space-y-3">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-concert-50 dark:bg-hall-850 flex items-center justify-center text-concert-500 border border-concert-200/60 dark:border-hall-700">
              <MessageCircle className="w-7 h-7" />
            </div>
            <h3 className="text-base font-serif font-bold text-stone-800 dark:text-stone-200">
              아직 등록된 게시글이 없습니다
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 max-w-sm mx-auto leading-relaxed">
              관람객 여러분의 실제 목소리로 채워지는 공간입니다.<br />
              무대에 대한 감상이나 이야기를 첫 번째로 남겨보세요!
            </p>
            <button
              onClick={() => setIsWriteModalOpen(true)}
              className="mt-2 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-concert-500 hover:bg-concert-600 text-white text-xs font-bold transition-all shadow-md"
            >
              <PenSquare className="w-4 h-4" />
              <span>첫 이야기 남기기</span>
            </button>
          </div>
        ) : (
          filteredPosts.map((post) => {
            const isAuthorBlocked = isAdmin && blockedIps.some((b) => b.ip === post.ip);
            return (
              <article
                key={post.id}
                onClick={() => {
                  if (onViewPost) onViewPost(post.id);
                  setActivePost({ ...post, views: (Number(post.views) || 0) + 1 });
                }}
                className="p-5 rounded-2xl bg-white dark:bg-hall-900 border border-stone-200/80 dark:border-hall-800 hover:border-concert-400/80 dark:hover:border-concert-500/80 transition-all cursor-pointer shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                        post.category === '관람 후기'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {post.category}
                    </span>

                    {post.rating && (
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: post.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    )}

                    {post.concertTitle && (
                      <span className="flex items-center gap-1 text-[11px] text-concert-600 dark:text-concert-400 font-semibold truncate max-w-xs sm:max-w-md">
                        <Tag className="w-3 h-3 shrink-0" />
                        <span className="truncate">{post.concertTitle}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isAdmin && (
                      <div
                        className="flex items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-stone-100 dark:bg-hall-800 text-stone-600 dark:text-stone-300">
                          IP: {maskIpAddress(post.ip)}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingPost({
                              id: post.id,
                              title: post.title,
                              category: post.category,
                              content: post.content
                            });
                          }}
                          className="px-2 py-1 rounded-md text-[11px] font-semibold bg-stone-100 hover:bg-stone-200 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-200 flex items-center gap-1 transition-colors"
                          title="게시글 바로 수정"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>수정</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleAdminDeletePost(post, e)}
                          className="px-2 py-1 rounded-md text-[11px] font-semibold bg-red-50 hover:bg-red-100 dark:bg-red-950/60 dark:hover:bg-red-900/60 text-red-600 dark:text-red-300 flex items-center gap-1 transition-colors"
                          title="게시글 바로 삭제"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>삭제</span>
                        </button>
                        {post.ip && (
                          isAuthorBlocked ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onUnblockIp) onUnblockIp(post.ip);
                              }}
                              className="px-2 py-1 rounded-md text-[10px] font-bold bg-stone-200 hover:bg-stone-300 dark:bg-hall-700 text-stone-700 dark:text-stone-200"
                            >
                              차단 해제
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm(`IP (${post.ip}) 사용자를 차단하시겠습니까?`)) {
                                  if (onBlockIp) onBlockIp(post.ip, `게시글 '${post.title}' 부적절 발언 규제`);
                                }
                              }}
                              className="px-2 py-1 rounded-md text-[10px] font-bold bg-red-100 hover:bg-red-200 dark:bg-red-950/70 text-red-700 dark:text-red-300"
                            >
                              IP 차단
                            </button>
                          )
                        )}
                      </div>
                    )}
                    <span className="text-[11px] text-stone-400 dark:text-stone-500">
                      {post.createdAt}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-bold text-base text-stone-900 dark:text-stone-100 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                    {post.content}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-hall-800">
                  <span className="font-medium text-stone-700 dark:text-stone-300">
                    작성자: {post.author}
                  </span>

                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      <span>{post.likes}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                      <span>{(post.comments || []).length}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-stone-400" />
                      <span>{post.views}</span>
                    </span>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Post Detail Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setActivePost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white dark:bg-hall-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-hall-750 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-100 dark:border-hall-800">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-concert-100 dark:bg-hall-800 text-concert-800 dark:text-concert-300">
                    {activePost.category}
                  </span>
                  {activePost.rating && (
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: activePost.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  )}
                  {activePost.concertTitle && (
                    <span className="text-xs font-semibold text-concert-600 dark:text-concert-400">
                      연동 공연: {activePost.concertTitle}
                    </span>
                  )}
                </div>

                <h2 className="font-serif font-black text-xl sm:text-2xl text-stone-900 dark:text-stone-50 leading-snug">
                  {activePost.title}
                </h2>

                <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
                  <div className="flex items-center gap-3 text-xs text-stone-400">
                    <span>작성자: {activePost.author}</span>
                    <span>·</span>
                    <span>{activePost.createdAt}</span>
                    {isAdmin && (
                      <span className="px-2 py-0.5 rounded font-mono text-[10px] bg-stone-100 dark:bg-hall-800 text-stone-600 dark:text-stone-300">
                        IP: {maskIpAddress(activePost.ip)}
                      </span>
                    )}
                  </div>

                  {isAdmin && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingPost({
                            id: activePost.id,
                            title: activePost.title,
                            category: activePost.category,
                            content: activePost.content
                          })
                        }
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-stone-100 hover:bg-stone-200 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-200 flex items-center gap-1 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>게시글 수정</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => handleAdminDeletePost(activePost, e)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-red-50 hover:bg-red-100 dark:bg-red-950/60 dark:hover:bg-red-900/60 text-red-600 dark:text-red-300 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>게시글 삭제</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => setActivePost(null)}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-hall-800 text-stone-500 transition-colors"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed whitespace-pre-wrap font-sans">
              {activePost.content}
            </div>

            {/* Like button */}
            <div className="flex items-center justify-center pt-4">
              <button
                onClick={() => {
                  onToggleLike(activePost.id);
                  setActivePost((prev) => ({ ...prev, likes: prev.likes + 1 }));
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 font-bold text-xs transition-all border border-rose-200 dark:border-rose-900 shadow-xs"
                aria-label={`공감 ${activePost.likes}`}
              >
                <Heart className="w-4 h-4 fill-current" />
                <span>{activePost.likes}</span>
              </button>
            </div>

            {/* Comments Section */}
            <div className="pt-6 border-t border-stone-100 dark:border-hall-800 space-y-4">
              <h3 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-concert-500" />
                <span>댓글 ({(activePost.comments || []).length}개)</span>
              </h3>

              {/* Comment input form */}
              <form onSubmit={handleCreateComment} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={commentInput.author}
                    onChange={(e) => setCommentInput({ ...commentInput, author: e.target.value })}
                    placeholder="닉네임"
                    className="w-28 sm:w-32 px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                  />
                  <input
                    type="text"
                    value={commentInput.content}
                    onChange={(e) => setCommentInput({ ...commentInput, content: e.target.value })}
                    placeholder="댓글을 입력하세요..."
                    className="flex-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-concert-500 hover:bg-concert-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>등록</span>
                  </button>
                </div>
              </form>

              {/* Comments list */}
              <div className="space-y-2.5">
                {(activePost.comments || []).map((comm) => {
                  const isCommBlocked = isAdmin && blockedIps.some((b) => b.ip === comm.ip);
                  const isEditingThisComment =
                    editingComment &&
                    editingComment.postId === activePost.id &&
                    editingComment.commentId === comm.id;

                  return (
                    <div
                      key={comm.id}
                      className="p-3.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-100 dark:border-hall-800 text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-stone-800 dark:text-stone-200">{comm.author}</span>
                          <span className="text-[10px] text-stone-400">{comm.createdAt}</span>
                          {isAdmin && (
                            <span className="px-1.5 py-0.5 rounded font-mono text-[10px] bg-stone-200/80 dark:bg-hall-800 text-stone-600 dark:text-stone-300">
                              IP: {maskIpAddress(comm.ip)}
                            </span>
                          )}
                        </div>

                        {isAdmin && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                setEditingComment({
                                  postId: activePost.id,
                                  commentId: comm.id,
                                  author: comm.author,
                                  content: comm.content
                                })
                              }
                              className="px-2 py-0.5 rounded text-[11px] font-semibold bg-stone-200/80 hover:bg-stone-300 dark:bg-hall-800 dark:hover:bg-hall-700 text-stone-700 dark:text-stone-200 flex items-center gap-1"
                            >
                              <Edit3 className="w-3 h-3" />
                              <span>수정</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAdminDeleteComment(activePost.id, comm.id)}
                              className="px-2 py-0.5 rounded text-[11px] font-semibold bg-red-50 hover:bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-300 flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>삭제</span>
                            </button>
                            {comm.ip && (
                              isCommBlocked ? (
                                <button
                                  type="button"
                                  onClick={() => onUnblockIp && onUnblockIp(comm.ip)}
                                  className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-stone-200 dark:bg-hall-700 text-stone-700 dark:text-stone-300"
                                >
                                  해제
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (confirm(`댓글 작성자 IP (${comm.ip})를 차단하시겠습니까?`)) {
                                      if (onBlockIp) onBlockIp(comm.ip, '댓글 부적절 표현 규제');
                                    }
                                  }}
                                  className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-red-100 hover:bg-red-200 dark:bg-red-950/60 text-red-700 dark:text-red-300"
                                >
                                  IP 차단
                                </button>
                              )
                            )}
                          </div>
                        )}
                      </div>

                      {isEditingThisComment ? (
                        <form onSubmit={handleAdminSaveComment} className="space-y-2 pt-1">
                          <textarea
                            rows={2}
                            required
                            value={editingComment.content}
                            onChange={(e) => setEditingComment({ ...editingComment, content: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-hall-900 border border-stone-300 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                          />
                          <div className="flex justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingComment(null)}
                              className="px-3 py-1 rounded-md bg-stone-200 dark:bg-hall-800 text-stone-700 dark:text-stone-300 text-[11px] font-semibold"
                            >
                              취소
                            </button>
                            <button
                              type="submit"
                              className="px-3 py-1 rounded-md bg-concert-500 hover:bg-concert-600 text-white text-[11px] font-bold"
                            >
                              저장
                            </button>
                          </div>
                        </form>
                      ) : (
                        <p className="text-stone-600 dark:text-stone-300 leading-relaxed">{comm.content}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Admin Edit Post Modal inside Community Tab */}
      {isAdmin && editingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setEditingPost(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white dark:bg-hall-900 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-hall-750 shadow-2xl p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-hall-800">
              <h2 className="font-serif font-bold text-lg text-stone-900 dark:text-stone-50 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-concert-500" />
                <span>게시글 수정 (관리자)</span>
              </h2>
              <button
                onClick={() => setEditingPost(null)}
                className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-hall-800 text-stone-400"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminSavePost} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 dark:text-stone-300 mb-1">
                  카테고리
                </label>
                <select
                  value={editingPost.category}
                  onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                >
                  <option value="클래식 수다">클래식 수다</option>
                  <option value="관람 후기">관람 후기</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-700 dark:text-stone-300 mb-1">
                  게시글 제목
                </label>
                <input
                  type="text"
                  required
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 dark:text-stone-300 mb-1">
                  게시글 본문
                </label>
                <textarea
                  required
                  rows={6}
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100 dark:border-hall-800">
                <button
                  type="button"
                  onClick={() => setEditingPost(null)}
                  className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-hall-800 text-stone-700 dark:text-stone-300 text-xs font-semibold"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-concert-500 hover:bg-concert-600 text-white text-xs font-bold shadow-md transition-all"
                >
                  수정 완료
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create New Post Modal */}
      {isWriteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsWriteModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white dark:bg-hall-900 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-hall-750 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-hall-800">
              <h2 className="font-serif font-black text-xl text-stone-900 dark:text-stone-50 flex items-center gap-2">
                <PenSquare className="w-5 h-5 text-concert-500" />
                <span>새 이야기 작성하기</span>
              </h2>
              <button
                onClick={() => setIsWriteModalOpen(false)}
                className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-hall-800 text-stone-500"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4">
              {/* Community Rule Notice */}
              <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-900/40 text-[11px] text-amber-900 dark:text-amber-200 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>이용 규칙 준수 안내</span>
                </span>
                <p className="leading-relaxed text-stone-600 dark:text-stone-300">
                  명예훼손·모욕 등 법적 침해, 정치적 논쟁, 불법 암표 거래 및 기타 대한민국 법률 위반 게시물은 무통보 삭제되며 해당 IP의 작성이 영구 차단될 수 있습니다.
                </p>
              </div>
              {/* Category & Rating */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                    카테고리
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                  >
                    <option value="클래식 수다">클래식 수다</option>
                    <option value="관람 후기">관람 후기</option>
                  </select>
                </div>

                {formData.category === '관람 후기' && (
                  <div>
                    <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                      별점 평가
                    </label>
                    <select
                      value={formData.rating}
                      onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                    >
                      <option value="5">★★★★★ (5점 만점 - 인생 최고의 무대)</option>
                      <option value="4">★★★★☆ (4점 - 매우 훌륭한 연주)</option>
                      <option value="3">★★★☆☆ (3점 - 무난하고 편안함)</option>
                      <option value="2">★★☆☆☆ (2점 - 다소 아쉬움)</option>
                      <option value="1">★☆☆☆☆ (1점 - 음향/진행 불만족)</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Nickname & Title */}
              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  작성자 닉네임
                </label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  제목
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 dark:text-stone-300 mb-1">
                  내용
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="공연에 대한 기대감, 좌석 시야 정보, 음향 후기 등을 자유롭게 남겨보세요..."
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100 dark:border-hall-800">
                <button
                  type="button"
                  onClick={() => setIsWriteModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-stone-100 dark:bg-hall-800 text-stone-700 dark:text-stone-300 text-xs font-semibold"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-concert-500 hover:bg-concert-600 text-white text-xs font-bold transition-all shadow-md"
                >
                  게시글 등록
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
