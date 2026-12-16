import { palette, role } from "@/lib/design/tokens";
import {
  brand,
  button,
  heading,
  image,
  section,
  spacer,
  step,
  text,
  topbar,
} from "./factories";
import { newId } from "./ids";
import type { Section, Template } from "./types";

/**
 * Address of the folder that holds the files from public/images (logo, illustration, icons).
 * Exported emails load their images from here, so this folder must be live on the website.
 */
export const DEFAULT_IMAGE_BASE_URL = "https://mananwellness.com/template";

/** The hero and feature art, as SVG files on the website. Gmail and Outlook do not display SVG. */
const art = (name: string) => `${DEFAULT_IMAGE_BASE_URL}/${name}.svg`;

const GUIDE_URL = "https://mananwellness.com/blog/doctor-onboarding-guide";
// 10-digit Indian mobile number given for WhatsApp, with the +91 country code for the wa.me link.
const WHATSAPP_URL = "https://wa.me/918269119798";
const WHATSAPP_DISPLAY = "WhatsApp: +91 82691 19798";

const body = (size = 15) => ({ size, lineHeight: 1.55, padBottom: 0 }) as const;
// The reference uses the brighter Green Normal on buttons and number circles.
const BUTTON_GREEN = palette.green.normal;
// Text in the "How it works" band is dark green, titles and descriptions alike.
const stepColor = role.headingOnGreen;
const stepBody = () => ({ ...body(), color: stepColor });

/** One "What doctors use" row: illustration beside a title and short description, sides alternating. */
function featureRow(
  n: number,
  picture: string,
  alt: string,
  title: string,
  description: string,
  padBottom = 32,
): Section {
  return section(
    `Feature ${n}`,
    [
      [image(art(picture), alt, { width: 240, style: { align: "center" } })],
      [heading(title, 3, { padBottom: 8 }), text(description, body())],
    ],
    // The picture stays first in the list so it leads on mobile; even rows flip it to the right.
    { padTop: 0, padBottom, gap: 32, valign: "middle", reverse: n % 2 === 0 },
    [49.3, 50.7],
  );
}

