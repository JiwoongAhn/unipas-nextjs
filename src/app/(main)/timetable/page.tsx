import Link from "next/link";

const DAYS = ["月", "火", "水", "木", "金"];
const PERIODS = [1, 2, 3, 4, 5];

// 더미 시간표 데이터 (교시, 요일)
const timetable: Record<string, { name: string; room: string; color: string }> = {
  "1-0": { name: "経営学概論", room: "A101", color: "#3182F6" },
  "1-2": { name: "日本語表現", room: "B203", color: "#05C072" },
  "2-1": { name: "国際関係論", room: "C305", color: "#FF8A00" },
  "2-4": { name: "統計学", room: "D401", color: "#9B59B6" },
  "3-0": { name: "経営学概論", room: "A101", color: "#3182F6" },
  "3-3": { name: "英語コミュ", room: "E102", color: "#F04438" },
  "4-2": { name: "マーケティング", room: "B301", color: "#05C072" },
  "5-1": { name: "卒業研究", room: "研究室", color: "#FF8A00" },
};

const PERIOD_TIMES = [
  "09:00-10:30",
  "10:40-12:10",
  "13:00-14:30",
  "14:40-16:10",
  "16:20-17:50",
];

export default function TimetablePage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#191F28]">時間割</h1>
            <p className="text-xs text-[#8B95A1] mt-0.5">2026年度 前期</p>
          </div>
          <Link
            href="/timetable/add"
            className="w-10 h-10 rounded-full bg-[#3182F6] flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* 시간표 그리드 */}
      <div className="px-3 py-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {/* 요일 헤더 */}
          <div className="grid grid-cols-6 border-b border-[#E5E8EB]">
            <div className="py-3 text-center" />
            {DAYS.map((day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-semibold text-[#8B95A1]"
              >
                {day}
              </div>
            ))}
          </div>

          {/* 교시별 행 */}
          {PERIODS.map((period) => (
            <div
              key={period}
              className="grid grid-cols-6 border-b border-[#F2F4F6] last:border-0"
              style={{ minHeight: 72 }}
            >
              {/* 교시 번호 + 시간 */}
              <div className="flex flex-col items-center justify-center py-2 px-1 border-r border-[#F2F4F6]">
                <span className="text-xs font-bold text-[#3182F6]">{period}</span>
                <span className="text-[9px] text-[#8B95A1] text-center leading-tight mt-0.5">
                  {PERIOD_TIMES[period - 1].split("-").join("\n")}
                </span>
              </div>

              {/* 요일별 셀 */}
              {DAYS.map((_, dayIdx) => {
                const key = `${period}-${dayIdx}`;
                const cell = timetable[key];
                return (
                  <div
                    key={dayIdx}
                    className="p-1 border-r border-[#F2F4F6] last:border-0"
                  >
                    {cell ? (
                      <div
                        className="h-full rounded-lg p-1.5 flex flex-col justify-center"
                        style={{ backgroundColor: cell.color + "20" }}
                      >
                        <p
                          className="text-[9px] font-bold leading-tight"
                          style={{ color: cell.color }}
                        >
                          {cell.name}
                        </p>
                        <p className="text-[8px] mt-0.5" style={{ color: cell.color + "99" }}>
                          {cell.room}
                        </p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* 등록된 수업 목록 */}
        <div className="mt-4">
          <h2 className="text-sm font-bold text-[#191F28] mb-3 px-1">
            登録済み授業
          </h2>
          <div className="space-y-2">
            {Object.entries(timetable).map(([key, cls], idx) => (
              <div key={key} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: cls.color }}
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#191F28]">{cls.name}</p>
                  <p className="text-xs text-[#8B95A1]">{cls.room}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="#8B95A1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )).filter((_, i) => i < 5)}
          </div>
        </div>
      </div>
    </div>
  );
}
