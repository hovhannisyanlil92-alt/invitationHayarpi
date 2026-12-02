# Hayarpi Wedding Invite

Հարսանիքի հրավերի կայք՝ React + Vite + Ant Design-ով։

## Գործարկում

```bash
pnpm install
pnpm dev      # մշակման սերվեր
pnpm build    # production build
pnpm lint     # ESLint ստուգում
```

## Կառուցվածք

```
public/
  images/    hero-bg.jpg, venue.jpg (դեռ պետք է ավելացնել)
  audio/     music.mp3 (դեռ պետք է ավելացնել)
  favicon.ico, favicon.svg
src/
  assets/    fonts/ (տեղային հայկական տառատեսակներ), icons/ (SVG պատկերակներ)
  data/      inviteTexts.js — կայքի ԲՈԼՈՐ տեքստերը
  styles/    variables.css, global.css, antdTheme.js
  components/  MusicPlayer/
  sections/    Hero → Greeting → Calendar → Countdown → EventDetails → Rsvp → Footer
```

## Ինչ փոխել նախքան տեղադրումը

1. `src/data/inviteTexts.js` — անուններ, ամսաթիվ, հասցեներ, տեքստեր։
2. `public/images/hero-bg.jpg` և `public/images/venue.jpg` — լուսանկարներ։
3. `public/audio/music.mp3` — ֆոնային երաժշտություն։
4. `src/assets/fonts/` — ցանկության դեպքում ավելացրեք հայկական տառատեսակներ և
   ապակոմենտավորեք `@font-face`-ները `src/styles/variables.css`-ում։
5. `src/sections/RsvpSection/rsvpService.js` — միացրեք իրական սերվերը կամ Telegram bot-ը
   (օրինակը ֆայլում կա մեկնաբանված)։

Լուսանկարները բացակայելու դեպքում էջը ցուցադրվում է գրադիենտ ֆոներով՝ առանց կոտրված տեսքի։
# invitationHayarpi
