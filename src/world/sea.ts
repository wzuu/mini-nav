import * as T from 'three'
import { random, sunMix, clamp, smooth } from './base'
import { radial, beach, dock } from './terrain'

function shoreline() {
  const n = 512,
    field = new Uint8Array(n * n * 4)
  const { x: ox, z: oz, rot } = dock
  const ca = Math.cos(rot),
    sa = Math.sin(rot)
  const reefs = [
    [-7.45, 4.12, 0.51],
    [-9.82, -0.76, 0.46],
    [8.46, 3.46, 0.38],
    [7.09, 4.44, 0.24],
    [9.43, -2.44, 0.67],
    [4.08, 6.34, 0.33],
    [-4.33, 6.2, 0.22],
  ]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = (j / n - 0.5) * 32,
        z = (i / n - 0.5) * 32,
        sand = beach(x, z),
        k = 4 * (i * n + j)
      const d = (radial(x, z) - 1.049) * 6.7 - sand * 0.17
      const u = (x - ox) * ca - (z - oz) * sa,
        w = (x - ox) * sa + (z - oz) * ca
      const boat = Math.hypot((u - 1.72) * 1.61, w - 3.22) - 1.24
      const pier = Math.max(Math.abs(u) - 0.74, Math.abs(w - 2) - 2)
      let rock = 20
      if (d > 0 && d < 5) for (const [a, b, r] of reefs) rock = Math.min(rock, Math.hypot(x - a, z - b) - r)
      field[k] = clamp((d + 1) / 7) * 255
      field[k + 1] = clamp((Math.min(boat, rock, pier + 0.06) + 1) / 3) * 255
      field[k + 2] = clamp(sand * (1 - smooth(0, 2.1, d))) * 255
      field[k + 3] = 255
    }
  const tex = new T.DataTexture(field, n, n, T.RGBAFormat)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}

