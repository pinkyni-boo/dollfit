"use client";

import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Sparkles, UserRound } from "lucide-react";

type EntryOption = {
  title: string;
  description: string;
  href: string;
  cta: string;
  badge: string;
  summary: string;
  icon: typeof UserRound;
  tone: "dark" | "pink" | "light";
};

const ENTRY_OPTIONS: EntryOption[] = [
  {
    title: "Tạo doll của bạn",
    description:
      "Thiết lập avatar để cá nhân hóa sâu về dáng người, vibe và gu nền.",
    href: "/studio/create-doll",
    cta: "Tạo doll ngay",
    badge: "Chi tiết nhất",
    summary:
      "Hợp khi bạn muốn AI nhớ thông tin nền lâu dài trước khi tạo outfit.",
    icon: UserRound,
    tone: "dark",
  },
  {
    title: "Dùng ảnh bản thân",
    description: "Đi theo luồng photo-first để có kết quả wow nhanh nhất.",
    href: "/studio/use-photo",
    cta: "Tải ảnh và bắt đầu",
    badge: "Nhanh nhất",
    summary:
      "Hợp khi bạn muốn thử outfit trực tiếp trên ảnh thật và vào flow ngay.",
    icon: Camera,
    tone: "pink",
  },
  {
    title: "Dùng doll mẫu",
    description: "Thử demo tức thì với mẫu có sẵn rồi vào flow đầy đủ sau.",
    href: "/studio/vibe",
    cta: "Vào demo nhanh",
    badge: "Demo",
    summary: "Hợp để xem trải nghiệm nhanh trước khi setup profile cá nhân.",
    icon: Sparkles,
    tone: "light",
  },
];

function MascotVideoLoader({
  videoRef,
  onEnded,
  onError,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  onEnded: () => void;
  onError: () => void;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
        onError={onError}
        className="h-full w-full object-cover"
        poster="/3.png"
      >
        <source src="/introloading.mp4" type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(25,14,20,0.05)_0%,rgba(25,14,20,0.18)_42%,rgba(25,14,20,0.62)_100%)]" />
      <span className="heart-float absolute left-[10%] top-[56%] text-2xl text-[#f193b4]">
        {"\u2764"}
      </span>
      <span className="heart-float delay-1 absolute left-[82%] top-[39%] text-lg text-[#f3a8c1]">
        {"\u2764"}
      </span>
      <span className="heart-float delay-2 absolute left-[69%] top-[66%] text-base text-[#f7bfd2]">
        {"\u2764"}
      </span>
      <span className="heart-float delay-3 absolute left-[29%] top-[69%] text-base text-[#f6adc6]">
        {"\u2764"}
      </span>
    </div>
  );
}

