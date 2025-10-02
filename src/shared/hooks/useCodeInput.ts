import { useState, useEffect, useRef } from 'react';

interface UseCodeInputProps {
  length: number;
  onComplete?: (code: string) => void;
  onChange?: (code: string) => void;
}

export function useCodeInput({ length, onComplete, onChange }: UseCodeInputProps) {
  const [codeChars, setCodeChars] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<Array<HTMLInputElement | null>>(Array(length).fill(null));

  const combinedCode = codeChars.join('');
  const isCodeComplete = codeChars.length === length && codeChars.every((c) => c && c.length === 1);

  useEffect(() => {
    onChange?.(combinedCode);
    if (isCodeComplete) {
      onComplete?.(combinedCode);
    }
  }, [combinedCode, isCodeComplete, onChange, onComplete]);

  useEffect(() => {
    // Focar o primeiro campo ao inicializar
    const timer = setTimeout(() => inputRefs.current[0]?.focus(), 50);
    return () => clearTimeout(timer);
  }, []);

  // Helpers
  const isValidChar = (ch: string) => /[a-zA-Z0-9]/.test(ch);
  const toUpperAlnum = (ch: string) => ch.toUpperCase();

  const focusIndex = (idx: number) => {
    if (idx >= 0 && idx < length) {
      inputRefs.current[idx]?.focus();
      inputRefs.current[idx]?.select();
    }
  };

  const handleChange = (idx: number, raw: string) => {
    const value = raw || '';
    
    // Caso o usuário cole múltiplos caracteres num único input
    if (value.length > 1) {
      handleDistributedPaste(value, idx);
      return;
    }

    if (!value) {
      // limpando
      const next = [...codeChars];
      next[idx] = '';
      setCodeChars(next);
      return;
    }

    // Se já está completo, não permitir digitação extra
    if (isCodeComplete && codeChars[idx]) {
      return;
    }

    const ch = value.slice(-1); // último char digitado
    if (!isValidChar(ch)) return;

    const upper = toUpperAlnum(ch);
    const next = [...codeChars];
    next[idx] = upper;
    setCodeChars(next);

    // avançar foco se não for o último
    if (idx < length - 1) {
      focusIndex(idx + 1);
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!codeChars[idx]) {
        // mover para anterior e apagar
        const prev = Math.max(0, idx - 1);
        const next = [...codeChars];
        next[prev] = '';
        setCodeChars(next);
        focusIndex(prev);
        e.preventDefault();
      } else {
        const next = [...codeChars];
        next[idx] = '';
        setCodeChars(next);
      }
    } else if (e.key === 'ArrowLeft') {
      focusIndex(Math.max(0, idx - 1));
      e.preventDefault();
    } else if (e.key === 'ArrowRight') {
      focusIndex(Math.min(length - 1, idx + 1));
      e.preventDefault();
    } else if (e.key === 'Home') {
      focusIndex(0);
      e.preventDefault();
    } else if (e.key === 'End') {
      focusIndex(length - 1);
      e.preventDefault();
    }
  };

  const handleDistributedPaste = (text: string, startIdx: number) => {
    const onlyAlnum = (text || '').replace(/[^a-zA-Z0-9]/g, '');
    if (!onlyAlnum) return;
    
    // Garantir índice inicial válido
    const start = Number.isFinite(startIdx) && startIdx >= 0 && startIdx < length ? startIdx : 0;
    // Limitar ao espaço restante disponível
    const chars = onlyAlnum.slice(0, length - start).toUpperCase().split('');

    const next = [...codeChars];
    for (let i = 0; i < chars.length; i++) {
      next[start + i] = chars[i] || '';
    }
    setCodeChars(next);

    // Focar próximo após o último preenchido dentro do espaço
    const lastFilled = Math.min(start + chars.length - 1, length - 1);
    if (lastFilled >= 0) {
      focusIndex(Math.min(length - 1, lastFilled + 1));
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const text = e.clipboardData.getData('text');
    if (!text) return;
    e.preventDefault();
    
    // Descobrir campo focado para iniciar distribuição a partir dele
    const active = (document.activeElement as HTMLInputElement | null);
    let idx = inputRefs.current.findIndex((el) => el === active);
    if (idx < 0) idx = 0;
    handleDistributedPaste(text, idx);
  };

  const reset = () => {
    setCodeChars(Array(length).fill(''));
    focusIndex(0);
  };

  return {
    codeChars,
    combinedCode,
    isCodeComplete,
    inputRefs,
    handleChange,
    handleKeyDown,
    handlePaste,
    reset,
  };
}