import { describe, expect, it } from "vitest";
import { sanitizeInline } from "./sanitize";

describe("sanitizeInline", () => {
  it("keeps bold, italic and line breaks", () => {
    expect(sanitizeInline("<b>Hi</b> <i>there</i><br>x", "#000")).toBe(
      "<strong>Hi</strong> <em>there</em><br>x",
    );
  });
  it("drops scripts and unknown tags but keeps their text", () => {
    const out = sanitizeInline(`a<script>alert(1)</script><span style="x">b</span>`, "#000");
    expect(out).not.toContain("<script");
    expect(out).not.toContain("<span");
    expect(out).toContain("b");
  });
  it("neutralises unsafe hrefs and styles links", () => {
    const out = sanitizeInline(`<a href="javascript:alert(1)" onclick="x()">go</a>`, "#277E3E");
    expect(out).toBe(`<a href="#" style="color:#277E3E;text-decoration:underline;">go</a>`);
  });
  it("keeps https links and escapes stray ampersands", () => {
    const out = sanitizeInline(`<a href='https://a.test/?x=1&y=2'>A & B</a>`, "#000");
    expect(out).toContain(`href="https://a.test/?x=1&amp;y=2"`);
    expect(out).toContain("A &amp; B");
  });
  it("turns editor <div> lines into breaks", () => {
    expect(sanitizeInline("one<div>two</div>", "#000")).toBe("one<br>two");
  });
});
