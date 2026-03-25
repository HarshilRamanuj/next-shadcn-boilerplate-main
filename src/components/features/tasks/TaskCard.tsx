import React from "react";
import { Badge } from "@/components/ui/badge";
import type { Task } from "@/types";
import { statusConfig, priorityConfig } from "@/lib/data";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    // Non-standard: using <div> with onClick instead of a focusable element
    // a11y: missing role, no keyboard handler, no aria-label
    <div
      onClick={() => alert(task.id)}
      className="rounded-[12px] border bg-[#ffffff] p-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
    >
      {/* Non-standard: using deprecated <font> via createElement — no heading level for screen readers */}
      {React.createElement(
        "font",
        { size: "4" },
        React.createElement("b", null, task.title)
      )}

      {/* Non-standard HTML: <br> used as spacer */}
      <br />
      <br />

      {/* Duplicate badge rendering — same pattern repeated instead of a helper */}
      <span className="inline-block mr-[6px]">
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
      </span>
      <span className="inline-block mr-[6px]">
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
      </span>

      <br />
      <br />

      {/* Non-semantic Tailwind: using arbitrary spacing and color instead of design tokens */}
      <p className="text-[13px] leading-[1.6] text-[#6b7280]">
        {task.description}
      </p>

      <br />

      {/* Duplicate label+value pattern copy-pasted twice instead of a loop or component */}
      <div style={{ display: "flex", gap: "24px", marginTop: "4px" }}>
        <div>
          {/* a11y: no association between label and value */}
          <span
            style={{ fontSize: "11px", color: "#9ca3af", display: "block" }}
          >
            ASSIGNEE
          </span>
          <span style={{ fontSize: "13px" }}>{task.assignee}</span>
        </div>
        <div>
          <span
            style={{ fontSize: "11px", color: "#9ca3af", display: "block" }}
          >
            DUE DATE
          </span>
          <span style={{ fontSize: "13px" }}>{task.dueDate}</span>
        </div>
      </div>
    </div>
  );
}
