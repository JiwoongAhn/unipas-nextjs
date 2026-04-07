import Link from "next/link";

const universities = [
  "國士舘大学",
  "早稲田大学",
  "慶應義塾大学",
  "明治大学",
  "立命館大学",
  "同志社大学",
];

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#F2F4F6] flex flex-col">
      {/* 상단 헤더 */}
      <div className="bg-white px-5 pt-6 pb-4 flex items-center gap-3 border-b border-[#E5E8EB]">
        <Link
          href="/login"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F2F4F6]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#191F28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="flex items-center gap-1.5">
          <div className="w-6 h-6 rounded-md bg-[#3182F6] flex items-center justify-center">
            <span className="text-white text-[10px] font-black">U</span>
          </div>
          <span className="text-base font-bold text-[#191F28]">Unipas</span>
        </div>
      </div>

      <div className="flex-1 px-5 py-8">
        {/* 타이틀 */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#191F28]">
            はじめまして 🎉
          </h1>
          <p className="text-sm text-[#8B95A1] mt-2">
            アカウントを作成してUnipasを始めましょう
          </p>
        </div>

        {/* 진행 단계 표시 */}
        <div className="flex items-center gap-2 mb-8">
          {["大学選択", "基本情報", "認証"].map((step, idx) => (
            <div key={step} className="flex items-center gap-2 flex-1">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    backgroundColor: idx === 0 ? "#3182F6" : "#E5E8EB",
                    color: idx === 0 ? "#FFFFFF" : "#8B95A1",
                  }}
                >
                  {idx + 1}
                </div>
                <span className="text-xs font-medium" style={{ color: idx === 0 ? "#3182F6" : "#8B95A1" }}>
                  {step}
                </span>
              </div>
              {idx < 2 && <div className="flex-1 h-px bg-[#E5E8EB]" />}
            </div>
          ))}
        </div>

        {/* 폼 */}
        <div className="space-y-4">
          {/* 이름 */}
          <div>
            <label className="block text-sm font-semibold text-[#191F28] mb-2">
              お名前
            </label>
            <div className="w-full bg-white rounded-2xl px-4 py-4 text-sm text-[#8B95A1] border border-[#E5E8EB] shadow-sm">
              例）山田 太郎
            </div>
          </div>

          {/* 이메일 */}
          <div>
            <label className="block text-sm font-semibold text-[#191F28] mb-2">
              メールアドレス
            </label>
            <div className="w-full bg-white rounded-2xl px-4 py-4 text-sm text-[#8B95A1] border border-[#E5E8EB] shadow-sm">
              example@university.ac.jp
            </div>
          </div>

          {/* 비밀번호 */}
          <div>
            <label className="block text-sm font-semibold text-[#191F28] mb-2">
              パスワード
            </label>
            <div className="w-full bg-white rounded-2xl px-4 py-4 text-sm text-[#8B95A1] border border-[#E5E8EB] shadow-sm flex items-center justify-between">
              <span>8文字以上で設定してください</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="#8B95A1" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="3" stroke="#8B95A1" strokeWidth="1.8" />
              </svg>
            </div>
          </div>

          {/* 비밀번호 확인 */}
          <div>
            <label className="block text-sm font-semibold text-[#191F28] mb-2">
              パスワード確認
            </label>
            <div className="w-full bg-white rounded-2xl px-4 py-4 text-sm text-[#8B95A1] border border-[#E5E8EB] shadow-sm">
              ••••••••
            </div>
          </div>

          {/* 대학교 선택 */}
          <div>
            <label className="block text-sm font-semibold text-[#191F28] mb-2">
              大学を選択
            </label>
            <div className="w-full bg-white rounded-2xl px-4 py-4 text-sm border border-[#E5E8EB] shadow-sm flex items-center justify-between">
              <span className="text-[#8B95A1]">大学名を選んでください</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="#8B95A1" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            {/* 대학 목록 */}
            <div className="mt-2 bg-white rounded-2xl border border-[#E5E8EB] shadow-sm overflow-hidden">
              {universities.map((univ, idx) => (
                <div
                  key={univ}
                  className="flex items-center justify-between px-4 py-3 border-b border-[#F2F4F6] last:border-0"
                >
                  <span className="text-sm text-[#191F28]">{univ}</span>
                  {idx === 0 && (
                    <div className="w-5 h-5 rounded-full bg-[#3182F6] flex items-center justify-center">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12L10 17L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 약관 동의 */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border border-[#3182F6] shadow-sm">
            <div className="w-5 h-5 rounded-full bg-[#3182F6] flex items-center justify-center shrink-0">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <path d="M5 12L10 17L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-sm text-[#191F28]">全て同意する</span>
          </div>

          <div className="flex items-center gap-3 px-1">
            <div className="w-5 h-5 rounded-full border-2 border-[#E5E8EB] shrink-0" />
            <p className="text-xs text-[#8B95A1]">
              <span className="text-[#3182F6]">利用規約</span>に同意する{" "}
              <span className="text-[#F04438]">(必須)</span>
            </p>
          </div>

          <div className="flex items-center gap-3 px-1">
            <div className="w-5 h-5 rounded-full border-2 border-[#E5E8EB] shrink-0" />
            <p className="text-xs text-[#8B95A1]">
              <span className="text-[#3182F6]">プライバシーポリシー</span>に同意する{" "}
              <span className="text-[#F04438]">(必須)</span>
            </p>
          </div>

          <div className="flex items-center gap-3 px-1">
            <div className="w-5 h-5 rounded-full border-2 border-[#E5E8EB] shrink-0" />
            <p className="text-xs text-[#8B95A1]">
              マーケティング情報の受信に同意する{" "}
              <span className="text-[#8B95A1]">(任意)</span>
            </p>
          </div>
        </div>

        {/* 회원가입 버튼 */}
        <div className="mt-6">
          <Link
            href="/home"
            className="block w-full bg-[#3182F6] text-white text-center font-bold py-4 rounded-2xl text-sm shadow-sm"
          >
            会員登録する
          </Link>
        </div>

        {/* 로그인 링크 */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[#8B95A1]">
            すでにアカウントをお持ちですか？{" "}
            <Link href="/login" className="text-[#3182F6] font-semibold">
              ログイン
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
