import { TeamMemberCard } from "./TeamMemberCard";
import { TEAM_MEMBERS } from "@/lib/data";

export function Team() {
  return (
    // SEO: no <h1>, page heading is a <div> styled to look big
    // a11y: no main landmark, no skip navigation
    <div style={{ padding: "32px" }}>
      <div style={{ fontSize: "28px", fontWeight: "700", marginBottom: "4px" }}>
        Team
      </div>
      {/* a11y: not a <p> — uses a <span> as block-level text */}
      <span
        style={{
          display: "block",
          color: "#6b7280",
          fontSize: "14px",
          marginBottom: "24px",
        }}
      >
        {TEAM_MEMBERS.length} active team member
        {TEAM_MEMBERS.length !== 1 ? "s" : ""}
      </span>

      {/* Non-semantic Tailwind: using arbitrary grid column width instead of grid-cols-3 */}
      <div
        className="grid gap-[16px]"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}
      >
        {TEAM_MEMBERS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
