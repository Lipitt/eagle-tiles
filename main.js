import './styles/main.scss'
import { fetchCapabilities } from './wmts.js'
import { initMap, updateMapLayer } from './map.js'
import { populateLayerSelect, resetLayerSelect, showLayerMeta } from './ui.js'

let layers = []

document.addEventListener('DOMContentLoaded', () => {
  initMap('Latest')
  loadLayers()

  document.getElementById('layer-select').addEventListener('change', (e) => {
    updateMapLayer(e.target.value)
    const layer = layers.find(l => l.id === e.target.value)
    if (layer) showLayerMeta(layer)
  })

  document.getElementById('date-from').addEventListener('change', loadLayers)
  document.getElementById('date-to').addEventListener('change', loadLayers)
})

function loadLayers() {
  const from = document.getElementById('date-from').value
  const to = document.getElementById('date-to').value

  resetLayerSelect()

  fetchCapabilities({ from: from || undefined, to: to || undefined })
    .then(result => {
      layers = result
      populateLayerSelect(layers)
      updateMapLayer(layers[0].id)
      showLayerMeta(layers[0])
    })
    .catch(err => console.error('Failed to load capabilities:', err))
}
