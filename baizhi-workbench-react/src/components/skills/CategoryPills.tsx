interface CategoryPillsProps<T extends string> {
  items: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

export default function CategoryPills<T extends string>({
  items,
  value,
  onChange,
}: CategoryPillsProps<T>) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const active = value === item;
        return (
          <button
            key={item}
            type="button"
            className={`category-pill ${active ? 'category-pill-active' : ''}`}
            onClick={() => onChange(item)}
          >
            {active && <span className="category-pill-dot" />}
            {item}
          </button>
        );
      })}
    </div>
  );
}
