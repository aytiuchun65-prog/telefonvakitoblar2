// Vercel Serverless Function: /api/order
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel -> Project Settings -> Environment Variables.

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(amount) {
  return `$${Number(amount || 0).toLocaleString("en-US")}`;
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      ok: false,
      code: "MISSING_CONFIG",
      error: "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variable."
    });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { orderId, lang = "uz", customer = {}, items = [], total = 0 } = body;

    if (!customer.name || !customer.phone || !customer.address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok: false, error: "Invalid order payload." });
    }

    const lines = [
      `<b>🛒 NEW TELESHOP ORDER #${escapeHtml(orderId || Date.now())}</b>`,
      `<b>🌐 Language:</b> ${escapeHtml(String(lang).toUpperCase())}`,
      "",
      `<b>👤 Customer:</b> ${escapeHtml(customer.name)}`,
      `<b>📞 Phone:</b> ${escapeHtml(customer.phone)}`,
      `<b>📍 Address:</b> ${escapeHtml(customer.address)}`,
      `<b>💳 Payment:</b> ${escapeHtml(customer.paymentLabel || customer.payment || "N/A")}`,
      customer.registeredEmail
        ? `<b>✅ Registered Account:</b> ${escapeHtml(customer.registeredEmail)}`
        : null,
      customer.note
        ? `<b>📝 Note:</b> ${escapeHtml(customer.note)}`
        : null,
      "",
      "<b>📱 Ordered Items:</b>"
    ].filter((line) => line !== null);

    items.forEach((item, idx) => {
      const qty = Math.max(1, Number(item.qty) || 1);
      const price = Number(item.price) || 0;
      lines.push(
        `${idx + 1}. <b>${escapeHtml(item.name)}</b> (${escapeHtml(item.storage || "")}) — ${qty} × ${formatPrice(price)} = <b>${formatPrice(price * qty)}</b>`
      );
    });

    lines.push("");
    lines.push(`<b>💰 TOTAL: ${formatPrice(total)}</b>`);

    const tgResponse = await fetch(`https://api.telegram.org/bot${encodeURIComponent(token)}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true
      })
    });

    const tgData = await tgResponse.json();
    if (!tgResponse.ok || !tgData.ok) {
      return res.status(502).json({
        ok: false,
        error: tgData.description || "Telegram API error"
      });
    }

    return res.status(200).json({
      ok: true,
      messageId: tgData.result?.message_id || null
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err.message || "Internal server error"
    });
  }
}
