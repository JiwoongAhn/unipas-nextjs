import Link from "next/link";
import { Badge } from "@/components/ui/badge";

const categories = ["全体", "質問", "フリー", "フリマ"];

// 더미 게시글 데이터
const posts = [
  {
    id: 1,
    category: "質問",
    title: "前期試験の過去問ってどこで手に入りますか？",
    preview: "図書館に行けばあるって聞いたんですが...",
    anonymous: true,
    likes: 12,
    comments: 8,
    time: "10分前",
  },
  {
    id: 2,
    category: "全体",
    title: "学食の新メニュー食べた人いる？めちゃうまかった",
    preview: "今日から始まった春の特別メニュー、カレーが最高すぎた",
    anonymous: true,
    likes: 34,
    comments: 21,
    time: "32分前",
  },
  {
    id: 3,
    category: "フリマ",
    title: "【売ります】経営学の教科書 3冊セット",
    preview: "去年使ってたやつです。書き込み少なめ、状態良好。1,500円で。",
    anonymous: false,
    author: "3年生",
    likes: 5,
    comments: 3,
    time: "1時間前",
  },
  {
    id: 4,
    category: "フリー",
    title: "サークル合宿の写真あげます！！",
    preview: "先週の軽音部の合宿、楽しすぎた〜！また行きたい",
    anonymous: false,
    author: "軽音部",
    likes: 67,
    comments: 14,
    time: "2時間前",
  },
  {
    id: 5,
    category: "質問",
    title: "田中先生の統計学ってどんな感じですか？",
    preview: "来期取ろうか迷ってます。難しいですか？",
    anonymous: true,
    likes: 8,
    comments: 12,
    time: "3時間前",
  },
  {
    id: 6,
    category: "全体",
    title: "4月の新入生歓迎イベントについて",
    preview: "新入生の皆さん、今週末のイベントぜひ来てください！",
    anonymous: false,
    author: "学生会",
    likes: 89,
    comments: 5,
    time: "5時間前",
  },
];

const categoryColor: Record<string, { bg: string; text: string }> = {
  全体: { bg: "#EBF3FE", text: "#3182F6" },
  質問: { bg: "#FFF8EC", text: "#FF8A00" },
  フリー: { bg: "#E8FAF2", text: "#05C072" },
  フリマ: { bg: "#FFF0EE", text: "#F04438" },
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-[#191F28]">掲示板</h1>
            <p className="text-xs text-[#8B95A1] mt-0.5">國士舘大学</p>
          </div>
          <Link
            href="/community/write"
            className="flex items-center gap-1.5 bg-[#3182F6] text-white text-xs font-semibold px-3 py-2 rounded-xl"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            投稿する
          </Link>
        </div>

        {/* 카테고리 탭 */}
        <div className="flex gap-1 overflow-x-auto pb-0 scrollbar-hide">
          {categories.map((cat, idx) => (
            <button
              key={cat}
              className="shrink-0 px-4 py-2 text-sm font-medium border-b-2 transition-colors"
              style={
                idx === 0
                  ? { color: "#3182F6", borderColor: "#3182F6" }
                  : { color: "#8B95A1", borderColor: "transparent" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 게시글 목록 */}
      <div className="px-4 py-3 space-y-2">
        {posts.map((post) => {
          const catStyle = categoryColor[post.category] || { bg: "#EBF3FE", text: "#3182F6" };
          return (
            <Link
              key={post.id}
              href={`/community/${post.id}`}
              className="block bg-white rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-md"
                  style={{ backgroundColor: catStyle.bg, color: catStyle.text }}
                >
                  {post.category}
                </span>
                <span className="text-xs text-[#8B95A1]">
                  {post.anonymous ? "匿名" : post.author}
                </span>
                <span className="text-xs text-[#8B95A1] ml-auto">{post.time}</span>
              </div>
              <p className="text-sm font-semibold text-[#191F28] leading-snug">
                {post.title}
              </p>
              <p className="text-xs text-[#8B95A1] mt-1 line-clamp-1">
                {post.preview}
              </p>
              <div className="flex items-center gap-3 mt-3">
                <span className="flex items-center gap-1 text-xs text-[#8B95A1]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#8B95A1" strokeWidth="1.8" />
                  </svg>
                  {post.likes}
                </span>
                <span className="flex items-center gap-1 text-xs text-[#8B95A1]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#8B95A1" strokeWidth="1.8" />
                  </svg>
                  {post.comments}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
