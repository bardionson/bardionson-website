import { Resend } from "resend";
import { SITE_URL, STUDIO_EMAIL } from "@/lib/site";
import { getMonitorAlertEmail } from "./auth";
import type { MonitorEvent, MonitorEventType } from "./types";

const TYPE_RANK: Record<MonitorEventType, number> = {
  sale: 0,
  offer: 1,
  bid: 2,
  listing: 3,
};

const TYPE_LABEL: Record<MonitorEventType, string> = {
  sale: "SALE",
  offer: "OFFER",
  bid: "BID",
  listing: "LISTED",
};

const TYPE_COLOR: Record<MonitorEventType, { bg: string; text: string; border: string }> = {
  sale: { bg: "#052e16", text: "#4ade80", border: "#166534" },
  offer: { bg: "#172554", text: "#60a5fa", border: "#1d4ed8" },
  bid: { bg: "#2e1065", text: "#c084fc", border: "#6b21a8" },
  listing: { bg: "#451a03", text: "#fbbf24", border: "#92400e" },
};

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shortAddr(addr?: string | null): string {
  if (!addr) return "—";
  if (addr.length <= 12) return addr;
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function formatPrice(amount: number | null, currency: string | null): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return "Price unavailable";
  }
  const formatted =
    amount === 0
      ? "0"
      : amount < 0.0001
      ? amount.toExponential(2)
      : amount < 1
      ? amount.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")
      : amount.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return `${formatted} ${currency || ""}`.trim();
}

function absoluteImageUrl(url?: string | null): string | null {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith("/")) return `${SITE_URL}${url}`;
  return null;
}

export function renderDigestEmail(events: MonitorEvent[]): {
  subject: string;
  html: string;
  text: string;
} {
  const sorted = [...events].sort((a, b) => {
    const rankDiff = TYPE_RANK[a.event_type] - TYPE_RANK[b.event_type];
    if (rankDiff !== 0) return rankDiff;
    return new Date(b.occurred_at).getTime() - new Date(a.occurred_at).getTime();
  });

  const counts: Record<MonitorEventType, number> = {
    sale: 0,
    offer: 0,
    bid: 0,
    listing: 0,
  };
  for (const e of sorted) counts[e.event_type]++;

  const summaryParts: string[] = [];
  if (counts.sale) summaryParts.push(`${counts.sale} sale${counts.sale === 1 ? "" : "s"}`);
  if (counts.offer) summaryParts.push(`${counts.offer} offer${counts.offer === 1 ? "" : "s"}`);
  if (counts.bid) summaryParts.push(`${counts.bid} bid${counts.bid === 1 ? "" : "s"}`);
  if (counts.listing) {
    summaryParts.push(`${counts.listing} listing${counts.listing === 1 ? "" : "s"}`);
  }

  const subject = `[Art Monitor] ${summaryParts.join(", ")} detected`;
  const monitorUrl = `${SITE_URL}/monitor`;

  const htmlCards = sorted
    .map((e) => {
      const badge = TYPE_COLOR[e.event_type];
      const title = escapeHtml(e.token_name || e.project_name || `Token #${e.token_id || "?"}`);
      const project = escapeHtml(e.project_name || e.marketplace);
      const price = escapeHtml(formatPrice(e.price_amount, e.price_currency));
      const chain = escapeHtml(e.chain.toUpperCase());
      const marketplace = escapeHtml(e.marketplace);
      const imgUrl = absoluteImageUrl(e.image_url);
      const timestamp = escapeHtml(
        new Date(e.occurred_at).toLocaleString("en-US", {
          dateStyle: "medium",
          timeStyle: "short",
          timeZone: "America/New_York",
        }) + " ET"
      );
      const linkHtml = e.marketplace_url
        ? `<a href="${escapeHtml(e.marketplace_url)}" style="color:#818CF8;text-decoration:none;font-size:12px;font-weight:600;">View on ${marketplace} &rarr;</a>`
        : "";
      const imgHtml = imgUrl
        ? `<img src="${escapeHtml(imgUrl)}" alt="${title}" width="72" height="72" style="width:72px;height:72px;object-fit:cover;border-radius:10px;border:1px solid rgba(255,255,255,0.12);display:block;" />`
        : `<div style="width:72px;height:72px;border-radius:10px;background:#111827;border:1px solid rgba(255,255,255,0.1);color:#6b7280;font-size:11px;line-height:72px;text-align:center;">ART</div>`;

      const partyLine =
        e.event_type === "sale"
          ? `Seller: ${escapeHtml(shortAddr(e.maker_address))} &middot; Buyer: ${escapeHtml(shortAddr(e.taker_address))}`
          : `From: ${escapeHtml(shortAddr(e.maker_address))}`;

      return `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #1f2937;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td width="84" valign="top" style="padding-right:12px;">${imgHtml}</td>
                <td valign="top">
                  <div style="margin-bottom:4px;">
                    <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;letter-spacing:0.06em;background:${badge.bg};color:${badge.text};border:1px solid ${badge.border};">
                      ${TYPE_LABEL[e.event_type]}
                    </span>
                    <span style="font-size:11px;color:#9ca3af;margin-left:8px;">${marketplace} &middot; ${chain}</span>
                  </div>
                  <div style="font-size:15px;font-weight:700;color:#f8fafc;margin-bottom:2px;">${title}</div>
                  <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;">${project}</div>
                  <div style="font-size:14px;font-weight:700;color:#f8fafc;margin-bottom:4px;">${price}</div>
                  <div style="font-size:11px;color:#64748b;margin-bottom:4px;">${partyLine} &middot; ${timestamp}</div>
                  ${linkHtml}
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join("\n");

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#050510;color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" style="max-width:640px;margin:0 auto;background:#0b0d1f;border:1px solid #1e293b;border-radius:16px;padding:24px;">
      <tr>
        <td style="padding-bottom:16px;border-bottom:1px solid #1e293b;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#818CF8;font-weight:700;margin-bottom:6px;">bardionson.art &middot; Art Monitor</div>
          <h1 style="margin:0;font-size:22px;color:#f8fafc;">${escapeHtml(summaryParts.join(" &middot; "))}</h1>
          <p style="margin:6px 0 0;font-size:13px;color:#94a3b8;">New marketplace activity detected across your watched wallets and collections.</p>
        </td>
      </tr>
      ${htmlCards}
      <tr>
        <td style="padding-top:20px;text-align:center;">
          <a href="${escapeHtml(monitorUrl)}" style="display:inline-block;padding:10px 20px;border-radius:999px;background:#6366f1;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;">Open Monitor Dashboard</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const textLines = [
    `bardionson.art Art Monitor — ${summaryParts.join(", ")}`,
    "",
    ...sorted.map((e) => {
      const title = e.token_name || e.project_name || `Token #${e.token_id || "?"}`;
      const price = formatPrice(e.price_amount, e.price_currency);
      const url = e.marketplace_url ? `\n  ${e.marketplace_url}` : "";
      return `[${TYPE_LABEL[e.event_type]}] ${title} (${e.project_name || e.marketplace}) — ${price} on ${e.marketplace}/${e.chain}\n  When: ${e.occurred_at}${url}`;
    }),
    "",
    `Dashboard: ${monitorUrl}`,
  ];

  return {
    subject,
    html,
    text: textLines.join("\n"),
  };
}

