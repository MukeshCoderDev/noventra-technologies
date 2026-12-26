import type { ReactNode } from 'react';

export const INPUT_BASE_CLASS =
  'w-full rounded-xl border bg-white px-4 py-2.5 text-[14.5px] text-[#0B2326] placeholder:text-[#7A7160] transition-colors focus:outline-none focus:ring-2';

export function getInputBorderClass(hasError: boolean): string {
  return hasError
    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
    : 'border-[#DDD3BD] focus:border-[#084145] focus:ring-[#084145]/15';
}

interface ContactFormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export function ContactFormField({
  id,
  label,
  required = false,
  optional = false,
  hint,
  error,
  children,
}: ContactFormFieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <label htmlFor={id} className="text-[13px] font-semibold text-[#0B2326]">
          {label}
          {required && (
            <span className="ml-1 text-[#BD7D22]" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optional && (
          <span className="text-[11.5px] font-medium text-[#625949]">Optional</span>
        )}
      </div>

      {children}

      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-[12px] text-[#625949]">
          {hint}
        </p>
      )}

      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[12.5px] font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
