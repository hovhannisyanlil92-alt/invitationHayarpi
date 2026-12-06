import axios from 'axios'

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

function buildMessage(values, side) {
  const attending = values.attending === true || values.attending === 'true'

  const lines = [
    '<b>New RSVP — David & Hayarpi</b>',
    '',
    `<b>Side:</b> ${side === 'bride' ? "Bride's side" : "Groom's side"}`,
    `<b>Name:</b> ${escapeHtml(values.name)}`,
    `<b>Attending:</b> ${attending ? 'Yes' : 'No'}`,
  ]

  if (attending) {
    lines.push(`<b>Guests:</b> ${escapeHtml(values.guests ?? 0)}`)
  }

  if (values.note?.trim()) {
    lines.push(`<b>Comment:</b> ${escapeHtml(values.note)}`)
  }

  lines.push('', `<i>${escapeHtml(new Date().toLocaleString('en-GB'))}</i>`)

  return lines.join('\n')
}

export async function sendRsvp(values) {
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

  try {
    return await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
      chat_id: chatId,
      text: buildMessage(values, side),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    })
  } catch (error) {
    const detail = error?.response?.data?.description
    if (detail) {
      throw new Error(`Telegram request failed: ${detail}`)
    }
    throw error
  }
}
