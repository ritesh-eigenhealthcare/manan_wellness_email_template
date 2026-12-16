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

  it("has no leftover [placeholders] in the default template", () => {
    expect(check().some((i) => i.id.startsWith("ph-"))).toBe(false);
  });

  it("flags a leftover [placeholder]", () => {
    const t = createDoctorInvitation();
    const para = t.sections.find((s) => s.name === "Greeting")!.cells[0].find((b) => b.type === "text")!;
    if (para.type === "text") para.html = "Dear Dr. [Last name],";
    expect(check(t).some((i) => i.message.includes("[Last name]"))).toBe(true);
  });

  it("has no dead links in the default template", () => {
    expect(check().some((i) => i.id.startsWith("href-"))).toBe(false);
  });

  it("only warns, and does not block, when there is no unsubscribe link", () => {
    const i = check().find((x) => x.id === "unsubscribe");
    expect(i?.severity).toBe("warning");
  });

  it("is satisfied once the footer has an unsubscribe link", () => {
    const t = createDoctorInvitation();
    const footer = t.sections.find((s) => s.name === "Footer")!;
    const para = footer.cells[0].find((b) => b.type === "text")!;
    if (para.type === "text") para.html += ` <a href="https://example.com/unsubscribe">Unsubscribe</a>`;
    expect(check(t).some((i) => i.id === "unsubscribe")).toBe(false);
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
    const t = createDoctorInvitation();
    const footer = t.sections.find((s) => s.name === "Footer")!;
    const para = footer.cells[0].find((b) => b.type === "text")!;
    if (para.type === "text") para.html += ` <a href="#">Privacy</a>`;
    expect(check(t).some((i) => i.message.includes("no destination"))).toBe(true);
  });
});
