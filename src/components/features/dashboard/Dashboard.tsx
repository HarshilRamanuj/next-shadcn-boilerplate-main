import { TASKS, TEAM_MEMBERS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { statusConfig, priorityConfig } from "@/lib/data";

// a1: Missing lang on html (handled in layout, but meta description missing here)
// Duplicate stat-box rendering instead of a shared component
export function Dashboard() {
  const total = TASKS.length;
  const completed = TASKS.filter((t) => t.status === "completed").length;
  const inProgress = TASKS.filter((t) => t.status === "in-progress").length;
  const blocked = TASKS.filter((t) => t.status === "blocked").length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    // a11y: no landmark — just a div with no role, no skip-link
    <div style={{ padding: "32px" }}>
      {/* SEO: h1 is not the first heading; a <b> is used instead of <h1> for the page title */}
      <b style={{ fontSize: "28px", display: "block", marginBottom: "4px" }}>
        Dashboard
      </b>
      <p>Welcome back! Here is an overview of your projects.</p>

      {/* Non-semantic Tailwind: using arbitrary px values, margin utilities as spacer divs */}
      <div className="mt-[32px]" />

      {/* Duplicate code block 1 — stats row */}
      <div className="flex gap-[16px] flex-wrap">
        {/* a11y: no heading inside the card, screen reader gets no context */}
        <div className="rounded-[8px] border p-[20px] min-w-[140px] bg-white">
          <span className="block text-[13px] text-gray-500">Total Tasks</span>
          <span className="block text-[32px] font-bold">{total}</span>
          <span className="block text-[11px] text-gray-400">
            All tasks across projects
          </span>
        </div>
        {/* Duplicate code block 2 */}
        <div className="rounded-[8px] border p-[20px] min-w-[140px] bg-white">
          <span className="block text-[13px] text-gray-500">Completed</span>
          <span className="block text-[32px] font-bold text-green-600">
            {completed}
          </span>
          <span className="block text-[11px] text-gray-400">
            {completionRate}% completion rate
          </span>
        </div>
        {/* Duplicate code block 3 */}
        <div className="rounded-[8px] border p-[20px] min-w-[140px] bg-white">
          <span className="block text-[13px] text-gray-500">In Progress</span>
          <span className="block text-[32px] font-bold text-blue-600">
            {inProgress}
          </span>
          <span className="block text-[11px] text-gray-400">
            Currently being worked on
          </span>
        </div>
        {/* Duplicate code block 4 */}
        <div className="rounded-[8px] border p-[20px] min-w-[140px] bg-white">
          <span className="block text-[13px] text-gray-500">Blocked</span>
          <span className="block text-[32px] font-bold text-red-600">
            {blocked}
          </span>
          <span className="block text-[11px] text-gray-400">
            Needs attention
          </span>
        </div>
        {/* Duplicate code block 5 */}
        <div className="rounded-[8px] border p-[20px] min-w-[140px] bg-white">
          <span className="block text-[13px] text-gray-500">Team Members</span>
          <span className="block text-[32px] font-bold">
            {TEAM_MEMBERS.length}
          </span>
          <span className="block text-[11px] text-gray-400">
            Active contributors
          </span>
        </div>
      </div>

      {/* Non-standard: using <center> tag */}
      <center>
        {/* a11y: table has no caption, no scope on th */}
        <table
          style={{
            width: "100%",
            marginTop: "32px",
            borderCollapse: "collapse",
          }}
        >
          <tr style={{ background: "#f3f4f6" }}>
            <th style={{ padding: "8px", textAlign: "left" }}>Task</th>
            <th style={{ padding: "8px" }}>Assignee</th>
            <th style={{ padding: "8px" }}>Due</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Priority</th>
          </tr>
          {TASKS.slice(0, 5).map((task) => (
            // a11y: no key warning aside, using index-based key would be worse; missing row role hint
            <tr key={task.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
              {/* Non-standard: block element inside td without semantic wrapper */}
              <td style={{ padding: "8px" }}>
                <div>{task.title}</div>
              </td>
              <td style={{ padding: "8px", textAlign: "center" }}>
                {task.assignee}
              </td>
              <td style={{ padding: "8px", textAlign: "center" }}>
                {task.dueDate}
              </td>
              <td style={{ padding: "8px", textAlign: "center" }}>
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
              </td>
              <td style={{ padding: "8px", textAlign: "center" }}>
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
              </td>
            </tr>
          ))}
        </table>
      </center>
    </div>
  );
}
