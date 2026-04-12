"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, Crown } from "lucide-react";

import {
  STUDIO_PHASES,
  STUDIO_TOTAL_ROUTES,
  getStudioRouteMeta,
} from "@/lib/studio-routes";
import { cn } from "@/lib/utils";

type StudioAppShellProps = {
  children: ReactNode;
};

export function StudioAppShell({ children }: StudioAppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const routeMeta = getStudioRouteMeta(pathname);
  const currentPhaseIndex = STUDIO_PHASES.findIndex(
    (phase) => phase.id === routeMeta.phase
  );
  const isEntryPage = pathname === "/studio/entry";

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,#FFDDEA_0%,transparent_72%)] blur-2xl" />
      <div className="pointer-events-none absolute -right-16 top-12 h-64 w-64 rounded-full bg-[radial-gradient(circle,#FFEAD6_0%,transparent_72%)] blur-2xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-[radial-gradient(circle,#FFC9DE_0%,transparent_72%)] blur-2xl" />

      <header className="sticky top-0 z-20 border-b border-[rgba(236,192,209,0.75)] bg-[rgba(255,247,250,0.92)] backdrop-blur-md">
        {isEntryPage ? (
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => {
                if (window.history.length > 1) {
                  router.back();
                  return;
                }
                router.push("/");
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(215,193,195,0.9)] bg-[#fff7fa] px-4 py-2 text-sm font-semibold text-[#7b6671] transition-colors hover:bg-white"
            >
              <ArrowLeft className="size-4" />
              Quay lại
            </button>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-2xl font-bold text-[#4f3d40]">
                <Crown className="size-5 text-[#8a4853]" />
                DollFit
              </span>
              <span className="rounded-full bg-[#f5d2d9] px-3 py-1 text-xs font-semibold text-[#7a4450]">
                DollFit Mùa 1
              </span>
            </div>

            
          </div>
        ) : (
          <>
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <Link href="/" className="flex items-center gap-2">
                <span className="font-heading text-2xl text-[#5B4B52]">DollFit</span>
                <span className="rounded-full bg-[#FFDDEA] px-3 py-1 text-xs font-semibold text-[#5B4B52]">
                  Mùa 1 thử nghiệm
                </span>
              </Link>

              <div className="min-w-[240px] text-center">
                <p className="text-sm font-semibold text-[#5B4B52]">{routeMeta.title}</p>
                <p className="text-xs text-[#7b6671]">{routeMeta.subtitle}</p>
              </div>

              
            </div>

            <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
              <div className="mb-2 flex items-center justify-between text-xs text-[#7b6671]">
                <span>
                  Bước {routeMeta.order}/{STUDIO_TOTAL_ROUTES}
                </span>
                <span>Luồng rút gọn: 5 giai đoạn</span>
              </div>
              <ol className="grid gap-2 sm:grid-cols-5">
                {STUDIO_PHASES.map((phase, index) => {
                  const status =
                    index < currentPhaseIndex
                      ? "done"
                      : index === currentPhaseIndex
                        ? "active"
                        : "upcoming";
                  return (
                    <li
                      key={phase.id}
                      className={cn(
                        "rounded-2xl border px-3 py-2",
                        status === "done" &&
                          "border-transparent bg-[#F7BFD2] text-[#5B4B52]",
                        status === "active" &&
                          "border-[#df9db8] bg-[#FFF7FA] text-[#5B4B52] shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)]",
                        status === "upcoming" &&
                          "border-[rgba(236,192,209,0.75)] bg-white/80 text-[#8a7480]"
                      )}
                    >
                      <p className="text-xs font-semibold">{phase.label}</p>
                      <p className="mt-1 text-[11px] leading-4">{phase.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </>
        )}
      </header>

      <main
        className={cn(
          "mx-auto w-full px-4 py-8 sm:px-6 sm:py-10",
          isEntryPage ? "max-w-7xl lg:px-8" : "max-w-6xl"
        )}
      >
        {children}
      </main>

      <footer className="border-t border-[rgba(236,192,209,0.75)] bg-[rgba(255,247,250,0.85)]">
        {isEntryPage ? (
          <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-3 text-xs text-[#8f7580] sm:px-6">
            Chọn một lựa chọn để bắt đầu, bạn có thể quay lại bất cứ lúc nào.
          </div>
        ) : (
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-[#7b6671] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>DollFit Mùa 1 thử nghiệm</p>
            <div className="flex items-center gap-4">
              <span>Giới thiệu</span>
              <span>Bảo mật</span>
              <span>Liên hệ</span>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}