function OptionCard({
  option,
  index,
  ready,
}: {
  option: EntryOption;
  index: number;
  ready: boolean;
}) {
  const baseCard =
    "group relative overflow-visible rounded-3xl border p-5 shadow-[0_20px_45px_-28px_rgba(108,68,85,0.45)] transition-all duration-500";

  const toneClasses =
    option.tone === "dark"
      ? "border-[rgba(232,195,210,0.75)] bg-[linear-gradient(150deg,#5f3848_0%,#744659_100%)] text-white"
      : option.tone === "pink"
        ? "border-[rgba(220,180,198,0.85)] bg-[linear-gradient(150deg,#93566f_0%,#be7f9c_100%)] text-white"
        : "border-[rgba(220,180,198,0.75)] bg-white text-[#2f1e24]";

  return (
    <article
      className={`${baseCard} ${toneClasses} ${
        ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: `${160 + index * 120}ms` }}
    >
      <div className="pointer-events-none absolute -top-3 left-1/2 z-20 hidden w-64 -translate-x-1/2 -translate-y-full rounded-2xl border border-[rgba(220,180,198,0.8)] bg-white/95 p-3 text-xs leading-5 text-[#5b4b52] opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 md:block">
        {option.summary}
      </div>

      <div
        className={
          option.tone === "light"
            ? "inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7e6ee] text-[#7a4b5d]"
            : "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/40 bg-white/20"
        }
      >
        <option.icon className="size-5" />
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <h3 className="text-2xl font-bold leading-tight">{option.title}</h3>
        <span
          className={
            option.tone === "light"
              ? "rounded-full bg-[#f4d9e4] px-2.5 py-1 text-[11px] font-semibold text-[#5d3344]"
              : "rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7a4b5d]"
          }
        >
          {option.badge}
        </span>
      </div>

      <p
        className={
          option.tone === "light"
            ? "mt-2 text-sm text-[#6f5963]"
            : "mt-2 text-sm text-white/90"
        }
      >
        {option.description}
      </p>

      <div className="mt-3 rounded-xl bg-white/20 p-3 text-xs leading-5 md:hidden">
        {option.summary}
      </div>

      <Link
        href={option.href}
        className={
          option.tone === "light"
            ? "mt-4 inline-flex items-center gap-2 rounded-full bg-[#f4d9e4] px-4 py-2 text-sm font-semibold text-[#6d4053]"
            : "mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#8b4f68]"
        }
      >
        {option.cta}
        <ArrowRight className="size-4" />
      </Link>
    </article>
  );
}

export default function EntryPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isLoadingIntro, setIsLoadingIntro] = useState(true);
  const [showSkipIntro, setShowSkipIntro] = useState(false);
  const [ready, setReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const finishIntro = useCallback(() => {
    setIsLoadingIntro(false);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!isLoadingIntro) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "none";

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [isLoadingIntro]);

  useEffect(() => {
    const skipTimer = window.setTimeout(() => setShowSkipIntro(true), 1000);
    const hardTimeout = window.setTimeout(() => finishIntro(), 8000);

    return () => {
      window.clearTimeout(skipTimer);
      window.clearTimeout(hardTimeout);
    };
  }, [finishIntro]);

  if (isLoadingIntro) {
    return (
      <section className="fixed inset-0 z-[200] isolate overflow-hidden bg-[#140c10]">
        <MascotVideoLoader
          videoRef={videoRef}
          onEnded={finishIntro}
          onError={() => {
            setVideoError(true);
            window.setTimeout(() => finishIntro(), 1200);
          }}
        />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_52%_26%,rgba(255,255,255,0.12),transparent_42%),linear-gradient(180deg,rgba(20,11,16,0.1)_0%,rgba(20,11,16,0.24)_44%,rgba(20,11,16,0.8)_100%)]" />

        <div className="absolute inset-x-0 bottom-0 px-3 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
          <div className="mx-auto flex w-full max-w-[1700px] flex-col gap-3 lg:flex-row lg:items-end lg:gap-4">
            <div className="w-full max-w-[760px] text-left text-white drop-shadow-[0_4px_14px_rgba(24,10,16,0.65)]">
              <h2 className="overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(0.92rem,1.06vw,1.08rem)] leading-[1.18] font-semibold tracking-[-0.01em]">
                Đang chuẩn bị phòng thay đồ cho bạn...
              </h2>
              <p className="mt-0.5 text-[clamp(0.74rem,0.85vw,0.88rem)] text-white/88">
                Mascot chibi đang mở studio cá nhân hóa.
              </p>
              {videoError ? (
                <p className="mt-1 text-xs text-[#ffd8e7]">
                  Video intro gặp lỗi, hệ thống đang chuyển tiếp...
                </p>
              ) : null}
            </div>

            <div className="ml-auto flex shrink-0 items-center justify-end self-end">
              {showSkipIntro ? (
                <button
                  type="button"
                  onClick={finishIntro}
                  className="rounded-full border border-white/45 bg-white/90 px-4 py-2 text-sm font-semibold text-[#6c5560] backdrop-blur transition-colors hover:bg-white"
                >
                  Bỏ qua
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <section className="rounded-[2rem] border border-[rgba(214,176,193,0.72)] bg-white/72 p-3 shadow-[0_24px_60px_-36px_rgba(108,68,85,0.45)] backdrop-blur-sm">
        <div className="rounded-[1.6rem] border border-dashed border-[rgba(198,152,172,0.72)] bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(255,245,249,0.9))] p-5 sm:p-7">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-[#f3d4df] px-3 py-1 text-xs font-semibold text-[#7c4f60]">
              Chào bạn, chào mừng đến DollFit
            </span>
            <h1 className="mt-3 text-3xl font-black text-[#2f1e24] sm:text-5xl">
              Bạn muốn bắt đầu theo cách nào?
            </h1>
            <p className="mt-2 text-sm text-[#6f5963] sm:text-base">
              Chọn một lựa chọn bên dưới. Bạn luôn có thể đổi luồng sau.
            </p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {ENTRY_OPTIONS.map((option, index) => (
              <OptionCard
                key={option.title}
                option={option}
                index={index}
                ready={ready}
              />
            ))}
          </div>

          <div
            className={`mt-4 rounded-2xl bg-[linear-gradient(140deg,#704355_0%,#8b4d66_100%)] px-5 py-3 text-sm font-semibold text-[#ffedf5] shadow-[0_16px_28px_-20px_rgba(73,34,49,0.8)] transition-all duration-500 ${
              ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: "560ms" }}
          >
            Muốn đi siêu nhanh? Bạn có thể bỏ qua doll và bắt đầu luôn từ ảnh
            thật.{" "}
            <Link
              href="/studio/photo-instant"
              className="underline underline-offset-4"
            >
              Vào nhanh bằng ảnh
            </Link>
          </div>
        </div>
      </section>

      <p className="text-center text-sm text-[#6f5963]">
        Rê chuột lên từng lựa chọn để xem tóm tắt nhanh.
      </p>
    </div>
  );
}
