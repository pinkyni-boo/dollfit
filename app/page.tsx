"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Crown,
  ImageUp,
  MessageCircle,
  Palette,
  Ruler,
  ScanLine,
  ShoppingBag,
  Sparkles,
  Tags,
  UserRound,
  Volume2,
  VolumeX,
  WandSparkles,
} from "lucide-react";

type CoreSystem = {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  highlighted?: boolean;
};

type JourneyStep = {
  no: string;
  title: string;
  description: string;
  icons: LucideIcon[];
  chips: string[];
};

const coreSystems: CoreSystem[] = [
  {
    title: "Identity Layer",
    description:
      "Xác định đại diện của bạn bằng số đo thật hoặc ảnh chụp để làm nền cho toàn bộ đề xuất.",
    icon: ScanLine,
    tags: ["Số đo thật", "Ảnh chụp"],
  },
  {
    title: "Vibe System",
    description:
      "Hệ thống phong cách đa dạng giúp bạn chọn đúng mood trước khi tạo outfit.",
    icon: Palette,
    tags: ["Mood", "Style direction"],
  },
  {
    title: "AI Stylist Chat",
    description:
      "Trò chuyện thông minh để AI hiểu rõ ngữ cảnh, mục tiêu và mức độ nổi bật bạn muốn.",
    icon: MessageCircle,
    tags: ["Làm rõ nhu cầu", "Tư vấn theo ngữ cảnh"],
    highlighted: true,
  },
  {
    title: "Tủ Đồ Cá Nhân",
    description:
      "Phối đồ thông minh từ vật phẩm có sẵn, tối ưu để vừa đẹp vừa dùng được ngoài đời.",
    icon: ShoppingBag,
    tags: ["Wardrobe mix", "Gợi ý thực dụng"],
  },
];

const journeySteps: JourneyStep[] = [
  {
    no: "01",
    title: "Tạo Doll Của Bạn",
    description:
      "Nhập thông số cơ thể hoặc upload ảnh để tạo nhân vật ảo theo tỷ lệ thật.",
    icons: [Ruler, ImageUp],
    chips: ["Dáng thật", "Ảnh thật"],
  },
  {
    no: "02",
    title: "Chọn Vibe Cá Nhân",
    description:
      "Chọn phong cách phù hợp cho phiên hiện tại: nhẹ nhàng, cá tính hoặc nổi bật.",
    icons: [Palette, Sparkles],
    chips: ["Tông màu", "Bối cảnh"],
  },
  {
    no: "03",
    title: "Hoàn Tất Onboarding",
    description:
      "Chọn nhanh tag sở thích như màu ưa thích, gu phối và mức độ thử nghiệm.",
    icons: [Tags, WandSparkles],
    chips: ["Màu", "Gu", "Thử nghiệm"],
  },
  {
    no: "04",
    title: "Chat Với AI Stylist",
    description:
      "Trao đổi mục tiêu outfit để AI đưa ra đề xuất sát nhu cầu và dễ áp dụng.",
    icons: [MessageCircle, Sparkles],
    chips: ["Gợi ý outfit", "Lý do phù hợp"],
  },
];

const demoChat = [
  {
    role: "AI",
    text: "Chào bạn, mình là AI Stylist. Hôm nay bạn cần outfit cho dịp nào?",
  },
  {
    role: "BẠN",
    text: "Mình đi tiệc tối, muốn sexy nhưng vẫn kín đáo và sang.",
  },
  {
    role: "AI",
    text: "Gợi ý: đầm satin ôm vừa tông berry + blazer mỏng + giày quai mảnh ánh kim để giữ tổng thể tinh tế.",
  },
];

const BANNER_AUDIO_ONCE_KEY = "dollfit-banner-audio-once";

