"use client";

export type AppMode = "student" | "instructor";

type HeaderProps = {
  mode: AppMode;
  onModeChange: (m: AppMode) => void;
  /** When true (in a class session), toggle is visual-only / disabled per FR-003 */
  modeToggleDisabled?: boolean;
};

export function Header({
  mode,
  onModeChange,
  modeToggleDisabled = false,
}: HeaderProps) {
  return (
    <header className="flex shrink-0 items-center justify-between border-b border-[var(--oc-border)] bg-black/80 px-4 py-3 backdrop-blur-sm md:px-8">
      <span className="font-[family-name:var(--font-display)] text-lg font-bold uppercase tracking-[0.2em] text-white md:text-xl">
        Overcast
      </span>
      <div
        className={`flex rounded-md border border-[var(--oc-border)] p-0.5 ${modeToggleDisabled ? "opacity-80" : ""}`}
        role="group"
        aria-label="Role"
      >
        <button
          type="button"
          disabled={modeToggleDisabled}
          onClick={() => !modeToggleDisabled && onModeChange("student")}
          className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors md:px-4 md:text-sm ${
            mode === "student"
              ? "bg-[var(--oc-teal)] text-black"
              : "text-zinc-400 hover:text-white"
          } ${modeToggleDisabled ? "cursor-not-allowed" : ""}`}
        >
          Students
        </button>
        <button
          type="button"
          disabled={modeToggleDisabled}
          onClick={() => !modeToggleDisabled && onModeChange("instructor")}
          className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors md:px-4 md:text-sm ${
            mode === "instructor"
              ? "bg-[var(--oc-teal)] text-black"
              : "text-zinc-400 hover:text-white"
          } ${modeToggleDisabled ? "cursor-not-allowed" : ""}`}
        >
          Instructors
        </button>
      </div>
    </header>
  );
}
