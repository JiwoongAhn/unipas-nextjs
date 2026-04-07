import BottomNav from "@/components/layout/BottomNav";
import Navbar from "@/components/layout/Navbar";

// 메인 탭 레이아웃 — 상단 Navbar + 하단 탭 네비게이션 포함
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pt-14 pb-16">
      <Navbar />
      {children}
      <BottomNav />
    </div>
  );
}