export default function LandingPage() {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);
  const [bannerSoundEnabled, setBannerSoundEnabled] = useState(false);
  const bannerVideoRef = useRef<HTMLVideoElement | null>(null);

  const goWithFade = (path: string) => {
    if (isLeaving) return;
    setIsLeaving(true);
    window.setTimeout(() => {
      router.push(path);
    }, 260);
  };

  const handleStartNow = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goWithFade("/login");
  };

  const handleTryDemo = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goWithFade("/studio/entry");
  };

  useEffect(() => {
    const video = bannerVideoRef.current;
    if (!video) return;

    const playedOnce =
      window.sessionStorage.getItem(BANNER_AUDIO_ONCE_KEY) === "1";

    const switchToSilentLoop = () => {
      video.loop = true;
      video.muted = true;
      setBannerSoundEnabled(false);
      const attempt = video.play();
      if (attempt) {
        attempt.catch(() => {});
      }
    };

    if (playedOnce) {
      switchToSilentLoop();
      return;
    }

    video.loop = false;
    video.muted = false;
    window.requestAnimationFrame(() => {
      setBannerSoundEnabled(true);
    });

    const handleEnded = () => {
      window.sessionStorage.setItem(BANNER_AUDIO_ONCE_KEY, "1");
      switchToSilentLoop();
    };

    video.addEventListener("ended", handleEnded, { once: true });

    const playAttempt = video.play();
    if (playAttempt) {
      playAttempt.catch(() => {
        window.sessionStorage.setItem(BANNER_AUDIO_ONCE_KEY, "1");
        video.removeEventListener("ended", handleEnded);
        switchToSilentLoop();
      });
    }

    return () => {
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  const handleToggleBannerSound = () => {
    const next = !bannerSoundEnabled;
    setBannerSoundEnabled(next);

    const video = bannerVideoRef.current;
    if (!video) return;

    video.muted = !next;
    if (next) {
      window.sessionStorage.setItem(BANNER_AUDIO_ONCE_KEY, "1");
      const playAttempt = video.play();
      if (playAttempt) {
        playAttempt.catch(() => {});
      }
    }
  };

  return (
    <main
      className={`min-h-screen bg-[#fff7fa] text-[#1e1b1d] transition-opacity duration-300 ${
        isLeaving ? "opacity-0" : "opacity-100"
      }`}
    >
      <header className="sticky top-0 z-40 border-b border-[rgba(215,193,195,0.35)] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-2xl font-bold text-[#4f3d40]">
              <Crown className="size-5 text-[#8a4853]" />
              DollFit
            </span>
            <span className="rounded-full bg-[#f5d2d9] px-3 py-1 text-xs font-semibold text-[#7a4450]">
              DollFit Phiên 1
            </span>
          </div>

          <nav className="hidden items-center gap-10 text-sm font-medium text-[#6e5d60] md:flex">
            <Link href="#home" className="hover:text-[#8a4853]">
              Trang chủ
            </Link>
            <Link href="#core-features" className="hover:text-[#8a4853]">
              Hệ thống cốt lõi
            </Link>
            <Link href="#journey" className="hover:text-[#8a4853]">
              Hành trình
            </Link>
            <Link href="#chat-demo" className="hover:text-[#8a4853]">
              Demo AI
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/studio/entry"
              onClick={handleTryDemo}
              className="rounded-full border border-[rgba(138,72,83,0.35)] bg-[#fff7fa] px-4 py-2 text-sm font-semibold text-[#8a4853] transition-colors hover:bg-[#fcecf2]"
            >
              Dùng thử 1 lần
            </Link>
            <Link
              href="/login"
              onClick={handleStartNow}
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-4 py-2 text-sm font-semibold text-white"
            >
              <UserRound className="size-4" />
              Đăng nhập / Đăng ký
            </Link>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden pb-0">
        <div className="relative min-h-[80vh] w-full overflow-hidden border-y border-[rgba(215,193,195,0.3)] shadow-[0_20px_40px_rgba(138,72,83,0.08)]">
          <video
            ref={bannerVideoRef}
            autoPlay
            muted={!bannerSoundEnabled}
            playsInline
            preload="auto"
            poster="/3.png"
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center"
          >
            <source src="/bannervid.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(44,26,33,0.62)] via-[rgba(44,26,33,0.32)] to-[rgba(44,26,33,0.18)]" />

          <button
            type="button"
            onClick={handleToggleBannerSound}
            aria-label={
              bannerSoundEnabled ? "Tắt âm thanh banner" : "Bật âm thanh banner"
            }
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/88 text-[#7a4450] shadow-sm backdrop-blur transition hover:bg-white sm:top-6 sm:right-8"
          >
            {bannerSoundEnabled ? (
              <Volume2 className="size-4" />
            ) : (
              <VolumeX className="size-4" />
            )}
          </button>

          <div className="absolute left-4 top-6 max-w-[940px] text-white sm:left-8 lg:left-12">
            <span className="inline-flex rounded-full border border-white/60 bg-white/20 px-4 py-1 text-sm font-semibold backdrop-blur-sm">
              AI Fashion Studio Thế Hệ Mới
            </span>
            <h1 className="mt-5 text-[clamp(1.7rem,4.2vw,3.6rem)] leading-[0.98] font-black drop-shadow-[0_8px_24px_rgba(24,12,17,0.55)]">
              DollFit - AI Fashion Studio
              <br />
              Cá Nhân Hóa Của Riêng Bạn
            </h1>
            <p className="mt-3 max-w-[620px] text-[clamp(0.9rem,1.1vw,1.1rem)] leading-relaxed text-white/95">
              Tạo nhân vật ảo theo tỷ lệ thật, chọn vibe và chat với AI Stylist
              để nhận outfit hoàn hảo cho đúng bối cảnh bạn cần.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/login"
                onClick={handleStartNow}
                className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-6 py-2.5 text-base font-bold text-white shadow-xl"
              >
                Bắt đầu ngay
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/studio/entry"
                onClick={handleTryDemo}
                className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/20 px-6 py-2.5 text-base font-bold text-white backdrop-blur-sm"
              >
                Try Demo Nhanh
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="core-features" className="bg-[#f9f2f5] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-black text-[#8a4853]">
              4 Hệ Thống Cốt Lõi Của DollFit
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-[#6f5963]">
              Mỗi hệ thống đảm nhiệm một phần rõ ràng trong hành trình tạo outfit
              cá nhân hóa, từ nhận diện đến phối đồ cuối cùng.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {coreSystems.map((system) => (
              <article
                key={system.title}
                className={
                  system.highlighted
                    ? "relative overflow-hidden rounded-[2rem] bg-[linear-gradient(145deg,#8A4853_0%,#A6606B_100%)] p-7 text-white shadow-xl"
                    : "rounded-[2rem] border border-[rgba(215,193,195,0.35)] bg-white p-7 shadow-[0_20px_40px_rgba(138,72,83,0.08)]"
                }
              >
                <div
                  className={
                    system.highlighted
                      ? "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20"
                      : "mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5d2d9]/45 text-[#8a4853]"
                  }
                >
                  <system.icon className="size-6" />
                </div>
                <h3 className="text-xl font-bold">{system.title}</h3>
                <p
                  className={
                    system.highlighted
                      ? "mt-3 text-sm leading-6 text-white/90"
                      : "mt-3 text-sm leading-6 text-[#524345]"
                  }
                >
                  {system.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {system.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        system.highlighted
                          ? "rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#8a4853]"
                          : "rounded-full bg-[#fff1f6] px-3 py-1 text-xs font-semibold text-[#7d5764]"
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="bg-[#fff7fa] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-black text-[#8a4853]">
              Hành Trình Thời Trang Của Bạn
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-[#6f5963]">
              Mô phỏng trực quan luồng entry 4 bước, để bạn thấy rõ cách DollFit
              biến nhu cầu thành outfit cụ thể.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {journeySteps.map((step) => (
              <article
                key={step.no}
                className="rounded-[2rem] border border-[rgba(215,193,195,0.35)] bg-white p-7 shadow-[0_20px_40px_rgba(138,72,83,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-[#d3b1bc]">{step.no}</span>
                  <div className="flex items-center gap-2">
                    {step.icons.map((Icon, index) => (
                      <span
                        key={`${step.no}-${index}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#ffe8f0] text-[#8a4853]"
                      >
                        <Icon className="size-4.5" />
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-[#8a4853]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#524345]">
                  {step.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {step.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-[#f1d2dd] bg-[#fff7fa] px-3 py-1 text-xs font-semibold text-[#7d5764]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="chat-demo" className="bg-gradient-to-r from-[#f9f2f5] to-[#fff8f2] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-black text-[#8a4853]">
              Trò Chuyện Với Stylist AI
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-[#6f5963]">
              Xem cách AI hiểu bối cảnh rồi đưa đề xuất outfit cụ thể, rõ lý do
              và dễ áp dụng ngay.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[rgba(215,193,195,0.28)] bg-white/70 p-7 shadow-[0_20px_40px_rgba(138,72,83,0.08)] backdrop-blur-[14px]">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4">
                {demoChat.map((msg, index) => (
                  <div
                    key={`${msg.role}-${index}`}
                    className={
                      msg.role === "AI"
                        ? "mr-8 rounded-2xl rounded-tl-none border border-[rgba(215,193,195,0.45)] bg-white px-4 py-3 text-sm leading-6 text-[#4f3d40]"
                        : "ml-8 rounded-2xl rounded-tr-none bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-4 py-3 text-sm leading-6 text-white"
                    }
                  >
                    <p className="mb-1 text-[11px] font-bold tracking-wide opacity-80">
                      {msg.role}
                    </p>
                    {msg.text}
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[rgba(215,193,195,0.35)] bg-white p-5">
                <h3 className="text-lg font-bold text-[#8a4853]">
                  Gợi ý outfit từ AI Stylist
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#5d4c52]">
                  <li>• Đầm satin tông berry, form ôm vừa.</li>
                  <li>• Blazer mỏng phủ vai để cân độ sexy.</li>
                  <li>• Giày quai mảnh ánh kim rose-gold.</li>
                  <li>• Trang sức tối giản, nhấn vào cổ và tai.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#fff7fa] py-20">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd9df33] blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-12 text-center sm:px-10">
          <div className="relative mb-8 inline-block">
            <Image
              src="/mascot-blue.png"
              alt="Mascot chibi xanh"
              width={168}
              height={168}
              className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-xl"
            />
            <Sparkles className="absolute -right-3 top-8 size-7 animate-bounce text-[#e3c0a0]" />
          </div>

          <h2 className="text-4xl leading-tight font-black text-[#8a4853] sm:text-5xl">
            Tủ đồ của bạn đang chờ
            <br />
            một cú chạm AI xinh xắn...
          </h2>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/login"
              onClick={handleStartNow}
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-10 py-3 text-base font-bold text-white shadow-[0_16px_28px_-16px_rgba(73,34,49,0.65)]"
            >
              Bắt đầu ngay
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/studio/entry"
              onClick={handleTryDemo}
              className="inline-flex items-center gap-2 rounded-full border border-[rgba(138,72,83,0.35)] bg-transparent px-10 py-3 text-base font-bold text-[#8a4853] transition-colors hover:bg-[#fff3f8]"
            >
              Try Demo Nhanh
            </Link>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-[rgba(215,193,195,0.15)] bg-[#f9f2f5] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#8A4853]">DollFit Mùa 1</span>
          </div>
          <div className="flex gap-8">
            <Link
              className="text-sm tracking-wide text-[#5B4B52]/60 transition-opacity hover:text-[#8A4853]"
              href="#"
            >
              Điều khoản
            </Link>
            <Link
              className="text-sm tracking-wide text-[#5B4B52]/60 transition-opacity hover:text-[#8A4853]"
              href="#"
            >
              Bảo mật
            </Link>
            <Link
              className="text-sm tracking-wide text-[#5B4B52]/60 transition-opacity hover:text-[#8A4853]"
              href="#"
            >
              Hướng dẫn
            </Link>
            <Link
              className="text-sm tracking-wide text-[#5B4B52]/60 transition-opacity hover:text-[#8A4853]"
              href="#"
            >
              Ghi công
            </Link>
          </div>
          <div className="text-sm tracking-wide text-[#5B4B52]/60">
            © 2026 DollFit Mùa 1. Đã đăng ký mọi quyền. Thiết kế với cảm hứng
            lấp lánh.
          </div>
        </div>
      </footer>
    </main>
  );
}
