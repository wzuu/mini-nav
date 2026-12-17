import * as T from 'three'
import { sunMix } from './base'

// Orthographic projection gives linear depth. Use it for small contact shadows
// and a narrow band of defocus over the distant and foreground water.
export function createLens(renderer: T.WebGLRenderer, camera: T.OrthographicCamera) {
  const depth = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const target = new T.WebGLRenderTarget(1, 1, {
    depthTexture: depth,
    samples: 4,
    colorSpace: T.SRGBColorSpace,
  })
  const scene = new T.Scene(),
    flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
  const resolution = new T.Vector2(),
    unit = { value: 1 }
  const mat = new T.ShaderMaterial({
    uniforms: {
      image: { value: target.texture },
      zbuffer: { value: depth },
      size: { value: resolution },
      unit,
      ...sunMix,
    },
    vertexShader: `
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader: `
      varying vec2 at;
      uniform sampler2D image,zbuffer;
      uniform vec2 size;
      uniform float unit, evening, snow, night, dawn, mist, overcast, storm, time;
      float depth(vec2 p){return texture2D(zbuffer,p).r*109.5;}
      void main(){
        float z=depth(at);
        vec3 col=texture2D(image,at).rgb;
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
        if(focus<11.5){
          for(int i=0;i<11;i++){
            float r=.035+.35*pow((float(i)+hash)/11.,1.68);
            vec2 off=direction*r;
            float diff=z-depth(at+off*texel*unit);
            float gap=max(diff+dot(grad,off)-.013,0.);
            occlusion+=clamp(gap/(.057+r),0.,1.)*(1.-smoothstep(.085,.72,abs(diff)));
            direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
          }
        }
        col*=1.-min(.66,occlusion*.112)*vec3(.87,.98,1.);
        if(blur>.1){
          vec3 sum=vec3(0.);
          for(int j=0;j<12;j++){
            sum+=texture2D(image,at+direction*texel*blur*sqrt(float(j)+.45)*.57).rgb;
            direction=mat2(-.73737,.67549,-.67549,-.73737)*direction;
          }
          col=mix(col,sum/12.,smoothstep(.04,.98,blur)*.96);
        }
        col+=vec3(.95,.88,.67)*.098*pow(at.y,4.)*(.54+.7*evening);
        col+=vec3(1.,.68,.37)*(.085+.21*evening)*pow(1.-at.x,3.)*at.y;
        col*=1.025-.22*dot(shift,shift);
        
        float sea=smoothstep(.02,.16,col.b-col.r);
        
        float cloudBand=sin(10.*at.x+time*.22+sin(11.*at.y))+.6*sin(14.*at.y+time*.33+at.x*7.);
        col*=1.-.33*overcast*smoothstep(-.5,1.3,cloudBand);
        col=mix(col,col*vec3(.76,.86,.96)+vec3(.035,.045,.055),overcast);
        col=mix(col,vec3(dot(col,vec3(.25,.55,.2))),overcast*.34);
        col=mix(col,vec3(.94,.56,.45),dawn*(.13+.36*at.y*at.y+.14*sea));
        float haze=.44+.16*sin(at.x*10.+time*.27+sin(at.y*13.+time*.33))+.31*edge;
        col=mix(col,vec3(.76,.87,.91),mist*clamp(haze+.17*sea,.1,.84));
        float lamp=smoothstep(.39,.85,col.r)*(1.-smoothstep(.19,.62,col.b));
        vec3 moonlight=col*vec3(.39,.55,.72)+vec3(.007,.011,.036);
        col=mix(col,mix(moonlight,col*vec3(1.55,1.09,.75),lamp),night);
        float flash=exp(-6.*mod(time,15.7));
        col+=storm*flash*vec3(.23,.27,.32);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `,
    depthWrite: false,
    depthTest: false,
  })
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  quad.frustumCulled = false
  scene.add(quad)
  return (world: T.Scene) => {
    renderer.getDrawingBufferSize(resolution)
    target.setSize(resolution.x, resolution.y)
    unit.value = (resolution.y * camera.zoom) / (camera.top - camera.bottom)
    renderer.setRenderTarget(target)
    renderer.render(world, camera)
    renderer.setRenderTarget(null)
    renderer.render(scene, flat)
  }
}
