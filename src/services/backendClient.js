/**
 * backendClient.js
 *
 * Supabase REST(PostgREST) 연동 추상화 계층
 * - VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY 설정 시 중앙 DB 실시간 동기화
 * - 미설정 또는 오프라인 시 안전하게 로컬 저장소 모드로 자동 폴백
 */

function getSupabaseConfig() {
  try {
    const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};
    const url = String(env.VITE_SUPABASE_URL || '').trim().replace(/\/+$/, '');
    const anonKey = String(env.VITE_SUPABASE_ANON_KEY || '').trim();
    if (url && anonKey && /^https:\/\//i.test(url)) {
      return { url, anonKey };
    }
  } catch {}
  return null;
}

export function isRemoteBackendEnabled() {
  return Boolean(getSupabaseConfig());
}

async function supabaseRequest(path, { method = 'GET', body = null, prefer = 'return=representation' } = {}) {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;

  const headers = {
    apikey: cfg.anonKey,
    Authorization: `Bearer ${cfg.anonKey}`,
    'Content-Type': 'application/json'
  };
  if (prefer && method !== 'GET') {
    headers.Prefer = prefer;
  }

  const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!res.ok) {
    throw new Error(`Supabase REST error: ${res.status}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : [];
}

export const backendClient = {
  isEnabled: isRemoteBackendEnabled,

  async fetchCommunityPosts() {
    if (!isRemoteBackendEnabled()) return null;
    try {
      const posts = await supabaseRequest('community_posts?select=*,comments:community_comments(*)&order=created_at.desc&limit=200');
      if (!Array.isArray(posts)) return null;
      return posts.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        concertId: p.concert_id || null,
        concertTitle: p.concert_title || null,
        rating: p.rating || null,
        author: p.author || '클래식 메이트',
        content: p.content,
        ip: p.author_ip || '',
        createdAt: p.created_at_kst || p.created_at,
        likes: Number(p.likes) || 0,
        views: Number(p.views) || 0,
        comments: Array.isArray(p.comments)
          ? p.comments.map((c) => ({
              id: c.id,
              author: c.author || '클래식 청중',
              content: c.content,
              ip: c.author_ip || '',
              createdAt: c.created_at_kst || c.created_at
            }))
          : []
      }));
    } catch {
      return null;
    }
  },

  async createCommunityPost(post) {
    if (!isRemoteBackendEnabled()) return null;
    try {
      return await supabaseRequest('community_posts', {
        method: 'POST',
        body: {
          id: post.id,
          title: post.title,
          category: post.category,
          concert_id: post.concertId,
          concert_title: post.concertTitle,
          rating: post.rating,
          author: post.author,
          content: post.content,
          author_ip: post.ip,
          created_at_kst: post.createdAt,
          likes: 0,
          views: 1
        }
      });
    } catch {
      return null;
    }
  },

  async createCommunityComment(postId, comment) {
    if (!isRemoteBackendEnabled()) return null;
    try {
      return await supabaseRequest('community_comments', {
        method: 'POST',
        body: {
          id: comment.id,
          post_id: postId,
          author: comment.author,
          content: comment.content,
          author_ip: comment.ip,
          created_at_kst: comment.createdAt
        }
      });
    } catch {
      return null;
    }
  },

  async fetchTips() {
    if (!isRemoteBackendEnabled()) return null;
    try {
      const rows = await supabaseRequest('concert_tips?select=*&order=created_at.desc&limit=200');
      if (!Array.isArray(rows)) return null;
      return rows.map((r) => ({
        id: r.id,
        type: r.tip_type || 'tip',
        title: r.title,
        date: r.concert_date || '',
        time: r.concert_time || '19:30',
        venue: r.venue || '',
        performers: r.performers || [],
        ticketUrl: r.ticket_url || '',
        note: r.note || '',
        status: r.status || 'pending',
        createdAt: r.created_at_kst || r.created_at
      }));
    } catch {
      return null;
    }
  },

  async createTip(tip) {
    if (!isRemoteBackendEnabled()) return null;
    try {
      return await supabaseRequest('concert_tips', {
        method: 'POST',
        body: {
          id: tip.id,
          tip_type: tip.type || 'tip',
          title: tip.title,
          concert_date: tip.date,
          concert_time: tip.time,
          venue: tip.venue,
          performers: Array.isArray(tip.performers) ? tip.performers : [tip.performers].filter(Boolean),
          ticket_url: tip.ticketUrl || '',
          note: tip.note || '',
          status: tip.status || 'pending',
          created_at_kst: tip.createdAt
        }
      });
    } catch {
      return null;
    }
  }
};
