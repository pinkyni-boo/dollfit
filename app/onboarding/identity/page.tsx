"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CURTAIN_INTRO_KEY } from "@/components/ui/curtain-intro-gateway";
import { type LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  MessageCircle,
  Sparkles,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type ModeKey = "A" | "B" | "C" | "D";
type ModeTone = "primary" | "secondary" | "light";
type ChatStage = "intro" | "explain" | "launch";
type CurtainPhase = "idle" | "preclose" | "closing";

type IdentityMode = {
  key: ModeKey;
  title: string;
  description: string;
  hint: string;
  href: string;
  tone: ModeTone;
  icon: LucideIcon;
  pose: string;
  line: string;
};

const INTRO_LINE =
  "Chào bạn, mình là Stylist AI của DollFit. Hôm nay bạn muốn bắt đầu theo cách nào để mình chuẩn bị đúng gu cho bạn nè?";
const LAUNCH_LINE =
  "Đã chốt lựa chọn này cho bạn nha. Mình chuẩn bị studio ngay đây!";
const FINAL_LINE = "Chốt kèo! Đi thôi nào, mình mở phòng phối đồ cho bạn đây!";

const identityModes: IdentityMode[] = [
  {
    key: "A",
    title: "A. Tạo doll thủ công",
    description:
      "Tự chỉnh avatar theo dáng người, tông da, tóc và vibe đại diện trước khi phối đồ.",
    hint: "Vào tạo doll",
    href: "/onboarding/manual-doll",
    tone: "primary",
    icon: UserRound,
    pose: "/ni4.png",
    line: "Ok luôn, mình sẽ cùng bạn chỉnh chiều cao, cân nặng và dáng người cho sát thực tế nhất. Cách này tỉ mỉ nhưng phối đồ ra rất chuẩn.",
  },
  {
    key: "B",
    title: "B. Upload ảnh sinh doll",
    description:
      "Tải ảnh bản thân để hệ thống sinh doll nền nhanh, rồi đi tiếp sang luồng styling.",
    hint: "Upload ảnh ngay",
    href: "/onboarding/upload",
    tone: "secondary",
    icon: Camera,
    pose: "/ni2.png",
    line: "Tuyệt nè! Bạn chỉ cần gửi một tấm ảnh rõ, mình sẽ tạo doll mang vibe giống bạn để đi tiếp nhanh hơn.",
  },
  {
    key: "C",
    title: "C. Dùng doll mẫu (skip nhanh)",
    description:
      "Vào thẳng trải nghiệm bằng doll mẫu để test tính năng trước, không cần setup ban đầu.",
    hint: "Dùng doll mẫu",
    href: "/onboarding/sample-doll",
    tone: "light",
    icon: Sparkles,
    pose: "/ni5.png",
    line: "Muốn test nhanh hả? Mình có sẵn doll mẫu rồi, vào thẳng phòng phối đồ luôn cho lẹ.",
  },
  {
    key: "D",
    title: "D. Skip nhanh qua chat AI",
    description:
      "Không dùng doll, dùng ảnh thật của bạn và đi thẳng vào bước chat với stylist AI.",
    hint: "Skip qua chat",
    href: "/chat-ai",
    tone: "light",
    icon: MessageCircle,
    pose: "/ni5.png",
    line: "Không cần doll cũng được. Mình đưa bạn đi thẳng sang chat AI với ảnh thật để bắt đầu ngay.",
  },
];

function toneClass(tone: ModeTone, isActive: boolean) {
  const accent =
    tone === "primary"
      ? "border-[#d6a1b6]"
      : tone === "secondary"
      ? "border-[#dcaac0]"
      : "border-[#e4c2d1]";
  const active = isActive
    ? "border-[#b87795] -translate-y-1.5 shadow-[0_20px_45px_-30px_rgba(187,114,145,0.78)]"
    : "hover:-translate-y-1.5 hover:border-[#c58aa6] hover:shadow-[0_20px_45px_-30px_rgba(187,114,145,0.52)]";

  return `${accent} ${active} bg-[linear-gradient(165deg,rgba(255,255,255,0.92)_0%,rgba(255,246,250,0.9)_100%)] text-[#2f1e24] backdrop-blur-[8px]`;
}

function iconToneClass(tone: ModeTone, isActive: boolean) {
  const accent =
    tone === "primary"
      ? "text-[#8a4a64]"
      : tone === "secondary"
      ? "text-[#91526d]"
      : "text-[#91526d]";
  const active = isActive ? "bg-[#f1d7e3] border-[#d59ab2]" : "bg-[#f8eaf1]";
  return `${accent} ${active}`;
}

export default function IdentityLayerPage() {
  const router = useRouter();
  const [activeMode, setActiveMode] = useState<ModeKey | null>(null);
  const [chatStage, setChatStage] = useState<ChatStage>("intro");
  const [bubbleLine, setBubbleLine] = useState(INTRO_LINE);
  const [typedLine, setTypedLine] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [mascotPose, setMascotPose] = useState("/ni.png");
  const [curtainPhase, setCurtainPhase] = useState<CurtainPhase>("idle");

  const typingTimerRef = useRef<number | null>(null);
  const timeoutIdsRef = useRef<number[]>([]);

  const currentMode = useMemo(
    () => identityModes.find((mode) => mode.key === activeMode) ?? null,
    [activeMode]
  );

  const clearTypingTimer = () => {
    if (typingTimerRef.current !== null) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  const clearTransitionTimeouts = () => {
    timeoutIdsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutIdsRef.current = [];
  };

  const pushTimeout = (task: () => void, delay: number) => {
    const id = window.setTimeout(task, delay);
    timeoutIdsRef.current.push(id);
  };

  const getTypingDuration = (text: string) => text.length * 20 + 260;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setPrefersReducedMotion(media.matches);
    apply();

    if (media.addEventListener) {
      media.addEventListener("change", apply);
      return () => media.removeEventListener("change", apply);
    }
    media.addListener(apply);
    return () => media.removeListener(apply);
  }, []);

  useEffect(() => {
    clearTypingTimer();

    if (prefersReducedMotion) {
      const frameId = window.setTimeout(() => {
        setTypedLine(bubbleLine);
        setIsTyping(false);
      }, 0);
      return () => window.clearTimeout(frameId);
    }

    const kickoffId = window.setTimeout(() => {
      setTypedLine("");
      setIsTyping(true);
      let idx = 0;
      const text = bubbleLine;

      typingTimerRef.current = window.setInterval(() => {
        idx += 1;
        setTypedLine(text.slice(0, idx));
        if (idx >= text.length) {
          if (typingTimerRef.current !== null) {
            window.clearInterval(typingTimerRef.current);
            typingTimerRef.current = null;
          }
          setIsTyping(false);
        }
      }, 20);
    }, 0);

    return () => {
      window.clearTimeout(kickoffId);
      clearTypingTimer();
    };
  }, [bubbleLine, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
      timeoutIdsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutIdsRef.current = [];
    };
  }, []);

  const handleSelectMode = (modeKey: ModeKey) => {
    if (chatStage === "launch" || isTransitioning) return;
    const mode = identityModes.find((item) => item.key === modeKey);
    if (!mode) return;

    setActiveMode(mode.key);
    setChatStage("explain");
    setMascotPose(mode.pose);
    setBubbleLine(mode.line);
  };

  const handleSkipTyping = () => {
    if (!isTyping) return;
    if (typingTimerRef.current !== null) {
      window.clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }
    setTypedLine(bubbleLine);
    setIsTyping(false);
  };

  const handleResetChoice = () => {
    if (chatStage === "launch") return;
    clearTransitionTimeouts();
    setActiveMode(null);
    setChatStage("intro");
    setMascotPose("/ni.png");
    setBubbleLine(INTRO_LINE);
  };

  const handleProceed = () => {
    if (!currentMode || chatStage === "launch" || isTransitioning) return;
    clearTransitionTimeouts();

    setChatStage("launch");
    setMascotPose("/ni7.png");
    setBubbleLine(LAUNCH_LINE);

    if (prefersReducedMotion) {
      pushTimeout(() => {
        setMascotPose("/ni8.png");
        setBubbleLine(FINAL_LINE);
      }, 900);
      pushTimeout(() => startCurtainExit(currentMode.href), 2300);
      return;
    }

    const launchReadDuration = getTypingDuration(LAUNCH_LINE) + 420;
    const finalReadDuration = getTypingDuration(FINAL_LINE) + 820;

    pushTimeout(() => {
      setMascotPose("/ni8.png");
      setBubbleLine(FINAL_LINE);
    }, launchReadDuration);

    pushTimeout(
      () => startCurtainExit(currentMode.href),
      launchReadDuration + finalReadDuration
    );
  };

  const startCurtainExit = (href: string) => {
    if (curtainPhase !== "idle") return;

    setCurtainPhase("preclose");
    const rafId = window.requestAnimationFrame(() => {
      setCurtainPhase("closing");
    });

    pushTimeout(() => {
      window.cancelAnimationFrame(rafId);
      setIsTransitioning(true);
      window.sessionStorage.setItem(CURTAIN_INTRO_KEY, "1");
      router.push(href);
    }, 920);
  };

  const showConfirmActions =
    activeMode !== null && chatStage === "explain" && !isTyping;

  return (
    <main
      className={`min-h-screen bg-[#fff8fb] px-4 py-6 transition-opacity duration-300 sm:px-6 lg:px-8 ${
        isTransitioning ? "opacity-0" : "opacity-100"
      }`}
    >
      <section className="mx-auto max-w-6xl rounded-[2rem] bg-white p-4 shadow-[0_24px_60px_-36px_rgba(108,68,85,0.45)] sm:p-6 lg:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(214,176,193,0.8)] bg-[#fff7fa] px-4 py-2 text-sm font-semibold text-[#7c4f60] hover:bg-white"
          >
            <ArrowLeft className="size-4" />
            Về trang chủ
          </Link>

          <span className="inline-flex rounded-full bg-[#f3d4df] px-3 py-1 text-xs font-semibold text-[#7c4f60]">
            Identity Layer
          </span>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-black text-[#2f1e24] sm:text-4xl">
            Bạn muốn bắt đầu theo cách nào?
          </h1>
          <p className="mx-auto mt-2 max-w-3xl text-sm text-[#54424a] sm:text-base">
            Chọn 1 trong 4 cách: tạo doll, upload ảnh sinh doll, dùng doll mẫu
            hoặc skip nhanh qua chat AI.
          </p>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="rounded-3xl bg-[#fffafd] p-4 sm:p-5">
            <div className="relative mt-1 flex min-h-[420px] items-end justify-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_center,#ffe6ef_0%,#fff9fc_60%,#fffdfd_100%)] p-3 sm:min-h-[540px] sm:p-4">
              <div
                className="absolute top-3 right-4 z-20 w-[min(82%,345px)] rounded-2xl border border-[rgba(214,176,193,0.6)] bg-white/95 px-4 py-3 shadow-[0_12px_24px_-20px_rgba(103,62,79,0.6)] backdrop-blur"
                aria-live="polite"
              >
                <div className="absolute -bottom-3 right-12 h-6 w-6 rotate-45 rounded-[6px] border-r border-b border-[rgba(214,176,193,0.6)] bg-white/95 shadow-[0_8px_18px_-14px_rgba(103,62,79,0.6)]" />
                {isTyping ? (
                  <button
                    type="button"
                    onClick={handleSkipTyping}
                    className="absolute top-2.5 right-2.5 rounded-full border border-[#ead2dc] bg-[#fff7fa] px-2 py-0.5 text-[10px] font-semibold text-[#8b4f68] hover:bg-white"
                  >
                    Bỏ qua gõ
                  </button>
                ) : null}

                <p className="max-h-[120px] overflow-y-auto pr-18 text-sm leading-6 text-[#3d2d34] sm:max-h-[150px] sm:text-base">
                  {typedLine}
                </p>

                <div className="mt-2 flex gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full bg-[#b78799] ${
                      isTyping ? "animate-pulse" : ""
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-full bg-[#caa3b2] ${
                      isTyping ? "animate-pulse [animation-delay:120ms]" : ""
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-full bg-[#dfc2cd] ${
                      isTyping ? "animate-pulse [animation-delay:220ms]" : ""
                    }`}
                  />
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-[6.2rem] left-1/2 h-[220px] w-[220px] -translate-x-1/2 rounded-full bg-[#ffd9e8]/65 blur-[38px]" />
              <div className="pointer-events-none absolute bottom-[7rem] left-1/2 h-[130px] w-[130px] -translate-x-1/2 rounded-full bg-[#ffeef5]/80 blur-[20px]" />
              <Sparkles className="pointer-events-none absolute bottom-[13.8rem] left-[42%] size-5 text-[#d49ab2]/85" />
              <Sparkles className="pointer-events-none absolute bottom-[12.2rem] left-[56%] size-4 text-[#d49ab2]/75" />
              <Sparkles className="pointer-events-none absolute bottom-[10.8rem] left-[50%] size-3.5 text-[#d49ab2]/70" />

              <div className="relative mt-[5.5rem] h-[360px] w-[360px] sm:h-[500px] sm:w-[500px]">
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={mascotPose}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16, scale: 0.94 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -8, scale: 1.04 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : {
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="absolute inset-0 flex items-end justify-center"
                  >
                    <motion.div
                      animate={
                        !prefersReducedMotion && chatStage === "intro"
                          ? { scale: [1, 1.02, 1] }
                          : { scale: 1 }
                      }
                      transition={
                        !prefersReducedMotion && chatStage === "intro"
                          ? {
                              duration: 2.4,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }
                          : { duration: 0.2 }
                      }
                    >
                      <Image
                        src={mascotPose}
                        alt="DollFit stylist mascot"
                        width={420}
                        height={420}
                        priority
                        className="h-[360px] w-auto scale-[1.45] object-contain sm:h-[500px] sm:scale-[1.4]"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {activeMode ? (
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleProceed}
                  disabled={!showConfirmActions || chatStage === "launch"}
                  className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_28px_-22px_rgba(83,40,55,0.9)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-55"
                >
                  Tiến tới luôn!
                  <ArrowRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetChoice}
                  disabled={chatStage === "launch"}
                  className="inline-flex items-center rounded-full border border-[rgba(214,176,193,0.9)] bg-[#fff7fa] px-5 py-2.5 text-sm font-semibold text-[#8b4f68] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Để mình xem lại
                </button>
              </div>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {identityModes.map((mode) => {
              const isActive = activeMode === mode.key;
              return (
                <button
                  key={mode.key}
                  type="button"
                  onClick={() => handleSelectMode(mode.key)}
                  aria-pressed={isActive}
                  className={`group rounded-3xl border p-5 text-left shadow-[0_14px_36px_-28px_rgba(201,136,164,0.6)] transition-all duration-300 ${toneClass(
                    mode.tone,
                    isActive
                  )}`}
                >
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e6bfd0] ${iconToneClass(
                      mode.tone,
                      isActive
                    )}`}
                  >
                    <mode.icon className="size-5" />
                  </span>

                  <h3 className="mt-4 text-xl font-bold leading-tight sm:text-2xl">
                    {mode.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#4f3f46]">
                    {mode.description}
                  </p>

                  <div
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[linear-gradient(135deg,#8A4853_0%,#A6606B_100%)] text-white"
                        : "bg-[#f3d6e1] text-[#6d4053] group-hover:bg-[#ecc7d6]"
                    }`}
                  >
                    {mode.hint}
                    <ArrowRight className="size-4" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-[linear-gradient(140deg,#704355_0%,#8b4d66_100%)] px-5 py-3 text-sm font-semibold text-[#ffedf5] shadow-[0_16px_28px_-20px_rgba(73,34,49,0.8)]">
          Gợi ý nhanh: nếu cần chuẩn nhất chọn A/B, nếu cần test nhanh chọn C,
          nếu cần đi ảnh thật ngay chọn D.
        </div>

        <div className="hidden" aria-hidden>
          <Image src="/ni2.png" alt="" width={1} height={1} />
          <Image src="/ni4.png" alt="" width={1} height={1} />
          <Image src="/ni5.png" alt="" width={1} height={1} />
          <Image src="/ni7.png" alt="" width={1} height={1} />
          <Image src="/ni8.png" alt="" width={1} height={1} />
        </div>
      </section>

      {curtainPhase !== "idle" ? (
        <div className="pointer-events-auto fixed inset-0 z-[130] overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(180deg,#6e4053_0%,#553040_100%)] shadow-[10px_0_30px_-16px_rgba(36,18,25,0.65)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              curtainPhase === "closing" ? "translate-x-0" : "-translate-x-full"
            }`}
          />
          <div
            className={`absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(180deg,#6e4053_0%,#553040_100%)] shadow-[-10px_0_30px_-16px_rgba(36,18,25,0.65)] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              curtainPhase === "closing" ? "translate-x-0" : "translate-x-full"
            }`}
          />
          <div
            className={`absolute top-0 left-1/2 h-full w-[3px] -translate-x-1/2 bg-[linear-gradient(180deg,rgba(255,229,238,0.78)_0%,rgba(255,199,219,0.2)_100%)] transition-opacity duration-300 ${
              curtainPhase === "closing" ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      ) : null}
    </main>
  );
}
