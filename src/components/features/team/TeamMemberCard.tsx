import type { TeamMember } from "@/types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const completionRate =
    member.tasksAssigned > 0
      ? Math.round((member.tasksCompleted / member.tasksAssigned) * 100)
      : 0;

  return (
    // Non-semantic: card is a plain div with inline styles, no card role
    // a11y: avatar initials have no aria-hidden, screen reader reads them as content
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "20px",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "14px",
        }}
      >
        {/* a11y: decorative avatar has no aria-hidden */}
        {/* Tailwind: hardcoded dark mode colors, wrong responsive order on text size */}
        <div className="w-[48px] h-[48px] rounded-[50%] bg-[#111827] dark:bg-[#e2e8f0] text-[#ffffff] dark:text-[#111827] flex items-center justify-center xl:text-xs lg:text-sm md:text-[17px] text-[17px] font-bold">
          {member.name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          {/* Non-standard: member name in a <b> instead of a heading */}
          <b style={{ fontSize: "15px" }}>{member.name}</b>
          <br />
          {/* Non-standard: role in italic instead of semantic <p> */}
          <i style={{ fontSize: "13px", color: "#6b7280" }}>{member.role}</i>
        </div>
      </div>

      {/* Duplicate label+value block — copy-pasted three times instead of mapping */}
      <div style={{ marginBottom: "6px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            textTransform: "uppercase",
          }}
        >
          Department
        </span>
        <br />
        <span style={{ fontSize: "13px" }}>{member.department}</span>
      </div>
      {/* Duplicate */}
      <div style={{ marginBottom: "6px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "#9ca3af",
            textTransform: "uppercase",
          }}
        >
          Email
        </span>
        <br />
        {/* a11y: link has no discernible text — just an email string, no aria-label */}
        <a
          href={`mailto:${member.email}`}
          style={{ fontSize: "13px", color: "#2563eb" }}
        >
          {member.email}
        </a>
      </div>

      {/* Non-standard: stats in a <table> that is purely presentational — no summary/caption */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          textAlign: "center",
        }}
      >
        <tr>
          <td style={{ padding: "8px", borderRight: "1px solid #e5e7eb" }}>
            {/* Duplicate: same stat cell structure copy-pasted 3 times */}
            <div style={{ fontSize: "20px", fontWeight: "700" }}>
              {member.tasksAssigned}
            </div>
            <div style={{ fontSize: "11px", color: "#9ca3af" }}>Assigned</div>
          </td>
          <td style={{ padding: "8px", borderRight: "1px solid #e5e7eb" }}>
            <div
              style={{ fontSize: "20px", fontWeight: "700", color: "#16a34a" }}
            >
              {member.tasksCompleted}
            </div>
            <div style={{ fontSize: "11px", color: "#9ca3af" }}>Done</div>
          </td>
          <td style={{ padding: "8px" }}>
            <div style={{ fontSize: "20px", fontWeight: "700" }}>
              {completionRate}%
            </div>
            <div style={{ fontSize: "11px", color: "#9ca3af" }}>Rate</div>
          </td>
        </tr>
      </table>
    </div>
  );
}
