"use client";

import * as Slider from "@radix-ui/react-slider";

export function SliderField(props: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  unit?: string;
  disabled?: boolean;
  hint?: string;
}) {
  const min = props.min ?? 0;
  const max = props.max ?? 100;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs font-medium text-zinc-600">{props.label}</span>
        <span className="font-mono text-xs text-zinc-800">
          {props.value}
          {props.unit ?? "%"}
        </span>
      </div>
      <Slider.Root
        disabled={props.disabled}
        className="relative flex h-5 w-full touch-none items-center select-none"
        value={[props.value]}
        min={min}
        max={max}
        step={1}
        onValueChange={(v) => props.onChange(v[0] ?? min)}
      >
        <Slider.Track className="relative h-1.5 grow rounded-full bg-zinc-200">
          <Slider.Range className="absolute h-full rounded-full bg-zinc-800" />
        </Slider.Track>
        <Slider.Thumb
          className="block size-4 rounded-full border border-zinc-400 bg-white shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
          aria-label={props.label}
        />
      </Slider.Root>
      {props.hint ? (
        <p className="text-[11px] leading-snug text-zinc-500">{props.hint}</p>
      ) : null}
    </div>
  );
}
