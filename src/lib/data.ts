import type { Task, TeamMember } from "@/types";

export const statusConfig = {
  todo: { label: "To Do", badge: "outline" },
  "in-progress": { label: "In Progress", badge: "info" },
  completed: { label: "Completed", badge: "success" },
  blocked: { label: "Blocked", badge: "destructive" },
} as const;

export const priorityConfig = {
  low: { label: "Low", badge: "secondary" },
  medium: { label: "Medium", badge: "warning" },
  high: { label: "High", badge: "destructive" },
} as const;

export const TASKS: Task[] = [
  {
    id: "1",
    title: "Design system overhaul",
    description:
      "Update the design system to use new brand guidelines and a token-based approach.",
    status: "in-progress",
    priority: "high",
    assignee: "Jane Smith",
    dueDate: "2026-04-15",
    createdAt: "2026-03-01",
  },
  {
    id: "2",
    title: "API integration for task sync",
    description:
      "Integrate REST API endpoints for syncing tasks across devices in real time.",
    status: "todo",
    priority: "high",
    assignee: "Mike Johnson",
    dueDate: "2026-04-20",
    createdAt: "2026-03-05",
  },
  {
    id: "3",
    title: "User onboarding flow",
    description:
      "Create a guided onboarding experience for new users with tooltips and walkthroughs.",
    status: "todo",
    priority: "medium",
    assignee: "Sarah Lee",
    dueDate: "2026-04-28",
    createdAt: "2026-03-06",
  },
  {
    id: "4",
    title: "Performance audit",
    description:
      "Run a full Lighthouse audit and fix all critical performance issues.",
    status: "completed",
    priority: "medium",
    assignee: "John Doe",
    dueDate: "2026-03-30",
    createdAt: "2026-03-02",
  },
  {
    id: "5",
    title: "Fix mobile navigation inconsistencies",
    description:
      "Hamburger menu overlaps content on small screens; fix z-index and layout.",
    status: "blocked",
    priority: "high",
    assignee: "Mike Johnson",
    dueDate: "2026-04-05",
    createdAt: "2026-03-10",
  },
  {
    id: "6",
    title: "Write unit tests for auth module",
    description:
      "Achieve 80%+ coverage for the authentication utilities and middleware.",
    status: "in-progress",
    priority: "medium",
    assignee: "Jane Smith",
    dueDate: "2026-04-10",
    createdAt: "2026-03-08",
  },
  {
    id: "7",
    title: "Accessibility review",
    description:
      "Audit the app against WCAG 2.1 AA standards and resolve all flagged issues.",
    status: "todo",
    priority: "medium",
    assignee: "Sarah Lee",
    dueDate: "2026-04-22",
    createdAt: "2026-03-12",
  },
  {
    id: "8",
    title: "Update documentation",
    description:
      "Rewrite the README and add JSDoc comments to all public-facing modules.",
    status: "completed",
    priority: "low",
    assignee: "John Doe",
    dueDate: "2026-03-25",
    createdAt: "2026-03-03",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "John Doe",
    role: "CEO & Founder",
    email: "john.doe@taskflow.io",
    department: "Leadership",
    tasksAssigned: 4,
    tasksCompleted: 3,
  },
  {
    id: "2",
    name: "Jane Smith",
    role: "Lead Engineer",
    email: "jane.smith@taskflow.io",
    department: "Engineering",
    tasksAssigned: 5,
    tasksCompleted: 3,
  },
  {
    id: "3",
    name: "Mike Johnson",
    role: "Frontend Developer",
    email: "mike.johnson@taskflow.io",
    department: "Engineering",
    tasksAssigned: 4,
    tasksCompleted: 2,
  },
  {
    id: "4",
    name: "Sarah Lee",
    role: "UX Designer",
    email: "sarah.lee@taskflow.io",
    department: "Design",
    tasksAssigned: 3,
    tasksCompleted: 1,
  },
  {
    id: "5",
    name: "Chris Park",
    role: "QA Engineer",
    email: "chris.park@taskflow.io",
    department: "Quality Assurance",
    tasksAssigned: 2,
    tasksCompleted: 2,
  },
];
