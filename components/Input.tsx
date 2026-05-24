"use client";

import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseProps {
  label?: string;
  error?: string;
  className?: string;
}

type InputProps = BaseProps &
  InputHTMLAttributes<HTMLInputElement> & { multiline?: false };

type TextareaProps = BaseProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true; rows?: number };

type Props = InputProps | TextareaProps;

const fieldBase =
  "w-full bg-surface text-text-main text-[12px] tracking-[0.08em] font-medium px-4 py-3 border border-white/10 outline-none transition-all duration-300 ease-out placeholder:text-text-main/25 focus:border-primary-gold focus:shadow-[0_0_0_3px_rgba(243,182,31,0.12)] disabled:opacity-40";

export default function Input(props: Props) {
  const { label, error, className = "", ...rest } = props;

  const cls = `${fieldBase} ${error ? "border-red-500/60 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.10)]" : ""} ${className}`;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-[10px] font-bold tracking-[0.18em] text-text-main/50 uppercase">
          {label}
        </label>
      )}

      {"multiline" in props && props.multiline ? (
        <textarea
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          rows={(props as TextareaProps).rows ?? 4}
          className={`${cls} resize-none`}
        />
      ) : (
        <input
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
          className={cls}
        />
      )}

      {error && (
        <p className="text-[10px] tracking-[0.08em] text-red-400/80">{error}</p>
      )}
    </div>
  );
}
