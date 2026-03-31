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

      {/* Non-semantic Tailwind: conflicting gap-4 and gap-[16px], wrong responsive order */}
      {/* Tailwind: !important overrides grid layout */}
      <div
        className="grid gap-4 gap-[16px] xl:grid-cols-1 lg:grid-cols-2 !grid-flow-dense"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}
      >
        {TEAM_MEMBERS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
