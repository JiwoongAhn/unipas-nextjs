import Link from "next/link";

const todayClasses = [
  { id: 1, name: "経営学概論", time: "09:00 - 10:30", room: "A101", color: "#2D6A4F" },
  { id: 2, name: "日本語表現", time: "10:40 - 12:10", room: "B203", color: "#52796F" },
  { id: 3, name: "国際関係論", time: "13:00 - 14:30", room: "C305", color: "#8B6914" },
];
const urgentAssignments = [
  { id: 1, subject: "経営学概論", title: "第3回レポート", dday: "D-1", urgent: true },
  { id: 2, subject: "日本語表現", title: "プレゼン資料", dday: "D-3", urgent: false },
];
const recentPosts = [
  { id: 1, category: "質問", title: "前期試験の過去問ってどこで手に入る？", likes: 12, comments: 8 },
  { id: 2, category: "全体", title: "学食の新メニュー食べた人いる？めちゃうまかった", likes: 34, comments: 21 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F0F4EE]">
      <div className="bg-[#FEFDF7] px-5 pt-14 pb-6" style={{ borderBottom: "1px solid #C8D8C4" }}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#5A7A5A]">🌿 2026年4月7日 火曜日</p>
            <h1 className="text-xl font-semibold text-[#1A2E1A] mt-1">おはようございます</h1>
            <p className="text-sm text-[#5A7A5A]">國士舘大学</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-[#D8ECD0] flex items-center justify-center">
            <span className="text-base font-bold text-[#2D6A4F]">A</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#1A2E1A]">🌱 今日の授業</h2>
            <Link href="/timetable" className="text-xs text-[#2D6A4F] font-medium">すべて見る</Link>
          </div>
          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="bg-[#FEFDF7] rounded-2xl p-4 flex items-center gap-4" style={{ border: "1px solid #C8D8C4" }}>
                <div className="w-1.5 self-stretch rounded-full" style={{ backgroundColor: cls.color }} />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-[#1A2E1A]">{cls.name}</p>
                  <p className="text-xs text-[#5A7A5A] mt-0.5">{cls.time} · {cls.room}</p>
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-lg" style={{ backgroundColor: cls.color + "20", color: cls.color }}>進行中</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#1A2E1A]">🍂 締切が近い課題</h2>
            <Link href="/assignments" className="text-xs text-[#2D6A4F] font-medium">すべて見る</Link>
          </div>
          <div className="space-y-2">
            {urgentAssignments.map((a) => (
              <div key={a.id} className="bg-[#FEFDF7] rounded-2xl p-4 flex items-center justify-between" style={{ border: "1px solid #C8D8C4" }}>
                <div>
                  <p className="text-xs text-[#5A7A5A]">{a.subject}</p>
                  <p className="font-semibold text-sm text-[#1A2E1A] mt-0.5">{a.title}</p>
                </div>
                <span className="text-sm font-bold px-3 py-1.5 rounded-xl"
                  style={{ backgroundColor: a.urgent ? "#FFE8D6" : "#FFF5CC", color: a.urgent ? "#C1440E" : "#8B6914" }}>
                  {a.dday}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-[#1A2E1A]">🌲 掲示板</h2>
            <Link href="/community" className="text-xs text-[#2D6A4F] font-medium">すべて見る</Link>
          </div>
          <div className="space-y-2">
            {recentPosts.map((post) => (
              <Link key={post.id} href={`/community/${post.id}`}
                className="block bg-[#FEFDF7] rounded-2xl p-4" style={{ border: "1px solid #C8D8C4" }}>
                <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-[#D8ECD0] text-[#2D6A4F]">{post.category}</span>
                <p className="text-sm font-semibold text-[#1A2E1A] mt-2 leading-snug">{post.title}</p>
                <p className="text-xs text-[#5A7A5A] mt-1">❤️ {post.likes} · 💬 {post.comments}</p>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold text-[#1A2E1A] mb-3">🏫 学校情報</h2>
          <div className="grid grid-cols-2 gap-2">
            {[{ label: "お知らせ", e: "🔔" }, { label: "学事日程", e: "📅" }, { label: "シラバス", e: "📗" }, { label: "ポータル", e: "🌿" }].map((item) => (
              <button key={item.label} className="bg-[#FEFDF7] rounded-2xl p-4 flex items-center gap-3 text-left" style={{ border: "1px solid #C8D8C4" }}>
                <span className="text-xl">{item.e}</span>
                <span className="text-sm font-medium text-[#1A2E1A]">{item.label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
