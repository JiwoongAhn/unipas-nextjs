import Link from "next/link";

const todayClasses = [
  { id: 1, name: "経営学概論", time: "09:00 - 10:30", room: "A101" },
  { id: 2, name: "日本語表現", time: "10:40 - 12:10", room: "B203" },
  { id: 3, name: "国際関係論", time: "13:00 - 14:30", room: "C305" },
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
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* 헤더 — 미니멀 */}
      <div className="bg-white px-6 pt-14 pb-6 border-b border-[#E0E0E0]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#AAAAAA] tracking-widest uppercase">2026 / 04 / 07</p>
            <h1 className="text-2xl font-light text-[#111111] mt-2 tracking-wide">
              おはようございます
            </h1>
            <p className="text-xs text-[#AAAAAA] mt-1 tracking-wider">國士舘大学</p>
          </div>
          <div className="w-10 h-10 border border-[#E0E0E0] flex items-center justify-center">
            <span className="text-sm font-light text-[#111111]">A</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* 오늘의 수업 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-medium text-[#111111] tracking-widest uppercase">今日の授業</h2>
            <Link href="/timetable" className="text-xs text-[#AAAAAA] tracking-wider">→ すべて</Link>
          </div>
          <div className="space-y-px border border-[#E0E0E0]">
            {todayClasses.map((cls, i) => (
              <div key={cls.id} className="bg-white px-4 py-3 flex items-center justify-between border-b border-[#E0E0E0] last:border-0">
                <div>
                  <p className="text-sm font-light text-[#111111]">{cls.name}</p>
                  <p className="text-xs text-[#AAAAAA] mt-0.5">{cls.time} · {cls.room}</p>
                </div>
                {i === 0 && <span className="text-xs text-[#111111] border border-[#111111] px-2 py-0.5">進行中</span>}
              </div>
            ))}
          </div>
        </section>

        {/* 마감 임박 과제 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-medium text-[#111111] tracking-widest uppercase">締切が近い課題</h2>
            <Link href="/assignments" className="text-xs text-[#AAAAAA] tracking-wider">→ すべて</Link>
          </div>
          <div className="space-y-px border border-[#E0E0E0]">
            {urgentAssignments.map((a) => (
              <div key={a.id} className="bg-white px-4 py-3 flex items-center justify-between border-b border-[#E0E0E0] last:border-0">
                <div>
                  <p className="text-xs text-[#AAAAAA]">{a.subject}</p>
                  <p className="text-sm font-light text-[#111111] mt-0.5">{a.title}</p>
                </div>
                <span className="text-xs font-medium text-[#111111]">{a.dday}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 커뮤니티 */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-medium text-[#111111] tracking-widest uppercase">掲示板</h2>
            <Link href="/community" className="text-xs text-[#AAAAAA] tracking-wider">→ すべて</Link>
          </div>
          <div className="space-y-px border border-[#E0E0E0]">
            {recentPosts.map((post) => (
              <Link key={post.id} href={`/community/${post.id}`}
                className="block bg-white px-4 py-3 border-b border-[#E0E0E0] last:border-0">
                <p className="text-xs text-[#AAAAAA] mb-1">{post.category}</p>
                <p className="text-sm font-light text-[#111111] leading-snug">{post.title}</p>
                <p className="text-xs text-[#CCCCCC] mt-2">{post.likes} likes · {post.comments} comments</p>
              </Link>
            ))}
          </div>
        </section>

        {/* 학교 정보 */}
        <section>
          <h2 className="text-xs font-medium text-[#111111] tracking-widest uppercase mb-4">学校情報</h2>
          <div className="grid grid-cols-2 gap-px border border-[#E0E0E0]">
            {["お知らせ", "学事日程", "シラバス", "ポータル"].map((label) => (
              <button key={label} className="bg-white px-4 py-4 text-left border-b border-r border-[#E0E0E0]">
                <span className="text-xs font-light text-[#111111] tracking-wide">{label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
