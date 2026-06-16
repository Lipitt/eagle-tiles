import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { buildTileUrl } from './wmts.js'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const SANDBOX_BOUNDS = [
  [-96.00532698173473, 41.24140396772262],
  [-95.97589954958912, 41.25672882015283]
]

let map

export function initMap(layer) {
  map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11',
    bounds: SANDBOX_BOUNDS,
    fitBoundsOptions: { padding: 20 }
  })

  map.on('load', () => {
    map.addSource('eagleview', {
      type: 'raster',
      tiles: [buildTileUrl(layer)],
      tileSize: 256,
      minzoom: 9,
      maxzoom: 23
    })

    map.addLayer({
      id: 'eagleview-layer',
      type: 'raster',
      source: 'eagleview'
    })
  })
}

export function updateMapLayer(layer) {
  if (!map || !map.isStyleLoaded()) return

  if (map.getLayer('eagleview-layer')) map.removeLayer('eagleview-layer')
  if (map.getSource('eagleview')) map.removeSource('eagleview')

  map.addSource('eagleview', {
    type: 'raster',
    tiles: [buildTileUrl(layer)],
    tileSize: 256,
    minzoom: 9,
    maxzoom: 23
  })

  map.addLayer({
    id: 'eagleview-layer',
    type: 'raster',
    source: 'eagleview'
  })
}
