"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  {
    label: "ホーム",
    href: "/home",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z"
          fill={active ? "#3182F6" : "none"}
          stroke={active ? "#3182F6" : "#8B95A1"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "時間割",
    href: "/timetable",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect
          x="3" y="4" width="18" height="17" rx="2"
          stroke={active ? "#3182F6" : "#8B95A1"}
          strokeWidth="1.8"
        />
        <path d="M3 9H21" stroke={active ? "#3182F6" : "#8B95A1"} strokeWidth="1.8" />
        <path d="M8 2V6" stroke={active ? "#3182F6" : "#8B95A1"} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16 2V6" stroke={active ? "#3182F6" : "#8B95A1"} strokeWidth="1.8" strokeLinecap="round" />
        <rect x="7" y="13" width="3" height="3" rx="0.5" fill={active ? "#3182F6" : "#8B95A1"} />
        <rect x="13" y="13" width="3" height="3" rx="0.5" fill={active ? "#3182F6" : "#8B95A1"} />
      </svg>
    ),
  },
  {
    label: "課題",
    href: "/assignments",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15"
          stroke={active ? "#3182F6" : "#8B95A1"}
          strokeWidth="1.8"
        />
        <rect x="9" y="3" width="6" height="4" rx="1" stroke={active ? "#3182F6" : "#8B95A1"} strokeWidth="1.8" />
        <path d="M9 12L11 14L15 10" stroke={active ? "#3182F6" : "#8B95A1"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "掲示板",
    href: "/community",
    icon: (active: boolean) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
          fill={active ? "#EBF3FE" : "none"}
          stroke={active ? "#3182F6" : "#8B95A1"}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-white border-t border-[#E5E8EB] z-50">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map((tab) => {
          const active = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="flex flex-col items-center gap-1 flex-1 py-2"
            >
              {tab.icon(active)}
              <span
                className="text-[10px] font-medium"
                style={{ color: active ? "#3182F6" : "#8B95A1" }}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
