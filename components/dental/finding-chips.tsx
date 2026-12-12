"use client"

import type { FindingOption } from "@/lib/oral-examination"

type FindingChipsProps = {
  options: FindingOption[]
  selected: string[]
  onToggle: (findingKey: string) => void
  disabled?: boolean
}

/** Finding picker rendered as a grid of selectable cards (matches the clinical chart). */
export default function FindingChips({ options, selected, onToggle, disabled = false }: FindingChipsProps) {
  const selectedSet = new Set(selected)
  // Child options are not chips of their own; they appear under their parent.
  const topLevel = options.filter((option) => !option.parent)

  return (
    <div className="space-y-3">
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {topLevel.map((option) => {
        const isOn = selectedSet.has(option.value)
        return (
          <button
            key={option.value}
            type="button"
            disabled={disabled}
            onClick={disabled ? undefined : () => onToggle(option.value)}
            className={`flex items-center justify-between gap-1 rounded-md border px-3 py-2 text-left text-sm transition-colors ${
              isOn
                ? "border-[var(--yellow-mid)] bg-[var(--yellow-mid)] font-medium text-white"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            } ${disabled ? "cursor-default" : "cursor-pointer"}`}
            aria-pressed={isOn}
          >
            <span className="truncate">
              <span className={isOn ? "text-white/80" : "text-[var(--yellow-mid)]"}>»</span> {option.label}
            </span>
            {isOn ? <span aria-hidden className="text-white">×</span> : null}
          </button>
        )
      })}
    </div>

    {topLevel.map((parent) => {
      const children = options.filter((option) => option.parent === parent.value)
      if (children.length === 0 || !selectedSet.has(parent.value)) return null
      return (
        <div
          key={`${parent.value}-children`}
          className="rounded-md border border-[var(--yellow-mid)] bg-[var(--yellow-lightest)] p-3"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--brand-dark)]">
            {parent.label} — choose treatment
          </p>
          <div className="flex flex-wrap gap-2">
            {children.map((child) => {
              const childOn = selectedSet.has(child.value)
              return (
                <button
                  key={child.value}
                  type="button"
                  disabled={disabled}
                  onClick={disabled ? undefined : () => onToggle(child.value)}
                  aria-pressed={childOn}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    childOn
                      ? "border-[var(--brand-dark)] bg-[var(--brand-dark)] font-medium text-white"
                      : "border-slate-300 bg-white text-slate-700 hover:bg-white/70"
                  } ${disabled ? "cursor-default" : "cursor-pointer"}`}
                >
                  {child.label}
                </button>
              )
            })}
          </div>
        </div>
      )
    })}
    </div>
  )
}
