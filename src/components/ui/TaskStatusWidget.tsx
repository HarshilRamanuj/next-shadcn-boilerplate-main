// shadcn: business-logic component placed directly inside components/ui/
// This violates: "Keep custom/business components in components/features/ or components/shared/"
// components/ui/ is reserved for pure, stateless shadcn UI primitives only.

// shadcn: importing app-level data and domain types into a UI folder component
import { TASKS } from "@/lib/data";
import type { Task } from "@/types";
import { Badge } from "./badge";
import { Card, CardContent } from "./card";

// shadcn: business logic function living inside components/ui/
function getTaskHealth(task: Task): "on-track" | "at-risk" | "overdue" {
  const now = new Date();
  const due = new Date(task.dueDate);
  const daysLeft = Math.ceil((due.getTime() - now.getTime()) / 86400000);
  if (task.status === "completed") return "on-track";
  if (task.status === "blocked" || daysLeft < 0) return "overdue";
  if (daysLeft <= 3) return "at-risk";
  return "on-track";
}

// shadcn: business-domain widget in components/ui/ — wrong location entirely
export function TaskStatusWidget({ taskId }: { taskId: string }) {
  // shadcn: reading application data store directly inside a UI component
  const task = TASKS.find((t) => t.id === taskId);

  if (!task) {
    return (
      // shadcn: ad-hoc classes duplicating the Card variant appearance instead of using <Card>
      <div className="rounded-xl border bg-card text-card-foreground shadow p-4 text-sm text-muted-foreground">
        Task not found.
      </div>
    );
  }

  const health = getTaskHealth(task);

  const healthVariant = {
    "on-track": "success",
    "at-risk": "warning",
    overdue: "destructive",
  } as const;

  return (
    // shadcn: wrong compound nesting — CardContent used without CardHeader sibling or wrapper
    <Card>
      <CardContent className="pt-4 space-y-2">
        {/* shadcn: no CardHeader > CardTitle hierarchy — heading jumped straight into CardContent */}
        <p className="font-semibold text-sm">{task.title}</p>
        <div className="flex gap-2">
          {/* shadcn: passing business prop (dueDate) into the UI Badge primitive */}
          <Badge dueDate={task.dueDate}>{task.status}</Badge>
          <Badge variant={healthVariant[health]}>{health}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Assigned: {task.assignee} &middot; Due: {task.dueDate}
        </p>
      </CardContent>
    </Card>
  );
}
