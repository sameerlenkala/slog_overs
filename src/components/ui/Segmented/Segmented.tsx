'use client';

interface SegItem { id: string; label: string; }

interface SegmentedProps {
  options: SegItem[];
  value: string;
  onChange: (id: string) => void;
}

export function Segmented({ options, value, onChange }: SegmentedProps) {
  return (
    <div className="segmented">
      {options.map(o => (
        <button
          key={o.id}
          className={value === o.id ? 'active' : ''}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
