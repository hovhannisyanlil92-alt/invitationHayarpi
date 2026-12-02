/**
 * RSVP տվյալների ուղարկման լոգիկան։
 * Այժմ պարզապես պատրաստում է payload-ը և գրում console-ում։
 * Իրական սերվեր / Telegram bot միացնելու համար ապակոմենտավորեք fetch-ը ստորև։
 */
export async function sendRsvp(values, language = 'hy') {
  const payload = {
    ...values,
    event:
      language === 'en'
        ? 'David & Hayarpi Wedding'
        : 'Դավիթ & Հայարփի հարսանիք',
    submittedAt: new Date().toISOString(),
  }

  // Օրինակ՝ Telegram-ի համար (փոխարինեք token-ն ու chat id-ն իրականներով)․
  /*
  const text = `Նոր RSVP\nԱնուն: ${payload.name}\nՀեռախոս: ${payload.phone}\nՄասնակցում: ${payload.attending ? 'այո' : 'ոչ'}\nՀյուրեր: ${payload.guests}\nՆշում: ${payload.note ?? '-'}`;
  const response = await fetch(
    `https://api.telegram.org/bot<TOKEN>/sendMessage?chat_id=<CHAT_ID>&parse_mode=HTML&text=${encodeURIComponent(text)}`,
    { method: 'POST' },
  )
  if (!response.ok) throw new Error('Telegram request failed')
  */

  console.info('[RSVP] Պատասխանը պատրաստ է ուղարկման համար՝', payload)
  return payload
}
