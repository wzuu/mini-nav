import * as T from 'three'

// Pack glyph coverage and a softened relief map into one small texture.
export function createClockMask() {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const texture = new T.CanvasTexture(canvas)
  texture.flipY = false
  texture.generateMipmaps = false
  texture.minFilter = T.LinearFilter
  const rect = new T.Vector4()
  let clock: HTMLElement | null = null
  let dirty = true
  const invalidate = () => { dirty = true }
  window.addEventListener('resize', invalidate)
  document.fonts.ready.then(invalidate)

  function update() {
    if (!clock) {
      clock = document.querySelector('#clock')
      if (!clock) return
      clock.classList.add('refracted')
      const observer = new MutationObserver(invalidate)
      observer.observe(clock, { attributes: true, attributeFilter: ['class', 'data-lens'], childList: true, characterData: true, subtree: true })
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-ui-style','data-clock','data-font'] })
      observer.observe(document.querySelector('#ui')!, { attributes: true, attributeFilter: ['hidden'] })
      new ResizeObserver(invalidate).observe(clock)
    }
    if (!dirty) return
    dirty = false
    if (clock.hasAttribute('data-lens') || document.documentElement.dataset.uiStyle !== 'liquid') {
      rect.set(0, 0, 0, 0)
      return
    }
    const box = clock.getBoundingClientRect()
    rect.set(box.left / innerWidth, box.top / innerHeight, box.width / innerWidth, box.height / innerHeight)
    if (!box.width || !box.height) return
    const scale = 3
    const width = Math.ceil(box.width * scale)
    const height = Math.ceil(box.height * scale)
    // Three allocates immutable texture storage. Release it when the font size changes.
    if (canvas.width !== width || canvas.height !== height) texture.dispose()
    canvas.width = width
    canvas.height = height
    ctx.fillStyle = 'white'
    for (const line of clock.querySelectorAll('time, #date')) {
      const bounds = line.getBoundingClientRect()
      if (!bounds.width || !bounds.height) continue
      const style = getComputedStyle(line)
      ctx.font = style.fontWeight + ' ' + parseFloat(style.fontSize) * scale + 'px ' + style.fontFamily
      ctx.letterSpacing = parseFloat(style.letterSpacing) * scale + 'px'
      const text = line.textContent || ''
      const metrics = ctx.measureText(text)
      const x = bounds.left - box.left + parseFloat(style.paddingLeft)
      const y = bounds.top - box.top + (bounds.height + parseFloat(style.paddingTop)) / 2
      ctx.fillText(text, x * scale, y * scale + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2)
    }
    const sharp = ctx.getImageData(0, 0, canvas.width, canvas.height)
    ctx.globalCompositeOperation = 'copy'
    ctx.filter = 'blur(' + scale * .85 + 'px)'
    ctx.drawImage(canvas, 0, 0)
    const soft = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    for (let i = 0; i < soft.length; i += 4) {
      sharp.data[i] = sharp.data[i + 3]
      sharp.data[i + 1] = soft[i + 3]
      sharp.data[i + 3] = 255
    }
    ctx.putImageData(sharp, 0, 0)
    texture.needsUpdate = true
  }
  return { uniforms: { glyph: { value: texture }, clockRect: { value: rect } }, update }
}

export const clockShader = `
  uniform sampler2D glyph;
  uniform vec4 clockRect;
  vec3 glassTime(vec3 base, vec2 uv) {
    if (clockRect.z <= 0.) return base;
    vec2 p = (vec2(uv.x, 1.-uv.y) - clockRect.xy) / clockRect.zw;
    if (any(lessThan(p,vec2(0.))) || any(greaterThan(p,vec2(1.)))) return base;
    vec2 stepUV = 1. / vec2(textureSize(glyph,0));
    vec2 dx = vec2(stepUV.x,0.), dy = vec2(0.,stepUV.y);
    vec2 aa = .25 / (size * clockRect.zw);
    vec2 mask = .25 * (texture2D(glyph,p+aa).rg + texture2D(glyph,p-aa).rg
                     + texture2D(glyph,p+vec2(aa.x,-aa.y)).rg + texture2D(glyph,p+vec2(-aa.x,aa.y)).rg);
    vec2 grad = vec2(texture2D(glyph,p+dx).g-texture2D(glyph,p-dx).g,
                     texture2D(glyph,p+dy).g-texture2D(glyph,p-dy).g);
    float edge = min(1.,length(grad)*5.);
    vec2 normal = -grad / max(length(grad),.0001);
    vec2 offset = normal * vec2(1.,-1.) * edge * clockRect.w * size.y / size * .125;
    vec3 delta = texture2D(image,uv-offset).rgb - texture2D(image,uv).rgb;
    vec3 glass = mix(base+delta*.65,vec3(.98,.985,.95),.3264);
    glass += edge * normal.y * normal.y * (normal.y < 0. ? .24 : .11);
    glass -= edge * pow(abs(normal.x),3.) * .065;
    return mix(base*(1.-.24*mask.g),glass,mask.r);
  }
`
