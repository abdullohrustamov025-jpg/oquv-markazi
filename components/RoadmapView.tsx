import Badge from "./Badge";

export type RoadmapData = {
  goal: string;
  steps: { title: string; desc: string; percent: number }[];
  recommendedCenters?: string[];
};

export default function RoadmapView({ data }: { data: RoadmapData }) {
  return (
    <div>
      <p className="text-ink dark:text-white font-semibold text-sm mb-3">{data.goal} — yo'l xaritasi</p>
      <div className="space-y-1">
        {data.steps.map((s, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="w-6 h-6 rounded-full bg-indigo-600 dark:bg-indigo-400 flex items-center justify-center text-white dark:text-ink text-[10px] font-bold shrink-0">
                {i + 1}
              </div>
              {i < data.steps.length - 1 && <div className="w-px flex-1 bg-black/10 dark:bg-white/15 my-1" />}
            </div>
            <div className="pb-3 flex-1">
              <div className="flex items-center justify-between">
                <p className="text-ink dark:text-white text-sm font-medium">{s.title}</p>
                <span className="text-indigo-700 dark:text-indigo-300 text-xs font-semibold">{s.percent}%</span>
              </div>
              <p className="text-ink/50 dark:text-white/45 text-xs mt-0.5">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
      {data.recommendedCenters && data.recommendedCenters.length > 0 && (
        <div className="mt-1 flex flex-wrap gap-1.5 items-center">
          <span className="text-ink/40 dark:text-white/35 text-xs mr-1">Tavsiya etilgan markazlar:</span>
          {data.recommendedCenters.map((n) => (
            <Badge key={n} tone="amber">
              {n}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
