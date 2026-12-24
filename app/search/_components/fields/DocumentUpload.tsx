"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Upload, FileText, X } from "lucide-react";

type DocumentUploadProps = {
  name: string;
  label: string;
  hint?: string;
};

export function DocumentUpload({ name, label, hint }: DocumentUploadProps) {
  const { control, trigger, formState: { errors } } = useFormContext();
  const fieldError = errors[name] as any;
  const error: string | undefined = fieldError?.message;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const files: File[] = field.value ?? [];

        const update = (next: File[]) => {
          field.onChange(next);
          trigger(name);
        };

        return (
          <div className="flex flex-col gap-2">
            <p className="text-small font-bold text-[#050B10]">{label}</p>

            {files.map((file, i) => (
              <div key={`${file.name}-${file.size}`}>
                <div className="flex items-center gap-3 rounded-xl border border-[#EBEBEB] bg-white p-4">
                  <FileText className="size-5 shrink-0 text-primary" />
                  <p className="min-w-0 flex-1 truncate text-sm font-medium text-[#344054]">
                    {file.name}
                  </p>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => update(files.filter((_, index) => index !== i))}
                    className="cursor-pointer rounded-full p-1 text-[#667085] hover:bg-gray-100"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                {fieldError?.[i]?.message && (
                  <p className="text-small text-red-500">{fieldError[i].message}</p>
                )}
              </div>
            ))}

            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-[#DEDEDE] bg-[#FCFCFC] px-4 py-8 text-center has-focus-visible:ring-2 has-focus-visible:ring-primary/40">
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="sr-only"
                onChange={(e) => {
                  const picked = Array.from(e.target.files ?? []);
                  const fresh = picked.filter(
                    (p) => !files.some((f) => f.name === p.name && f.size === p.size),
                  );
                  if (fresh.length) update([...files, ...fresh]);
                  e.target.value = "";
                }}
              />
              <Upload className="size-7 text-[#050B10]" />
              <p className="text-sm font-semibold text-[#050B10]">
                {files.length ? "Add more files" : "Click to upload"}
              </p>
              <p className="text-[10px] text-[#98A2B3]">
                PDF, JPG, JPEG, PNG, up to 10MB each, max 5 files
              </p>
            </label>

            {error && <p className="text-small text-red-500">{error}</p>}
            {hint && !error && <p className="text-[10.5px] text-[#9F9F9F]">{hint}</p>}
          </div>
        );
      }}
    />
  );
}
