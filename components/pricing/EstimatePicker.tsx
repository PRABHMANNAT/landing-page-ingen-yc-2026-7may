import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export default function EstimatePicker({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const prefix = useRef({ text: "", at: 0 });
  const [cursor, move] = useState<number | null>(null);
  const open = cursor !== null;
  const selected = options.indexOf(value);
  const [above, flip] = useState(false);
  function start() {
    const rect = root.current!.getBoundingClientRect();
    flip(
      rect.bottom + Math.min(options.length * 44 + 20, 240) > innerHeight &&
        rect.top > 300,
    );
    move(selected);
  }
  function choose(i: number) {
    onChange(options[i]);
    move(null);
  }
  useEffect(() => {
    if (!open) return;
    function dismiss(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) move(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    if (cursor !== null)
      document
        .getElementById(id + "-" + cursor)
        ?.scrollIntoView({ block: "nearest" });
  }, [cursor, id]);
  return (
    <div ref={root} className="estimate-picker" data-above={above}>
      <span id={id + "-label"}>{label}</span>
      <button
        type="button"
        role="combobox"
        aria-labelledby={id + "-label"}
        aria-controls={id}
        aria-expanded={open}
        aria-activedescendant={open ? id + "-" + cursor : undefined}
        onClick={() => (open ? move(null) : start())}
        onBlur={() => move(null)}
        onKeyDown={(e) => {
          if (e.key === "Tab") return;
          if (e.key === "Escape") {
            move(null);
            return;
          }
          if (["Enter", " "].includes(e.key)) {
            e.preventDefault();
            if (open) choose(cursor);
            else start();
            return;
          }
          if (
            !["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) &&
            !(e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey)
          )
            return;
          e.preventDefault();
          if (!open) start();
          const current = cursor ?? selected;
          if (e.key === "ArrowDown")
            move(Math.min(options.length - 1, current + 1));
          else if (e.key === "ArrowUp") move(Math.max(0, current - 1));
          else if (e.key === "Home") move(0);
          else if (e.key === "End") move(options.length - 1);
          else {
            const now = Date.now();
            const typed =
              (now - prefix.current.at < 700 ? prefix.current.text : "") +
              e.key.toLowerCase();
            prefix.current = { text: typed, at: now };
            const match = options.findIndex((item) =>
              item.toLowerCase().startsWith(typed),
            );
            if (match >= 0) move(match);
          }
        }}
      >
        {value}
        <ChevronDown size={17} aria-hidden />
      </button>
      <ul role="listbox" id={id} aria-labelledby={id + "-label"} hidden={!open}>
        {options.map((v, i) => (
          <li
            role="option"
            id={id + "-" + i}
            key={v}
            aria-selected={selected === i}
            data-active={cursor === i}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            {v}
            {selected === i && <Check size={16} aria-hidden />}
          </li>
        ))}
      </ul>
    </div>
  );
}
