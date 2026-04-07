import Link from "next/link";
import { Badge } from "@/components/ui/badge";

// 오늘 수업 더미 데이터
const todayClasses = [
  { id: 1, name: "経営学概論", time: "09:00 - 10:30", room: "A101", color: "#3182F6" },
  { id: 2, name: "日本語表現", time: "10:40 - 12:10", room: "B203", color: "#05C072" },
  { id: 3, name: "国際関係論", time: "13:00 - 14:30", room: "C305", color: "#FF8A00" },
];

// 마감 임박 과제 더미 데이터
const urgentAssignments = [
  { id: 1, subject: "経営学概論", title: "第3回レポート", dday: "D-1", status: "urgent" },
  { id: 2, subject: "日本語表現", title: "プレゼン資料", dday: "D-3", status: "warning" },
];

// 최신 커뮤니티 글 더미 데이터
const recentPosts = [
  { id: 1, category: "質問", title: "前期試験の過去問ってどこで手に入る？", likes: 12, comments: 8 },
  { id: 2, category: "全体", title: "学食の新メニュー食べた人いる？めちゃうまかった", likes: 34, comments: 21 },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 상단 헤더 */}
      <div className="bg-white px-5 pt-14 pb-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#8B95A1]">2026年4月7日 火曜日</p>
            <h1 className="text-xl font-bold text-[#191F28] mt-1">
              おはようございます 👋
            </h1>
            <p className="text-sm text-[#8B95A1]">國士舘大学</p>
          </div>
          {/* 프로필 아바타 */}
          <div className="w-11 h-11 rounded-full bg-[#EBF3FE] flex items-center justify-center">
            <span className="text-base font-bold text-[#3182F6]">A</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* 오늘의 수업 섹션 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#191F28]">今日の授業</h2>
            <Link href="/timetable" className="text-xs text-[#3182F6] font-medium">
              すべて見る
            </Link>
          </div>

          <div className="space-y-2">
            {todayClasses.map((cls) => (
              <div key={cls.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
                <div
                  className="w-1 self-stretch rounded-full"
                  style={{ backgroundColor: cls.color }}
                />
                <div className="flex-1">
                  <p className="font-semibold text-sm text-[#191F28]">{cls.name}</p>
                  <p className="text-xs text-[#8B95A1] mt-0.5">{cls.time} · {cls.room}</p>
                </div>
                <div
                  className="text-xs font-medium px-2.5 py-1 rounded-lg"
                  style={{ backgroundColor: cls.color + "15", color: cls.color }}
                >
                  進行中
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 마감 임박 과제 섹션 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#191F28]">
              締切が近い課題
              <span className="ml-2 text-xs font-medium text-[#F04438] bg-[#FFF0EE] px-2 py-0.5 rounded-full">
                {urgentAssignments.length}件
              </span>
            </h2>
            <Link href="/assignments" className="text-xs text-[#3182F6] font-medium">
              すべて見る
            </Link>
          </div>

          <div className="space-y-2">
            {urgentAssignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#8B95A1]">{assignment.subject}</p>
                  <p className="font-semibold text-sm text-[#191F28] mt-0.5">{assignment.title}</p>
                </div>
                <div
                  className="text-sm font-bold px-3 py-1.5 rounded-xl"
                  style={{
                    backgroundColor: assignment.status === "urgent" ? "#FFF0EE" : "#FFF8EC",
                    color: assignment.status === "urgent" ? "#F04438" : "#FF8A00",
                  }}
                >
                  {assignment.dday}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 최신 커뮤니티 섹션 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-[#191F28]">掲示板</h2>
            <Link href="/community" className="text-xs text-[#3182F6] font-medium">
              すべて見る
            </Link>
          </div>

          <div className="space-y-2">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/community/${post.id}`}
                className="block bg-white rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-start gap-2">
                  <Badge
                    variant="secondary"
                    className="text-xs shrink-0 bg-[#EBF3FE] text-[#3182F6] border-0"
                  >
                    {post.category}
                  </Badge>
                  <p className="text-sm text-[#191F28] font-medium leading-snug line-clamp-2">
                    {post.title}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-[#8B95A1] flex items-center gap-1">
                    ❤️ {post.likes}
                  </span>
                  <span className="text-xs text-[#8B95A1] flex items-center gap-1">
                    💬 {post.comments}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 학교 정보 바로가기 */}
        <section>
          <h2 className="text-base font-bold text-[#191F28] mb-3">学校情報</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "お知らせ", icon: "📢" },
              { label: "学事日程", icon: "📅" },
              { label: "シラバス", icon: "📖" },
              { label: "ポータル", icon: "🏫" },
            ].map((item) => (
              <button
                key={item.label}
                className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 text-left"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium text-[#191F28]">{item.label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
