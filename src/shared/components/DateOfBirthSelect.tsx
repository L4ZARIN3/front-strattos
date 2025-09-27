import { forwardRef, ReactNode, useState, useEffect } from 'react';
import { cn } from '../utils';

interface DateOfBirthSelectProps {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  value?: string; // formato YYYY-MM-DD
  onChange?: (date: string) => void;
  className?: string;
  name?: string;
}

const DateOfBirthSelect = forwardRef<HTMLDivElement, DateOfBirthSelectProps>(
  ({ label, error, hint, icon, value, onChange, className, name }, ref) => {
    const [day, setDay] = useState('');
    const [month, setMonth] = useState('');
    const [year, setYear] = useState('');

    // Gerar arrays para os selects
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const months = [
      { value: '01', label: 'Janeiro' },
      { value: '02', label: 'Fevereiro' },
      { value: '03', label: 'Março' },
      { value: '04', label: 'Abril' },
      { value: '05', label: 'Maio' },
      { value: '06', label: 'Junho' },
      { value: '07', label: 'Julho' },
      { value: '08', label: 'Agosto' },
      { value: '09', label: 'Setembro' },
      { value: '10', label: 'Outubro' },
      { value: '11', label: 'Novembro' },
      { value: '12', label: 'Dezembro' },
    ];

    // Gerar anos (de 1900 até ano atual - 18 para garantir maioridade)
    const currentYear = new Date().getFullYear();
    const maxYear = currentYear - 18;
    const years = Array.from({ length: maxYear - 1900 + 1 }, (_, i) => maxYear - i);

    // Atualizar os valores quando o prop value mudar
    useEffect(() => {
      if (value) {
        const [yearValue, monthValue, dayValue] = value.split('-');
        setYear(yearValue || '');
        setMonth(monthValue || '');
        setDay(dayValue || '');
      }
    }, [value]);

    // Função para atualizar a data completa
    const updateDate = (newDay: string, newMonth: string, newYear: string) => {
      if (newDay && newMonth && newYear) {
        const formattedDay = newDay.padStart(2, '0');
        const formattedMonth = newMonth.padStart(2, '0');
        const dateString = `${newYear}-${formattedMonth}-${formattedDay}`;
        onChange?.(dateString);
      } else {
        onChange?.('');
      }
    };

    const handleDayChange = (newDay: string) => {
      setDay(newDay);
      updateDate(newDay, month, year);
    };

    const handleMonthChange = (newMonth: string) => {
      setMonth(newMonth);
      updateDate(day, newMonth, year);
    };

    const handleYearChange = (newYear: string) => {
      setYear(newYear);
      updateDate(day, month, newYear);
    };

    // Validar se o dia é válido para o mês/ano selecionado
    const getDaysInMonth = (month: string, year: string) => {
      if (!month || !year) return 31;
      return new Date(parseInt(year), parseInt(month), 0).getDate();
    };

    const maxDaysInSelectedMonth = getDaysInMonth(month, year);
    const validDays = days.filter(d => d <= maxDaysInSelectedMonth);

    return (
      <div className="space-y-1" ref={ref}>
        {label && (
          <label className="block text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
        
        <div className="relative">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
              <div className="text-slate-400">
                {icon}
              </div>
            </div>
          )}
          
          <div className={cn(
            'grid grid-cols-3 gap-2',
            icon && 'pl-10',
            className
          )}>
            {/* Select do Dia */}
            <select
              value={day}
              onChange={(e) => handleDayChange(e.target.value)}
              className={cn(
                'block w-full px-3 py-2 border border-slate-300 rounded-lg text-sm',
                'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
                'bg-white',
                error && 'border-red-500 focus:ring-red-500 focus:border-red-500'
              )}
            >
              <option value="">Dia</option>
              {validDays.map((d) => (
                <option key={d} value={d.toString().padStart(2, '0')}>
                  {d}
                </option>
              ))}
            </select>

            {/* Select do Mês */}
            <select
              value={month}
              onChange={(e) => handleMonthChange(e.target.value)}
              className={cn(
                'block w-full px-3 py-2 border border-slate-300 rounded-lg text-sm',
                'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
                'bg-white',
                error && 'border-red-500 focus:ring-red-500 focus:border-red-500'
              )}
            >
              <option value="">Mês</option>
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>

            {/* Select do Ano */}
            <select
              value={year}
              onChange={(e) => handleYearChange(e.target.value)}
              className={cn(
                'block w-full px-3 py-2 border border-slate-300 rounded-lg text-sm',
                'focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors',
                'disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed',
                'bg-white',
                error && 'border-red-500 focus:ring-red-500 focus:border-red-500'
              )}
            >
              <option value="">Ano</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>

        {hint && !error && (
          <p className="text-xs text-slate-500">{hint}</p>
        )}
        {error && (
          <p className="text-xs text-red-600">{error}</p>
        )}

        {/* Input hidden para compatibilidade com react-hook-form */}
        <input
          type="hidden"
          name={name}
          value={value || ''}
          onChange={() => {}} // Controlado pelos selects
        />
      </div>
    );
  }
);

DateOfBirthSelect.displayName = 'DateOfBirthSelect';

export default DateOfBirthSelect;