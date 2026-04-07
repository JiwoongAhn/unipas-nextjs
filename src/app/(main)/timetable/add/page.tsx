import Link from "next/link";

const DAYS = ["月曜日", "火曜日", "水曜日", "木曜日", "金曜日"];
const PERIODS = ["1限 (09:00-10:30)", "2限 (10:40-12:10)", "3限 (13:00-14:30)", "4限 (14:40-16:10)", "5限 (16:20-17:50)"];
const COLORS = ["#3182F6", "#05C072", "#FF8A00", "#F04438", "#9B59B6", "#1ABC9C"];

// 수업 검색 결과 더미 데이터
const searchResults = [
  { id: 1, name: "経営学概論", professor: "田中 教授", credits: 2 },
  { id: 2, name: "経営戦略論", professor: "佐藤 教授", credits: 2 },
  { id: 3, name: "経営情報論", professor: "鈴木 教授", credits: 2 },
];

export default function CourseAddPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-4 flex items-center gap-3">
        <Link
          href="/timetable"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F2F4F6]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#191F28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold text-[#191F28]">授業を追加</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* 수업 검색 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h2 className="text-sm font-bold text-[#191F28] mb-3">授業を検索</h2>
          <div className="flex items-center gap-3 bg-[#F2F4F6] rounded-xl px-4 py-3 mb-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="#8B95A1" strokeWidth="1.8" />
              <path d="M21 21L16.65 16.65" stroke="#8B95A1" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="text-sm text-[#8B95A1]">授業名・教授名で検索</span>
          </div>

          {/* 검색 결과 */}
          <div className="space-y-2">
            {searchResults.map((result) => (
              <div
                key={result.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#F2F4F6]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#191F28]">{result.name}</p>
                  <p className="text-xs text-[#8B95A1]">
                    {result.professor} · {result.credits}単位
                  </p>
                </div>
                <button className="text-xs font-medium text-[#3182F6] bg-[#EBF3FE] px-3 py-1.5 rounded-lg">
                  選択
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 직접 입력 */}
        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-[#191F28]">手動で入力</h2>

          <div>
            <label className="block text-xs font-medium text-[#8B95A1] mb-2">授業名</label>
            <div className="bg-[#F2F4F6] rounded-xl px-4 py-3 text-sm text-[#8B95A1]">
              例）経営学概論
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#8B95A1] mb-2">担当教員</label>
            <div className="bg-[#F2F4F6] rounded-xl px-4 py-3 text-sm text-[#8B95A1]">
              例）田中 太郎
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#8B95A1] mb-2">曜日</label>
              <div className="bg-[#F2F4F6] rounded-xl px-4 py-3 text-sm text-[#8B95A1] flex items-center justify-between">
                <span>月曜日</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="#8B95A1" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#8B95A1] mb-2">時限</label>
              <div className="bg-[#F2F4F6] rounded-xl px-4 py-3 text-sm text-[#8B95A1] flex items-center justify-between">
                <span>1限</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="#8B95A1" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#8B95A1] mb-2">教室</label>
            <div className="bg-[#F2F4F6] rounded-xl px-4 py-3 text-sm text-[#8B95A1]">
              例）A101
            </div>
          </div>

          {/* 색상 선택 */}
          <div>
            <label className="block text-xs font-medium text-[#8B95A1] mb-2">カラー</label>
            <div className="flex gap-2">
              {COLORS.map((color, idx) => (
                <div
                  key={color}
                  className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: color }}
                >
                  {idx === 0 && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12L10 17L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 추가 버튼 */}
        <Link
          href="/timetable"
          className="block w-full bg-[#3182F6] text-white text-center font-semibold py-4 rounded-2xl text-sm"
        >
          時間割に追加
        </Link>
      </div>
    </div>
  );
}
