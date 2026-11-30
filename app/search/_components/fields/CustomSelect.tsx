"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Check, ChevronDown } from "lucide-react";
import { FormField, FieldShell, iconSrc } from "./FormField";

type CustomSelectProps = {
  name: string;
  options: string[];
  label?: string;
  icon?: iconSrc;
  iconTone?: "neutral" | "accent";
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
};

export function CustomSelect({
  name,
  options,
  label,
  icon,
  iconTone,
  placeholder,
  required,
  disabled,
  onValueChange,
}: CustomSelectProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const select = (value: string) => {
          field.onChange(value);
          onValueChange?.(value);
          setOpen(false);
          field.onBlur();
        };

        const onKeyDown = (e: React.KeyboardEvent) => {
          if (disabled) return;
          if (e.key === "Escape") return setOpen(false);
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!open) return setOpen(true);
            setActive((i) => Math.min(i + 1, options.length - 1));
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          }
          if (e.key === "Enter" && open && options[active]) {
            e.preventDefault();
            select(options[active]);
          }
        };

        return (
          <FormField
            label={label}
            htmlFor={name}
            required={required}
            error={fieldState.error?.message}
          >
            <div ref={wrapperRef} className="relative w-full" onKeyDown={onKeyDown}>
              <FieldShell icon={icon} iconTone={iconTone} hasError={!!fieldState.error}>
                <button
                  id={name}
                  type="button"
                  disabled={disabled}
                  aria-haspopup="listbox"
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                  className="flex min-w-0 flex-1 cursor-pointer items-center border border-[#EBEBEB] bg-transparent pl-3 pr-10 text-left text-sm outline-none disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className={field.value ? "text-black" : "text-gray-400"}>
                    {field.value || placeholder}
                  </span>
                </button>
                <ChevronDown
                  className={`pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-black transition-transform ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </FieldShell>

              {open && (
                <ul
                  role="listbox"
                  className="absolute left-0 right-0 top-full z-20 mt-2 max-h-60 overflow-auto rounded-xl border border-[#EBEBEB] bg-white p-1 shadow-lg"
                >
                  {options.length === 0 && (
                    <li className="px-3 py-2 text-sm text-gray-400">No options</li>
                  )}
                  {options.map((opt, i) => {
                    const selected = field.value === opt;
                    return (
                      <li
                        key={opt}
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => select(opt)}
                        className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm ${
                          i === active ? "bg-[#F3F4F6]" : ""
                        } ${selected ? "font-semibold text-primary" : "text-[#344054]"}`}
                      >
                        {opt}
                        {selected && <Check className="size-4" />}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </FormField>
        );
      }}
    />
  );
}