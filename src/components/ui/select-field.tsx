"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }
>(({ className, label, id, children, ...props }, ref) => {
  const genId = React.useId();
  const tid = id ?? genId;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={tid} className="text-xs font-medium text-zinc-600">
        {label}
      </label>
      <select
        ref={ref}
        id={tid}
        className={cn(
          "h-9 rounded-md border border-zinc-300 bg-white px-2 text-sm text-zinc-900 shadow-sm",
          "focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </div>
  );
});
Select.displayName = "Select";

export { Select };
