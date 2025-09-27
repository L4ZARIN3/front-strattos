import React from 'react';

interface RadioButtonProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  error?: string;
}

export default function RadioButton({
  name,
  value,
  checked,
  onChange,
  label,
  description,
  icon,
}: RadioButtonProps) {
  return (
    <div className="flex items-start space-x-3">
      <div className="flex items-center h-5">
        <input
          id={`${name}-${value}`}
          name={name}
          type="radio"
          value={value}
          checked={checked}
          onChange={(e) => onChange(e.target.value)}
          className="h-4 w-4 text-blue-600 border-slate-300 focus:outline-none focus:ring-0 focus:ring-offset-0"
        />
      </div>
      <div className="flex-1">
        <label
          htmlFor={`${name}-${value}`}
          className={`block text-sm font-medium cursor-pointer ${
            checked ? 'text-blue-600' : 'text-slate-700'
          }`}
        >
          <div className="flex items-center space-x-2">
            {icon && <span className={checked ? 'text-blue-600' : 'text-slate-400'}>{icon}</span>}
            <span>{label}</span>
          </div>
          {description && (
            <p className="mt-1 text-xs text-slate-500">{description}</p>
          )}
        </label>
      </div>
    </div>
  );
}

interface RadioGroupProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{
    value: string;
    label: string;
    description?: string;
    icon?: React.ReactNode;
  }>;
  label?: string;
  error?: string;
}

export function RadioGroup({
  name,
  value,
  onChange,
  options,
  label,
  error,
}: RadioGroupProps) {
  return (
    <div className="space-y-3">
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="space-y-3">
        {options.map((option) => (
          <div
            key={option.value}
            className={`relative rounded-lg border p-4 cursor-pointer transition-colors ${
              value === option.value
                ? 'border-blue-500 bg-blue-50'
                : 'border-slate-200 hover:border-slate-300'
            }`}
            onClick={() => onChange(option.value)}
          >
            <RadioButton
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              label={option.label}
              description={option.description}
              icon={option.icon}
            />
          </div>
        ))}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}