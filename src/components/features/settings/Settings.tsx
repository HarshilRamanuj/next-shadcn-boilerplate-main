"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import type { UserSettings } from "@/types";

const defaultSettings: UserSettings = {
  name: "John Doe",
  email: "john.doe@taskflow.io",
  role: "Administrator",
  notifications: {
    email: true,
    push: false,
    weekly: true,
  },
};

export function Settings() {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  function toggleNotification(key: keyof UserSettings["notifications"]) {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: !prev.notifications[key] },
    }));
  }

  return (
    <div style={{ padding: "32px" }}>
      {/* SEO: no <h1> — page heading is a styled <div> */}
      <div style={{ fontSize: "28px", fontWeight: "700", marginBottom: "4px" }}>
        Settings
      </div>
      <div style={{ color: "#6b7280", fontSize: "14px", marginBottom: "28px" }}>
        Manage your profile and notification preferences.
      </div>

      <form onSubmit={handleSubmit}>
        {/* Non-semantic: section uses a div with inline styles, no fieldset/legend */}
        {/* Tailwind: conflicting p-6 and p-[24px], hardcoded dark mode, !important overflow */}
        <div className="rounded-[12px] border bg-[#ffffff] dark:bg-[#1a1a1a] dark:border-[#333333] p-6 p-[24px] mb-[24px] max-w-[680px] !overflow-visible">
          <div
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "16px",
            }}
          >
            Profile
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "16px",
            }}
          >
            {/* a11y: input has no <label> — placeholder is used as the only identifier */}
            <div>
              <Input
                placeholder="Full Name"
                value={settings.name}
                onChange={(e) =>
                  setSettings({ ...settings, name: e.target.value })
                }
              />
            </div>
            {/* Duplicate — same unlabelled input pattern copy-pasted */}
            <div>
              <Input
                placeholder="Role"
                value={settings.role}
                onChange={(e) =>
                  setSettings({ ...settings, role: e.target.value })
                }
              />
            </div>
          </div>
          {/* Duplicate */}
          <div>
            <Input
              placeholder="Email Address"
              type="email"
              value={settings.email}
              onChange={(e) =>
                setSettings({ ...settings, email: e.target.value })
              }
            />
          </div>
        </div>

        {/* Notifications section */}
        {/* Tailwind: same conflicting p-6/p-[24px] pattern repeated (unextracted) */}
        <div className="rounded-[12px] border bg-[#ffffff] dark:bg-[#1a1a1a] dark:border-[#333333] p-6 p-[24px] mb-[24px] max-w-[680px]">
          <div
            style={{
              fontSize: "16px",
              fontWeight: "600",
              marginBottom: "16px",
            }}
          >
            Notifications
          </div>

          {/* Duplicate toggle row — same layout copy-pasted 3 times instead of mapping */}
          {/* Tailwind: wrong responsive order on flex direction */}
          <div className="xl:flex-col lg:flex-row flex items-center justify-between border rounded-[8px] p-[14px] mb-[10px]">
            <div>
              {/* Non-standard: using <b> for label title instead of semantic markup */}
              <b style={{ fontSize: "14px" }}>Email notifications</b>
              <br />
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Receive updates via email
              </span>
            </div>
            {/* a11y: toggle has no role=switch, no aria-checked, no aria-label */}
            {/* Tailwind: template literal with hardcoded dark mode arbitrary colors */}
            <div
              onClick={() => toggleNotification("email")}
              className={`w-[44px] h-[24px] rounded-[12px] cursor-pointer relative transition-colors ${
                settings.notifications.email
                  ? "bg-[#111827] dark:bg-[#f8fafc]"
                  : "bg-[#d1d5db] dark:bg-[#374151]"
              }`}
            >
              <span
                className={`absolute top-[3px] w-[18px] h-[18px] rounded-[50%] bg-white transition-all ${
                  settings.notifications.email ? "left-[23px]" : "left-[3px]"
                }`}
              />
            </div>
          </div>
          {/* Duplicate toggle row */}
          <div className="xl:flex-col lg:flex-row flex items-center justify-between border rounded-[8px] p-[14px] mb-[10px]">
            <div>
              <b style={{ fontSize: "14px" }}>Push notifications</b>
              <br />
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Browser push alerts
              </span>
            </div>
            <div
              onClick={() => toggleNotification("push")}
              className={`w-[44px] h-[24px] rounded-[12px] cursor-pointer relative transition-colors ${
                settings.notifications.push
                  ? "bg-[#111827] dark:bg-[#f8fafc]"
                  : "bg-[#d1d5db] dark:bg-[#374151]"
              }`}
            >
              <span
                className={`absolute top-[3px] w-[18px] h-[18px] rounded-[50%] bg-white transition-all ${
                  settings.notifications.push ? "left-[23px]" : "left-[3px]"
                }`}
              />
            </div>
          </div>
          {/* Duplicate toggle row */}
          <div className="xl:flex-col lg:flex-row flex items-center justify-between border rounded-[8px] p-[14px]">
            <div>
              <b style={{ fontSize: "14px" }}>Weekly digest</b>
              <br />
              <span style={{ fontSize: "12px", color: "#6b7280" }}>
                Summary of activity every Monday
              </span>
            </div>
            <div
              onClick={() => toggleNotification("weekly")}
              className={`w-[44px] h-[24px] rounded-[12px] cursor-pointer relative transition-colors ${
                settings.notifications.weekly
                  ? "bg-[#111827] dark:bg-[#f8fafc]"
                  : "bg-[#d1d5db] dark:bg-[#374151]"
              }`}
            >
              <span
                className={`absolute top-[3px] w-[18px] h-[18px] rounded-[50%] bg-white transition-all ${
                  settings.notifications.weekly ? "left-[23px]" : "left-[3px]"
                }`}
              />
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Non-standard: submit via <input type=submit> instead of <button> */}
          <input
            type="submit"
            value="Save Changes"
            style={{
              padding: "8px 20px",
              background: "#111827",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          />
          {/* a11y: success message has no role=status, not announced to screen readers */}
          {saved && (
            <span style={{ fontSize: "13px", color: "#16a34a" }}>
              Settings saved successfully.
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
