/**
 * RSVP-ի պատասխանն ուղարկում է Telegram-ի տվյալ կողմի բոտին։
 *
 * Կողմի ընտրությունից կախված օգտագործվում է՝
 *  - bride  → VITE_TELEGRAM_BOT_TOKEN_HAYARPI
 *  - groom  → VITE_TELEGRAM_BOT_TOKEN_DAVID
 *
 * Չատի ID-ն վերցվում է համապատասխան փոփոխականից, իսկ եթե այն սահմանված չէ՝
 * ընդհանուր VITE_TELEGRAM_CHAT_ID-ից։
 */

const env = import.meta.env

const TOKENS = {
  bride: env.VITE_TELEGRAM_BOT_TOKEN_HAYARPI,
  groom: env.VITE_TELEGRAM_BOT_TOKEN_DAVID,
}

const CHAT_IDS = {
  bride: env.VITE_TELEGRAM_CHAT_ID_HAYARPI,
  groom: env.VITE_TELEGRAM_CHAT_ID_DAVID,
}

const FALLBACK_CHAT_ID = env.VITE_TELEGRAM_CHAT_ID

/** Telegram-ը URL-ում սպասում է token առանց «bot» նախածանցի։ */
function normalizeToken(token) {
  return String(token ?? '')
    .trim()
    .replace(/^bot/i, '')
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildMessage(values, side, language) {
  const isEnglish = language === 'en'
  const attending = values.attending === true || values.attending === 'true'

  const lines = [
    `<b>${isEnglish ? 'New RSVP — David & Hayarpi' : 'Նոր RSVP — Դավիթ & Հայարփի'}</b>`,
    '',
    `<b>${isEnglish ? 'Side' : 'Կողմ'}:</b> ${
      side === 'bride'
        ? isEnglish
          ? "Bride's side"
          : 'Հարսի կողմ'
        : isEnglish
          ? "Groom's side"
          : 'Փեսայի կողմ'
    }`,
    `<b>${isEnglish ? 'Name' : 'Անուն'}:</b> ${escapeHtml(values.name)}`,
    `<b>${isEnglish ? 'Attending' : 'Մասնակցում'}:</b> ${
      attending ? (isEnglish ? 'Yes' : 'Այո') : isEnglish ? 'No' : 'Ոչ'
    }`,
  ]

  if (attending) {
    lines.push(
      `<b>${isEnglish ? 'Guests' : 'Հյուրեր'}:</b> ${escapeHtml(values.guests ?? 0)}`,
    )
  }

  if (values.note?.trim()) {
    lines.push(`<b>${isEnglish ? 'Comment' : 'Մեկնաբանություն'}:</b> ${escapeHtml(values.note)}`)
  }

  lines.push(
    '',
    `<i>${escapeHtml(new Date().toLocaleString(isEnglish ? 'en-US' : 'hy-AM'))}</i>`,
  )

  return lines.join('\n')
}

export async function sendRsvp(values, language = 'hy') {
  const side = values.side === 'groom' ? 'groom' : 'bride'
  const token = normalizeToken(TOKENS[side])
  const chatId = String(CHAT_IDS[side] || FALLBACK_CHAT_ID || '').trim()

  if (!token || !chatId) {
    const missing = [
      !token ? (side === 'bride' ? 'VITE_TELEGRAM_BOT_TOKEN_HAYARPI' : 'VITE_TELEGRAM_BOT_TOKEN_DAVID') : null,
      !chatId ? (side === 'bride' ? 'VITE_TELEGRAM_CHAT_ID_HAYARPI' : 'VITE_TELEGRAM_CHAT_ID_DAVID') : null,
    ]
      .filter(Boolean)
      .join(', ')

    throw new Error(`Missing Telegram configuration: ${missing}`)
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: buildMessage(values, side, language),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  })

  if (!response.ok) {
    let detail = ''
    try {
      const data = await response.json()
      detail = data?.description ? `: ${data.description}` : ''
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(`Telegram request failed${detail}`)
  }

  return response.json()
}
