import { Badge } from "@/components/ui/badge";

// 더미 과제 데이터
const assignments = [
  {
    id: 1,
    subject: "経営学概論",
    title: "第3回レポート",
    deadline: "2026年4月8日",
    dday: "D-1",
    status: "pending",
    color: "#3182F6",
  },
  {
    id: 2,
    subject: "日本語表現",
    title: "プレゼン資料の提出",
    deadline: "2026年4月10日",
    dday: "D-3",
    status: "pending",
    color: "#05C072",
  },
  {
    id: 3,
    subject: "国際関係論",
    title: "リーディング課題",
    deadline: "2026年4月14日",
    dday: "D-7",
    status: "pending",
    color: "#FF8A00",
  },
  {
    id: 4,
    subject: "統計学",
    title: "演習問題 第2章",
    deadline: "2026年4月5日",
    dday: "D+2",
    status: "overdue",
    color: "#9B59B6",
  },
  {
    id: 5,
    subject: "英語コミュ",
    title: "音読練習の録音提出",
    deadline: "2026年4月1日",
    dday: "D+6",
    status: "submitted",
    color: "#F04438",
  },
];

const statusConfig = {
  pending: { label: "未提出", bg: "#FFF0EE", text: "#F04438" },
  submitted: { label: "提出済み", bg: "#E8FAF2", text: "#05C072" },
  overdue: { label: "期限超過", bg: "#F2F4F6", text: "#8B95A1" },
};

export default function AssignmentsPage() {
  const pending = assignments.filter((a) => a.status === "pending");
  const submitted = assignments.filter((a) => a.status === "submitted");
  const overdue = assignments.filter((a) => a.status === "overdue");

  return (
    <div className="min-h-screen bg-[#F2F4F6]">
      {/* 헤더 */}
      <div className="bg-white px-5 pt-14 pb-4">
        <h1 className="text-xl font-bold text-[#191F28]">課題</h1>
        <p className="text-xs text-[#8B95A1] mt-0.5">2026年度 前期</p>
      </div>

      {/* 요약 카드 */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "未提出", count: pending.length, color: "#F04438", bg: "#FFF0EE" },
            { label: "提出済み", count: submitted.length, color: "#05C072", bg: "#E8FAF2" },
            { label: "期限超過", count: overdue.length, color: "#8B95A1", bg: "#F2F4F6" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl p-3 shadow-sm text-center"
            >
              <p
                className="text-2xl font-bold"
                style={{ color: item.color }}
              >
                {item.count}
              </p>
              <p className="text-xs text-[#8B95A1] mt-1">{item.label}</p>
            </div>
          ))}
        </div>

        {/* 미제출 과제 */}
        {pending.length > 0 && (
          <section className="mb-4">
            <h2 className="text-sm font-bold text-[#191F28] mb-2 px-1">
              未提出 <span className="text-[#F04438]">({pending.length})</span>
            </h2>
            <div className="space-y-2">
              {pending.map((assignment) => (
                <div key={assignment.id} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div
                        className="w-1 self-stretch rounded-full mt-1"
                        style={{ backgroundColor: assignment.color }}
                      />
                      <div className="flex-1">
                        <p className="text-xs text-[#8B95A1]">{assignment.subject}</p>
                        <p className="text-sm font-semibold text-[#191F28] mt-0.5">
                          {assignment.title}
                        </p>
                        <p className="text-xs text-[#8B95A1] mt-1">
                          締切: {assignment.deadline}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span
                        className="text-sm font-bold px-2.5 py-1 rounded-lg"
                        style={{
                          backgroundColor:
                            assignment.dday === "D-1" ? "#FFF0EE" : "#FFF8EC",
                          color: assignment.dday === "D-1" ? "#F04438" : "#FF8A00",
                        }}
                      >
                        {assignment.dday}
                      </span>
                      <button className="text-xs text-[#3182F6] font-medium bg-[#EBF3FE] px-3 py-1 rounded-lg">
                        提出済みにする
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 제출 완료 */}
        {submitted.length > 0 && (
          <section className="mb-4">
            <h2 className="text-sm font-bold text-[#191F28] mb-2 px-1">
              提出済み <span className="text-[#05C072]">({submitted.length})</span>
            </h2>
            <div className="space-y-2">
              {submitted.map((assignment) => (
                <div key={assignment.id} className="bg-white rounded-2xl p-4 shadow-sm opacity-60">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#8B95A1]">{assignment.subject}</p>
                      <p className="text-sm font-semibold text-[#191F28] mt-0.5 line-through">
                        {assignment.title}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#05C072] bg-[#E8FAF2] px-2.5 py-1 rounded-lg">
                      提出済み ✓
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 기한 초과 */}
        {overdue.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-[#191F28] mb-2 px-1">
              期限超過 <span className="text-[#8B95A1]">({overdue.length})</span>
            </h2>
            <div className="space-y-2">
              {overdue.map((assignment) => (
                <div key={assignment.id} className="bg-white rounded-2xl p-4 shadow-sm opacity-50">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-[#8B95A1]">{assignment.subject}</p>
                      <p className="text-sm font-semibold text-[#8B95A1] mt-0.5">{assignment.title}</p>
                      <p className="text-xs text-[#8B95A1] mt-1">締切: {assignment.deadline}</p>
                    </div>
                    <span className="text-xs text-[#8B95A1] bg-[#F2F4F6] px-2.5 py-1 rounded-lg">
                      期限超過
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 과제 추가 버튼 */}
        <button className="w-full mt-4 border-2 border-dashed border-[#E5E8EB] rounded-2xl py-4 text-sm text-[#8B95A1] font-medium">
          + 課題を追加する
        </button>
      </div>
    </div>
  );
}