/** Rebuilds reference/doctor_invitation_mail_ref.png using DESIGN.md tokens. */
export function createDoctorInvitation(): Template {
  const now = Date.now();
  return {
    id: newId("tpl"),
    name: "Doctor invitation",
    createdAt: now,
    updatedAt: now,
    settings: {
      pageBg: role.pageBg,
      font: "jakarta",
      preheader: "How consulting through Manan works, and the onboarding guide for doctors.",
      title: "Consulting with patients online, through Manan Wellness",
      lang: "en",
      imageBaseUrl: DEFAULT_IMAGE_BASE_URL,
    },
    sections: [
      section(
        "Top bar",
        [[topbar("A short note about working with Manan Wellness as a consulting doctor.", "")]],
        { bg: role.pageBg, padTop: 24, padBottom: 0, padX: 24 },
      ),
      section(
        "Brand",
        [[brand("/images/manan-mark-green.png", "Manan Wellness")]],
        { bg: role.pageBg, padTop: 24, padBottom: 24, padX: 24 },
      ),
      section(
        "Illustration",
        [
          [
            image(art("illustration1"), "A blue document with notes and a green profile card, with a purple check mark", {
              width: 380,
              style: { align: "center" },
            }),
          ],
        ],
        { bg: role.illustrationBg, padTop: 40, padBottom: 40, padX: 0, radiusTop: 24 },
      ),
      section(
        "Hero",
        [
          [
            text("A note for doctors", {
              size: 12,
              weight: 600,
              color: role.link,
              align: "center",
              letterSpacing: 0.08,
              lineHeight: 1.4,
              padBottom: 12,
            }),
            heading("Consulting with patients online, through Manan Wellness", 1, {
              align: "center",
              size: 34,
              letterSpacing: 0,
              padBottom: 16,
            }),
            text(
              "Manan Wellness is a mental health and medical care platform. Patients use it to find a doctor and book a consultation, online or in person. Here is how it works for doctors.",
              { align: "center", lineHeight: 1.6, padBottom: 28 },
            ),
            button("Read the onboarding guide", {
              href: GUIDE_URL,
              arrow: false,
              accent: BUTTON_GREEN,
              style: { align: "center", weight: 600 },
            }),
          ],
        ],
        { padTop: 48, padBottom: 48, padX: 48 },
      ),
      section(
        "Greeting",
        [
          [
            text("<b>Dear Doctor,</b>", { size: 17, color: role.heading, padBottom: 8 }),
            text(
              "I'm writing from Manan Wellness. We work with doctors who see patients with depression, anxiety, sleep and stress concerns, and I thought you might like to know what that looks like.",
              { size: 17, lineHeight: 1.6, padBottom: 0 },
            ),
          ],
        ],
        { padTop: 24, padBottom: 32 },
      ),
      section("Features heading", [[heading("What doctors use in the Manan app", 2, { padBottom: 0 })]], {
        padTop: 32,
        padBottom: 24,
      }),
      featureRow(
        1,
        "img_consultation",
        "A doctor and a patient on a video call",
        "In-app video consultations",
        "Consult patients over secure video, right inside the Manan app. No links or extra tools needed.",
      ),
      featureRow(
        2,
        "img_prescription",
        "Clinical notes with a microphone and a prescription",
        "AI scribe and prescription",
        "AI Scribe turns your consultation into clinical notes. You can also create and send digital prescriptions in a few taps.",
      ),
      featureRow(
        3,
        "img_scheduling",
        "A calendar with a clock",
        "Follow-up scheduling",
        "Set your availability once. Patients book open slots, and follow-ups are scheduled and reminded for you.",
      ),
      featureRow(
        4,
        "img_health_records",
        "A patient record folder with a health chart",
        "Clinical health records",
        "Keep each patient's notes, prescriptions and history together in one secure, organised record.",
        64,
      ),
      section(
        "How it works heading",
        [[heading("How it works", 2, { color: role.headingOnGreen, padBottom: 0 })]],
        { bg: role.bandNeutral, padTop: 48, padBottom: 24 },
      ),
      section(
        "How it works",
        [
          [
            step("1", BUTTON_GREEN),
            heading("Read the guide", 3, { color: stepColor, padBottom: 8 }),
            text("What Manan asks of doctors, and how the platform works.", stepBody()),
          ],
          [
            step("2", BUTTON_GREEN),
            heading("Share your details", 3, { color: stepColor, padBottom: 8 }),
            text("Registration, qualifications and your hours.", stepBody()),
          ],
          [
            step("3", BUTTON_GREEN),
            heading("Start consulting", 3, { color: stepColor, padBottom: 8 }),
            text("Once verified, patients can book you.", stepBody()),
          ],
        ],
        { bg: role.bandNeutral, padTop: 0, padBottom: 48 },
      ),
      section(
        "Ready",
        [
          [
            heading("If this sounds useful", 2, { align: "center", size: 32, padBottom: 16 }),
            text(
              "The onboarding guide covers everything in detail. If you have a question first, you can message me on WhatsApp.",
              { align: "center", padBottom: 0 },
            ),
          ],
        ],
        { padTop: 72, padBottom: 32 },
      ),
      section(
        "Calls to action",
        [
          [
            button("Open the guide", {
              href: GUIDE_URL,
              compact: true,
              accent: BUTTON_GREEN,
              style: { align: "right", size: 14, weight: 600 },
            }),
          ],
          [
            button("Message on WhatsApp", {
              href: WHATSAPP_URL,
              variant: "secondary",
              arrow: false,
              compact: true,
              icon: "/images/icons/chat.png",
              accent: BUTTON_GREEN,
              style: { align: "left", size: 14, weight: 600 },
            }),
          ],
        ],
        { padTop: 0, padBottom: 32, mobileCenter: true },
        [44.8, 55.2],
      ),
      section(
        "Signature",
        [
          [
            text("Warm regards,", { color: role.heading, padBottom: 4 }),
            text("<b>The Manan Wellness team</b>", { color: role.heading, padBottom: 4 }),
            text(WHATSAPP_DISPLAY, { padBottom: 32 }),
            text("Manan Wellness is part of eigenhealthcare.", {
              size: 14,
              lineHeight: 1.5,
              padBottom: 8,
            }),
            text("<b>Patient information on Manan is kept confidential.</b>", {
              size: 14,
              color: role.heading,
              lineHeight: 1.5,
              padBottom: 0,
            }),
          ],
        ],
        { padTop: 56, padBottom: 56 },
      ),
      section(
        "Footer brand",
        [
          [image("/images/manan-mark-grey.png", "Manan Wellness", { width: 40, style: { padBottom: 0 } })],
          [text("mananwellness.com", { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 0 })],
        ],
        { bg: role.footerBg, padTop: 40, padBottom: 12, valign: "middle" },
        [10, 90],
      ),
      section(
        "Footer",
        [
          [
            text(
              `You're receiving this one-time note because we thought you might be interested in consulting with Manan Wellness.`,
              { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 0 },
            ),
          ],
        ],
        { bg: role.footerBg, padTop: 0, padBottom: 40, radiusBottom: 24 },
      ),
      section("Page end", [[spacer(32)]], { bg: role.pageBg, padTop: 0, padBottom: 0, padX: 0 }),
    ],
  };
}

export function createBlankTemplate(): Template {
  const now = Date.now();
  return {
    id: newId("tpl"),
    name: "Untitled email",
    createdAt: now,
    updatedAt: now,
    settings: {
      pageBg: role.pageBg,
      font: "inter",
      preheader: "",
      title: "Untitled email",
      lang: "en",
      imageBaseUrl: DEFAULT_IMAGE_BASE_URL,
    },
    sections: [
      section(
        "Hero",
        [
          [
            image("/images/manan-logo.png", "Manan Wellness", { width: 70, style: { padBottom: 40 } }),
            heading("Write your headline", 1),
            text("Say what this email is and what the reader gets.", {
              size: 18,
              lineHeight: 1.5,
              padBottom: 32,
            }),
            button("Primary action"),
          ],
        ],
        { padTop: 48, padBottom: 48 },
      ),
    ],
  };
}
