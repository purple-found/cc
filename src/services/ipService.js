/**
 * ipService.js
 *
 * 커뮤니티 글 및 댓글 작성자의 세션 식별 및 IP 조회 서비스
 * - 영구 저장소(localStorage)에 개인 IP를 남기지 않고 sessionStorage만 사용
 * - 오프라인/차단 환경에서는 고정 가짜 IP 대신 세션별 익명 ID 생성
 */

const IP_SESSION_KEY = 'opus_korea_client_ip_session_v2';

export const ipService = {
  async getMyIp() {
    try {
      const cached = sessionStorage.getItem(IP_SESSION_KEY);
      if (cached && cached.trim()) {
        return cached;
      }
    } catch {
      // 스토리지 접근 예외 무시
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);

      const response = await fetch('https://api.ipify.org?format=json', {
        signal: controller.signal
      });
      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        if (data && data.ip) {
          const validIp = String(data.ip).trim();
          try {
            sessionStorage.setItem(IP_SESSION_KEY, validIp);
          } catch {}
          return validIp;
        }
      }
    } catch {
      // 네트워크 예외 시 폴백 처리
    }

    const fallbackId = this.generateLocalFallbackIp();
    try {
      sessionStorage.setItem(IP_SESSION_KEY, fallbackId);
    } catch {}
    return fallbackId;
  },

  getCurrentIpSync() {
    try {
      const cached = sessionStorage.getItem(IP_SESSION_KEY);
      if (cached) return cached;
    } catch {}
    const newId = this.generateLocalFallbackIp();
    try {
      sessionStorage.setItem(IP_SESSION_KEY, newId);
    } catch {}
    return newId;
  },

  generateLocalFallbackIp() {
    try {
      if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        const buf = new Uint8Array(4);
        crypto.getRandomValues(buf);
        return `local-${Array.from(buf).map((b) => b.toString(16).padStart(2, '0')).join('')}`;
      }
    } catch {}
    return `local-${Math.random().toString(36).slice(2, 10)}`;
  }
};