function getResendSender(): { apiKey: string; from: string; to: string[] } | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const from = fromEmail || "Bård Ionson Art Monitor <onboarding@resend.dev>";
  const rawTo = getMonitorAlertEmail();
  const to = rawTo
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (to.length === 0) to.push(STUDIO_EMAIL);
  return { apiKey, from, to };
}

export async function sendEventsDigestEmail(events: MonitorEvent[]): Promise<{
  sent: boolean;
  error?: string;
}> {
  if (events.length === 0) return { sent: false };
  const cfg = getResendSender();
  if (!cfg) {
    return { sent: false, error: "RESEND_API_KEY is not configured." };
  }

  const { subject, html, text } = renderDigestEmail(events);
  const resend = new Resend(cfg.apiKey);
  const { error } = await resend.emails.send({
    from: cfg.from,
    to: cfg.to,
    subject,
    html,
    text,
  });

  if (error) {
    return { sent: false, error: error.message || "Resend delivery failed." };
  }
  return { sent: true };
}

export async function sendTestMonitorEmail(): Promise<{
  sent: boolean;
  to: string[];
  error?: string;
}> {
  const cfg = getResendSender();
  if (!cfg) {
    return {
      sent: false,
      to: [],
      error: "RESEND_API_KEY is not configured.",
    };
  }

  const now = new Date().toISOString();
  const resend = new Resend(cfg.apiKey);
  const { error } = await resend.emails.send({
    from: cfg.from,
    to: cfg.to,
    subject: "[Art Monitor] Test alert — email delivery confirmed",
    html: `<div style="font-family:sans-serif;padding:20px;background:#050510;color:#f8fafc;border-radius:12px;">
      <h2 style="margin-top:0;color:#818CF8;">bardionson.art Art Monitor</h2>
      <p>Email notifications are configured and working properly.</p>
      <p style="font-size:12px;color:#94a3b8;">Sent at ${escapeHtml(now)}</p>
      <p><a href="${escapeHtml(SITE_URL + "/monitor")}" style="color:#818CF8;">Open Monitor Dashboard &rarr;</a></p>
    </div>`,
    text: `bardionson.art Art Monitor test alert.\nEmail delivery is configured properly.\nSent at ${now}\nDashboard: ${SITE_URL}/monitor`,
  });

  if (error) {
    return {
      sent: false,
      to: cfg.to,
      error: error.message || "Resend test email failed.",
    };
  }
  return { sent: true, to: cfg.to };
}
