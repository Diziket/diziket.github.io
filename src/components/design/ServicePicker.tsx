"use client";
// Contact form "What do you need?": pick the service area first, then the
// service inside it, so neither list is long. Sends "area" and "service".
import { useState, type CSSProperties } from "react";
import { navServiceGroups } from "@/lib/content";

const GROUPS: { title: string; items: string[] }[] = [
  ...navServiceGroups.map((g) => ({
    title: g.title,
    items: g.title === "Digital Experiences" ? ["New website", "Website redesign", ...g.links.slice(1).map((l) => l.label)] : g.links.map((l) => l.label),
  })),
  { title: "Something else", items: ["Free website audit", "Not sure yet"] },
];

const label: CSSProperties = { display: "flex", flexDirection: "column", gap: "6px", fontSize: "14px", fontWeight: 500 };

export function ServicePicker() {
  const [area, setArea] = useState("");
  const group = GROUPS.find((g) => g.title === area);
  const only = group?.items.length === 1 ? group.items[0] : undefined;

  return (
    <>
      <label style={label}>
        <span>
          {"What do you need?"} <span aria-hidden="true">*</span>
        </span>
        <select name="area" required value={area} onChange={(e) => setArea(e.target.value)}>
          <option value="" disabled>
            {"Choose a service area"}
          </option>
          {GROUPS.map((g) => (
            <option key={g.title}>{g.title}</option>
          ))}
        </select>
      </label>
      <label style={label}>
        <span>
          {"Service"} <span aria-hidden="true">*</span>
        </span>
        {/* key resets the choice whenever the area changes */}
        <select key={area} name="service" required disabled={!group} defaultValue={only ?? ""}>
          <option value="" disabled>
            {group ? "Choose a service" : "Pick an area first"}
          </option>
          {group?.items.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
    </>
  );
}
