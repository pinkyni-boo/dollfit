import type { ComponentPropsWithoutRef, HTMLAttributes, ReactNode } from "react";
import Link, { type LinkProps } from "next/link";

import { cn } from "@/lib/utils";

export function StudioCard({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-[rgba(236,192,209,0.75)] bg-white/80 p-6 shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)] backdrop-blur-sm",
        className
      )}
      {...props}
    />
  );
}

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
};

export function SectionHeader({
  title,
  subtitle,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-4 flex items-start justify-between gap-4", className)}>
      <div className="space-y-2">
        <h2 className="font-heading text-2xl leading-tight text-[#5B4B52] sm:text-3xl">
          {title}
        </h2>
        {subtitle ? (
          <p className="text-sm leading-6 text-[#7b6671] sm:text-base">{subtitle}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

const linkBase =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(223,127,163,0.45)]";

const linkVariants = {
  primary:
    "bg-[#F7BFD2] text-[#5B4B52] hover:shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)]",
  secondary:
    "border border-[rgba(236,192,209,0.75)] bg-[#FFF7FA] text-[#5B4B52] hover:bg-white",
  ghost: "text-[#7f6471] hover:bg-[#FFF7FA]",
};

type CtaLinkProps = LinkProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
    variant?: keyof typeof linkVariants;
  };

export function CtaLink({
  className,
  variant = "primary",
  ...props
}: CtaLinkProps) {
  return (
    <Link
      className={cn(linkBase, linkVariants[variant], className)}
      {...props}
    />
  );
}

type ChoiceChipProps = ComponentPropsWithoutRef<"button"> & {
  active?: boolean;
};

export function ChoiceChip({
  className,
  active = false,
  type = "button",
  ...props
}: ChoiceChipProps) {
  return (
    <button
      type={type}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-all duration-200",
        active
          ? "border-transparent bg-[#F7BFD2] text-[#5B4B52] shadow-[0_20px_45px_-28px_rgba(108,68,85,0.35)]"
          : "border-[rgba(236,192,209,0.75)] bg-white text-[#6f5a65] hover:bg-[#FFF7FA]",
        className
      )}
      {...props}
    />
  );
}

type UiState = {
  label: string;
  description: string;
};

const defaultUiStates: UiState[] = [
  {
    label: "Trạng thái tải",
    description: "Hiển thị skeleton card và shimmer 1.2s để tránh màn hình trống.",
  },
  {
    label: "Trạng thái trống",
    description: "Nếu chưa có kết quả, gợi ý 3 prompt mẫu để người dùng bấm thử ngay.",
  },
  {
    label: "Trạng thái lỗi",
    description: "Nếu tạo ảnh lỗi, giữ ngữ cảnh trò chuyện và tự chuyển sang xem trước bằng doll.",
  },
];

type UiStatesRowProps = {
  states?: UiState[];
  className?: string;
};

export function UiStatesRow({
  states = defaultUiStates,
  className,
}: UiStatesRowProps) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      {states.map((state) => (
        <div
          key={state.label}
          className="rounded-2xl border border-[rgba(236,192,209,0.75)] bg-[#FFF7FA] p-4"
        >
          <p className="text-sm font-semibold text-[#5B4B52]">{state.label}</p>
          <p className="mt-2 text-sm leading-6 text-[#7b6671]">{state.description}</p>
        </div>
      ))}
    </div>
  );
}
