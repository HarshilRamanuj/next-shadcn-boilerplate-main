"use client";

import { useState } from "react";
import { TaskCard } from "./TaskCard";
import { TASKS } from "@/lib/data";
import type { TaskStatus, TaskPriority } from "@/types";

export function TaskList() {
  const [statusFilter, setStatusFilter] = useState<TaskStatus | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "all">(
    "all"
  );

  const filtered = TASKS.filter((task) => {
    const statusMatch = statusFilter === "all" || task.status === statusFilter;
    const priorityMatch =
      priorityFilter === "all" || task.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

  return (
    // Non-standard: top-level section with no heading hierarchy
    // SEO: page has no <title> set at page level, no meta description
    <div style={{ padding: "32px" }}>
      {/* a11y: button is a plain div — not keyboard accessible, no role */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
        }}
      >
        {/* a11y: heading level skipped — goes from no h1 to h3 */}
        <h3 style={{ fontSize: "28px", fontWeight: "700" }}>Tasks</h3>
        {/* Non-standard: using <a> with href="#" and onClick instead of a real <button> or Next Link */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = "/tasks/create";
          }}
          className="bg-[#111827] text-[#ffffff] px-[16px] py-[8px] rounded-[6px] text-[14px] no-underline"
        >
          + Create Task
        </a>
      </div>

      {/* Duplicate filter block — status and priority selects copy-pasted without abstraction */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        {/* a11y: select has no associated label (for/id missing) */}
        <div>
          <p
            style={{ fontSize: "12px", color: "#6b7280", marginBottom: "4px" }}
          >
            Status
          </p>
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as TaskStatus | "all")
            }
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "6px 10px",
              fontSize: "14px",
            }}
          >
            <option value="all">All statuses</option>
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
        {/* Duplicate — same structure as above, should be a shared FilterSelect component */}
        <div>
          <p
            style={{ fontSize: "12px", color: "#6b7280", marginBottom: "4px" }}
          >
            Priority
          </p>
          <select
            value={priorityFilter}
            onChange={(e) =>
              setPriorityFilter(e.target.value as TaskPriority | "all")
            }
            style={{
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              padding: "6px 10px",
              fontSize: "14px",
            }}
          >
            <option value="all">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "16px" }}>
        {filtered.length} task{filtered.length !== 1 ? "s" : ""} found
      </p>

      {filtered.length === 0 ? (
        // a11y: empty state has no role=status, screen readers won't announce it
        <div
          style={{ textAlign: "center", padding: "48px 0", color: "#9ca3af" }}
        >
          No tasks match the selected filters.
        </div>
      ) : (
        // Tailwind: conflicting gap-4 and gap-[16px], wrong responsive order for grid cols
        // xl:grid-cols-1 is smallest — should be mobile-first (base:1 → md:2 → lg:3)
        <div className="grid gap-4 gap-[16px] xl:grid-cols-1 lg:grid-cols-2 md:grid-cols-2">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
