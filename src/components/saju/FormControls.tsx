import { ChevronDown } from "lucide-react";
import type { ReactNode, SelectHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  hint?: string;
  error?: string | undefined;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}

/** Label, optional hint and error message around one form control or group. */
export function Field({ label, hint, error, htmlFor, children, className }: FieldProps) {
  const LabelTag = htmlFor ? "label" : "p";
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <div>
        <LabelTag
          {...(htmlFor ? { htmlFor } : {})}
          className="block text-base font-semibold text-ink"
        >
          {label}
        </LabelTag>
        {hint ? <p className="mt-0.5 text-sm text-muted-foreground">{hint}</p> : null}
      </div>
      {children}
      {error ? (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface OptionGroupProps<T extends string> {
  label: string;
  value: T | "";
  options: readonly { value: T; label: string; sub?: string }[];
  onChange: (value: T) => void;
  columns?: string;
  disabled?: boolean;
}

/** Large tap-friendly single choice, announced as a radio group. */
export function OptionGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  columns = "grid-cols-2",
  disabled = false,
}: OptionGroupProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("grid gap-2.5", columns)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-2xl border px-3 py-2.5 text-center transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-45",
              selected
                ? "border-primary bg-primary text-primary-foreground shadow-soft"
                : "border-input bg-ivory text-foreground hover:border-gold hover:bg-gold-soft/50",
            )}
          >
            <span className="text-base font-semibold">{option.label}</span>
            {option.sub ? (
              <span className={cn("text-xs", selected ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {option.sub}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  placeholder: string;
  options: readonly { value: string; label: string }[];
}

/** Native select: opens the phone's own wheel picker, the easiest date input on mobile. */
export function SelectField({ label, placeholder, options, className, value, ...props }: SelectFieldProps) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <select
        aria-label={label}
        value={value}
        className={cn(
          "h-14 w-full cursor-pointer appearance-none rounded-2xl border border-input bg-ivory pl-4 pr-9 text-base font-medium outline-hidden transition-colors focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-ring",
          value ? "text-foreground" : "text-muted-foreground",
        )}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 size-4.5 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

interface CheckRowProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

/** Full-width checkbox row with a large hit area. */
export function CheckRow({ checked, onChange, label, description }: CheckRowProps) {
  return (
    <label
      className={cn(
        "grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border px-4 py-3.5 transition-colors",
        checked ? "border-primary bg-gold-soft/60" : "border-input bg-ivory hover:border-gold",
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-5 shrink-0 cursor-pointer accent-primary"
      />
      <span className="min-w-0">
        <span className="block text-base font-semibold text-ink">{label}</span>
        {description ? <span className="block text-sm text-muted-foreground">{description}</span> : null}
      </span>
    </label>
  );
}
