interface HeatmapProps {
  cells: number[]; // 140 values, 0–4
}

export function Heatmap({ cells }: HeatmapProps) {
  return (
    <div className="heatmap">
      {cells.map((v, i) => (
        <div key={i} className={`heatcell${v > 0 ? ` h${v}` : ''}`} title={`Activity: ${v}`} />
      ))}
    </div>
  );
}
