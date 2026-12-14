import { palette, role } from "@/lib/design/tokens";
import {
  brand,
  button,
  heading,
  iconBadge,
  image,
  linkRow,
  section,
  spacer,
  step,
  text,
  topbar,
} from "./factories";
import { newId } from "./ids";
import type { Block, Template } from "./types";

/** Where the app is deployed. Files in public/images are served from here, so exported emails load them from it. */
export const DEFAULT_IMAGE_BASE_URL = "https://manan-wellness-email-template.vercel.app";

const GUIDE_URL = "https://mananwellness-alpha.web.app/blog/doctor-onboarding-guide";
// 10-digit Indian mobile number given for WhatsApp, with the +91 country code for the wa.me link.
const WHATSAPP_URL = "https://wa.me/918269119798";
const WHATSAPP_DISPLAY = "WhatsApp: +91 82691 19798";

const body = (size = 15) => ({ size, lineHeight: 1.55, padBottom: 0 }) as const;
// The reference uses the brighter Green Normal on buttons and number circles.
const BUTTON_GREEN = palette.green.normal;
const stepTitleColor = palette.green.darkHover;

/** One cell of the "Why join Manan" grid: icon, title, green subtitle, description. */
function feature(icon: string, title: string, subtitle: string, description: string): Block[] {
  return [
    iconBadge(`/images/icons/${icon}.png`),
    heading(title, 3, { padBottom: 8 }),
    text(subtitle, { size: 14, weight: 600, color: role.link, lineHeight: 1.4, padBottom: 12 }),
    text(description, body()),
  ];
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
      preheader: "How Manan works for doctors, and the onboarding guide to get you started.",
      title: "Join Manan Wellness and care for patients online",
      lang: "en",
      imageBaseUrl: DEFAULT_IMAGE_BASE_URL,
    },
    sections: [
      section(
        "Top bar",
        [[topbar("Here's how Manan works for doctors, and the guide to get you started.", "")]],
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
            image("/images/illustration-manan.png", "A blue document with notes and a green profile card, with a purple check mark", {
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
            text("Invitation for doctors", {
              size: 12,
              weight: 600,
              color: role.link,
              align: "center",
              uppercase: true,
              letterSpacing: 0.08,
              lineHeight: 1.4,
              padBottom: 12,
            }),
            heading("Join Manan Wellness and care for patients online", 1, { align: "center", size: 34, padBottom: 16 }),
            text(
              "Manan is a connected mental health and medical care platform. We help patients find the right doctor and book a session, online or in person.",
              { align: "center", lineHeight: 1.6, padBottom: 28 },
            ),
            button("Read the onboarding guide", { href: GUIDE_URL, arrow: false, accent: BUTTON_GREEN, style: { align: "center" } }),
          ],
        ],
        { padTop: 48, padBottom: 48, padX: 48 },
      ),
      section(
        "Greeting",
        [
          [
            text("<b>Dear Dr. [Last name],</b>", { color: role.heading, padBottom: 8 }),
            text(
              "I'm [sender name], [role] at Manan Wellness. We're building a team of caring doctors for patients with depression, anxiety, sleep and stress concerns, and we'd love you to be one of them.",
              { lineHeight: 1.65, padBottom: 0 },
            ),
          ],
        ],
        { padTop: 64, padBottom: 32 },
      ),
      section("Why join heading", [[heading("Why join Manan", 2, { padBottom: 0 })]], {
        padTop: 32,
        padBottom: 24,
      }),
      section(
        "Why join, row 1",
        [
          feature(
            "mic",
            "AI Scribe",
            "Simplified clinical documentation",
            "Focus on your patients while AI Scribe helps manage consultation documentation. It converts consultation conversations into structured clinical notes, including key observations, findings, diagnoses, and treatment plans. You can review and edit the generated notes before saving them.",
          ),
          feature(
            "description",
            "Customisable Prescription",
            "Easy prescription management",
            "Create and manage digital prescriptions with ease. Add medications, dosages, instructions, and other treatment details according to your clinical requirements. Customise prescriptions to suit individual patient needs and generate them conveniently.",
          ),
        ],
        { padTop: 0, padBottom: 40, gap: 32 },
      ),
      section(
        "Why join, row 2",
        [
          feature(
            "calendar-month",
            "Automated Scheduling",
            "Manage your availability",
            "Manage your consultation availability in just a few steps. Set appointment durations, breaks between sessions, consultation charges, and available time slots. Patients can book appointments based on your availability, making scheduling more organised and convenient.",
          ),
          feature(
            "videocam",
            "Video Consultations & Follow-ups",
            "Care beyond the clinic",
            "Connect with your patients through online video consultations without geographical limitations. Conduct follow-up sessions, review patient progress, and maintain continuity of care through convenient virtual consultations.",
          ),
        ],
        { padTop: 0, padBottom: 64, gap: 32 },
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
            heading("Read the guide", 3, { color: stepTitleColor, padBottom: 8 }),
            text("What Manan asks of doctors, and [terms or fee model].", body()),
          ],
          [
            step("2", BUTTON_GREEN),
            heading("Share your details", 3, { color: stepTitleColor, padBottom: 8 }),
            text("Registration, qualifications and your hours.", body()),
          ],
          [
            step("3", BUTTON_GREEN),
            heading("Start consulting", 3, { color: stepTitleColor, padBottom: 8 }),
            text("Once verified, patients can book you.", body()),
          ],
        ],
        { bg: role.bandNeutral, padTop: 0, padBottom: 48 },
      ),
      section(
        "Ready",
        [
          [
            heading("Ready when you are", 2, { align: "center", size: 32, padBottom: 16 }),
            text(
              "Everything you need is in the onboarding guide. Have a question first? Message us on WhatsApp.",
              { align: "center", padBottom: 0 },
            ),
          ],
        ],
        { padTop: 72, padBottom: 32 },
      ),
      section(
        "Calls to action",
        [
          [button("Join Manan", { href: GUIDE_URL, fullWidth: true, accent: BUTTON_GREEN })],
          [
            button("Chat on WhatsApp", {
              href: WHATSAPP_URL,
              variant: "secondary",
              arrow: false,
              fullWidth: true,
              icon: "/images/icons/chat.png",
              accent: BUTTON_GREEN,
            }),
          ],
        ],
        { padTop: 0, padBottom: 64 },
      ),
      section(
        "Signature",
        [
          [
            text("Warm regards,", { color: role.heading, padBottom: 4 }),
            text("<b>[Sender name]</b>", { color: role.heading, padBottom: 4 }),
            text("[Role], Manan Wellness", { padBottom: 4 }),
            text(WHATSAPP_DISPLAY, { padBottom: 32 }),
            text("Manan Wellness is part of eigenhealthcare. [One fact you can stand behind.]", {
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
            text("[Doctor partnerships email] · [Postal address of the clinic or company]", {
              size: 12,
              color: role.meta,
              lineHeight: 1.5,
              padBottom: 12,
            }),
            linkRow(
              [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ],
              { size: 12, padBottom: 12 },
            ),
            text(
              `You're receiving this because we'd like to invite you to join Manan Wellness as a consulting doctor. <a href="#">Unsubscribe</a>`,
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
