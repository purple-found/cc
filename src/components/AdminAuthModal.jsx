import React, { useState, useEffect } from 'react';
import { Lock, X, KeyRound, ShieldAlert } from 'lucide-react';
import { adminAuthService } from '../services/adminAuthService.js';

export default function AdminAuthModal({ isOpen, onClose, onAuthenticate }) {
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      const lock = adminAuthService.getLockStatus();
      setErrorMessage(
        lock.locked ? `로그인 시도가 너무 많습니다. ${lock.remainingSeconds}초 후 다시 시도하세요.` : ''
      );
    }
  }, [isOpen]);

  // ESC 키 닫기 이벤트
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isVerifying) return;
    setIsVerifying(true);
    try {
      const result = await adminAuthService.verifyPassword(password);
      if (result.ok) {
        onAuthenticate();
        onClose();
      } else {
        setErrorMessage(result.message || '올바른 관리자 인증 암호가 아닙니다.');
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-white dark:bg-hall-900 rounded-3xl max-w-sm w-full border border-stone-200 dark:border-hall-750 shadow-2xl p-6 sm:p-7 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-2 border-b border-stone-100 dark:border-hall-800">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-stone-100 dark:bg-hall-800 text-stone-700 dark:text-stone-300">
              <Lock className="w-4 h-4 text-concert-500" />
            </div>
            <span className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100">
              관리자 인증
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-100 dark:hover:bg-hall-800 text-stone-500"
            aria-label="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          <div>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="password"
                required
                autoFocus
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMessage('');
                }}
                placeholder="관리자 암호 입력"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 dark:bg-hall-850 border border-stone-200 dark:border-hall-700 text-xs text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-concert-500"
              />
            </div>

            {errorMessage && (
              <p className="flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400 mt-2 font-medium">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                <span>{errorMessage}</span>
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100 dark:border-hall-800">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-hall-800 text-stone-600 dark:text-stone-300 text-xs font-semibold"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isVerifying}
              className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-black dark:bg-stone-100 dark:hover:bg-white dark:text-stone-900 text-white text-xs font-bold transition-all shadow-md disabled:opacity-60"
            >
              {isVerifying ? '확인 중...' : '확인'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
