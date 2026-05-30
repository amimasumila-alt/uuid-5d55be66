"use client";

import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

/* ───────────────────────────────────────────────
   SB TRADEX — Sacred Card
   Variants: default (brutalist), glass, gold-accent
   ─────────────────────────────────────────────── */

type CardVariant = "default" | "glass" | "gold-accent";
type CardRadius = "brutalist" | "luxury";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  radius?: CardRadius;
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles: Record<CardVariant, string> = {
  default:
    "bg-surface border border-border " +
    "shadow-[0_1px_3px_rgba(0,0,0,0.4)]",

  glass:
    "bg-surface/75 backdrop-blur-[24px] " +
    "border border-[rgba(255,255,255,0.06)] " +
    "shadow-[0_2px_12px_rgba(0,0,0,0.5)]",

  "gold-accent":
    "bg-surface/75 backdrop-blur-[24px] " +
    "border border-accent-gold/20 " +
    "shadow-[0_0_35px_-4px_rgba(197,162,62,0.12),0_2px_12px_rgba(0,0,0,0.5)] " +
    "hover:shadow-[0_0_45px_-4px_rgba(197,162,62,0.22),0_4px_20px_rgba(0,0,0,0.6)] " +
    "transition-shadow duration-500 ease-luxury",
};

const radiusStyles: Record<CardRadius, string> = {
  brutalist: "rounded-[2px]",
  luxury: "rounded-[6px]",
};

const paddingStyles = {
  none: "p-0",
  sm: "p-3",
  md: "p-5",
  lg: "p-7",
};

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "glass",
      radius = "brutalist",
      hover = true,
      padding = "md",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative",
          variantStyles[variant],
          radiusStyles[radius],
          paddingStyles[padding],
          hover && "transition-all duration-400 ease-luxury",
          hover && "hover:scale-[1.01]",
          hover && (variant === "glass" || variant === "gold-accent")
            ? "hover:border-accent-gold/30"
            : "",
          className
        )}
        {...props}
      >
        {/* ── Subtle inner highlight ── */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 pointer-events-none",
            "rounded-inherit",
            "bg-gradient-to-b from-white/[0.03] to-transparent",
            radiusStyles[radius]
          )}
        />
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

/* ── Card Header ──────────────────────────────── */
interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  withBorder?: boolean;
}

const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ withBorder = true, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-between",
          "pb-3 mb-3",
          withBorder && "border-b border-border",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardHeader.displayName = "CardHeader";

/* ── Card Title ────────────────────────────────── */
interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4";
}

const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as: Tag = "h3", className, children, ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={cn(
          "font-display font-semibold text-text-primary",
          "tracking-tight",
          Tag === "h1" && "text-xl",
          Tag === "h2" && "text-lg",
          Tag === "h3" && "text-base",
          Tag === "h4" && "text-sm",
          className
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

CardTitle.displayName = "CardTitle";

/* ── Card Description ──────────────────────────── */
interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={cn("text-text-secondary text-sm leading-relaxed", className)}
        {...props}
      >
        {children}
      </p>
    );
  }
);

CardDescription.displayName = "CardDescription";

/* ── Card Content ──────────────────────────────── */
interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("", className)} {...props}>
        {children}
      </div>
    );
  }
);

CardContent.displayName = "CardContent";

/* ── Card Footer ───────────────────────────────── */
interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  withBorder?: boolean;
}

const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ withBorder = true, className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-end gap-3",
          "pt-3 mt-3",
          withBorder && "border-t border-border",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  type CardProps,
  type CardVariant,
  type CardRadius,
};
