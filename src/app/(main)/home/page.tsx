import Link from "next/link";

const todayClasses = [
  { id: 1, name: "経営学概論", time: "09:00 - 10:30", room: "A101", color: "#C9A84C" },
  { id: 2, name: "日本語表現", time: "10:40 - 12:10", room: "B203", color: "#B76E79" },
  { id: 3, name: "国際関係論", time: "13:00 - 14:30", room: "C305", color: "#E8E8E8" },
];
const urgentAssignments = [
  { id: 1, subject: "経営学概論", title: "第3回レポート", dday: "D-1" },
  { id: 2, subject: "日本語表現", title: "プレゼン資料", dday: "D-3" },
];
const recentPosts = [
  { id: 1, category: "質問", title: "前期試験の過去問ってどこで手に入る？", likes: 12, comments: 8 },
  { id: 2, category: "全体", title: "学食の新メニュー食べた人いる？めちゃうまかった", likes: 34, comments: 21 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: "#0A0A0A" }}>
      <div className="px-5 pt-14 pb-6" style={{ background: "#111111", borderBottom: "1px solid rgba(201,168,76,0.2)" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs tracking-widest" style={{ color: "#9A8F7E" }}>2026年4月7日 火曜日</p>
            <h1 className="text-xl font-light mt-2 tracking-wide" style={{ color: "#F5F0E0", fontFamily: "Georgia, serif" }}>おはようございます</h1>
            <p className="text-xs mt-1 tracking-wider" style={{ color: "#C9A84C" }}>國士舘大学</p>
          </div>
          <div className="w-11 h-11 flex items-center justify-center" style={{ border: "1px solid #C9A84C" }}>
            <span className="text-base font-medium" style={{ color: "#C9A84C" }}>A</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-5 space-y-5">
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-medium tracking-widest uppercase" style={{ color: "#C9A84C" }}>今日の授業</h2>
            <Link href="/timetable" className="text-xs tracking-wider" style={{ color: "#9A8F7E" }}>すべて →</Link>
          </div>
          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="p-4 flex items-center gap-4" style={{ background: "#161616", border: "1px solid rgba(201,168,76,0.15)" }}>
                <div className="w-0.5 self-stretch" style={{ backgroundColor: cls.color }} />
                <div className="flex-1">
                  <p className="font-medium text-sm" style={{ color: "#F5F0E0", fontFamily: "Georgia, serif" }}>{cls.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#9A8F7E" }}>{cls.time} · {cls.room}</p>
                </div>
                <span className="text-xs px-2.5 py-1" style={{ color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }}>進行中</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-medium tracking-widest uppercase" style={{ color: "#C9A84C" }}>締切が近い課題</h2>
            <Link href="/assignments" className="text-xs" style={{ color: "#9A8F7E" }}>すべて →</Link>
          </div>
          <div className="space-y-2">
            {urgentAssignments.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between" style={{ background: "#161616", border: "1px solid rgba(201,168,76,0.15)" }}>
                <div>
                  <p className="text-xs" style={{ color: "#9A8F7E" }}>{a.subject}</p>
                  <p className="font-medium text-sm mt-0.5" style={{ color: "#F5F0E0" }}>{a.title}</p>
                </div>
                <span className="text-sm font-bold px-3 py-1.5" style={{ color: "#C9A84C", border: "1px solid #C9A84C" }}>{a.dday}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-medium tracking-widest uppercase" style={{ color: "#C9A84C" }}>掲示板</h2>
            <Link href="/community" className="text-xs" style={{ color: "#9A8F7E" }}>すべて →</Link>
          </div>
          <div className="space-y-2">
            {recentPosts.map((post) => (
              <Link key={post.id} href={`/community/${post.id}`}
                className="block p-4" style={{ background: "#161616", border: "1px solid rgba(201,168,76,0.15)" }}>
                <span className="text-xs px-2 py-0.5" style={{ color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }}>{post.category}</span>
                <p className="text-sm mt-2 leading-snug" style={{ color: "#F5F0E0", fontFamily: "Georgia, serif" }}>{post.title}</p>
                <p className="text-xs mt-2" style={{ color: "#9A8F7E" }}>♥ {post.likes} · ✦ {post.comments}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: "#C9A84C" }}>学校情報</h2>
          <div className="grid grid-cols-2 gap-2">
            {["お知らせ", "学事日程", "シラバス", "ポータル"].map((label) => (
              <button key={label} className="p-4 text-left" style={{ background: "#161616", border: "1px solid rgba(201,168,76,0.15)" }}>
                <span className="text-sm" style={{ color: "#F5F0E0", fontFamily: "Georgia, serif" }}>{label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
