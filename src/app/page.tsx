import { redirect } from "next/navigation";

// 루트 접속 시 대학 선택 화면으로 리다이렉트
export default function RootPage() {
  redirect("/university-select");
}
