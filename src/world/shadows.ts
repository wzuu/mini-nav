import * as T from 'three'

// This world has one directional shadow. Three's PCFSoft filter weights each
// axis by [1-f, 1, 1, f]. Pair adjacent texels and use hardware depth compares
// to evaluate the same 4 x 4 footprint with four bilinear lookups.
const softSun = `
#ifdef USE_SHADOWMAP
  uniform highp sampler2DShadow sunDepthMap[ NUM_DIR_LIGHT_SHADOWS ];
  varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
  struct DirectionalLightShadow {
    float shadowIntensity;
    float shadowBias;
    float shadowNormalBias;
    float shadowRadius;
    vec2 shadowMapSize;
  };
  uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
  #define directionalShadowMap sunDepthMap

  float getShadow(highp sampler2DShadow sunDepth, vec2 size, float intensity, float bias, float radius, vec4 coord) {
    vec3 p = coord.xyz / coord.w;
    float z = p.z + bias;
    if (any(lessThan(p.xy, vec2(0.))) || any(greaterThan(p.xy, vec2(1.))) || z > 1.) return 1.;
    vec2 pixel = p.xy * size + .5;
    vec2 f = fract(pixel);
    vec2 center = floor(pixel) - .5;
    vec2 a = 2. - f, b = 1. + f;
    vec2 lo = (center - 1. + 1. / a) / size;
    vec2 hi = (center + 1. + f / b) / size;
    float value = a.y * (a.x * texture(sunDepth, vec3(lo, z)) +
                         b.x * texture(sunDepth, vec3(hi.x, lo.y, z))) +
                  b.y * (a.x * texture(sunDepth, vec3(lo.x, hi.y, z)) +
                         b.x * texture(sunDepth, vec3(hi, z)));
    return mix(1., value / 9., intensity);
  }
#endif
`

export function setupSunShadow(sun: T.DirectionalLight) {
  const { x, y } = sun.shadow.mapSize
  const depth = new T.DepthTexture(x, y, T.UnsignedIntType)
  depth.compareFunction = T.LessEqualCompare
  depth.minFilter = depth.magFilter = T.LinearFilter
  sun.shadow.map = new T.WebGLRenderTarget(x, y, { depthTexture: depth, format: T.RedFormat })
  sun.shadow.camera.updateProjectionMatrix()
  const caster = new T.MeshDepthMaterial({ colorWrite: false })
  const prepared = new WeakSet<T.Material>()
  return (root: T.Object3D) => {
    root.traverse((part) => {
      if (!(part instanceof T.Mesh)) return
      part.customDepthMaterial = caster
      const mat: T.Material = part.material
      if (!part.receiveShadow || prepared.has(mat)) return
      prepared.add(mat)
      const compile = mat.onBeforeCompile
      const key = mat.customProgramCacheKey()
      mat.customProgramCacheKey = () => 'sun:' + key
      mat.onBeforeCompile = (shader, renderer) => {
        compile.call(mat, shader, renderer)
        shader.uniforms.sunDepthMap = { value: [depth] }
        shader.fragmentShader = shader.fragmentShader.replace('#include <shadowmap_pars_fragment>', softSun)
      }
    })
  }
}
