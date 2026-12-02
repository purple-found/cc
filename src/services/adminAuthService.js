/**
 * adminAuthService.js
 *
 * 관리자 인증 보안 계층
 * - 클라이언트 번들에 평문 비밀번호를 저장하지 않고 솔트 SHA-256 해시만 검증
 * - 5회 연속 실패 시 5분 잠금(브루트포스 방어)
 * - 30분 TTL 기반 sessionStorage 세션 관리
 */

const ADMIN_SALT = 'classicalender-admin-v1:';
const SESSION_KEY = 'classicalender_admin_session_v1';
const LOCK_KEY = 'classicalender_admin_auth_lock_v1';
const SESSION_TTL_MS = 30 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const LOCK_DURATION_MS = 5 * 60 * 1000;

// 사전 계산된 솔트 SHA-256 해시 (평문 비밀번호 번들 미포함)
const DEFAULT_ALLOWED_HASHES = [
  '4101a5b6247a6eb84b9b804eb1ecabd8eadad75fbaa58eeb13da38bb89bfd957',
  '569dea8f1a8d3e1ab47427942037a699ca9d4f027a9a0fdb02af17cccfea566b'
];

function getAllowedHashes() {
  try {
    const envHash =
      (typeof import.meta !== 'undefined' &&
        import.meta.env &&
        import.meta.env.VITE_ADMIN_PASSWORD_HASH) ||
      '';
    if (envHash && /^[a-f0-9]{64}$/i.test(envHash.trim())) {
      return [envHash.trim().toLowerCase()];
    }
  } catch {}
  return DEFAULT_ALLOWED_HASHES;
}

export async function sha256Hex(text) {
  const input = String(text || '');
  if (typeof globalThis !== 'undefined' && globalThis.crypto && globalThis.crypto.subtle) {
    const data = new TextEncoder().encode(input);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  throw new Error('Web Crypto SubtleCrypto is required for SHA-256 verification.');
}

function timingSafeEqualHex(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function readLockState() {
  try {
    if (typeof sessionStorage === 'undefined') return { failures: 0, lockedUntil: 0 };
    const raw = sessionStorage.getItem(LOCK_KEY);
    if (!raw) return { failures: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw);
    return {
      failures: Number(parsed.failures) || 0,
      lockedUntil: Number(parsed.lockedUntil) || 0
    };
  } catch {
    return { failures: 0, lockedUntil: 0 };
  }
}

function writeLockState(state) {
  try {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem(LOCK_KEY, JSON.stringify(state));
    }
  } catch {}
}

export const adminAuthService = {
  getLockStatus() {
    const state = readLockState();
    const now = Date.now();
    if (state.lockedUntil > now) {
      return {
        locked: true,
        remainingSeconds: Math.ceil((state.lockedUntil - now) / 1000)
      };
    }
    return { locked: false, remainingSeconds: 0, failures: state.failures };
  },

  async verifyPassword(password) {
    const lock = this.getLockStatus();
    if (lock.locked) {
      return {
        ok: false,
        locked: true,
        remainingSeconds: lock.remainingSeconds,
        message: `로그인 시도가 너무 많습니다. ${lock.remainingSeconds}초 후 다시 시도하세요.`
      };
    }

    const digest = await sha256Hex(`${ADMIN_SALT}${String(password || '')}`);
    const allowed = getAllowedHashes();
    const matched = allowed.some((expected) => timingSafeEqualHex(digest, expected));

    if (matched) {
      writeLockState({ failures: 0, lockedUntil: 0 });
      this.createSession();
      return { ok: true, locked: false, remainingSeconds: 0 };
    }

    const prev = readLockState();
    const nextFailures = (prev.lockedUntil > 0 && prev.lockedUntil <= Date.now() ? 0 : prev.failures) + 1;
    if (nextFailures >= MAX_ATTEMPTS) {
      const lockedUntil = Date.now() + LOCK_DURATION_MS;
      writeLockState({ failures: nextFailures, lockedUntil });
      return {
        ok: false,
        locked: true,
        remainingSeconds: Math.ceil(LOCK_DURATION_MS / 1000),
        message: '인증 5회 연속 실패로 5분간 잠금되었습니다.'
      };
    }

    writeLockState({ failures: nextFailures, lockedUntil: 0 });
    return {
      ok: false,
      locked: false,
      remainingAttempts: MAX_ATTEMPTS - nextFailures,
      message: `올바른 관리자 인증 암호가 아닙니다. (${nextFailures}/${MAX_ATTEMPTS})`
    };
  },

  createSession() {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ authenticated: true, expiresAt: Date.now() + SESSION_TTL_MS })
        );
      }
    } catch {}
  },

  isSessionValid() {
    try {
      if (typeof sessionStorage === 'undefined') return false;
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.authenticated && Number(parsed.expiresAt) > Date.now()) {
        return true;
      }
      sessionStorage.removeItem(SESSION_KEY);
    } catch {}
    return false;
  },

  touchSession() {
    if (this.isSessionValid()) {
      this.createSession();
    }
  },

  clearSession() {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {}
  }
};
