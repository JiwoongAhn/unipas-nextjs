import Link from "next/link";

// 상단 네비게이션 바 — 로그인 버튼 포함
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-b border-[#E5E8EB] z-50">
      <div className="flex items-center justify-between px-5 h-14">
        {/* 로고 */}
        <Link href="/home" className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-[#3182F6] flex items-center justify-center">
            <span className="text-white text-xs font-black">U</span>
          </div>
          <span className="text-base font-bold text-[#191F28]">Unipas</span>
        </Link>

        {/* 우측 버튼 */}
        <div className="flex items-center gap-2">
          <Link
            href="/register"
            className="text-sm font-medium text-[#8B95A1] px-3 py-1.5"
          >
            会員登録
          </Link>
          <Link
            href="/login"
            className="text-sm font-semibold text-white bg-[#3182F6] px-4 py-1.5 rounded-xl"
          >
            ログイン
          </Link>
        </div>
      </div>
    </nav>
  );
}
