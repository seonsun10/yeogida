'use client';

import { useState } from 'react';

export function GuideChecklist({ items }: { items: string[] }) {
  const [checked, setChecked] = useState<string[]>([]);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b text-sm">
        <span role="status" className="font-medium tabular-nums">
          {items.length}개 중 {checked.length}개 확인
        </span>
        <button
          type="button"
          disabled={!checked.length}
          onClick={() => setChecked([])}
          className="text-primary focus-visible:ring-ring disabled:text-muted-foreground min-h-11 rounded px-2 underline-offset-4 hover:underline focus-visible:ring-2 disabled:no-underline"
        >
          모두 해제
        </button>
      </div>
      <ul className="divide-y text-sm leading-relaxed">
        {items.map((item) => (
          <li key={item}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 py-3">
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
                className="accent-primary focus-visible:ring-ring mt-0.5 size-5 shrink-0 focus-visible:ring-2 focus-visible:ring-offset-2"
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
      <p className="text-muted-foreground text-xs">
        체크한 내용은 이 화면을 벗어나면 사라져요.
      </p>
    </div>
  );
}
