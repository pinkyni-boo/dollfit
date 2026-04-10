"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import {
  Crown,
  Gem,
  MessageCircle,
  ScanLine,
  Shirt,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  WandSparkles,
} from "lucide-react";

const featureCards = [
  {
    title: "Trò chuyện stylist AI",
    description:
      "Trò chuyện với stylist cá nhân của bạn. Mô tả vibe và để AI chốt hướng phối phù hợp.",
    icon: MessageCircle,
    tags: ["Thời gian thực", "Trực quan"],
    highlighted: false,
  },
  {
    title: "Tạo outfit",
    description:
      "Tạo nhiều phương án outfit từ vibe với chất lượng hình ảnh đồng nhất, cao cấp.",
    icon: WandSparkles,
    tags: ["Bắt đầu tạo"],
    highlighted: true,
  },
  {
    title: "Xem trước trên ảnh hoặc doll",
    description:
      "Ưu tiên xem trước ảnh thật, dự phòng sang doll mượt khi cần để không gãy trải nghiệm.",
    icon: ScanLine,
    tags: ["Ưu tiên ảnh thật", "Sẵn sàng dự phòng"],
    highlighted: false,
  },
];

const processSteps = [
  {
    no: "01",
    title: "Xác định vibe của bạn",
    description:
      "Chọn mood, bối cảnh và mục tiêu phong cách trước khi tạo look.",
  },
  {
    no: "02",
    title: "Trò chuyện với AI",
    description:
      "Nói điều bạn muốn mặc. AI sẽ hỏi làm rõ nhanh để chốt chuẩn.",
  },
  {
    no: "03",
    title: "Tạo tức thì",
    description:
      "Tạo option đúng vibe và giải thích rõ vì sao mỗi look phù hợp.",
  },
  {
    no: "04",
    title: "Thử đồ ảo",
    description:
      "Ưu tiên thử trên ảnh thật, rồi refine theo vòng lặp đến khi đúng ý.",
  },
];

const toolTiles = [
  { label: "Giày", icon: Shirt },
  { label: "Túi", icon: ShoppingBag },
  { label: "Trang sức", icon: Gem },
  { label: "Phụ kiện", icon: Sparkles },
];

const BANNER_AUDIO_ONCE_KEY = "dollfit-banner-audio-once";

