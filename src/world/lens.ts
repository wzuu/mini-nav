import type { createGlass } from './glass'
import { createClockMask, clockShader } from './clock'
import type { Quality } from '../preferences'
import * as T from 'three'
import { sunMix } from './base'

// Orthographic projection gives linear depth. Use it for small contact shadows
// and a narrow band of defocus over the distant and foreground water.
export function createLens(renderer: T.WebGLRenderer, camera: T.OrthographicCamera) {
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const nativeResolve = renderer.extensions.has('WEBGL_multisampled_render_to_texture')
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: nativeResolve ? depth : null,
    resolveDepthBuffer: nativeResolve,
    samples: 4,
    colorSpace: T.SRGBColorSpace,
  })
  const lightDepth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const actors = new T.Scene()
  actors.matrixWorldAutoUpdate = false
  actors.overrideMaterial = new T.MeshDepthMaterial({ colorWrite: false })
  const actorDepth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const mask = new T.WebGLRenderTarget(1, 1, { depthTexture: actorDepth, format: T.RedFormat })
  const light = new T.WebGLRenderTarget(1, 1, { depthTexture: lightDepth, colorSpace: T.SRGBColorSpace })
  const drawDepth = nativeResolve ? null : createDepthPass(renderer, camera, depth)
  const scene = new T.Scene(),
    flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const resolution = new T.Vector2(),
    unit = { value: 1 }
  const clock = createClockMask()
  let glass: ReturnType<typeof createGlass> | undefined,
    pending = false
  function updateGlass(quality: Quality) {
    if (!glass && !pending && document.documentElement.dataset.uiStyle === 'liquid' && quality !== 'smooth') {
      pending = true
      void import('./glass')
        .then((module) => (glass = module.createGlass(renderer.domElement)))
        .catch(() => {})
    }
    glass?.(quality)
  }
  const mat = new T.ShaderMaterial({
    uniforms: {
      ...clock.uniforms,
      image: { value: target.texture },
      zbuffer: { value: depth },
      actorDepth: { value: null as T.DepthTexture | null },
      tossing: { value: false },
      size: { value: resolution },
      unit,
      detail: { value: 2 },
      ...sunMix,
    },
    vertexShader: `
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader: `
      varying vec2 at;
      uniform sampler2D image,zbuffer,actorDepth;
      uniform bool tossing;
      uniform vec2 size;
      uniform int detail;
      uniform float unit, evening, snow, night, dawn, mist, overcast, storm, time;
      ${clockShader}
      float depth(vec2 p){return texture2D(zbuffer,p).r*109.5;}
      void main(){
        ivec2 pixel=ivec2(gl_FragCoord.xy);
        float z=texelFetch(zbuffer,pixel,0).r*109.5;
        vec3 col=texelFetch(image,pixel,0).rgb;
        float focus=abs(z-43.1);
        vec2 shift=at-.5;
        float edge=smoothstep(.305,.56,abs(shift.y));
        float blur=smoothstep(6.7,11.8,focus)*1.95+edge*.84;
        blur*=clamp(unit/52.,.26,1.4);
        vec2 texel=1./size;
        float occlusion=0.;
        float hash=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float angle=hash*6.283;
        vec2 direction=vec2(cos(angle),sin(angle));
        vec2 grad=clamp(vec2(dFdx(z),dFdy(z))*unit,-1.7,1.7);
        if(detail>0 && focus<11.5){
          int taps=detail==2 ? 11 : 5;
          for(int i=0;i<taps;i++){
            float r=.035+.35*pow((float(i)+hash)/float(taps),1.68);
            vec2 off=direction*r;
            float diff=z-depth(at+off*texel*unit);
            float gap=max(diff+dot(grad,off)-.013,0.);
            occlusion+=clamp(gap/(.057+r),0.,1.)*(1.-smoothstep(.085,.72,abs(diff)));
            direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
          }
        }
        col*=1.-min(.66,occlusion*(detail==2 ? .112 : .2464))*vec3(.87,.98,1.);
        if(detail>0 && blur>.1){
          if(tossing){
            float actor=texelFetch(actorDepth,pixel,0).r;
            if(actor<1. && actor*109.5<=z+.01) blur=0.;
          }
        }
        if(detail>0 && blur>.1){
          vec3 sum=vec3(0.);
          int taps=detail==2 ? 12 : 4;
          for(int j=0;j<taps;j++){
            sum+=texture2D(image,at+direction*texel*blur*sqrt((float(j)+.45)*12./float(taps))*.57).rgb;
            direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
          }
          col=mix(col,sum/float(taps),smoothstep(.04,.98,blur)*.96);
        }
        col+=vec3(.95,.88,.67)*.098*pow(at.y,4.)*(.54+.7*evening);
        col+=vec3(1.,.68,.37)*(.085+.21*evening)*pow(1.-at.x,3.)*at.y;
        col*=1.025-.22*dot(shift,shift);
        
        float sea=smoothstep(.02,.16,col.b-col.r);
        
        if(overcast>0.){
          float cloudBand=sin(10.*at.x+time*.22+sin(11.*at.y))+.6*sin(14.*at.y+time*.33+at.x*7.);
          col*=1.-.33*overcast*smoothstep(-.5,1.3,cloudBand);
          col=mix(col,col*vec3(.76,.86,.96)+vec3(.035,.045,.055),overcast);
          col=mix(col,vec3(dot(col,vec3(.25,.55,.2))),overcast*.34);
        }
        col=mix(col,vec3(.94,.56,.45),dawn*(.13+.36*at.y*at.y+.14*sea));
        if(mist>0.){
          float haze=.44+.16*sin(at.x*10.+time*.27+sin(at.y*13.+time*.33))+.31*edge;
          col=mix(col,vec3(.76,.87,.91),mist*clamp(haze+.17*sea,.1,.84));
        }
        if(night>0.){
          float lamp=smoothstep(.39,.85,col.r)*(1.-smoothstep(.19,.62,col.b));
          vec3 moonlight=col*vec3(.39,.55,.72)+vec3(.007,.011,.036);
          col=mix(col,mix(moonlight,col*vec3(1.55,1.09,.75),lamp),night);
        }
        if(storm>0.) col+=storm*exp(-6.*mod(time,15.7))*vec3(.23,.27,.32);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb = glassTime(gl_FragColor.rgb, at);
      }
    `,
    depthWrite: false,
    depthTest: false,
  })
  // One oversized triangle avoids a diagonal shared edge in the full-screen pass.
  const screen = new T.BufferGeometry()
  screen.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
  screen.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2))
  const quad = new T.Mesh(screen, mat)
  quad.frustumCulled = false
  scene.add(quad)
  let current = target
  return (world: T.Scene, quality: Quality, tossed: T.Object3D[]) => {
    const high = quality === 'high' || quality === 'fine'
    const next = high ? target : light
    if (next !== current) {
      current.dispose()
      current = next
      mat.uniforms.image.value = current.texture
      mat.uniforms.zbuffer.value = high ? depth : lightDepth
    }
    mat.uniforms.detail.value = high ? 2 : quality === 'balanced' ? 1 : 0
    clock.update()
    renderer.getDrawingBufferSize(resolution)
    current.setSize(resolution.x, resolution.y)
    unit.value = (resolution.y * camera.zoom) / (camera.top - camera.bottom)
    renderer.setRenderTarget(current)
    renderer.render(world, camera)
    if (high) drawDepth?.(world, resolution)
    const tossing = tossed.length > 0 && mat.uniforms.detail.value > 0
    mat.uniforms.tossing.value = tossing
    mat.uniforms.actorDepth.value = tossing ? actorDepth : null
    if (tossing) {
      // Reuse world matrices from the main pass without reparenting residents.
      mask.setSize(resolution.x, resolution.y)
      renderer.setRenderTarget(mask)
      actors.children = tossed
      renderer.render(actors, camera)
    }
    renderer.setRenderTarget(null)
    renderer.render(scene, flat)
    updateGlass(quality)
  }
}

// Resolving multisampled depth can force a costly copy on ANGLE. Render a
// full-resolution center sample for the lens instead. Color keeps 4x MSAA.
function createDepthPass(renderer: T.WebGLRenderer, camera: T.Camera, depth: T.DepthTexture) {
  const target = new T.WebGLRenderTarget(1, 1, { depthTexture: depth, format: T.RedFormat })
  const variants = new WeakMap<T.Material, T.Material>()
  const shared = new Map<string, T.Material>()
  const hidden = new T.MeshDepthMaterial({ visible: false })
  type Drawable = T.Mesh | T.Line | T.Points
  const originals = new Map<Drawable, T.Material | T.Material[]>()
  function variant(mat: T.Material) {
    if (!mat.depthWrite || !mat.depthTest) return hidden
    const cached = variants.get(mat)
    if (cached) return cached
    // Residents are editable. Share the same depth material across their outfits.
    const key = mat.side + ':' + mat.customProgramCacheKey()
    const common = shared.get(key)
    if (common && !(mat instanceof T.ShaderMaterial)) {
      variants.set(mat, common)
      return common
    }
    // Reuse ocean displacement and the vertex hooks for wind, wheat and petals.
    const z =
      mat instanceof T.ShaderMaterial
        ? new T.ShaderMaterial({
            uniforms: mat.uniforms,
            vertexShader: mat.vertexShader,
            fragmentShader: 'void main(){gl_FragColor=vec4(0.);}',
          })
        : new T.MeshDepthMaterial()
    z.side = mat.side
    z.colorWrite = false
    z.onBeforeCompile = mat.onBeforeCompile
    z.customProgramCacheKey = () => 'lens:' + key
    if (!(mat instanceof T.ShaderMaterial)) shared.set(key, z)
    variants.set(mat, z)
    return z
  }
  function prepare(object: T.Object3D) {
    if (!(object instanceof T.Mesh || object instanceof T.Line || object instanceof T.Points)) return
    const mat = object.material
    originals.set(object, mat)
    object.material = Array.isArray(mat) ? mat.map(variant) : variant(mat)
  }
  return (world: T.Scene, size: T.Vector2) => {
    target.setSize(size.x, size.y)
    renderer.setRenderTarget(target)
    const auto = world.matrixWorldAutoUpdate
    world.matrixWorldAutoUpdate = false
    try {
      world.traverseVisible(prepare)
      renderer.render(world, camera)
    } finally {
      world.matrixWorldAutoUpdate = auto
      for (const [mesh, material] of originals) mesh.material = material
      originals.clear()
    }
  }
}