export function sea() {
  const n = 256,
    data = new Uint8Array(n * n),
    r = random(944)
  for (let i = 0; i < data.length; i++) data[i] = r() * 255
  const noise = new T.DataTexture(data, n, n, T.RedFormat)
  noise.magFilter = noise.minFilter = T.LinearFilter
  noise.wrapS = noise.wrapT = T.RepeatWrapping
  noise.needsUpdate = true
  const mat = new T.ShaderMaterial({
    lights: true,
    uniforms: {
      ...T.UniformsUtils.clone(T.UniformsLib.lights),
      ...sunMix,
      first: { value: new T.Vector2() },
      second: { value: new T.Vector2() },
      shapeA: { value: new T.Vector3(0, 1, 0) },
      shapeB: { value: new T.Vector3(0, 1, 0) },
      water: { value: new T.Vector3(1, 1, 1) },
      coast: { value: shoreline() },
      randMap: { value: noise },
    },
    vertexShader: `
    varying vec2 vSea;
    uniform float time;
    #include <common>
    #include <shadowmap_pars_vertex>
    void main(){
      vec3 transformedNormal=normalMatrix*normal;
      vec4 worldPosition=modelMatrix*vec4(position,1.);
      vSea=worldPosition.xz;
      worldPosition.y+=.023*sin(position.x*1.7+time*.9+sin(position.y*.85))+.021*cos(position.y*3.+time*1.3);
      gl_Position=projectionMatrix*viewMatrix*worldPosition;
      #include <shadowmap_vertex>
    }`,
    fragmentShader: `
    #include <common>
    #include <packing>
    #include <bsdfs>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    #include <shadowmask_pars_fragment>
    varying vec2 vSea;
    uniform sampler2D randMap,coast;
    uniform vec2 first,second;
    uniform vec3 shapeA,shapeB,water;
    vec2 samplePoint(vec2 p,vec3 shape){
      float dx=shape.x*cos(p.y*.92);
      float w=shape.y+shape.z*sin(p.y*.75);
      float x=p.x;
      for(int i=0;i<3;i++){
        float f=smoothstep(3.,7.5,abs(x));
        x=(p.x-dx*f)/mix(1.,w,f);
      }
      return vec2(x,p.y);
    }
    uniform float time,snow,evening;
    float noise2d(vec2 p){
      vec2 i=floor(p),f=fract(p);
      return texture2D(randMap,(i+f*f*(3.-2.*f)+.5)/256.).r;
    }
    void main(){
      vec2 p=vSea, q=vec2(p.x*1.2,p.y*2.85);
      float t=time*.36;
      float farLight=1.-smoothstep(-15.,12.,p.y*.95+p.x*.18);
      float a=noise2d(q*.26+vec2(.02,t*.26));
      float b=noise2d(q*.87+vec2(t*.57,-t*.54)+a*.88);
      float c=noise2d(q*1.74+vec2(-t*.55,t*.9)+b*.7);
      float e=noise2d(q*3.1+t*.67+a);
      float rip=.47*b+.34*c+.19*e;
      vec2 pa=p-first,pb=p-second;
      vec2 uv=dot(pa,pa)<dot(pb,pb)?samplePoint(pa,shapeA):samplePoint(pb,shapeB);
      vec3 shore=texture2D(coast,uv/32.+.5).rgb;
      float d=shore.r*7.-1.;
      float rock=shore.g*3.-1.;
      float shallow=1.-smoothstep(.15,3.22,d+(.4-a)*1.25);
      vec3 hue=mix(vec3(.108,.642,.81),vec3(.50,.874,.914),farLight);
      hue=mix(hue,vec3(.13,.796,.805),smoothstep(.02,.93,shallow)*.88);
      hue=mix(hue,vec3(.51,.91,.816),1.-smoothstep(.23,1.52,d+.35*(rip-.5)));
      hue=mix(hue,vec3(.84,.941,.74),shore.b*.92);
      hue+=vec3(.092,.048,.045)*(a-.5)+vec3(.13,.084,.085)*(rip-.5);
      hue*=water; hue=mix(hue,vec3(.77,.87,.94)+.16*(farLight-.55),snow*.48);
      float sunset=1.-smoothstep(1.,11.,abs(p.x+5.9-2.8*(b-.5)));
      hue=mix(hue,mix(vec3(.24,.38,.584),vec3(1.,.638,.406),farLight*(.6+.5*sunset))+.168*(rip-.5),evening);
      float dist=min(d,rock);
      float l=dist+.26*(b-.5)+.19*(c-.5)+.092*sin(t*3.5+p.x*2.+p.y);
      float swell=.33*sin(l*5.7+t*4.+a*2.2);
      float lace=smoothstep(.625,.81,rip+swell*.65)*(1.-smoothstep(.18,1.48,l));
      float foam=max(lace,.96*(1.-smoothstep(-.04,.16,l))*.86);
      foam+=.84*(1.-smoothstep(.018,.075,abs(l-.44-.12*sin(a*7.+t*3.))))*smoothstep(.4,.68,b);
      hue*=1.-.24*(1.-smoothstep(-.4,.51,dist));
      hue=mix(hue,vec3(.94,1.,.96),clamp(foam,0.,.93));
      float shadow=(1.-getShadowMask())*(1.-smoothstep(.2,3.45,d)*.89);
      hue*=mix(vec3(1.),vec3(.59,.72,.78),shadow);
      float shine=smoothstep(.76,.891,rip+.044*farLight+.05*sunset*evening);
      hue=mix(hue,vec3(1.,1.,.963),shine*.97);
      gl_FragColor=vec4(sRGBTransferEOTF(vec4(hue,1.)).rgb,1.);
      #include <colorspace_fragment>
    }`,
  })
  const m = new T.Mesh(new T.PlaneGeometry(145, 145, 164, 164), mat)
  // Let early depth rejection skip shading the water under the island.
  m.renderOrder = 5
  m.rotation.x = -Math.PI / 2
  m.receiveShadow = true
  return m
}
