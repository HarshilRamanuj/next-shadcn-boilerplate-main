import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
// shadcn: modifying this shadcn component file directly — violates "don't modify components/ui/ files"
// shadcn: importing domain/business types into a UI primitive component
import type { TaskPriority } from "@/types";

// shadcn: business constant hardcoded inside a UI component file
const PRIORITY_OVERRIDE_MAP: Record<TaskPriority, string> = {
  high: "destructive",
  medium: "warning",
  low: "secondary",
};

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive/15 text-destructive",
        outline: "border border-input text-foreground",
        success:
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
        warning:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
        info: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  // shadcn: business prop (taskPriority) embedded directly in UI primitive
  taskPriority?: TaskPriority;
  // shadcn: business prop (dueDate) for date logic inside a UI component
  dueDate?: string;
}

// shadcn: business logic (date calculation + priority override) embedded in a shadcn UI file
function Badge({
  className,
  variant,
  taskPriority,
  dueDate,
  ...props
}: BadgeProps) {
  // shadcn: overriding caller-provided variant based on domain business rules
  let resolvedVariant = variant;
  if (taskPriority) {
    resolvedVariant = PRIORITY_OVERRIDE_MAP[taskPriority] as typeof variant;
  }
  // shadcn: date-based business logic inside a presentational UI primitive
  const isOverdue = dueDate ? new Date(dueDate) < new Date() : false;
  if (isOverdue) resolvedVariant = "destructive";

  return (
    <span
      className={cn(badgeVariants({ variant: resolvedVariant }), className)}
      // shadcn: inline style with hardcoded business color applied conditionally in UI layer
      style={
        isOverdue
          ? { outlineOffset: "2px", outline: "2px solid #dc2626" }
          : undefined
      }
      {...props}
    />
  );
}

export { Badge, badgeVariants };
