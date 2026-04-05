"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Link2,
  LogOut,
  Search,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const findingsChildren = [
  { label: "VCS", href: "/dashboard/findings/vcs" },
  { label: "Cloud IAM", href: "/dashboard/findings/vcs" },
  { label: "Cloud storage", href: "/dashboard/findings/vcs" },
  { label: "Chat applications", href: "/dashboard/findings/vcs" },
  { label: "Directory services", href: "/dashboard/findings/vcs" },
  { label: "DevOps tools", href: "/dashboard/findings/vcs" },
  { label: "Container registries", href: "/dashboard/findings/vcs" },
  { label: "Other SaaS apps", href: "/dashboard/findings/vcs" },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [findingsOpen, setFindingsOpen] = useState(
    () => pathname?.startsWith("/dashboard/findings") ?? false
  );
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isDash = pathname === "/dashboard";
  const isFindings = pathname?.startsWith("/dashboard/findings");
  const compact = isFindings;
  const mainOffsetClass = compact ? "lg:pl-[72px]" : "lg:pl-[248px]";

  const headerRight = (
    <>
      <button
        type="button"
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
        aria-label="Search"
      >
        <Search className="h-5 w-5" />
      </button>
      <button
        type="button"
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
        aria-label="Settings"
      >
        <Image src="/settings.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
      </button>
      <button
        type="button"
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
        aria-label="Notifications"
      >
        <Image src="/check-circle.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
      </button>
      <div className="relative ml-2">
        <button
          type="button"
          onClick={() => setUserMenuOpen((v) => !v)}
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white py-1.5 pl-3 pr-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
        >
          {user?.name ?? "User"}
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </button>
        {userMenuOpen ? (
          <>
            <button
              type="button"
              className="fixed inset-0 z-10 cursor-default bg-transparent"
              aria-label="Close menu"
              onClick={() => setUserMenuOpen(false)}
            />
            <div className="absolute right-0 z-20 mt-1 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
              <div className="border-b border-gray-100 px-3 py-2 text-xs text-gray-500">
                {user?.email}
              </div>
              <button
                type="button"
                className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  setUserMenuOpen(false);
                  logout();
                }}
              >
                Sign out
              </button>
            </div>
          </>
        ) : null}
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#f9fafb]">
      {compact ? (
        <>
          <aside className="fixed left-0 top-0 z-30 hidden h-16 w-[72px] items-center justify-center border-r border-b border-gray-200 bg-white lg:flex">
            <Image
              src="/Group 1244832110.png"
              alt="StackGuard"
              width={32}
              height={32}
              className="h-9 w-9"
            />
          </aside>

          <aside className="fixed left-0 top-16 z-30 hidden h-12 w-[72px] items-center justify-center border-r border-b border-gray-200 bg-white lg:flex">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white"
              aria-label="Toggle findings layout"
            >
              <Image
                src="/Frame 2147224787.png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
                aria-hidden
              />
            </button>
          </aside>

          <aside className="fixed left-0 top-28 z-30 hidden h-[calc(100vh-7rem)] w-[72px] flex-col border-r border-gray-200 bg-white py-4 lg:flex">
          <nav className="flex flex-1 flex-col items-center gap-1 px-2">
            <Link
              href="/dashboard"
              title="Dashboard"
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                isDash ? "bg-gray-100 text-[#6d28d9]" : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Image src="/grid.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
            </Link>
            <Link
              href="/dashboard"
              title="Overview"
              className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-50"
            >
              <Image src="/bar-chart-2.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
            </Link>
            <button
              type="button"
              title="Filters"
              className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-50"
            >
              <Image src="/sliders.png" alt="" width={18} height={18} className="h-[18px] w-[18px]" aria-hidden />
            </button>
            <Link
              href="/dashboard/findings/vcs"
              title="Findings"
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                isFindings
                  ? "bg-gray-100 text-[#6d28d9]"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Image src="/clipboard.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
            </Link>
          </nav>
          <div className="flex flex-col items-center gap-1 border-t border-gray-100 px-2 pt-3">
            <button
              type="button"
              title="Integrations"
              className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-50"
            >
              <Image src="/link.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              title="Logout"
              onClick={() => logout()}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-50"
            >
              <Image src="/log-out.png" alt="" width={24} height={24} className="h-5 w-5" aria-hidden />
            </button>
          </div>
          </aside>
        </>
      ) : (
        <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[248px] flex-col border-r border-gray-200 bg-white lg:flex">
          <div className="flex h-16 items-center gap-2 border-b border-gray-100 px-5">
            <Image
              src="/Group 1244832110.png"
              alt="StackGuard"
              width={32}
              height={32}
              className="h-9 w-9"
            />
            <span className="text-sm font-semibold text-gray-900">StackGuard</span>
          </div>

          <div className="flex h-12 items-center border-b border-gray-100 px-5">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white"
              aria-label="Toggle dashboard layout"
            >
              <Image
                src="/Frame 2147224787 (1).png"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
                aria-hidden
              />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <Link
              href="/dashboard"
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isDash
                  ? "border-l-[3px] border-[#6d28d9] bg-gray-100 text-gray-900"
                  : "border-l-[3px] border-transparent text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Image src="/grid.png" alt="" width={24} height={24} className="h-5 w-5 shrink-0" aria-hidden />
              Dashboard
            </Link>

            <div className="mt-1">
              <button
                type="button"
                onClick={() => setFindingsOpen((o) => !o)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  isFindings && !isDash
                    ? "bg-gray-50 text-gray-900"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Image src="/clipboard.png" alt="" width={24} height={24} className="h-5 w-5 shrink-0" aria-hidden />
                  Findings
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-gray-400 transition ${
                    findingsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {findingsOpen ? (
                <ul className="mt-1 space-y-0.5 border-l border-gray-200 pl-4 ml-5">
                  {findingsChildren.map((c) => (
                    <li key={c.label}>
                      <Link
                        href={c.href}
                        className={`block rounded-md py-2 pl-3 text-[13px] ${
                          pathname === c.href && c.label === "VCS"
                            ? "font-medium text-[#6d28d9]"
                            : "text-gray-500 hover:text-gray-800"
                        }`}
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <Link
              href="#"
              className="mt-1 flex items-center gap-3 rounded-lg border-l-[3px] border-transparent px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              onClick={(e) => e.preventDefault()}
            >
              <Image src="/sliders.png" alt="" width={18} height={18} className="h-[18px] w-[18px] shrink-0" aria-hidden />
              Manage scans
            </Link>
          </nav>

          <div className="border-t border-gray-100 p-3">
            <Link
              href="#"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
              onClick={(e) => e.preventDefault()}
            >
              <Link2 className="h-5 w-5 shrink-0 text-gray-500" />
              Integrations
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              <LogOut className="h-5 w-5 shrink-0 text-gray-500" />
              Logout
            </button>
          </div>
        </aside>
      )}

      <div
        className={`flex min-h-screen min-w-0 flex-1 flex-col overflow-x-hidden ${mainOffsetClass}`}
      >
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-gray-200 bg-white px-4 sm:px-6">
          <div className="flex w-full items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 lg:hidden">
              <Image
                src="/Group 1244832110.png"
                alt="StackGuard"
                width={28}
                height={28}
                className="h-8 w-8 shrink-0"
              />
              <span className="truncate text-sm font-semibold text-gray-900">
                StackGuard
              </span>
            </div>
            <div className="ml-auto flex min-w-0 items-center gap-1 sm:gap-2">
              {headerRight}
            </div>
          </div>
        </header>

        <div className="border-b border-gray-200 bg-white px-4 py-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto pb-1 text-sm">
            <Link
              href="/dashboard"
              className={`whitespace-nowrap rounded-lg border px-3 py-2 font-medium ${
                isDash
                  ? "border-[#6d28d9]/20 bg-violet-50 text-[#6d28d9]"
                  : "border-gray-200 bg-white text-gray-600"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/findings/vcs"
              className={`whitespace-nowrap rounded-lg border px-3 py-2 font-medium ${
                isFindings
                  ? "border-[#6d28d9]/20 bg-violet-50 text-[#6d28d9]"
                  : "border-gray-200 bg-white text-gray-600"
              }`}
            >
              Findings
            </Link>
            <button
              type="button"
              className="whitespace-nowrap rounded-lg border border-gray-200 bg-white px-3 py-2 font-medium text-gray-600"
            >
              Manage scans
            </button>
          </div>
        </div>

        {compact ? (
          <div className="flex h-12 items-center border-b border-gray-200 bg-white">
            <div className="hidden w-[72px] border-r border-gray-200 lg:block" />
            <div className="flex flex-1 items-center px-4 text-sm text-gray-500 sm:px-6 lg:px-8">
              <Link href="/dashboard" className="hover:text-[#6d28d9]">
                Dashboard
              </Link>
              <ChevronDown className="-rotate-90 h-4 w-4 text-gray-400" />
              <span className="text-gray-700">Findings for VCS</span>
            </div>
          </div>
        ) : null}

        <main className="min-w-0 flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