export default function LandingPage() {
  const router = useRouter();
  const [isLeaving, setIsLeaving] = useState(false);
  const [bannerSoundEnabled, setBannerSoundEnabled] = useState(false);
  const bannerVideoRef = useRef<HTMLVideoElement | null>(null);

  const handleStartNow = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (isLeaving) return;

    setIsLeaving(true);
    window.setTimeout(() => {
      router.push("/studio/entry");
    }, 260);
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
            <Link href="#features" className="hover:text-[#8a4853]">
              Tính năng
            </Link>
            <Link href="#how-it-works" className="hover:text-[#8a4853]">
              Cách hoạt động
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="rounded-full border border-[rgba(215,193,195,0.9)] bg-[#fff7fa] px-3 py-1.5 text-xs font-semibold text-[#7b6671]">
              Chế độ không đăng nhập
            </span>
            <Link
              href="/studio/entry"
              onClick={handleStartNow}
              className="rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-5 py-2 text-sm font-semibold text-white"
            >
              Dùng ngay
            </Link>
          </div>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden pb-0">
        <div className="relative min-h-[68vh] w-full overflow-hidden border-y border-[rgba(215,193,195,0.3)] shadow-[0_20px_40px_rgba(138,72,83,0.08)] sm:min-h-[72vh]">
          <video
            ref={bannerVideoRef}
            autoPlay
            muted={!bannerSoundEnabled}
            playsInline
            preload="auto"
            poster="/3.png"
            className="absolute inset-0 h-full w-full scale-[1.02] object-cover object-[center_45%] sm:scale-[1.03]"
          >
            <source src="/bannervid.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(44,26,33,0.32)] via-[rgba(44,26,33,0.14)] to-[rgba(44,26,33,0.04)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_95%_92%,rgba(44,26,33,0.22)_0%,rgba(44,26,33,0.08)_24%,transparent_48%)]" />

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

          <div className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 px-4 py-1.5 text-sm font-semibold text-[#8a4853] sm:left-8 sm:top-6">
            Tạo kiểu chibi thế hệ mới
          </div>

          <div className="absolute left-4 bottom-24 max-w-[620px] text-white sm:left-8 sm:bottom-28 lg:left-12">
            <h1 className="text-[clamp(2rem,5.1vw,4.2rem)] leading-[0.95] font-black drop-shadow-[0_8px_20px_rgba(43,28,34,0.45)]">
              Stylist AI của bạn.
              <br />
              Búp bê của bạn. Gu của bạn.
            </h1>
            <p className="mt-3 max-w-[560px] text-[clamp(0.95rem,1.3vw,1.35rem)] leading-[1.45] text-white/95 drop-shadow-[0_4px_14px_rgba(43,28,34,0.45)]">
              Từ vibe đến outfit chỉ trong vài giây. Bạn có thể bỏ qua bước tạo
              doll và tải ảnh thật để tạo outfit ngay.
            </p>
          </div>

          <div className="absolute left-1/2 bottom-6 flex w-[calc(100%-24px)] -translate-x-1/2 flex-wrap justify-center gap-3 sm:w-auto">
            <Link
              href="/studio/entry"
              onClick={handleStartNow}
              className="rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-8 py-3 text-base font-bold text-white shadow-lg"
            >
              Dùng ngay
            </Link>
            <Link
              href="/studio/create-doll"
              className="rounded-full border border-white/80 bg-white/20 px-8 py-3 text-base font-bold text-white backdrop-blur"
            >
              Tạo doll của bạn
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#f9f2f5] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-[#8a4853]">
              Nền tảng styling chibi thế hệ mới
            </h2>
            <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#8a4853]" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {featureCards.map((card) => (
              <article
                key={card.title}
                className={
                  card.highlighted
                    ? "relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] p-10 text-white shadow-xl transition-transform duration-500 hover:-translate-y-2"
                    : "rounded-[2rem] border border-[rgba(215,193,195,0.35)] bg-white p-10 shadow-[0_20px_40px_rgba(138,72,83,0.08)] transition-transform duration-500 hover:-translate-y-2"
                }
              >
                {card.highlighted ? (
                  <div className="absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-white/10" />
                ) : null}
                <div
                  className={
                    card.highlighted
                      ? "relative mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-white/20"
                      : "mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#feb6c4]/30 text-[#8a4853]"
                  }
                >
                  <card.icon className="size-8" />
                </div>
                <h3 className="text-2xl font-bold">{card.title}</h3>
                <p
                  className={
                    card.highlighted ? "mt-4 text-white/85" : "mt-4 text-[#524345]"
                  }
                >
                  {card.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        card.highlighted
                          ? "rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#8a4853]"
                          : "rounded-full bg-[#f9f2f5] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#6e5d60]"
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

      <section id="how-it-works" className="bg-[#fff7fa] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="mb-4 block text-sm font-bold tracking-[0.2em] text-[#8a4853] uppercase">
              Quy trình
            </span>
            <h2 className="mb-12 text-5xl leading-tight font-black text-[#1e1b1d]">
              Tạo phép màu
              <br />
              trong 4 bước
            </h2>
            <div className="space-y-12">
              {processSteps.map((step) => (
                <div key={step.no} className="flex items-start gap-6">
                  <span className="text-3xl font-black text-[#d7c1c3]">
                    {step.no}
                  </span>
                  <div>
                    <h4 className="mb-2 text-xl font-bold text-[#8a4853]">
                      {step.title}
                    </h4>
                    <p className="text-[#524345]">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="overflow-hidden rounded-[2rem] bg-[#f4ecef]">
                <div className="relative aspect-square">
                  <Image
                    src="/1.png"
                    alt="Hình minh họa phong cách 1"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex aspect-square items-center justify-center rounded-[2rem] bg-[#8a4853] text-white">
                <Sparkles className="size-16" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-[2rem] bg-[#feb6c4]/60">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/2.png"
                    alt="Hình minh họa phong cách 2"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[2rem] bg-[#eee6e9]">
                <div className="relative aspect-square">
                  <Image
                    src="/4.png"
                    alt="Hình minh họa phong cách 3"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#f9f2f5] to-[#ffd9df1f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[rgba(215,193,195,0.2)] bg-white/60 p-8 shadow-[0_20px_40px_rgba(138,72,83,0.08)] backdrop-blur-[20px]">
            <div className="flex flex-col gap-8 md:flex-row md:items-stretch">
              <div className="flex-1 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8a4853] text-xs font-bold text-white">
                    AI
                  </div>
                  <div className="rounded-2xl rounded-tl-none bg-white p-4 text-sm font-medium text-[#1e1b1d] shadow-sm">
                    Chào bạn, mình là AI Stylist của DollFit. Sẵn sàng tạo một
                    outfit thật hợp gu hôm nay chứ?
                  </div>
                </div>
                <div className="flex flex-row-reverse gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#feb6c4] text-xs font-bold text-[#8a4853]">
                    BẠN
                  </div>
                  <div className="rounded-2xl rounded-tr-none bg-[#8a4853] p-4 text-sm text-white shadow-sm">
                    Mình muốn một đôi giày ánh kim hồng để hợp với vibe nổi bật.
                  </div>
                </div>
              </div>

              <div className="w-full rounded-[1.5rem] border border-white/60 bg-white/40 p-6 md:w-80">
                <div className="grid grid-cols-2 gap-4">
                  {toolTiles.map((tile) => (
                    <button
                      key={tile.label}
                      type="button"
                      className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl bg-white transition-colors hover:bg-[#8a4853] hover:text-white"
                    >
                      <tile.icon className="size-5" />
                      <span className="text-[10px] font-bold tracking-wide uppercase">
                        {tile.label}
                      </span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-6 w-full rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] py-3 text-base font-bold text-white"
                >
                  Tạo ngay
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-32">
        <div className="pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd9df33] blur-[120px]" />
        <div className="relative z-10 mx-auto max-w-4xl px-8 text-center">
          <div className="relative mb-12 inline-block">
            <Image
              src="/mascot-blue.png"
              alt="Mascot chibi xanh"
              width={192}
              height={192}
              className="h-48 w-48 rounded-full border-4 border-white object-cover shadow-xl"
            />
            <Sparkles className="absolute -right-4 top-10 size-9 animate-bounce text-[#e3c0a0]" />
            <Sparkles className="absolute -right-1 top-6 size-4 animate-pulse text-[#f6d8ac]" />
          </div>
          <h2 className="mb-8 text-5xl leading-tight font-black text-[#8a4853] md:text-6xl">
            Tủ đồ của bạn đang chờ
            <br />
            một cú chạm AI xinh xắn...
          </h2>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/studio/entry"
              onClick={handleStartNow}
              className="rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-12 py-5 text-lg font-black text-white shadow-2xl transition-transform hover:scale-105"
            >
              Trải nghiệm DollFit
            </Link>
            <Link
              href="/studio/use-photo"
              className="rounded-full px-12 py-5 text-lg font-bold text-[#8a4853] transition-colors hover:bg-[#8a48530d]"
            >
              Xem mẫu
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
