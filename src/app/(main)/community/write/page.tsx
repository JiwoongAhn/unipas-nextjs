import Link from "next/link";

const categories = ["全体", "質問", "フリー", "フリマ"];

export default function PostWritePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* 헤더 */}
      <div className="px-5 pt-14 pb-4 flex items-center justify-between border-b border-[#E5E8EB]">
        <Link
          href="/community"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F2F4F6]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#191F28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <h1 className="text-base font-bold text-[#191F28]">投稿する</h1>
        <button className="text-sm font-semibold text-[#3182F6] bg-[#EBF3FE] px-4 py-2 rounded-xl">
          投稿
        </button>
      </div>

      <div className="px-5 py-4 space-y-5">
        {/* 카테고리 선택 */}
        <div>
          <p className="text-xs font-medium text-[#8B95A1] mb-2">カテゴリー</p>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-xl text-sm font-medium border transition-colors"
                style={
                  idx === 0
                    ? {
                        backgroundColor: "#EBF3FE",
                        color: "#3182F6",
                        borderColor: "#3182F6",
                      }
                    : {
                        backgroundColor: "white",
                        color: "#8B95A1",
                        borderColor: "#E5E8EB",
                      }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 익명/실명 선택 */}
        <div>
          <p className="text-xs font-medium text-[#8B95A1] mb-2">投稿者設定</p>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#3182F6] bg-[#EBF3FE]">
              <div className="w-4 h-4 rounded-full border-2 border-[#3182F6] flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#3182F6]" />
              </div>
              <span className="text-sm font-medium text-[#3182F6]">匿名</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5E8EB]">
              <div className="w-4 h-4 rounded-full border-2 border-[#8B95A1]" />
              <span className="text-sm font-medium text-[#8B95A1]">실명</span>
            </button>
          </div>
        </div>

        {/* 제목 입력 */}
        <div>
          <div className="bg-[#F2F4F6] rounded-xl px-4 py-4">
            <span className="text-sm text-[#8B95A1]">タイトルを入力してください</span>
          </div>
        </div>

        {/* 내용 입력 */}
        <div>
          <div className="bg-[#F2F4F6] rounded-xl px-4 py-4 min-h-[200px]">
            <span className="text-sm text-[#8B95A1]">
              내용을 입력해주세요.
              <br />
              <br />
              커뮤니티 규칙을 지켜주세요:
              <br />
              · 타인을 비방하는 글은 삭제됩니다
              <br />
              · 광고성 글은 금지입니다
              <br />
              · 개인정보를 포함하지 마세요
            </span>
          </div>
        </div>

        {/* 이미지 첨부 */}
        <div>
          <p className="text-xs font-medium text-[#8B95A1] mb-2">写真を追加</p>
          <div className="flex gap-2">
            <button className="w-16 h-16 rounded-xl border-2 border-dashed border-[#E5E8EB] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="#8B95A1" strokeWidth="1.8" />
                <circle cx="8.5" cy="8.5" r="1.5" fill="#8B95A1" />
                <path d="M21 15L16 10L11 15" stroke="#8B95A1" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M3 20L8 15L11 18" stroke="#8B95A1" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <p className="text-xs text-[#8B95A1] mt-1">最大 5枚まで</p>
        </div>
      </div>
    </div>
  );
}
