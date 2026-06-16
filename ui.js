export function resetLayerSelect() {
  const select = document.getElementById('layer-select')
  select.innerHTML = '<option>Loading layers...</option>'
  select.disabled = true
}

export function showLayerMeta(layer) {
  const meta = document.getElementById('layer-meta')
  const captureRow = document.getElementById('meta-capture')
  const publishedRow = document.getElementById('meta-published')

  if (!layer.abstract) {
    meta.hidden = true
    return
  }

  const captureMatch = layer.abstract.match(/Capture Dates?:\s*([^\n]+)/i)
  const publishedMatch = layer.abstract.match(/First Published Time:\s*([^\n]+)/i)

  if (captureMatch) {
    document.getElementById('meta-capture-value').textContent = captureMatch[1].trim()
    captureRow.hidden = false
  } else {
    captureRow.hidden = true
  }

  if (publishedMatch) {
    const date = new Date(publishedMatch[1].trim())
    const formatted = isNaN(date) ? publishedMatch[1].trim() : date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    document.getElementById('meta-published-value').textContent = formatted
    publishedRow.hidden = false
  } else {
    publishedRow.hidden = true
  }

  meta.hidden = !captureMatch && !publishedMatch
}

export function populateLayerSelect(layers) {
  const select = document.getElementById('layer-select')
  select.innerHTML = ''
  select.disabled = false

  layers.forEach(({ id, title }) => {
    const option = document.createElement('option')
    option.value = id
    option.textContent = title
    select.appendChild(option)
  })
}
