import BottomNav from "@/components/layout/BottomNav";

// 메인 탭 레이아웃 — 하단 탭 네비게이션 포함
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pb-16">
      {children}
      <BottomNav />
    </div>
  );
}
