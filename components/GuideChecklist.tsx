'use client';

import { Check, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export function GuideChecklist({
  items,
  title,
}: {
  items: string[];
  title: string;
}) {
  const [checked, setChecked] = useState<string[]>([]);
  const completed = checked.length;
  const progress = (completed / items.length) * 100;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-bold">{title}</h2>
          <p role="status" className="text-muted-foreground mt-1 text-sm">
            {completed === 0
              ? `${items.length}개 항목을 순서대로 확인해 보세요.`
              : `${items.length}개 중 ${completed}개를 확인했어요.`}
          </p>
        </div>
        <button
          type="button"
          disabled={!completed}
          onClick={() => setChecked([])}
          className="text-muted-foreground hover:text-foreground focus-visible:ring-ring inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm font-medium transition-colors focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-65"
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          모두 해제
        </button>
      </div>
      <div
        aria-hidden="true"
        className="bg-muted h-1.5 overflow-hidden rounded-full"
      >
        <div
          className="bg-primary h-full rounded-full transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <ul className="bg-background overflow-hidden rounded-md border text-sm leading-relaxed">
        {items.map((item) => (
          <li key={item} className="border-b last:border-b-0">
            <label className="hover:bg-muted/40 has-[:focus-visible]:ring-ring flex min-h-14 cursor-pointer items-start gap-3 px-3 py-3 transition-colors has-[:focus-visible]:relative has-[:focus-visible]:z-10 has-[:focus-visible]:ring-2">
              <input
                type="checkbox"
                checked={checked.includes(item)}
                onChange={(event) => {
                  const selected = event.currentTarget.checked;
                  setChecked((current) =>
                    selected
                      ? [...current, item]
                      : current.filter((entry) => entry !== item),
                  );
                }}
                className="peer sr-only"
              />
              <span className="border-muted-foreground/50 peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-ring bg-background text-primary-foreground mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 peer-checked:[&>svg]:opacity-100">
                <Check
                  aria-hidden="true"
                  className="size-3.5 stroke-[3] opacity-0"
                />
              </span>
              <span className="peer-checked:text-muted-foreground [overflow-wrap:anywhere] break-keep">
                {item}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground text-xs leading-relaxed">
        체크한 내용은 이 화면에서만 유지돼요.
      </p>
    </div>
  );
}
