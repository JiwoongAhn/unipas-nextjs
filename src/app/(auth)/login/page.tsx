import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 상단 뒤로가기 헤더 */}
      <div className="flex items-center px-5 pt-14 pb-4">
        <Link
          href="/university-select"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F2F4F6]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#191F28" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <div className="flex-1 px-5">
        {/* 타이틀 */}
        <div className="mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#EBF3FE] flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-[#3182F6]">國</span>
          </div>
          <h1 className="text-2xl font-bold text-[#191F28]">
            國士舘大学
          </h1>
          <p className="text-sm text-[#8B95A1] mt-1">
            大学ポータルのアカウントでログイン
          </p>
        </div>

        {/* 로그인 폼 */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#191F28] mb-2">
              学籍番号 / ユーザーID
            </label>
            <div className="w-full bg-[#F2F4F6] rounded-xl px-4 py-4 text-sm text-[#8B95A1] border border-transparent">
              例）s123456789
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#191F28] mb-2">
              パスワード
            </label>
            <div className="w-full bg-[#F2F4F6] rounded-xl px-4 py-4 text-sm text-[#8B95A1] border border-transparent">
              ••••••••
            </div>
          </div>
        </div>

        {/* 안내 문구 */}
        <div className="mt-4 bg-[#EBF3FE] rounded-xl p-4">
          <div className="flex gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0">
              <circle cx="12" cy="12" r="9" stroke="#3182F6" strokeWidth="1.8" />
              <path d="M12 8V12" stroke="#3182F6" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="12" cy="16" r="1" fill="#3182F6" />
            </svg>
            <p className="text-xs text-[#3182F6] leading-relaxed">
              大学から発行されたポータルのID・パスワードを入力してください。
              パスワードはデバイス内のみに保存され、外部サーバーには送信されません。
            </p>
          </div>
        </div>

        {/* 로그인 버튼 */}
        <div className="mt-6">
          <Link
            href="/home"
            className="block w-full bg-[#3182F6] text-white text-center font-semibold py-4 rounded-2xl text-sm"
          >
            ログイン
          </Link>
        </div>

        {/* 포털 직접 접속 */}
        <div className="mt-4 text-center">
          <button className="text-sm text-[#8B95A1] underline underline-offset-2">
            ポータルサイトを直接開く
          </button>
        </div>
      </div>

      {/* 하단 안내 */}
      <div className="px-5 pb-10 pt-4">
        <p className="text-xs text-center text-[#8B95A1]">
          ログインすることで
          <span className="text-[#3182F6]">利用規約</span>および
          <span className="text-[#3182F6]">プライバシーポリシー</span>
          に同意したものとみなします
        </p>
      </div>
    </div>
  );
}
