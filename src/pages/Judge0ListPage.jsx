import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, CheckCircle, ChevronRight, Layers, Zap, Code2
} from "lucide-react";
import { PROBLEMS, CATEGORIES } from "./judge0Problems.js";

const DIFF_COLOR  = { Easy:"text-emerald-600 dark:text-emerald-400", Medium:"text-amber-600 dark:text-amber-400", Hard:"text-red-500 dark:text-red-400" };
const DIFF_BG     = { Easy:"bg-emerald-50 dark:bg-emerald-500/10", Medium:"bg-amber-50 dark:bg-amber-500/10", Hard:"bg-red-50 dark:bg-red-500/10" };
const CAT_ICONS   = { "Arrays":"[ ]","Strings":'"s"',"Math":"∑","Dynamic Programming":"DP","Searching":"⌕","Stacks":"⊓","Graphs":"◈","Sorting":"↕","Linked Lists":"→" };

export default function Judge0ListPage() {
  const navigate = useNavigate();
  const [search,      setSearch]      = useState("");
  const [filterDiff,  setFilterDiff]  = useState("All");
  const [filterCat,   setFilterCat]   = useState("All");
  const [solved]                      = useState(new Set());

  const filtered = PROBLEMS.filter(p =>
    (filterDiff === "All" || p.difficulty === filterDiff) &&
    (filterCat  === "All" || p.category  === filterCat)  &&
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const items = filtered.filter(p => p.category === cat);
    if (items.length) acc[cat] = items;
    return acc;
  }, {});

  const stats = [
    { label:"Total",   val:PROBLEMS.length,                                   icon:Layers, cls:"text-primary" },
    { label:"Easy",    val:PROBLEMS.filter(p=>p.difficulty==="Easy").length,   icon:Zap,    cls:"text-emerald-500" },
    { label:"Medium",  val:PROBLEMS.filter(p=>p.difficulty==="Medium").length, icon:Zap,    cls:"text-amber-500" },
    { label:"Hard",    val:PROBLEMS.filter(p=>p.difficulty==="Hard").length,   icon:Zap,    cls:"text-red-500" },
    { label:"Solved",  val:solved.size,                                        icon:CheckCircle, cls:"text-emerald-500" },
  ];

  return (
    <div className="min-h-[calc(100vh-56px)] bg-background px-6 py-6 max-w-5xl mx-auto">
      {/* ── Page header ───────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 mb-6 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Code2 className="h-4 w-4" />
            </div>
            <h1 className="text-xl font-bold text-foreground">DSA Practice</h1>
          </div>
          <p className="text-sm text-muted-foreground">Solve problems · learn algorithms · track progress</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search problems…"
            className="h-9 pl-9 pr-4 w-64 rounded-lg border border-border bg-muted/40 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {stats.map(s => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-3 flex items-center gap-3">
            <s.icon className={`h-5 w-5 shrink-0 ${s.cls}`} />
            <div>
              <p className={`text-lg font-bold leading-none ${s.cls}`}>{s.val}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filters ───────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-2">
        {["All","Easy","Medium","Hard"].map(d => (
          <button key={d} onClick={() => setFilterDiff(d)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${filterDiff===d ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"}`}>
            {d}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {["All Topics", ...CATEGORIES].map(c => (
          <button key={c} onClick={() => setFilterCat(c==="All Topics"?"All":c)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${(c==="All Topics"?filterCat==="All":filterCat===c) ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"}`}>
            {c}
          </button>
        ))}
      </div>

      {/* ── Problem groups ────────────────────────────────────── */}
      <div className="flex flex-col gap-5">
        {Object.entries(grouped).map(([cat, probs]) => (
          <div key={cat} className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 bg-muted/40 border-b border-border">
              <span className="font-mono text-sm font-bold text-primary w-6 text-center">{CAT_ICONS[cat]||"#"}</span>
              <span className="text-sm font-bold text-foreground">{cat}</span>
              <span className="ml-auto text-xs text-muted-foreground">{probs.length} problem{probs.length!==1?"s":""}</span>
            </div>

            {/* Table head */}
            <div className="grid grid-cols-[40px_1fr_110px_70px_30px] px-4 py-2 border-b border-border/50">
              {["#","Title","Difficulty","Status",""].map((h,i) => (
                <span key={i} className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{h}</span>
              ))}
            </div>

            {probs.map((p, idx) => (
              <div key={p.id} onClick={() => navigate(`/judge0/${p.id}`)}
                className={`grid grid-cols-[40px_1fr_110px_70px_30px] items-center px-4 py-3 cursor-pointer transition-colors hover:bg-muted/40 group ${idx < probs.length-1 ? "border-b border-border/30" : ""}`}>
                <span className="text-xs font-semibold text-muted-foreground">{p.id}</span>
                <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors truncate">{p.title}</span>
                <span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold ${DIFF_COLOR[p.difficulty]} ${DIFF_BG[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                </span>
                <span className="flex items-center">
                  {solved.has(p.id)
                    ? <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                    : <span className="h-2 w-2 rounded-full border-2 border-muted-foreground/40" />
                  }
                </span>
                <span className="flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            ))}
          </div>
        ))}

        {Object.keys(grouped).length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3">
            <Search className="h-8 w-8 opacity-30" />
            <p className="text-sm">No problems match your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
