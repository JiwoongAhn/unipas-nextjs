import Link from "next/link";

// 더미 게시글 상세 데이터
const post = {
  id: 1,
  category: "質問",
  title: "前期試験の過去問ってどこで手に入りますか？",
  content: `図書館に行けばあるって聞いたんですが、どのフロアにあるかわかりますか？

あと、先輩から直接もらう方法とかってありますか？特に経営学概論と国際関係論の過去問が欲しいです。

よろしくお願いします🙏`,
  anonymous: true,
  likes: 12,
  time: "2026年4月7日 10:23",
};

const comments = [
  {
    id: 1,
    author: "匿名",
    content: "図書館の3階に過去問コーナーがあります！でも最近のものは少ないかも...",
    likes: 8,
    time: "15分前",
    isAnonymous: true,
  },
  {
    id: 2,
    author: "3年生",
    content: "学生会室に行くといくつか置いてあるよ。あとゼミの先輩に頼むのが一番早いかも！",
    likes: 14,
    time: "20分前",
    isAnonymous: false,
  },
  {
    id: 3,
    author: "匿名",
    content: "経営学概論は田中先生のゼミ生に聞いてみるといいと思います",
    likes: 3,
    time: "45分前",
    isAnonymous: true,
  },
];

export default function PostDetailPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-4 flex items-center gap-3">
        <Link
          href="/community"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F2F4F6]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#191F28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <span className="text-xs font-medium px-2 py-1 rounded-md bg-[#FFF8EC] text-[#FF8A00]">
          {post.category}
        </span>
      </div>

      {/* 게시글 본문 */}
      <div className="px-4 py-3">
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-3">
          <h1 className="text-base font-bold text-[#191F28] leading-snug mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-[#F2F4F6] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8" r="4" stroke="#8B95A1" strokeWidth="1.8" />
                <path d="M4 20C4 17.2386 7.58172 15 12 15C16.4183 15 20 17.2386 20 20" stroke="#8B95A1" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium text-[#191F28]">匿名</p>
              <p className="text-xs text-[#8B95A1]">{post.time}</p>
            </div>
          </div>

          <p className="text-sm text-[#191F28] leading-relaxed whitespace-pre-line">
            {post.content}
          </p>

          {/* 좋아요 */}
          <div className="flex items-center gap-4 mt-5 pt-4 border-t border-[#F2F4F6]">
            <button className="flex items-center gap-2 text-sm text-[#8B95A1]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="#8B95A1" strokeWidth="1.8" />
              </svg>
              좋아요 {post.likes}
            </button>
            <button className="flex items-center gap-2 text-sm text-[#8B95A1]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="#8B95A1" strokeWidth="1.8" />
              </svg>
              댓글 {comments.length}
            </button>
          </div>
        </div>

        {/* 댓글 목록 */}
        <div className="space-y-2 mb-4">
          <p className="text-xs font-medium text-[#8B95A1] px-1">
            コメント {comments.length}件
          </p>
          {comments.map((comment) => (
            <div key={comment.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-[#F2F4F6] flex items-center justify-center">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="8" r="4" stroke="#8B95A1" strokeWidth="1.8" />
                    <path d="M4 20C4 17.2386 7.58172 15 12 15C16.4183 15 20 17.2386 20 20" stroke="#8B95A1" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-[#191F28]">{comment.author}</span>
                <span className="text-xs text-[#8B95A1] ml-auto">{comment.time}</span>
              </div>
              <p className="text-sm text-[#191F28] leading-relaxed pl-9">
                {comment.content}
              </p>
              <div className="flex items-center gap-1 mt-2 pl-9">
                <button className="text-xs text-[#8B95A1] flex items-center gap-1">
                  ❤️ {comment.likes}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 댓글 입력창 (하단 고정) */}
      <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-[#E5E8EB] px-4 py-3 z-40">
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-[#F2F4F6] rounded-xl px-4 py-2.5 text-sm text-[#8B95A1]">
            コメントを入力...
          </div>
          <button className="w-10 h-10 rounded-full bg-[#3182F6] flex items-center justify-center shrink-0">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22 2L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
