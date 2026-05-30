"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ───────────────────────────────────────────────
   SB TRADEX — Premium Button
   Variants: primary-gold, outline-gold, ghost, destructive
   ─────────────────────────────────────────────── */

type ButtonVariant =
  | "primary-gold"
  | "outline-gold"
  | "ghost"
  | "destructive";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

const variantStyles: Record<ButtonVariant, string> = {
  "primary-gold":
    "bg-accent-gold text-black font-semibold " +
    "hover:brightness-110 active:brightness-95 " +
    "shadow-[0_0_24px_-4px_rgba(197,162,62,0.35)] " +
    "hover:shadow-[0_0_35px_-4px_rgba(197,162,62,0.55)] " +
    "transition-all duration-300 ease-luxury " +
    "relative overflow-hidden " +
    "border border-accent-gold/30",

  "outline-gold":
    "bg-transparent text-accent-gold font-medium " +
    "border border-accent-gold/40 " +
    "hover:bg-accent-gold/8 hover:border-accent-gold/70 " +
    "shadow-[0_0_20px_-6px_rgba(197,162,62,0.08)] " +
    "hover:shadow-[0_0_30px_-4px_rgba(197,162,62,0.25)] " +
    "transition-all duration-300 ease-luxury",

  ghost:
    "bg-transparent text-text-secondary font-normal " +
    "hover:bg-surface-hover hover:text-text-primary " +
    "transition-all duration-200 ease-luxury",

  destructive:
    "bg-loss/10 text-loss font-medium " +
    "border border-loss/20 " +
    "hover:bg-loss/20 hover:border-loss/40 " +
    "transition-all duration-200 ease-luxury",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-7 py-3 text-base gap-2.5",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary-gold",
      size = "md",
      loading = false,
      icon,
      iconPosition = "left",
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isGold = variant === "primary-gold";

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "relative inline-flex items-center justify-center",
          "font-display font-medium tracking-wide",
          "rounded-[2px]",
          "select-none cursor-pointer",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          "focus-visible:outline-2 focus-visible:outline-accent-gold focus-visible:outline-offset-2",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {/* ── Gold shimmer overlay (primary-gold only) ── */}
        {isGold && !loading && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute inset-0 pointer-events-none",
              "bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.25)_50%,transparent_70%)]",
              "bg-[length:200%_100%] bg-no-repeat",
              "animate-[shimmerSweep_3s_ease-in-out_infinite]"
            )}
          />
        )}

        {/* ── Loading spinner ── */}
        {loading && (
          <svg
            className="animate-spin h-4 w-4 mr-1"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}

        {/* ── Icon (left) ── */}
        {icon && !loading && iconPosition === "left" && (
          <span className="inline-flex items-center shrink-0" aria-hidden="true">
            {icon}
          </span>
        )}

        {/* ── Children ── */}
        {children && <span className="relative z-[1]">{children}</span>}

        {/* ── Icon (right) ── */}
        {icon && !loading && iconPosition === "right" && (
          <span className="inline-flex items-center shrink-0" aria-hidden="true">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, type ButtonProps, type ButtonVariant, type ButtonSize };
