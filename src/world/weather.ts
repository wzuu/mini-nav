import * as T from 'three'
import { Batch, random, sunMix } from './base'
import { radial } from './terrain'

function flakes() {
  const r = random(1367)
  const points = new T.BufferGeometry(),
    data = []
  for (let i = 0; i < 1800; i++) data.push(r() * 36 - 18, r() * 16, r() * 39 - 20)
  points.setAttribute('position', new T.Float32BufferAttribute(data, 3))
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...sunMix },
    vertexShader: `
    uniform float time;
    varying float alpha;
    void main(){
      vec3 p=position;
      float rnd=fract(abs(p.x)*24.1);
      p.y=mod(p.y-time*(.57+.53*rnd),16.);
      p.x+=.59*sin(time*.95+p.z)+.68*cos(p.y*.76+p.z);
      p.z+=.49*sin(time*.69+p.x);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      gl_PointSize=1.96+rnd*4.8;
      alpha=smoothstep(.04,1.32,p.y)*(.24+.73*rnd);
    }`,
    fragmentShader: `
    uniform float snow;varying float alpha;
    void main(){gl_FragColor=vec4(1.,1.,1.,(1.-smoothstep(.2,.51,length(gl_PointCoord-.5)))*snow*alpha);}`,
  })
  const cloud = new T.Points(points, material)
  cloud.frustumCulled = false
  return cloud
}
export function chimneySmoke(chimneys: T.Vector3[]) {
  const r = random(708)
  const b = new Batch(),
    phases: number[] = []
  for (const [j, pos] of chimneys.entries())
    for (let i = 0; i < 10; i++) {
      const start = b.p.length / 3,
        distance = 0.38 * r()
      const size = 0.162 + randSize(i)
      b.put(
        'blob',
        '#fff9ec',
        pos.x + Math.sin(i) * distance,
        pos.y,
        pos.z + 0.1 * Math.cos(i),
        size,
        size * 0.95,
        size,
        r() * 6,
        0.33,
      )
      for (let k = start; k < b.p.length / 3; k++) phases.push(i / 10 + j * 0.283)
    }
  function randSize(i: number) {
    return i % 2 ? 0.052 * r() : 0.01 * r()
  }
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...sunMix },
    vertexShader: `
    attribute float phase;uniform float time;
    varying float alpha;
    void main(){
      float t=fract(time*.177+phase);
      vec3 p=position;
      p.x+=1.02*t*t+.123*t*sin(.74*time+phase*9.);
      p.y+=1.97*t-.095;
      alpha=(1.-smoothstep(.06,1.,t))*.68*smoothstep(0.,.144,t);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `varying float alpha;void main(){gl_FragColor=vec4(1.,.972,.92,alpha);}`,
  })
  const m = b.mesh(material)
  m.castShadow = false
  m.geometry.setAttribute('phase', new T.Float32BufferAttribute(phases, 1))
  return m
}
function glints() {
  const r = random(511),
    data = []
  for (let i = 0; i < 350; i++) {
    const x = r() * 37 - 18.5,
      z = r() * 39 - 20
    if (radial(x, z) > 1.18) data.push(x, r(), z)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(data, 3))
  const mat = new T.ShaderMaterial({
    uniforms: { ...sunMix },
    transparent: true,
    depthWrite: false,
    vertexShader: `
    varying float amount; uniform float time;
    void main(){
      amount=pow(.5+.5*sin(time*(1.72+position.y*1.41)+position.x*5.),7.);
      gl_PointSize=amount*(9.+position.y*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x+.08*sin(time),.088,position.z,1.);
    }`,
    fragmentShader: `
    varying float amount;
    void main(){
      vec2 p=abs(gl_PointCoord-.5)*2.;
      float star=1.-smoothstep(.65,1.,sqrt(p.x)+sqrt(p.y));
      gl_FragColor=vec4(1.,1.,1.,amount*(star+.31*exp(-4.*length(p))));
    }`,
  })
  return new T.Points(geo, mat)
}
function gull() {
  const g = new T.Group(),
    b = new Batch()
  b.put('blob', '#fffbee', 0, 0, 0.013, 0.105, 0.094, 0.245)
  b.put('blob', '#ffffff', 0, 0.067, 0.166, 0.099, 0.098, 0.101)
  b.put('cone', '#f19b1c', 0, 0.058, 0.282, 0.043, 0.15, 0.046, 0, Math.PI / 2)
  b.put('detail', '#fffbee', 0, 0.021, -0.231, 0.124, 0.05, 0.16)
  for (const s of [-1, 1]) b.put('detail', '#3b2920', s * 0.074, 0.099, 0.208, 0.016, 0.018, 0.018)
  g.add(b.mesh())
  const wings = [-1, 1].map((s) => {
    const w = new Batch()
    w.put('detail', '#fffbee', s * 0.202, 0.068, 0.011, 0.26, 0.049, 0.142, 0, 0, s * 0.287)
    w.put('detail', '#ffffff', s * 0.532, 0.11, -0.04, 0.214, 0.034, 0.099, 0.33 * s, 0, -s * 0.144)
    w.put('detail', '#636677', s * 0.709, 0.068, -0.124, 0.092, 0.019, 0.045, 0.58 * s, 0, -s * 0.21)
    const m = w.mesh()
    g.add(m)
    return m
  })
  return { g, wings }
}

function rainfall() {
  const r = random(319),
    vertices = []
  for (let i = 0; i < 3450; i++) {
    const x = r() * 40 - 20,
      z = r() * 44 - 22,
      y = r() * 16
    vertices.push(x, y, z, 0, x, y, z, 1)
  }
  const data = new T.InterleavedBuffer(new Float32Array(vertices), 4)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.InterleavedBufferAttribute(data, 3, 0))
  geo.setAttribute('tip', new T.InterleavedBufferAttribute(data, 1, 3))
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...sunMix },
    vertexShader: `attribute float tip; uniform float time,storm; varying float opacity;
 void main(){
 vec3 p=position;
 p.y=mod(p.y-time*(6.+fract(p.x)*3.),16.);
 p.x-=p.y*(.14+.14*storm);
 p+=tip*vec3(-.04-.08*storm,.24+.19*storm,0.);
 opacity=(1.-tip*.95)*smoothstep(0.,.5,p.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
    fragmentShader: `uniform float rain; varying float opacity;
 void main(){gl_FragColor=vec4(.8,.92,1.,rain*opacity*.83);}`,
  })
  const drops = new T.LineSegments(geo, mat)
  drops.frustumCulled = false
  return drops
}
export function weather(scene: T.Scene) {
  const snow = flakes()
  const drops = rainfall(),
    stars = glints()
  scene.add(snow, stars, drops)
  const birds = Array.from({ length: 3 }, () => gull())
  birds.forEach(({ g }, i) => {
    scene.add(g)
    g.scale.setScalar(0.81 - 0.138 * i)
  })
  return function update(t: number) {
    // Use a stable prefix of each randomized particle field as precipitation intensifies.
    const rain = sunMix.rain.value
    drops.visible = rain > 0.005
    if (drops.visible)
      drops.geometry.setDrawRange(
        0,
        2 * Math.floor((drops.geometry.attributes.position.count * Math.sqrt(rain)) / 2),
      )
    stars.visible = sunMix.overcast.value < 0.32
    snow.visible = sunMix.snow.value > 0.005
    if (snow.visible)
      snow.geometry.setDrawRange(
        0,
        Math.floor(snow.geometry.attributes.position.count * Math.sqrt(sunMix.snow.value)),
      )
    birds.forEach(({ g, wings }, i) => {
      const a = t * 0.072 + i * 0.18 + (i === 2 ? 0.35 : 3.26),
        x = 10.72 * Math.cos(a),
        z = 9.83 * Math.sin(a)
      g.position.set(x, 1.62 + 0.266 * Math.cos(a * 4) + i * 0.35, z)
      g.rotation.y = -a
      g.rotation.z = 0.14 * Math.sin(t * 0.57 + i) - 0.138
      wings[0].rotation.z = -(wings[1].rotation.z =
        0.21 + 0.29 * Math.sin(t * 4.17 + i) * (0.5 + 0.5 * Math.sin(t * 0.9 + i)))
    })
  }
}
