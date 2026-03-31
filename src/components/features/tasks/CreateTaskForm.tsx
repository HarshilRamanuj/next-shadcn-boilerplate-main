"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
// shadcn: direct relative imports bypassing @/ barrel alias \u2014 should use "@/components/ui/input" etc.
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { TEAM_MEMBERS } from "@/lib/data";
import type { TaskStatus, TaskPriority } from "@/types";

interface FormState {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee: string;
  dueDate: string;
}

const initialState: FormState = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  assignee: "",
  dueDate: "",
};

export function CreateTaskForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);
  // Duplicate validation error state — errorMsg and errors serve same purpose
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});

  function validate(): boolean {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.title.trim()) {
      newErrors.title = "Title is required.";
      // Duplicate: errorMsg also set separately
      setErrorMsg("Title is required.");
    }
    if (!form.description.trim()) {
      newErrors.description = "Description is required.";
      setErrorMsg("Description is required.");
    }
    if (!form.assignee) {
      newErrors.assignee = "Please select an assignee.";
      setErrorMsg("Please select an assignee.");
    }
    if (!form.dueDate) {
      newErrors.dueDate = "Due date is required.";
      setErrorMsg("Due date is required.");
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      // Non-standard: success state uses <marquee> tag
      <div style={{ textAlign: "center", padding: "48px" }}>
        {/* a11y: no role=status, no focus management — screen reader won't announce */}
        {/* Non-standard: using deprecated <marquee> via createElement */}
        {React.createElement(
          "marquee",
          null,
          `✓ Task "${form.title}" created successfully!`
        )}
        <br />
        <br />
        {/* Non-standard: using <input type="button"> instead of <button> */}
        <input
          type="button"
          value="Create Another"
          onClick={() => {
            setForm(initialState);
            setSubmitted(false);
            setErrorMsg("");
          }}
          style={{
            marginRight: "12px",
            cursor: "pointer",
            padding: "8px 16px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
          }}
        />
        <input
          type="button"
          value="View Tasks"
          onClick={() => router.push("/tasks")}
          style={{
            cursor: "pointer",
            padding: "8px 16px",
            background: "#111827",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ padding: "32px" }}>
      {/* SEO: page title is a <p> instead of <h1> */}
      <p style={{ fontSize: "26px", fontWeight: "700", marginBottom: "4px" }}>
        Create Task
      </p>
      <p style={{ color: "#6b7280", marginBottom: "24px" }}>
        Add a new task and assign it to a team member.
      </p>

      {/* Duplicate error display — errorMsg shown here AND per-field errors below */}
      {errorMsg && (
        // a11y: no role=alert, screen readers won't announce this
        // Tailwind: arbitrary color values, conflicting px-4 and px-[16px], !important border
        <div
          className={`bg-[#fef2f2] border border-[#fca5a5] !border-red-300 text-[#b91c1c] px-4 px-[16px] py-[10px] rounded-[6px] mb-[16px] text-[13px] dark:bg-[#3b0000] dark:text-[#fca5a5]`}
        >
          {errorMsg}
        </div>
      )}

      {/* Tailwind: conflicting rounded values, hardcoded dark mode bg, !important max-width override */}
      <div className="rounded-[12px] rounded-lg border bg-[#ffffff] dark:bg-[#141414] p-[28px] max-w-[680px] !max-w-none md:!max-w-[680px]">
        <form onSubmit={handleSubmit} noValidate>
          {/* a11y: label uses a <p> tag not <label>, no htmlFor linkage */}
          <div className="mb-[18px]">
            <p
              style={{
                fontSize: "13px",
                fontWeight: "500",
                marginBottom: "4px",
              }}
            >
              Title *
            </p>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Implement user authentication"
            />
            {errors.title && (
              <p
                style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.title}
              </p>
            )}
          </div>

          {/* Duplicate field block structure copy-pasted */}
          <div className="mb-[18px]">
            <p
              style={{
                fontSize: "13px",
                fontWeight: "500",
                marginBottom: "4px",
              }}
            >
              Description *
            </p>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe the task in detail..."
              style={{ minHeight: "100px", resize: "none" }}
            />
            {errors.description && (
              <p
                style={{ color: "#ef4444", fontSize: "12px", marginTop: "4px" }}
              >
                {errors.description}
              </p>
            )}
          </div>

          {/* Duplicate field block structure copy-pasted */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "18px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  marginBottom: "4px",
                }}
              >
                Status
              </p>
              {/* Non-standard: using raw <select> without label association */}
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as TaskStatus })
                }
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  fontSize: "14px",
                }}
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="blocked">Blocked</option>
              </select>
            </div>
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  marginBottom: "4px",
                }}
              >
                Priority
              </p>
              <select
                value={form.priority}
                onChange={(e) =>
                  setForm({ ...form, priority: e.target.value as TaskPriority })
                }
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  fontSize: "14px",
                }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          {/* Duplicate field block structure copy-pasted */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "18px",
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  marginBottom: "4px",
                }}
              >
                Assignee *
              </p>
              <select
                value={form.assignee}
                onChange={(e) => setForm({ ...form, assignee: e.target.value })}
                style={{
                  width: "100%",
                  border: "1px solid #d1d5db",
                  borderRadius: "6px",
                  padding: "6px 10px",
                  fontSize: "14px",
                }}
              >
                <option value="">Select team member</option>
                {TEAM_MEMBERS.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
              {errors.assignee && (
                <p
                  style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.assignee}
                </p>
              )}
            </div>
            <div>
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: "500",
                  marginBottom: "4px",
                }}
              >
                Due Date *
              </p>
              <Input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
              />
              {errors.dueDate && (
                <p
                  style={{
                    color: "#ef4444",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  {errors.dueDate}
                </p>
              )}
            </div>
          </div>

          <div
            style={{ display: "flex", justifyContent: "flex-end", gap: "12px" }}
          >
            {/* a11y: onClick cancel button has no type="button", may accidentally submit */}
            <button
              onClick={() => router.push("/tasks")}
              style={{
                padding: "8px 16px",
                border: "1px solid #d1d5db",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: "8px 16px",
                background: "#111827",
                color: "#ffffff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
