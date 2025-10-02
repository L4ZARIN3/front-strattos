import React, { useCallback, useEffect, useRef, useState } from 'react';

interface CodeInputProps {
  length: number;
  value?: string;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: string;
}

export const CodeInput = React.memo<CodeInputProps>(({
  length,
  value,
  onChange,
  onComplete,
  placeholder = '_',
  className = '',
  disabled = false,
  error,
}) => {
  const [codeChars, setCodeChars] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Sincronizar com valor externo se fornecido
  useEffect(() => {
    if (value !== undefined) {
      const cleaned = value
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, length);
      const chars = cleaned.split('');
      const filled = Array.from({ length }, (_, idx) => chars[idx] ?? '');
      setCodeChars(filled);
      filled.forEach((char, idx) => {
        if (inputRefs.current[idx]) inputRefs.current[idx]!.value = char;
      });
    }
  }, [value, length]);

  const combinedCode = codeChars.join('');

  // Notificar mudanças externas
  useEffect(() => {
    onChange?.(combinedCode);
    if (combinedCode.length === length && !combinedCode.includes('')) {
      onComplete?.(combinedCode);
    }
  }, [combinedCode, length, onChange, onComplete]);

  const handleChange = useCallback((idx: number, val: string) => {
    if (disabled) return;

    const char = val.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!char) return;

    const newCode = [...codeChars];
    newCode[idx] = char;
    setCodeChars(newCode);

    // Avançar foco
    if (idx < length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  }, [codeChars, length, disabled]);

  const handleKeyDown = useCallback((idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    const key = e.key;

    // Bloquear setas
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      e.preventDefault();
      return;
    }

    // Backspace
    if (key === 'Backspace') {
      e.preventDefault();
      const newCode = [...codeChars];

      if (newCode[idx]) {
        newCode[idx] = '';
        setCodeChars(newCode);
      } else if (idx > 0) {
        inputRefs.current[idx - 1]?.focus();
        newCode[idx - 1] = '';
        setCodeChars(newCode);
      }
    }
  }, [codeChars, disabled]);

  const handlePaste = useCallback((e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;

    const pasteData = e.clipboardData.getData('text')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, length);

    const newCode = pasteData.split('').concat(Array(length).fill('')).slice(0, length);
    setCodeChars(newCode);
    newCode.forEach((char, idx) => {
      if (inputRefs.current[idx]) inputRefs.current[idx]!.value = char;
    });

    const firstEmptyIndex = newCode.findIndex((c) => c === '');
    if (firstEmptyIndex !== -1) {
      inputRefs.current[firstEmptyIndex]?.focus();
    } else {
      inputRefs.current[length - 1]?.focus();
    }
  }, [length, disabled]);

  return (
    <div className={`space-y-2 ${className}`} onPaste={handlePaste}>
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={(el) => (inputRefs.current[idx] = el)}
            value={codeChars[idx]}
            onChange={(e) => handleChange(idx, e.target.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            onFocus={(e) => e.currentTarget.select()} // seleciona todo conteúdo ao focar
            inputMode="text"
            autoComplete="one-time-code"
            maxLength={1}
            disabled={disabled}
            className={`
              w-12 h-14 sm:w-14 sm:h-16 text-2xl sm:text-3xl text-center tracking-widest
              rounded-xl border-2 bg-white outline-none transition-all
              uppercase font-semibold text-slate-900
              caret-transparent
              ${error 
                ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100' 
                : 'border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100'}
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            placeholder={placeholder}
          />
        ))}
      </div>
      {error && (
        <p className="text-sm text-red-600 text-center">{error}</p>
      )}
    </div>
  );
});

CodeInput.displayName = 'CodeInput';