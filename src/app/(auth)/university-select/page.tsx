import Link from "next/link";

// 더미 대학 목록
const universities = [
  { id: 1, name: "國士舘大学", location: "東京都世田谷区", students: "8,500名" },
  { id: 2, name: "早稲田大学", location: "東京都新宿区", students: "52,000名" },
  { id: 3, name: "慶應義塾大学", location: "東京都港区", students: "34,000名" },
  { id: 4, name: "明治大学", location: "東京都千代田区", students: "33,000名" },
  { id: 5, name: "立命館大学", location: "京都府京都市", students: "36,000名" },
  { id: 6, name: "同志社大学", location: "京都府京都市", students: "27,000名" },
];

export default function UniversitySelectPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6] flex flex-col">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-6">
        <div className="mb-1">
          <span className="text-2xl font-bold text-[#3182F6]">ユニパス</span>
        </div>
        <h1 className="text-2xl font-bold text-[#191F28] leading-tight">
          大学を選択して
          <br />
          はじめましょう
        </h1>
        <p className="mt-2 text-sm text-[#8B95A1]">
          あなたの大学を選んでください
        </p>
      </div>

      {/* 검색창 */}
      <div className="px-5 py-4 bg-white border-b border-[#E5E8EB]">
        <div className="flex items-center gap-3 bg-[#F2F4F6] rounded-xl px-4 py-3">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#8B95A1" strokeWidth="1.8" />
            <path d="M21 21L16.65 16.65" stroke="#8B95A1" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span className="text-sm text-[#8B95A1]">大学名を検索する</span>
        </div>
      </div>

      {/* 대학 목록 */}
      <div className="flex-1 px-4 py-3 space-y-2">
        <p className="text-xs font-medium text-[#8B95A1] px-1 mb-3">
          主な大学 ({universities.length}校)
        </p>
        {universities.map((univ) => (
          <Link
            key={univ.id}
            href="/login"
            className="block bg-white rounded-2xl p-4 shadow-sm active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* 대학 아이콘 (이니셜) */}
                <div className="w-12 h-12 rounded-xl bg-[#EBF3FE] flex items-center justify-center">
                  <span className="text-lg font-bold text-[#3182F6]">
                    {univ.name[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-[#191F28] text-sm">
                    {univ.name}
                  </p>
                  <p className="text-xs text-[#8B95A1] mt-0.5">
                    {univ.location}
                  </p>
                  <p className="text-xs text-[#8B95A1]">
                    学生数 {univ.students}
                  </p>
                </div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="#8B95A1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
