const slider = document.querySelector('input')
const readout = document.querySelector('output')
function draw() {
  const value = slider.valueAsNumber
  readout.value = String(value)
  const art = document.querySelector('g')
  art.replaceChildren()
  for (let i = 0; i < 40; i++) {
    const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    ring.setAttribute('cx', 220 * Math.sin(i * 67))
    ring.setAttribute('cy', 135 * Math.cos(i * 43))
    ring.setAttribute('r', 2 + (value + i * 7) % 63)
    art.append(ring)
  }
}
slider.oninput = draw
draw()
