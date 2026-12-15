import { describe, expect, it } from "vitest";
import { renderEmail } from "@/lib/email/render-email";
import { createDoctorInvitation } from "@/lib/template/doctor-invitation";
import { runChecks } from "./checks";

const check = (t = createDoctorInvitation()) => runChecks(t, renderEmail(t, { mode: "export" }));

describe("runChecks", () => {
  it("has no image problems by default: the deployed site hosts the assets", () => {
    expect(check().some((i) => i.id === "local-images" || i.id.startsWith("img-"))).toBe(false);
  });

  it("groups local-image problems into a single error when no base URL is set", () => {
    const t = createDoctorInvitation();
    t.settings.imageBaseUrl = "";
    const issues = check(t);
    expect(issues.filter((i) => i.id === "local-images")).toHaveLength(1);
    expect(issues.filter((i) => i.id.startsWith("img-"))).toHaveLength(0);
  });

  it("clears the image error once a hosted https base URL is set", () => {
    const t = createDoctorInvitation();
    t.settings.imageBaseUrl = "https://cdn.test";
    expect(check(t).some((i) => i.id === "local-images")).toBe(false);
  });

  it("flags leftover [placeholders]", () => {
    const messages = check().map((i) => i.message);
    expect(messages.some((m) => m.includes("[Sender name]"))).toBe(true);
  });

  it("finds the unsubscribe link in the default footer", () => {
    expect(check().some((i) => i.id === "unsubscribe")).toBe(false);
  });

  it("errors when there is no unsubscribe link", () => {
    const t = createDoctorInvitation();
    t.sections = t.sections.filter((s) => s.name !== "Footer");
    expect(check(t).some((i) => i.id === "unsubscribe")).toBe(true);
  });

  it("flags an uploaded image without a public URL", () => {
    const t = createDoctorInvitation();
    const img = t.sections.find((s) => s.name === "Illustration")!.cells[0].find((b) => b.type === "image")!;
    if (img.type === "image") img.src = "idb:img_1";
    expect(check(t).some((i) => i.severity === "error" && i.targetId === img.id)).toBe(true);
  });

  it("does not ask for a link on a top bar that has none", () => {
    expect(check().some((i) => i.message.includes("View in browser"))).toBe(false);
  });

  it("flags links that still point at #", () => {
    expect(check().some((i) => i.message.includes("no link") || i.message.includes("no destination"))).toBe(true);
  });
});
