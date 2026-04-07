import Link from "next/link";

const todayClasses = [
  { id: 1, name: "経営学概論", time: "09:00 - 10:30", room: "A101", color: "#00F5FF" },
  { id: 2, name: "日本語表現", time: "10:40 - 12:10", room: "B203", color: "#FF006E" },
  { id: 3, name: "国際関係論", time: "13:00 - 14:30", room: "C305", color: "#8B00FF" },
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
    <div className="min-h-screen" style={{ background: "#050510" }}>
      <div className="px-5 pt-14 pb-6" style={{ background: "#0A0A1E", borderBottom: "1px solid rgba(0,245,255,0.15)" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs tracking-widest" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>2026.04.07_TUE</p>
            <h1 className="text-xl font-bold mt-2" style={{ color: "#00F5FF", fontFamily: "monospace", textShadow: "0 0 10px #00F5FF" }}>
              ようこそ_
            </h1>
            <p className="text-xs mt-1" style={{ color: "#FF006E", fontFamily: "monospace", textShadow: "0 0 6px #FF006E" }}>
              &gt; 國士舘大学
            </p>
          </div>
          <div className="w-11 h-11 flex items-center justify-center" style={{ border: "1px solid #00F5FF", boxShadow: "0 0 10px rgba(0,245,255,0.3)" }}>
            <span className="text-base font-bold" style={{ color: "#00F5FF", fontFamily: "monospace" }}>A</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold tracking-widest" style={{ color: "#00F5FF", fontFamily: "monospace", textShadow: "0 0 8px #00F5FF" }}>
              &gt; 今日の授業
            </h2>
            <Link href="/timetable" className="text-xs" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>[ 全て ]</Link>
          </div>
          <div className="space-y-1">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="p-4 flex items-center gap-4" style={{ background: "#0D0D20", border: `1px solid ${cls.color}33`, boxShadow: `0 0 8px ${cls.color}15` }}>
                <div className="w-0.5 self-stretch" style={{ backgroundColor: cls.color, boxShadow: `0 0 6px ${cls.color}` }} />
                <div className="flex-1">
                  <p className="font-bold text-sm" style={{ color: "#E0E0FF", fontFamily: "monospace" }}>{cls.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>{cls.time} // {cls.room}</p>
                </div>
                <span className="text-xs px-2 py-1" style={{ color: cls.color, border: `1px solid ${cls.color}`, fontFamily: "monospace", boxShadow: `0 0 6px ${cls.color}40` }}>ON</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold tracking-widest" style={{ color: "#FF006E", fontFamily: "monospace", textShadow: "0 0 8px #FF006E" }}>
              &gt; 締切ALERT
            </h2>
            <Link href="/assignments" className="text-xs" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>[ 全て ]</Link>
          </div>
          <div className="space-y-1">
            {urgentAssignments.map((a) => (
              <div key={a.id} className="p-4 flex items-center justify-between" style={{ background: "#0D0D20", border: "1px solid rgba(255,0,110,0.2)" }}>
                <div>
                  <p className="text-xs" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>{a.subject}</p>
                  <p className="font-bold text-sm mt-0.5" style={{ color: "#E0E0FF", fontFamily: "monospace" }}>{a.title}</p>
                </div>
                <span className="text-sm font-bold px-3 py-1" style={{ color: "#FF006E", border: "1px solid #FF006E", fontFamily: "monospace", textShadow: "0 0 6px #FF006E" }}>{a.dday}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold tracking-widest" style={{ color: "#00F5FF", fontFamily: "monospace", textShadow: "0 0 8px #00F5FF" }}>
              &gt; 掲示板
            </h2>
            <Link href="/community" className="text-xs" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>[ 全て ]</Link>
          </div>
          <div className="space-y-1">
            {recentPosts.map((post) => (
              <Link key={post.id} href={`/community/${post.id}`}
                className="block p-4" style={{ background: "#0D0D20", border: "1px solid rgba(0,245,255,0.1)" }}>
                <span className="text-xs px-1.5 py-0.5" style={{ color: "#00F5FF", border: "1px solid rgba(0,245,255,0.4)", fontFamily: "monospace" }}>{post.category}</span>
                <p className="text-sm mt-2 leading-snug" style={{ color: "#E0E0FF", fontFamily: "monospace" }}>{post.title}</p>
                <p className="text-xs mt-2" style={{ color: "#6B7DB3", fontFamily: "monospace" }}>♥ {post.likes} // ✦ {post.comments}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold tracking-widest mb-3" style={{ color: "#8B00FF", fontFamily: "monospace", textShadow: "0 0 8px #8B00FF" }}>
            &gt; 学校INFO
          </h2>
          <div className="grid grid-cols-2 gap-1">
            {["お知らせ", "学事日程", "シラバス", "ポータル"].map((label, i) => {
              const colors = ["#00F5FF", "#FF006E", "#8B00FF", "#00FF88"];
              return (
                <button key={label} className="p-4 text-left" style={{ background: "#0D0D20", border: `1px solid ${colors[i]}33` }}>
                  <span className="text-sm font-bold" style={{ color: colors[i], fontFamily: "monospace", textShadow: `0 0 6px ${colors[i]}` }}>{label}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
