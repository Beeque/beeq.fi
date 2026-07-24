import { ARTIST, FEATURED } from './data/spotify'

const spotifyIcon = `
<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
  <path fill="currentColor" d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12S6.2 22.5 12 22.5 22.5 17.8 22.5 12 17.8 1.5 12 1.5zm4.66 15.2a.94.94 0 0 1-1.29.31c-3.54-2.16-8-2.65-13.25-1.45a.94.94 0 1 1-.42-1.83c3.63-1.34 9.03-.8 12.97 1.62a.94.94 0 0 1 .3 1.35zm1.25-2.78a1.17 1.17 0 0 1-1.61.39c-4.05-2.49-10.22-3.21-15-1.76a1.17 1.17 0 1 1-.68-2.25c5.35-1.62 12.08-.83 16.68 2a1.17 1.17 0 0 1 .39 1.62zm.14-2.9C13.2 8.34 5.7 8.1.9 9.56a1.4 1.4 0 1 1-.82-2.68c5.5-1.68 13.72-1.39 19.12 1.86a1.4 1.4 0 0 1-1.45 2.39z"/>
</svg>
`

export function renderSpotifyPanel(root: HTMLElement): void {
  const tracks = FEATURED.map(
    (item, i) => `
      <a class="track" href="${item.url}" target="_blank" rel="noopener noreferrer" style="--i:${i}">
        <img class="track__cover" src="${item.cover}" alt="" width="48" height="48" loading="lazy" />
        <span class="track__meta">
          <span class="track__title">${item.title}</span>
          <span class="track__kind">${item.kind}</span>
        </span>
        <span class="track__go" aria-hidden="true">↗</span>
      </a>
    `,
  ).join('')

  root.innerHTML = `
    <section class="listen" aria-label="Listen on Spotify">
      <div class="listen__head">
        <img
          class="listen__avatar"
          src="${ARTIST.image}"
          alt="${ARTIST.name}"
          width="88"
          height="88"
        />
        <div class="listen__copy">
          <p class="listen__label">On Spotify</p>
          <h2 class="listen__name">${ARTIST.name}</h2>
          <p class="listen__tag">${ARTIST.tagline}</p>
        </div>
      </div>

      <div class="listen__actions">
        <a
          class="btn btn--primary"
          href="${ARTIST.url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          ${spotifyIcon}
          <span>Open in Spotify</span>
        </a>
        <button type="button" class="btn btn--ghost" id="listen-here">
          Listen here
        </button>
      </div>

      <div class="tracks" role="list">
        ${tracks}
      </div>

      <div class="embed" id="embed-slot" hidden></div>
    </section>
  `

  const button = root.querySelector<HTMLButtonElement>('#listen-here')
  const slot = root.querySelector<HTMLDivElement>('#embed-slot')
  if (!button || !slot) return

  button.addEventListener('click', () => {
    if (!slot.hidden) {
      slot.hidden = true
      slot.innerHTML = ''
      button.textContent = 'Listen here'
      button.setAttribute('aria-expanded', 'false')
      return
    }

    slot.hidden = false
    slot.innerHTML = `
      <iframe
        title="Beeq on Spotify"
        style="border-radius:12px"
        src="${ARTIST.embedUrl}"
        width="100%"
        height="352"
        frameborder="0"
        allowfullscreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    `
    button.textContent = 'Hide player'
    button.setAttribute('aria-expanded', 'true')
    slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  })
}
