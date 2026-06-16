export const BASE_URL = 'https://sandbox.apis.eagleview.com'
const API_KEY = import.meta.env.VITE_EV_API_KEY

function apiBase() {
  return import.meta.env.DEV ? '' : BASE_URL
}

export function buildTileUrl(layer) {
  const base = import.meta.env.DEV ? window.location.origin : BASE_URL
  return `${base}/imagery/wmts/v2/visual/tile/${layer}/default/GoogleMapsCompatible_9-23/{z}/{x}/{y}.jpeg?datum=EPSG:1383&epoch=2025.0&api_key=${API_KEY}`
}

export function fetchCapabilities({ from, to } = {}) {
  const params = new URLSearchParams({ api_key: API_KEY })
  if (from) params.set('capture_date_greater_than_or_equal_to', from)
  if (to) params.set('capture_date_less_than_or_equal_to', to)

  return fetch(`${apiBase()}/imagery/wmts/v2/visual/capabilities.xml?${params}`)
    .then(r => {
      if (!r.ok) throw new Error(`GetCapabilities failed: ${r.status}`)
      return r.text()
    })
    .then(parseCapabilities)
}

function parseCapabilities(xml) {
  const parser = new DOMParser()
  const doc = parser.parseFromString(xml, 'application/xml')

  const layers = [
    { id: 'Latest', title: 'Latest' },
    { id: 'LatestBestResolution', title: 'Latest (Best Resolution)' }
  ]

  const layerEls = Array.from(doc.getElementsByTagName('*')).filter(el => el.localName === 'Layer')

  layerEls.forEach(el => {
    const child = name => Array.from(el.children).find(c => c.localName === name)
    const identifier = child('Identifier')?.textContent?.trim()
    const title = child('Title')?.textContent?.trim()
    const abstract = child('Abstract')?.textContent?.trim()

    if (identifier && identifier !== 'Latest' && identifier !== 'LatestBestResolution') {
      layers.push({ id: identifier, title: title || identifier, abstract: abstract || null })
    }
  })

  return layers
}
