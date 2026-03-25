import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/types";
import { statusConfig, priorityConfig } from "@/lib/data";

interface RecentTasksProps {
  tasks: Task[];
}

export function RecentTasks({ tasks }: RecentTasksProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Recent Tasks</CardTitle>
        <Button asChild variant="outline" size="sm">
          <Link href="/tasks">View All</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <div className="min-w-0 space-y-1">
                <p className="truncate text-sm font-medium">{task.title}</p>
                <p className="text-xs text-muted-foreground">
                  Assigned to {task.assignee} &middot; Due {task.dueDate}
                </p>
              </div>
              <div className="ml-4 flex flex-shrink-0 items-center gap-2">
                <Badge
                  variant={
                    priorityConfig[task.priority].badge as
                      | "secondary"
                      | "warning"
                      | "destructive"
                  }
                >
                  {priorityConfig[task.priority].label}
                </Badge>
                <Badge
                  variant={
                    statusConfig[task.status].badge as
                      | "outline"
                      | "info"
                      | "success"
                      | "destructive"
                  }
                >
                  {statusConfig[task.status].label}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
