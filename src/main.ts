import './styles.css'
import { initCanvasBackground } from './canvas-bg'
import { renderSpotifyPanel } from './spotify-panel'

const brand = 'beeq'
  .split('')
  .map((ch, i) => {
    const cls = ch === 'e' && i === 1 ? 'brand__letter brand__dot' : 'brand__letter'
    return `<span class="${cls}" style="--i:${i}">${ch}</span>`
  })
  .join('')

const app = document.querySelector<HTMLElement>('#app')
if (!app) {
  throw new Error('#app missing')
}

app.innerHTML = `
  <header class="hero">
    <h1 class="brand" aria-label="beeq">${brand}</h1>
    <p class="hero__domain">beeq.fi</p>
    <p class="hero__line">Music for late nights and long roads.</p>
  </header>
  <div id="spotify-root"></div>
`

const canvas = document.querySelector<HTMLCanvasElement>('#bg')
if (canvas) {
  initCanvasBackground(canvas)
}

const spotifyRoot = document.querySelector<HTMLElement>('#spotify-root')
if (spotifyRoot) {
  renderSpotifyPanel(spotifyRoot)
}
