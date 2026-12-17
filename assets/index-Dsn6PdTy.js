(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const gi=[{name:"麦穗岛",areas:["麦田","风车","面包房"],color:"#d99b37",tint:"#fff1d2"},{name:"樱见岛",areas:["锦鲤池","五重塔","茶屋"],color:"#cc5980",tint:"#ffe4ed"},{name:"椰风湾",areas:["沙滩","灯塔","果汁摊"],color:"#168d8a",tint:"#d0f4e8"},{name:"雪松岭",areas:["冰湖","雪峰","木屋"],color:"#387abe",tint:"#d9efff"},{name:"流金沙洲",areas:["绿洲","尖塔","集市"],color:"#b55d32",tint:"#ffe4c5"},{name:"星月屿",areas:["水晶花园","观星台","魔法小屋"],color:"#8258b7",tint:"#ece2ff"}];function eh(){try{const i=Number(localStorage.getItem("islet.island"));if(Number.isInteger(i)&&gi[i])return i}catch{}return 0}const gs=i=>(i+gi.length)%gi.length,La=[[0,1,0],[.5,1.01,.07],[-.7,.96,-.12],[.2,.98,.12],[-.28,1.02,-.04],[.7,.94,.13]],zc={百度:"https://www.baidu.com/s?wd=",Google:"https://www.google.com/search?q=",Bing:"https://www.bing.com/search?q=",DuckDuckGo:"https://duckduckgo.com/?q=",搜狗:"https://www.sogou.com/web?query=","360搜索":"https://www.so.com/s?q="},El=[["#clock time","时间"],["#date","日期"],[".choose","天气与时段"],["#sound","音效按钮"],["#hide","隐藏界面按钮"],["#labels","头顶昵称"],["#find","搜索按钮"],["#atlas","切换小岛"],["#manage","管理村民"],["#add","新增村民"],["#tip","网站悬停提示"],["#arrival","抵达提示"],["#nextBoat","小船提示"]],Da="islet.preferences",Ia="一平方公里的王国";function nh(){return{title:Ia,engine:"百度",newTab:!1,hidden:[]}}function Ua(){const i=nh();try{const t=JSON.parse(localStorage.getItem(Da)||"null");typeof t?.title=="string"&&(i.title=t.title),t&&Object.hasOwn(zc,t.engine)&&(i.engine=t.engine),i.newTab=t?.newTab===!0,Array.isArray(t?.hidden)&&(i.hidden=t.hidden),localStorage.getItem("islet.labels")==="off"&&i.hidden.push("#labels")}catch{}return i}let Ye=Ua();const Cf=()=>Ye.newTab,Pf=i=>zc[Ye.engine]+encodeURIComponent(i);function Lf(i,t){const e=document.querySelector("#ui");function n(){document.title=Ye.title;for(const[o]of El){if(o==="#labels"){e.dataset.labels=Ye.hidden.includes(o)?"off":"on";continue}e.querySelector(o).classList.toggle("suppressed",Ye.hidden.includes(o))}const s=["#atlas","#manage","#add"].every(o=>Ye.hidden.includes(o));e.querySelector("#controls i").classList.toggle("suppressed",s||Ye.hidden.includes("#find")),e.querySelector("#controls").classList.toggle("suppressed",s&&Ye.hidden.includes("#find")),e.querySelector("#searchbar input").placeholder=Ye.engine+"搜索或输入网址"}n(),window.addEventListener("storage",s=>{(s.key===Da||s.key==="islet.labels")&&(Ye=Ua(),n())});function r(){Ye=Ua(),i("首页设置",`<form id="preferences">
   <div class="fields">
    <label>网站标题<input id="pageTitle" type="text" maxlength="64" placeholder="${Ia}" autocomplete="off"></label>
    <div class="pref-pair">
    <label>链接打开方式<select id="target"><option value="same">当前标签页</option><option value="new">新标签页</option></select></label>
    <label>搜索引擎<select id="engine">${Object.keys(zc).map(h=>"<option>"+h+"</option>").join("")}</select></label>
    </div>
    <fieldset><legend>页面显示</legend>
     <div class="visibility">${El.map(([h,d])=>`<label class="switch">${d}<input type="checkbox" value="${h}"></label>`).join("")}</div>
    </fieldset>
   </div>
   <div class="actions"><button id="resetPrefs" class="subtle" type="button">恢复默认设置</button><button type="submit" class="primary">保存设置</button></div>
  </form>`);const s=document.querySelector("#preferences"),o=s.querySelector("#pageTitle"),a=s.querySelector("#target"),c=s.querySelector("#engine"),l=Array.from(s.querySelectorAll("input[type=checkbox]"));function u(h){o.value=h.title,a.value=h.newTab?"new":"same",c.value=h.engine,l.forEach(d=>d.checked=!h.hidden.includes(d.value))}u(Ye),s.querySelector("#resetPrefs").onclick=()=>u(nh()),s.onsubmit=h=>{h.preventDefault(),Ye={title:o.value.trim()||Ia,engine:c.value,newTab:a.value==="new",hidden:l.filter(d=>!d.checked).map(d=>d.value)},n(),document.querySelector("#modal").close();try{localStorage.setItem("islet.labels",e.dataset.labels),localStorage.setItem(Da,JSON.stringify({...Ye,hidden:Ye.hidden.filter(d=>d!=="#labels")})),t("设置已保存")}catch{t("浏览器存储不可用，仅本页生效")}}}document.querySelector("#settings").onclick=r}const kc="180",Df=0,wl=1,If=2,ih=1,rh=2,ti=3,Ai=0,rn=1,gn=2,yi=0,Ar=1,Na=2,Tl=3,Al=4,Uf=5,Xi=100,Nf=101,Ff=102,Of=103,Bf=104,zf=200,kf=201,Hf=202,Vf=203,Fa=204,Oa=205,Gf=206,Wf=207,Xf=208,qf=209,Yf=210,$f=211,Zf=212,jf=213,Jf=214,Ba=0,za=1,ka=2,Ir=3,Ha=4,Va=5,Ga=6,Wa=7,sh=0,Kf=1,Qf=2,Si=0,t0=1,e0=2,n0=3,i0=4,r0=5,s0=6,o0=7,oh=300,Ur=301,Nr=302,Xa=303,qa=304,Oo=306,Ro=1e3,$i=1001,Ya=1002,un=1003,a0=1004,Hs=1005,vn=1006,jo=1007,Zi=1008,Vn=1009,ah=1010,ch=1011,vs=1012,Hc=1013,Ri=1014,On=1015,Us=1016,Vc=1017,Gc=1018,_s=1020,lh=35902,uh=35899,hh=1021,fh=1022,_n=1023,xs=1026,Ms=1027,Bo=1028,Wc=1029,dh=1030,Xc=1031,qc=1033,yo=33776,So=33777,bo=33778,Eo=33779,$a=35840,Za=35841,ja=35842,Ja=35843,Ka=36196,Qa=37492,tc=37496,ec=37808,nc=37809,ic=37810,rc=37811,sc=37812,oc=37813,ac=37814,cc=37815,lc=37816,uc=37817,hc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,vc=36495,_c=36283,xc=36284,Mc=36285,yc=36286,c0=3200,l0=3201,ph=0,u0=1,vi="",tn="srgb",Fr="srgb-linear",Co="linear",he="srgb",ar=7680,Rl=519,h0=512,f0=513,d0=514,mh=515,p0=516,m0=517,g0=518,v0=519,Sc=35044,Cl="300 es",Bn=2e3,Po=2001;class Wr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const hs=Math.PI/180,ys=180/Math.PI;function zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function _0(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function x0(i,t,e){return i!==t?(e-i)/(t-i):0}function fs(i,t,e){return(1-e)*i+e*t}function M0(i,t,e,n){return fs(i,t,1-Math.exp(-e*n))}function y0(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function S0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function b0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function E0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function w0(i,t){return i+Math.random()*(t-i)}function T0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(Pl=i);let t=Pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R0(i){return i*hs}function C0(i){return i*ys}function P0(i){return(i&i-1)===0&&i!==0}function L0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function D0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(r){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function An(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Cn={DEG2RAD:hs,RAD2DEG:ys,generateUUID:zn,clamp:Kt,euclideanModulo:Yc,mapLinear:_0,inverseLerp:x0,lerp:fs,damp:M0,pingpong:y0,smoothstep:S0,smootherstep:b0,randInt:E0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:P0,ceilPowerOfTwo:L0,floorPowerOfTwo:D0,setQuaternionFromProperEuler:I0,normalize:ae,denormalize:An};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Li{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3];const d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const S=Math.sqrt(M),w=Math.atan2(S,p*x);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}const v=a*x;if(c=c*m+d*v,l=l*m+f*v,u=u*m+g*v,h=h*m+_*v,m===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),u=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new D,Ll=new Li;class Zt{constructor(t,e,n,r,s,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=r[0],m=r[3],p=r[6],x=r[1],M=r[4],v=r[7],S=r[2],w=r[5],T=r[8];return s[0]=o*_+a*x+c*S,s[3]=o*m+a*M+c*w,s[6]=o*p+a*v+c*T,s[1]=l*_+u*x+h*S,s[4]=l*m+u*M+h*w,s[7]=l*p+u*v+h*T,s[2]=d*_+f*x+g*S,s[5]=d*m+f*M+g*w,s[8]=d*p+f*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,g=e*h+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(r*l-u*n)*_,t[2]=(a*n-r*o)*_,t[3]=d*_,t[4]=(u*e-r*c)*_,t[5]=(r*s-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ko=new Zt;function gh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){const i=Lo("canvas");return i.style.display="block",i}const Dl={};function Ss(i){i in Dl||(Dl[i]=!0,console.warn(i))}function N0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const Il=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F0(){const i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===he&&(r.r=ri(r.r),r.g=ri(r.g),r.b=ri(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(r.r=Rr(r.r),r.g=Rr(r.g),r.b=Rr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vi?Co:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:Co,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Il,fromXYZ:Ul,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const se=F0();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cr;class O0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cr===void 0&&(cr=Lo("canvas")),cr.width=t.width,cr.height=t.height;const r=cr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ri(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class $c{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Qo(r[o].image)):s.push(Qo(r[o]))}else s=Qo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;const ta=new D;class Ge extends Wr{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=$i,r=$i,s=vn,o=Zi,a=_n,c=Vn,l=Ge.DEFAULT_ANISOTROPY,u=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=zn(),this.name="",this.source=new $c(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ta).x}get height(){return this.source.getSize(ta).y}get depth(){return this.source.getSize(ta).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=oh;Ge.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,r=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(f+1)/2,S=(p+1)/2,w=(u+d)/4,T=(h+_)/4,R=(g+m)/4;return M>v&&M>S?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=T/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=R/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=T/s,r=R/s),this.set(n,r,s,e),this}let x=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class k0 extends Wr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ge(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new $c(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends k0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vh extends Ge{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends Ge{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),Gs.subVectors(this.max,Zr),lr.subVectors(t.a,Zr),ur.subVectors(t.b,Zr),hr.subVectors(t.c,Zr),li.subVectors(ur,lr),ui.subVectors(hr,ur),Ui.subVectors(lr,hr);let e=[0,-li.z,li.y,0,-ui.z,ui.y,0,-Ui.z,Ui.y,li.z,0,-li.x,ui.z,0,-ui.x,Ui.z,0,-Ui.x,-li.y,li.x,0,-ui.y,ui.x,0,-Ui.y,Ui.x,0];return!ea(e,lr,ur,hr,Gs)||(e=[1,0,0,0,1,0,0,0,1],!ea(e,lr,ur,hr,Gs))?!1:(Ws.crossVectors(li,ui),e=[Ws.x,Ws.y,Ws.z],ea(e,lr,ur,hr,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,Vs=new nr,lr=new D,ur=new D,hr=new D,li=new D,ui=new D,Ui=new D,Zr=new D,Gs=new D,Ws=new D,Ni=new D;function ea(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ni.fromArray(i,s);const a=r.x*Math.abs(Ni.x)+r.y*Math.abs(Ni.y)+r.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),u=n.dot(Ni);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const V0=new nr,jr=new D,na=new D;class ir{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):V0.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jr.subVectors(t,this.center);const e=jr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(jr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jr.copy(t.center).add(na)),this.expandByPoint(jr.copy(t.center).sub(na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new D,ia=new D,Xs=new D,hi=new D,ra=new D,qs=new D,sa=new D;class zo{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ia.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(ia);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Xs),a=hi.dot(this.direction),c=-hi.dot(Xs),l=hi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ia).addScaledVector(Xs,d),f}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,r,s){ra.subVectors(e,t),qs.subVectors(n,t),sa.crossVectors(ra,qs);let o=this.direction.dot(sa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const c=a*this.direction.dot(qs.crossVectors(hi,qs));if(c<0)return null;const l=a*this.direction.dot(ra.cross(hi));if(l<0||c+l>o)return null;const u=-a*hi.dot(sa);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ne{constructor(t,e,n,r,s,o,a,c,l,u,h,d,f,g,_,m){ne.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,_,m)}set(t,e,n,r,s,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ne().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/fr.setFromMatrixColumn(t,0).length(),s=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;e[0]=d-_*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,W0)}lookAt(t,e,n){const r=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),fi.crossVectors(n,an),fi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),fi.crossVectors(n,an)),fi.normalize(),Ys.crossVectors(an,fi),r[0]=fi.x,r[4]=Ys.x,r[8]=an.x,r[1]=fi.y,r[5]=Ys.y,r[9]=an.y,r[2]=fi.z,r[6]=Ys.z,r[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],S=n[15],w=r[0],T=r[4],R=r[8],b=r[12],y=r[1],P=r[5],U=r[9],z=r[13],q=r[2],V=r[6],k=r[10],tt=r[14],I=r[3],Y=r[7],X=r[11],ft=r[15];return s[0]=o*w+a*y+c*q+l*I,s[4]=o*T+a*P+c*V+l*Y,s[8]=o*R+a*U+c*k+l*X,s[12]=o*b+a*z+c*tt+l*ft,s[1]=u*w+h*y+d*q+f*I,s[5]=u*T+h*P+d*V+f*Y,s[9]=u*R+h*U+d*k+f*X,s[13]=u*b+h*z+d*tt+f*ft,s[2]=g*w+_*y+m*q+p*I,s[6]=g*T+_*P+m*V+p*Y,s[10]=g*R+_*U+m*k+p*X,s[14]=g*b+_*z+m*tt+p*ft,s[3]=x*w+M*y+v*q+S*I,s[7]=x*T+M*P+v*V+S*Y,s[11]=x*R+M*U+v*k+S*X,s[15]=x*b+M*z+v*tt+S*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*f-n*c*f)+_*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+m*(+e*l*h-e*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+p*(-r*a*u-e*c*h+e*a*d+r*o*h-n*o*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,M=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,v=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,S=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,w=e*x+n*M+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=x*T,t[1]=(_*d*s-h*m*s-_*r*f+n*m*f+h*r*p-n*d*p)*T,t[2]=(a*m*s-_*c*s+_*r*l-n*m*l-a*r*p+n*c*p)*T,t[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*f-n*c*f)*T,t[4]=M*T,t[5]=(u*m*s-g*d*s+g*r*f-e*m*f-u*r*p+e*d*p)*T,t[6]=(g*c*s-o*m*s-g*r*l+e*m*l+o*r*p-e*c*p)*T,t[7]=(o*d*s-u*c*s+u*r*l-e*d*l-o*r*f+e*c*f)*T,t[8]=v*T,t[9]=(g*h*s-u*_*s-g*n*f+e*_*f+u*n*p-e*h*p)*T,t[10]=(o*_*s-g*a*s+g*n*l-e*_*l-o*n*p+e*a*p)*T,t[11]=(u*a*s-o*h*s-u*n*l+e*h*l+o*n*f-e*a*f)*T,t[12]=S*T,t[13]=(u*_*r-g*h*r+g*n*d-e*_*d-u*n*m+e*h*m)*T,t[14]=(g*a*r-o*_*r-g*n*c+e*_*c+o*n*m-e*a*m)*T,t[15]=(o*h*r-u*a*r+u*n*c-e*h*c-o*n*d+e*a*d)*T,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,g=s*h,_=o*u,m=o*h,p=a*h,x=c*l,M=c*u,v=c*h,S=n.x,w=n.y,T=n.z;return r[0]=(1-(_+p))*S,r[1]=(f+v)*S,r[2]=(g-M)*S,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(d+p))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+M)*T,r[9]=(m-x)*T,r[10]=(1-(d+_))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=fr.set(r[0],r[1],r[2]).length();const o=fr.set(r[4],r[5],r[6]).length(),a=fr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],bn.copy(this);const l=1/s,u=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Bn,c=!1){const l=this.elements,u=2*s/(e-t),h=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===Bn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Po)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Bn,c=!1){const l=this.elements,u=2/(e-t),h=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===Bn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===Po)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fr=new D,bn=new ne,G0=new D(0,0,0),W0=new D(1,1,1),fi=new D,Ys=new D,an=new D,Nl=new ne,Fl=new Li;class Ln{constructor(t=0,e=0,n=0,r=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X0=0;const Ol=new D,dr=new Li,Jn=new ne,$s=new D,Jr=new D,q0=new D,Y0=new Li,Bl=new D(1,0,0),zl=new D(0,1,0),kl=new D(0,0,1),Hl={type:"added"},$0={type:"removed"},pr={type:"childadded",child:null},oa={type:"childremoved",child:null};class Le extends Wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new D,e=new Ln,n=new Li,r=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ne},normalMatrix:{value:new Zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Bl,t)}rotateY(t){return this.rotateOnAxis(zl,t)}rotateZ(t){return this.rotateOnAxis(kl,t)}translateOnAxis(t,e){return Ol.copy(t).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bl,t)}translateY(t){return this.translateOnAxis(zl,t)}translateZ(t){return this.translateOnAxis(kl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$s.copy(t):$s.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Jr,$s,this.up):Jn.lookAt($s,Jr,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),dr.setFromRotationMatrix(Jn),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),pr.child=t,this.dispatchEvent(pr),pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($0),oa.child=t,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,t,q0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new D(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new D,Kn=new D,aa=new D,Qn=new D,mr=new D,gr=new D,Vl=new D,ca=new D,la=new D,ua=new D,ha=new Ee,fa=new Ee,da=new Ee;class Rn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),En.subVectors(t,e),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){En.subVectors(r,e),Kn.subVectors(n,e),aa.subVectors(t,e);const o=En.dot(En),a=En.dot(Kn),c=En.dot(aa),l=Kn.dot(Kn),u=Kn.dot(aa),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return ha.setScalar(0),fa.setScalar(0),da.setScalar(0),ha.fromBufferAttribute(t,e),fa.fromBufferAttribute(t,n),da.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ha,s.x),o.addScaledVector(fa,s.y),o.addScaledVector(da,s.z),o}static isFrontFacing(t,e,n,r){return En.subVectors(n,e),Kn.subVectors(t,e),En.cross(Kn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),En.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;mr.subVectors(r,n),gr.subVectors(s,n),ca.subVectors(t,n);const c=mr.dot(ca),l=gr.dot(ca);if(c<=0&&l<=0)return e.copy(n);la.subVectors(t,r);const u=mr.dot(la),h=gr.dot(la);if(u>=0&&h<=u)return e.copy(r);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(mr,o);ua.subVectors(t,s);const f=mr.dot(ua),g=gr.dot(ua);if(g>=0&&f<=g)return e.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(gr,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Vl.subVectors(s,r),a=(h-u)/(h-u+(f-g)),e.copy(r).addScaledVector(Vl,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=se.workingColorSpace){if(t=Yc(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=pa(o,s,t+1/3),this.g=pa(o,s,t),this.b=pa(o,s,t-1/3)}return se.colorSpaceToWorking(this,r),this}setStyle(t,e=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return se.workingToColorSpace(Ve.copy(this),t),Math.round(Kt(Ve.r*255,0,255))*65536+Math.round(Kt(Ve.g*255,0,255))*256+Math.round(Kt(Ve.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,r=Ve.g,s=Ve.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=tn){se.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,r=Ve.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Zs);const n=fs(di.h,Zs.h,e),r=fs(di.s,Zs.s,e),s=fs(di.l,Zs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Wt;Wt.NAMES=_h;let Z0=0;class rr extends Wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Ar,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class bs extends rr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ae=new D,js=new ot;let j0=0;class Ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=An(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=An(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=An(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=An(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}}class xh extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mh extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class zt extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let J0=0;const pn=new ne,ma=new Le,vr=new D,cn=new nr,Kr=new nr,Ue=new D;class le extends Wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?Mh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ma.lookAt(t),ma.updateMatrix(),this.applyMatrix4(ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(cn.min,Kr.min),cn.expandByPoint(Ue),Ue.addVectors(cn.max,Kr.max),cn.expandByPoint(Ue)):(cn.expandByPoint(Kr.min),cn.expandByPoint(Kr.max))}cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ue.fromBufferAttribute(a,l),c&&(vr.fromBufferAttribute(t,l),Ue.add(vr)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;const l=new D,u=new D,h=new D,d=new ot,f=new ot,g=new ot,_=new D,m=new D;function p(R,b,y){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,y),u.sub(l),h.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(P),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(P),a[R].add(_),a[b].add(_),a[y].add(_),c[R].add(m),c[b].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,b=x.length;R<b;++R){const y=x[R],P=y.start,U=y.count;for(let z=P,q=P+U;z<q;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new D,v=new D,S=new D,w=new D;function T(R){S.fromBufferAttribute(r,R),w.copy(S);const b=a[R];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(w,b);const P=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,b=x.length;R<b;++R){const y=x[R],P=y.start,U=y.count;for(let z=P,q=P+U;z<q;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Ze(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new le,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new ne,Fi=new zo,Js=new ir,Wl=new D,Ks=new D,Qs=new D,to=new D,ga=new D,eo=new D,Xl=new D,no=new D;class xe extends Le{constructor(t=new le,e=new bs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){eo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=a[c],h=s[c];u!==0&&(ga.fromBufferAttribute(h,t),o?eo.addScaledVector(ga,u):eo.addScaledVector(ga.sub(e),u))}e.add(eo)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Fi.copy(t.ray).recast(t.near),!(Js.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Js,Wl)===null||Fi.origin.distanceToSquared(Wl)>(t.far-t.near)**2))&&(Gl.copy(s).invert(),Fi.copy(t.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=M;v<S;v+=3){const w=a.getX(v),T=a.getX(v+1),R=a.getX(v+2);r=io(this,p,t,n,l,u,h,w,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=io(this,o,t,n,l,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,S=M;v<S;v+=3){const w=v,T=v+1,R=v+2;r=io(this,p,t,n,l,u,h,w,T,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,M=m+1,v=m+2;r=io(this,o,t,n,l,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function K0(i,t,e,n,r,s,o,a){let c;if(t.side===rn?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Ai,a),c===null)return null;no.copy(a),no.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(no);return l<e.near||l>e.far?null:{distance:l,point:no.clone(),object:i}}function io(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Ks),i.getVertexPosition(c,Qs),i.getVertexPosition(l,to);const u=K0(i,t,e,n,Ks,Qs,to,Xl);if(u){const h=new D;Rn.getBarycoord(Xl,Ks,Qs,to,h),r&&(u.uv=Rn.getInterpolatedAttribute(r,a,c,l,h,new ot)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,a,c,l,h,new ot)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};Rn.getNormal(Ks,Qs,to,d.normal),u.face=d,u.barycoord=h}return u}class xn extends le{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2));function g(_,m,p,x,M,v,S,w,T,R,b){const y=v/T,P=S/R,U=v/2,z=S/2,q=w/2,V=T+1,k=R+1;let tt=0,I=0;const Y=new D;for(let X=0;X<k;X++){const ft=X*P-z;for(let At=0;At<V;At++){const Xt=At*y-U;Y[_]=Xt*x,Y[m]=ft*M,Y[p]=q,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[p]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(At/T),h.push(1-X/R),tt+=1}}for(let X=0;X<R;X++)for(let ft=0;ft<T;ft++){const At=d+ft+V*X,Xt=d+ft+V*(X+1),$t=d+(ft+1)+V*(X+1),Ot=d+(ft+1)+V*X;c.push(At,Xt,Ot),c.push(Xt,$t,Ot),I+=6}a.addGroup(f,I,b),f+=I,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Or(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=Or(i[e]);for(const r in n)t[r]=n[r]}return t}function Q0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Sh={clone:Or,merge:$e};var td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Je extends rr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class bh extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new D,ql=new ot,Yl=new ot;class wn extends bh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,ql,Yl),e.subVectors(Yl,ql)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _r=-90,xr=1;class nd extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wn(_r,xr,t,e);r.layers=this.layers,this.add(r);const s=new wn(_r,xr,t,e);s.layers=this.layers,this.add(s);const o=new wn(_r,xr,t,e);o.layers=this.layers,this.add(o);const a=new wn(_r,xr,t,e);a.layers=this.layers,this.add(a);const c=new wn(_r,xr,t,e);c.layers=this.layers,this.add(c);const l=new wn(_r,xr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Eh extends Ge{constructor(t=[],e=Ur,n,r,s,o,a,c,l,u){super(t,e,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class id extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Eh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xn(5,5,5),s=new Je({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:yi});s.uniforms.tEquirect.value=e;const o=new xe(r,s),a=e.minFilter;return e.minFilter===Zi&&(e.minFilter=vn),new nd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class ke extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rd={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class jc extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new D;class Do{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=An(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=An(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=An(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=An(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=An(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),r=ae(r,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Do(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jc extends Ge{constructor(t=null,e=1,n=1,r,s,o,a,c,l=un,u=un,h,d){super(null,o,a,c,l,u,r,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $l extends Ze{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Mr=new ne,Zl=new ne,ro=[],jl=new nr,od=new ne,Qr=new xe,ts=new ir;class ad extends xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,od)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new nr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),jl.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(jl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),ts.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ts)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Qr.geometry=this.geometry,Qr.material=this.material,Qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),t.ray.intersectsSphere(ts)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),Zl.multiplyMatrices(n,Mr),Qr.matrixWorld=Zl,Qr.raycast(t,ro);for(let o=0,a=ro.length;o<a;o++){const c=ro[o];c.instanceId=s,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jc(new Float32Array(r*this.count),r,this.count,Bo,On));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _a=new D,cd=new D,ld=new Zt;class Gi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=_a.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_a),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ld.getNormalMatrix(t),r=this.coplanarPoint(_a).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new ir,ud=new ot(.5,.5),so=new D;class Kc{constructor(t=new Gi,e=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],_=s[9],m=s[10],p=s[11],x=s[12],M=s[13],v=s[14],S=s[15];if(r[0].setComponents(l-o,f-u,p-g,S-x).normalize(),r[1].setComponents(l+o,f+u,p+g,S+x).normalize(),r[2].setComponents(l+a,f+h,p+_,S+M).normalize(),r[3].setComponents(l-a,f-h,p-_,S-M).normalize(),n)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,f-d,p-m,S-v).normalize();else if(r[4].setComponents(l-c,f-d,p-m,S-v).normalize(),e===Bn)r[5].setComponents(l+c,f+d,p+m,S+v).normalize();else if(e===Po)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=ud.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(so.x=r.normal.x>0?t.max.x:t.min.x,so.y=r.normal.y>0?t.max.y:t.min.y,so.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hd extends rr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Io=new D,Uo=new D,Jl=new ne,es=new zo,oo=new ir,xa=new D,Kl=new D;class fd extends Le{constructor(t=new le,e=new hd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Io.fromBufferAttribute(e,r-1),Uo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Io.distanceTo(Uo);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),oo.radius+=s,t.ray.intersectsSphere(oo)===!1)return;Jl.copy(r).invert(),es.copy(t.ray).applyMatrix4(Jl);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=u.getX(_),x=u.getX(_+1),M=ao(this,t,es,c,p,x,_);M&&e.push(M)}if(this.isLineLoop){const _=u.getX(g-1),m=u.getX(f),p=ao(this,t,es,c,_,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=ao(this,t,es,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=ao(this,t,es,c,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ao(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(Io.fromBufferAttribute(a,r),Uo.fromBufferAttribute(a,s),e.distanceSqToSegment(Io,Uo,xa,Kl)>n)return;xa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(xa);if(!(l<t.near||l>t.far))return{distance:l,point:Kl.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Ql=new D,tu=new D;class dd extends fd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Ql.fromBufferAttribute(e,r),tu.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ql.distanceTo(tu);t.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pd extends rr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const eu=new ne,bc=new zo,co=new ir,lo=new D;class wh extends Le{constructor(t=new le,e=new pd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),co.radius+=s,t.ray.intersectsSphere(co)===!1)return;eu.copy(r).invert(),bc.copy(t.ray).applyMatrix4(eu);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);lo.fromBufferAttribute(h,m),nu(lo,m,c,r,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)lo.fromBufferAttribute(h,g),nu(lo,g,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nu(i,t,e,n,r,s,o){const a=bc.distanceSqToPoint(i);if(a<e){const c=new D;bc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class md extends Ge{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qc extends Ge{constructor(t,e,n=Ri,r,s,o,a=un,c=un,l,u=xs,h=1){if(u!==xs&&u!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $c(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Th extends Ge{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tl extends le{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,d=e,f=2*h+d,g=n*2+s,_=r+1,m=new D,p=new D;for(let x=0;x<=g;x++){let M=0,v=0,S=0,w=0;if(x<=n){const b=x/n,y=b*Math.PI/2;v=-u-t*Math.cos(y),S=t*Math.sin(y),w=-t*Math.cos(y),M=b*h}else if(x<=n+s){const b=(x-n)/s;v=-u+b*e,S=t,w=0,M=h+b*d}else{const b=(x-n-s)/n,y=b*Math.PI/2;v=u+t*Math.sin(y),S=t*Math.cos(y),w=t*Math.sin(y),M=h+d+b*h}const T=Math.max(0,Math.min(1,M/f));let R=0;x===0?R=.5/r:x===g&&(R=-.5/r);for(let b=0;b<=r;b++){const y=b/r,P=y*Math.PI*2,U=Math.sin(P),z=Math.cos(P);p.x=-S*z,p.y=v,p.z=S*U,a.push(p.x,p.y,p.z),m.set(-S*z,w,S*U),m.normalize(),c.push(m.x,m.y,m.z),l.push(y+R,T)}if(x>0){const b=(x-1)*_;for(let y=0;y<r;y++){const P=b+y,U=b+y+1,z=x*_+y,q=x*_+y+1;o.push(P,U,z),o.push(U,q,z)}}}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tl(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class el extends le{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new D,u=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*r;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(a,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new el(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class We extends le{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function x(){const v=new D,S=new D;let w=0;const T=(e-t)/n;for(let R=0;R<=s;R++){const b=[],y=R/s,P=y*(e-t)+t;for(let U=0;U<=r;U++){const z=U/r,q=z*c+a,V=Math.sin(q),k=Math.cos(q);S.x=P*V,S.y=-y*n+m,S.z=P*k,h.push(S.x,S.y,S.z),v.set(V,T,k).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-y),b.push(g++)}_.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){const y=_[b][R],P=_[b+1][R],U=_[b+1][R+1],z=_[b][R+1];(t>0||b!==0)&&(u.push(y,P,z),w+=3),(e>0||b!==s-1)&&(u.push(P,U,z),w+=3)}l.addGroup(p,w,0),p+=w}function M(v){const S=g,w=new ot,T=new D;let R=0;const b=v===!0?t:e,y=v===!0?1:-1;for(let U=1;U<=r;U++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let U=0;U<=r;U++){const q=U/r*c+a,V=Math.cos(q),k=Math.sin(q);T.x=b*k,T.y=m*y,T.z=b*V,h.push(T.x,T.y,T.z),d.push(0,y,0),w.x=V*.5+.5,w.y=k*.5*y+.5,f.push(w.x,w.y),g++}for(let U=0;U<r;U++){const z=S+U,q=P+U;v===!0?u.push(q,q+1,z):u.push(q+1,q,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new We(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ko extends le{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(s.slice(),3)),this.setAttribute("uv",new zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new D,v=new D,S=new D;for(let w=0;w<e.length;w+=3)f(e[w+0],M),f(e[w+1],v),f(e[w+2],S),c(M,v,S,x)}function c(x,M,v,S){const w=S+1,T=[];for(let R=0;R<=w;R++){T[R]=[];const b=x.clone().lerp(v,R/w),y=M.clone().lerp(v,R/w),P=w-R;for(let U=0;U<=P;U++)U===0&&R===w?T[R][U]=b:T[R][U]=b.clone().lerp(y,U/P)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const y=Math.floor(b/2);b%2===0?(d(T[R][y+1]),d(T[R+1][y]),d(T[R][y])):(d(T[R][y+1]),d(T[R+1][y+1]),d(T[R+1][y]))}}function l(x){const M=new D;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const x=new D;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(v,1-S)}g(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],S=o[x+4],w=Math.max(M,v,S),T=Math.min(M,v,S);w>.9&&T<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){const x=new D,M=new D,v=new D,S=new D,w=new ot,T=new ot,R=new ot;for(let b=0,y=0;b<s.length;b+=9,y+=6){x.set(s[b+0],s[b+1],s[b+2]),M.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),S.copy(x).add(M).add(v).divideScalar(3);const P=m(S);_(w,y+0,x,P),_(T,y+2,M,P),_(R,y+4,v,P)}}function _(x,M,v,S){S<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.vertices,t.indices,t.radius,t.details)}}class nl extends ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new nl(t.radius,t.detail)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ot:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,r=[],s=[],o=[],a=new D,c=new ne;for(let f=0;f<=t;f++){const g=f/t;r[f]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Kt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Kt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class il extends Gn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class gd extends il{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function rl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const uo=new D,Ma=new rl,ya=new rl,Sa=new rl;class Ah extends Gn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(uo.subVectors(r[0],r[1]).add(r[0]),l=uo);const h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(uo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=uo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ma.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),ya.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),Sa.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),ya.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Sa.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Ma.calc(c),ya.calc(c),Sa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function iu(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function vd(i,t){const e=1-i;return e*e*t}function _d(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function ds(i,t,e,n){return vd(i,t)+_d(i,e)+xd(i,n)}function Md(i,t){const e=1-i;return e*e*e*t}function yd(i,t){const e=1-i;return 3*e*e*i*t}function Sd(i,t){return 3*(1-i)*i*i*t}function bd(i,t){return i*i*i*t}function ps(i,t,e,n,r){return Md(i,t)+yd(i,e)+Sd(i,n)+bd(i,r)}class Rh extends Gn{constructor(t=new ot,e=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ot){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,r.x,s.x,o.x,a.x),ps(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends Gn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ps(t,r.x,s.x,o.x,a.x),ps(t,r.y,s.y,o.y,a.y),ps(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ch extends Gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wd extends Gn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends Gn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ds(t,r.x,s.x,o.x),ds(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lh extends Gn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(ds(t,r.x,s.x,o.x),ds(t,r.y,s.y,o.y),ds(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ho extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(iu(a,c.x,l.x,u.x,h.x),iu(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new ot().fromArray(r))}return this}}var No=Object.freeze({__proto__:null,ArcCurve:gd,CatmullRomCurve3:Ah,CubicBezierCurve:Rh,CubicBezierCurve3:Ed,EllipseCurve:il,LineCurve:Ch,LineCurve3:wd,QuadraticBezierCurve:Ph,QuadraticBezierCurve3:Lh,SplineCurve:Ho});class Td extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new No[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new No[r.type]().fromJSON(r))}return this}}class ru extends Td{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ch(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new Ph(this.currentPoint.clone(),new ot(t,e),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new Rh(this.currentPoint.clone(),new ot(t,e),new ot(n,r),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ho(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new il(t,e,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Xr extends ru{constructor(t){super(t),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new ru().fromJSON(r))}return this}}function Ad(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=Dh(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Dd(i,t,s,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=e;d<r;d+=e){const f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Es(s,o,e,a,c,l,0),o}function Dh(i,t,e,n,r){let s;if(r===Gd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=su(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=su(o/n|0,i[o],i[o+1],s);return s&&Br(s,s.next)&&(Ts(s),s=s.next),s}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||Se(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Es(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Od(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Cd(i,n,r,s):Rd(i)){t.push(c.i,i.i,l.i),Ts(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Pd(Qi(i),t),Es(i,t,e,n,r,s,2)):o===2&&Ld(i,t,e,n,r,s):Es(Qi(i),t,e,n,r,s,1);break}}}function Rd(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&cs(r,a,s,c,o,l,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cd(i,t,e,n){const r=i.prev,s=i,o=i.next;if(Se(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),_=Math.max(a,c,l),m=Math.max(u,h,d),p=Ec(f,g,t,e,n),x=Ec(_,m,t,e,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&cs(a,u,c,h,l,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&cs(a,u,c,h,l,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&cs(a,u,c,h,l,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&cs(a,u,c,h,l,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Pd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!Br(n,r)&&Uh(n,e,e.next,r)&&ws(n,r)&&ws(r,n)&&(t.push(n.i,e.i,r.i),Ts(e),Ts(e.next),e=i=r),e=e.next}while(e!==i);return Qi(e)}function Ld(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kd(o,a)){let c=Nh(o,a);o=Qi(o,o.next),c=Qi(c,c.next),Es(o,t,e,n,r,s,0),Es(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Dd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Dh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(zd(l))}r.sort(Id);for(let s=0;s<r.length;s++)e=Ud(r[s],e);return e}function Id(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Ud(i,t){const e=Nd(i,t);if(!e)return t;const n=Nh(e,i);return Qi(n,n.next),Qi(e,e.next)}function Nd(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(Br(i,e))return e;do{if(Br(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const h=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ih(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const h=Math.abs(r-e.y)/(n-e.x);ws(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Fd(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Fd(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function Od(i,t,e,n){let r=i;do r.z===0&&(r.z=Ec(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Bd(r)}function Bd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Ec(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ih(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function cs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Ih(i,t,e,n,r,s,o,a)}function kd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Hd(i,t)&&(ws(i,t)&&ws(t,i)&&Vd(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Br(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function Uh(i,t,e,n){const r=fo(Se(i,t,e)),s=fo(Se(i,t,n)),o=fo(Se(e,n,i)),a=fo(Se(e,n,t));return!!(r!==s&&o!==a||r===0&&ho(i,e,t)||s===0&&ho(i,n,t)||o===0&&ho(e,i,n)||a===0&&ho(e,t,n))}function ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function fo(i){return i>0?1:i<0?-1:0}function Hd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function Vd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Nh(i,t){const e=wc(i.i,i.x,i.y),n=wc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function su(i,t,e,n){const r=wc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Wd{static triangulate(t,e,n=2){return Ad(t,e,n)}}class wr{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return wr.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];ou(t),au(n,t);let o=t.length;e.forEach(ou);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,au(n,e[c]);const a=Wd.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function ou(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class sr extends le{constructor(t=new Xr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new zt(r,3)),this.setAttribute("uv",new zt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Xd;let M,v=!1,S,w,T,R;p&&(M=p.getSpacedPoints(u),v=!0,d=!1,S=p.computeFrenetFrames(u,!1),w=new D,T=new D,R=new D),d||(m=0,f=0,g=0,_=0);const b=a.extractPoints(l);let y=b.shape;const P=b.holes;if(!wr.isClockWise(y)){y=y.reverse();for(let j=0,J=P.length;j<J;j++){const $=P[j];wr.isClockWise($)&&(P[j]=$.reverse())}}function z(j){const $=10000000000000001e-36;let Q=j[0];for(let at=1;at<=j.length;at++){const st=at%j.length,pt=j[st],qt=pt.x-Q.x,Ht=pt.y-Q.y,C=qt*qt+Ht*Ht,E=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(Q.x),Math.abs(Q.y)),B=$*E*E;if(C<=B){j.splice(st,1),at--;continue}Q=pt}}z(y),P.forEach(z);const q=P.length,V=y;for(let j=0;j<q;j++){const J=P[j];y=y.concat(J)}function k(j,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(J,$)}const tt=y.length;function I(j,J,$){let Q,at,st;const pt=j.x-J.x,qt=j.y-J.y,Ht=$.x-j.x,C=$.y-j.y,E=pt*pt+qt*qt,B=pt*C-qt*Ht;if(Math.abs(B)>Number.EPSILON){const W=Math.sqrt(E),it=Math.sqrt(Ht*Ht+C*C),Z=J.x-qt/W,Dt=J.y+pt/W,mt=$.x-C/it,Ct=$.y+Ht/it,Pt=((mt-Z)*C-(Ct-Dt)*Ht)/(pt*C-qt*Ht);Q=Z+pt*Pt-j.x,at=Dt+qt*Pt-j.y;const lt=Q*Q+at*at;if(lt<=2)return new ot(Q,at);st=Math.sqrt(lt/2)}else{let W=!1;pt>Number.EPSILON?Ht>Number.EPSILON&&(W=!0):pt<-Number.EPSILON?Ht<-Number.EPSILON&&(W=!0):Math.sign(qt)===Math.sign(C)&&(W=!0),W?(Q=-qt,at=pt,st=Math.sqrt(E)):(Q=pt,at=qt,st=Math.sqrt(E/2))}return new ot(Q/st,at/st)}const Y=[];for(let j=0,J=V.length,$=J-1,Q=j+1;j<J;j++,$++,Q++)$===J&&($=0),Q===J&&(Q=0),Y[j]=I(V[j],V[$],V[Q]);const X=[];let ft,At=Y.concat();for(let j=0,J=q;j<J;j++){const $=P[j];ft=[];for(let Q=0,at=$.length,st=at-1,pt=Q+1;Q<at;Q++,st++,pt++)st===at&&(st=0),pt===at&&(pt=0),ft[Q]=I($[Q],$[st],$[pt]);X.push(ft),At=At.concat(ft)}let Xt;if(m===0)Xt=wr.triangulateShape(V,P);else{const j=[],J=[];for(let $=0;$<m;$++){const Q=$/m,at=f*Math.cos(Q*Math.PI/2),st=g*Math.sin(Q*Math.PI/2)+_;for(let pt=0,qt=V.length;pt<qt;pt++){const Ht=k(V[pt],Y[pt],st);ct(Ht.x,Ht.y,-at),Q===0&&j.push(Ht)}for(let pt=0,qt=q;pt<qt;pt++){const Ht=P[pt];ft=X[pt];const C=[];for(let E=0,B=Ht.length;E<B;E++){const W=k(Ht[E],ft[E],st);ct(W.x,W.y,-at),Q===0&&C.push(W)}Q===0&&J.push(C)}}Xt=wr.triangulateShape(j,J)}const $t=Xt.length,Ot=g+_;for(let j=0;j<tt;j++){const J=d?k(y[j],At[j],Ot):y[j];v?(T.copy(S.normals[0]).multiplyScalar(J.x),w.copy(S.binormals[0]).multiplyScalar(J.y),R.copy(M[0]).add(T).add(w),ct(R.x,R.y,R.z)):ct(J.x,J.y,0)}for(let j=1;j<=u;j++)for(let J=0;J<tt;J++){const $=d?k(y[J],At[J],Ot):y[J];v?(T.copy(S.normals[j]).multiplyScalar($.x),w.copy(S.binormals[j]).multiplyScalar($.y),R.copy(M[j]).add(T).add(w),ct(R.x,R.y,R.z)):ct($.x,$.y,h/u*j)}for(let j=m-1;j>=0;j--){const J=j/m,$=f*Math.cos(J*Math.PI/2),Q=g*Math.sin(J*Math.PI/2)+_;for(let at=0,st=V.length;at<st;at++){const pt=k(V[at],Y[at],Q);ct(pt.x,pt.y,h+$)}for(let at=0,st=P.length;at<st;at++){const pt=P[at];ft=X[at];for(let qt=0,Ht=pt.length;qt<Ht;qt++){const C=k(pt[qt],ft[qt],Q);v?ct(C.x,C.y+M[u-1].y,M[u-1].x+$):ct(C.x,C.y,h+$)}}}K(),nt();function K(){const j=r.length/3;if(d){let J=0,$=tt*J;for(let Q=0;Q<$t;Q++){const at=Xt[Q];rt(at[2]+$,at[1]+$,at[0]+$)}J=u+m*2,$=tt*J;for(let Q=0;Q<$t;Q++){const at=Xt[Q];rt(at[0]+$,at[1]+$,at[2]+$)}}else{for(let J=0;J<$t;J++){const $=Xt[J];rt($[2],$[1],$[0])}for(let J=0;J<$t;J++){const $=Xt[J];rt($[0]+tt*u,$[1]+tt*u,$[2]+tt*u)}}n.addGroup(j,r.length/3-j,0)}function nt(){const j=r.length/3;let J=0;bt(V,J),J+=V.length;for(let $=0,Q=P.length;$<Q;$++){const at=P[$];bt(at,J),J+=at.length}n.addGroup(j,r.length/3-j,1)}function bt(j,J){let $=j.length;for(;--$>=0;){const Q=$;let at=$-1;at<0&&(at=j.length-1);for(let st=0,pt=u+m*2;st<pt;st++){const qt=tt*st,Ht=tt*(st+1),C=J+Q+qt,E=J+at+qt,B=J+at+Ht,W=J+Q+Ht;_t(C,E,B,W)}}}function ct(j,J,$){c.push(j),c.push(J),c.push($)}function rt(j,J,$){Nt(j),Nt(J),Nt($);const Q=r.length/3,at=x.generateTopUV(n,r,Q-3,Q-2,Q-1);L(at[0]),L(at[1]),L(at[2])}function _t(j,J,$,Q){Nt(j),Nt(J),Nt(Q),Nt(J),Nt($),Nt(Q);const at=r.length/3,st=x.generateSideWallUV(n,r,at-6,at-3,at-2,at-1);L(st[0]),L(st[1]),L(st[3]),L(st[1]),L(st[2]),L(st[3])}function Nt(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function L(j){s.push(j.x),s.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return qd(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new No[r.type]().fromJSON(r)),new sr(n,t.options)}}const Xd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],u=t[r*3+1];return[new ot(s,o),new ot(a,c),new ot(l,u)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[r*3],f=t[r*3+1],g=t[r*3+2],_=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-h),new ot(d,1-g),new ot(_,1-p)]:[new ot(a,1-c),new ot(u,1-h),new ot(f,1-g),new ot(m,1-p)]}};function qd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vo extends ko{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vo(t.radius,t.detail)}}class Go extends le{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Kt(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],u=1/e,h=new D,d=new ot,f=new D,g=new D,_=new D;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const M=n+x*u*r,v=Math.sin(M),S=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*v,h.y=t[w].y,h.z=t[w].x*S,o.push(h.x,h.y,h.z),d.x=x/e,d.y=w/(t.length-1),a.push(d.x,d.y);const T=c[3*w+0]*v,R=c[3*w+1],b=c[3*w+0]*S;l.push(T,R,b)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,S=v,w=v+t.length,T=v+t.length+1,R=v+1;s.push(S,w,R),s.push(T,R,w)}this.setIndex(s),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(a,2)),this.setAttribute("normal",new zt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Go(t.points,t.segments,t.phiStart,t.phiLength)}}class qr extends le{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const x=p*d-o;for(let M=0;M<l;M++){const v=M*h-s;g.push(v,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const M=x+l*p,v=x+l*(p+1),S=x+1+l*(p+1),w=x+1+l*p;f.push(M,v,w),f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.width,t.height,t.widthSegments,t.heightSegments)}}class sl extends le{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],u=[];let h=t;const d=(e-t)/r,f=new D,g=new ot;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<r;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,v=x+n+1,S=x+n+2,w=x+1;a.push(M,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ns extends le{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new D,d=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){const w=S/e;h.x=-t*Math.cos(r+w*s)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(r+w*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(w+v,1-M),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const M=u[p][x+1],v=u[p][x],S=u[p+1][x],w=u[p+1][x+1];(p!==0||o>0)&&f.push(M,v,w),(p!==n-1||c<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class si extends le{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],u=new D,h=new D,d=new D;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(_),h.y=(t+e*Math.cos(m))*Math.sin(_),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,x=(r+1)*f+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ol extends le{constructor(t=new Lh(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ot;let u=new D;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function _(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),x(),p()}function m(M){u=t.getPointAt(M/e,u);const v=o.normals[M],S=o.binormals[M];for(let w=0;w<=r;w++){const T=w/r*Math.PI*2,R=Math.sin(T),b=-Math.cos(T);c.x=b*v.x+R*S.x,c.y=b*v.y+R*S.y,c.z=b*v.z+R*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let v=1;v<=r;v++){const S=(r+1)*(M-1)+(v-1),w=(r+1)*M+(v-1),T=(r+1)*M+v,R=(r+1)*(M-1)+v;g.push(S,w,R),g.push(w,T,R)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=r;v++)l.x=M/e,l.y=v/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ol(new No[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oi extends rr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Yd extends rr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $d extends rr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fh extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Oh extends Fh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ba=new ne,cu=new D,lu=new D;class Zd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(cu),lu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lu),e.updateMatrixWorld(),ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Fs extends bh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jd extends Zd{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Tc extends Fh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new jd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jd extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const uu=new ne;class Kd{constructor(t,e,n=0,r=1/0){this.ray=new zo(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uu),this}intersectObject(t,e=!0,n=[]){return Ac(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ac(t[r],this,n,e);return n.sort(hu),n}}function hu(i,t){return i.distance-t.distance}function Ac(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ac(s[o],t,e,!0)}}function fu(i,t,e,n){const r=Qd(n);switch(e){case hh:return i*t;case Bo:return i*t/r.components*r.byteLength;case Wc:return i*t/r.components*r.byteLength;case dh:return i*t*2/r.components*r.byteLength;case Xc:return i*t*2/r.components*r.byteLength;case fh:return i*t*3/r.components*r.byteLength;case _n:return i*t*4/r.components*r.byteLength;case qc:return i*t*4/r.components*r.byteLength;case yo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case $a:case ja:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Mc:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qd(i){switch(i){case Vn:case ah:return{byteLength:1,components:1};case vs:case ch:case Us:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case Ri:case Hc:case On:return{byteLength:4,components:1};case lh:case uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kc);function Bh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function tp(i){const t=new WeakMap;function e(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ep=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Yp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,em=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,a1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,c1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,l1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,m1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,x1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,y1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,S1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,D1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,I1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:ep,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:rp,alphatest_fragment:sp,alphatest_pars_fragment:op,aomap_fragment:ap,aomap_pars_fragment:cp,batching_pars_vertex:lp,batching_vertex:up,begin_vertex:hp,beginnormal_vertex:fp,bsdfs:dp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:vp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:xp,color_fragment:Mp,color_pars_fragment:yp,color_pars_vertex:Sp,color_vertex:bp,common:Ep,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ap,displacementmap_vertex:Rp,emissivemap_fragment:Cp,emissivemap_pars_fragment:Pp,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Ip,envmap_common_pars_fragment:Up,envmap_pars_fragment:Np,envmap_pars_vertex:Fp,envmap_physical_pars_fragment:Yp,envmap_vertex:Op,fog_vertex:Bp,fog_pars_vertex:zp,fog_fragment:kp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Vp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:$p,lights_toon_pars_fragment:Zp,lights_phong_fragment:jp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Qp,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:hm,metalnessmap_pars_fragment:fm,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:vm,normal_fragment_begin:_m,normal_fragment_maps:xm,normal_pars_fragment:Mm,normal_pars_vertex:ym,normal_vertex:Sm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:wm,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Pm,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Im,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:Fm,shadowmap_pars_vertex:Om,shadowmap_vertex:Bm,shadowmask_pars_fragment:zm,skinbase_vertex:km,skinning_pars_vertex:Hm,skinning_vertex:Vm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:Ym,transmission_fragment:$m,transmission_pars_fragment:Zm,uv_pars_fragment:jm,uv_pars_vertex:Jm,uv_vertex:Km,worldpos_vertex:Qm,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:r1,cube_frag:s1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:u1,equirect_frag:h1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:v1,meshmatcap_vert:_1,meshmatcap_frag:x1,meshnormal_vert:M1,meshnormal_frag:y1,meshphong_vert:S1,meshphong_frag:b1,meshphysical_vert:E1,meshphysical_frag:w1,meshtoon_vert:T1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:L1,sprite_vert:D1,sprite_frag:I1},vt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Fn={basic:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$e([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$e([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$e([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$e([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$e([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$e([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$e([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$e([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$e([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$e([vt.lights,vt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Fn.physical={uniforms:$e([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const po={r:0,b:0,g:0},Bi=new Ln,U1=new ne;function N1(i,t,e,n,r,s,o){const a=new Wt(0);let c=s===!0?0:1,l,u,h=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function _(M){let v=!1;const S=g(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const S=g(v);S&&(S.isCubeTexture||S.mapping===Oo)?(u===void 0&&(u=new xe(new xn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Or(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Bi.copy(v.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(Bi)),u.material.toneMapped=se.getTransfer(S.colorSpace)!==he,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new xe(new qr(2,2),new Je({name:"BackgroundMaterial",uniforms:Or(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=se.getTransfer(S.colorSpace)!==he,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(po,yh(i)),n.buffers.color.setClear(po.r,po.g,po.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:x}}function F1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(y,P,U,z,q){let V=!1;const k=h(z,U,P);s!==k&&(s=k,l(s.object)),V=f(y,z,U,q),V&&g(y,z,U,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(y,P,U,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,P,U){const z=U.wireframe===!0;let q=n[y.id];q===void 0&&(q={},n[y.id]=q);let V=q[P.id];V===void 0&&(V={},q[P.id]=V);let k=V[z];return k===void 0&&(k=d(c()),V[z]=k),k}function d(y){const P=[],U=[],z=[];for(let q=0;q<e;q++)P[q]=0,U[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,P,U,z){const q=s.attributes,V=P.attributes;let k=0;const tt=U.getAttributes();for(const I in tt)if(tt[I].location>=0){const X=q[I];let ft=V[I];if(ft===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),X===void 0||X.attribute!==ft||ft&&X.data!==ft.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function g(y,P,U,z){const q={},V=P.attributes;let k=0;const tt=U.getAttributes();for(const I in tt)if(tt[I].location>=0){let X=V[I];X===void 0&&(I==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),I==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));const ft={};ft.attribute=X,X&&X.data&&(ft.data=X.data),q[I]=ft,k++}s.attributes=q,s.attributesNum=k,s.index=z}function _(){const y=s.newAttributes;for(let P=0,U=y.length;P<U;P++)y[P]=0}function m(y){p(y,0)}function p(y,P){const U=s.newAttributes,z=s.enabledAttributes,q=s.attributeDivisors;U[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),q[y]!==P&&(i.vertexAttribDivisor(y,P),q[y]=P)}function x(){const y=s.newAttributes,P=s.enabledAttributes;for(let U=0,z=P.length;U<z;U++)P[U]!==y[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function M(y,P,U,z,q,V,k){k===!0?i.vertexAttribIPointer(y,P,U,q,V):i.vertexAttribPointer(y,P,U,z,q,V)}function v(y,P,U,z){_();const q=z.attributes,V=U.getAttributes(),k=P.defaultAttributeValues;for(const tt in V){const I=V[tt];if(I.location>=0){let Y=q[tt];if(Y===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor)),Y!==void 0){const X=Y.normalized,ft=Y.itemSize,At=t.get(Y);if(At===void 0)continue;const Xt=At.buffer,$t=At.type,Ot=At.bytesPerElement,K=$t===i.INT||$t===i.UNSIGNED_INT||Y.gpuType===Hc;if(Y.isInterleavedBufferAttribute){const nt=Y.data,bt=nt.stride,ct=Y.offset;if(nt.isInstancedInterleavedBuffer){for(let rt=0;rt<I.locationSize;rt++)p(I.location+rt,nt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let rt=0;rt<I.locationSize;rt++)m(I.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let rt=0;rt<I.locationSize;rt++)M(I.location+rt,ft/I.locationSize,$t,X,bt*Ot,(ct+ft/I.locationSize*rt)*Ot,K)}else{if(Y.isInstancedBufferAttribute){for(let nt=0;nt<I.locationSize;nt++)p(I.location+nt,Y.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let nt=0;nt<I.locationSize;nt++)m(I.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let nt=0;nt<I.locationSize;nt++)M(I.location+nt,ft/I.locationSize,$t,X,ft*Ot,ft/I.locationSize*nt*Ot,K)}}else if(k!==void 0){const X=k[tt];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(I.location,X);break;case 3:i.vertexAttrib3fv(I.location,X);break;case 4:i.vertexAttrib4fv(I.location,X);break;default:i.vertexAttrib1fv(I.location,X)}}}}x()}function S(){R();for(const y in n){const P=n[y];for(const U in P){const z=P[U];for(const q in z)u(z[q].object),delete z[q];delete P[U]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const U in P){const z=P[U];for(const q in z)u(z[q].object),delete z[q];delete P[U]}delete n[y.id]}function T(y){for(const P in n){const U=n[P];if(U[y.id]===void 0)continue;const z=U[y.id];for(const q in z)u(z[q].object),delete z[q];delete U[y.id]}}function R(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function O1(i,t,e){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function B1(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==_n&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==On&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function z1(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new Gi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;c.value=v,v=u(g,d,M,f);for(let S=0;S!==M;++S)v[S]=e[S];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function k1(i){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=Ur:a===qa&&(o.mapping=Nr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new id(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Tr=4,du=[.125,.215,.35,.446,.526,.582],qi=20,Ea=new Fs,pu=new Wt;let wa=null,Ta=0,Aa=0,Ra=!1;const Wi=(1+Math.sqrt(5))/2,yr=1/Wi,mu=[new D(-Wi,yr,0),new D(Wi,yr,0),new D(-yr,0,Wi),new D(yr,0,Wi),new D(0,Wi,-yr),new D(0,Wi,yr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],H1=new D;class gu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=H1}=s;wa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wa,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,mo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wa=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Us,format:_n,colorSpace:Fr,depthBuffer:!1},r=vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V1(s)),this._blurMaterial=G1(s,t,e)}return r}_compileMaterial(t){const e=new xe(this._lodPlanes[0],t);this._renderer.compile(e,Ea)}_sceneToCubeUV(t,e,n,r,s){const c=new wn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(pu),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new bs({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new xe(new xn,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(pu),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));const S=this._cubeSize;mo(r,v*S,M>2?S:0,S,S),h.setRenderTarget(r),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ur||t.mapping===Nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_u());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;mo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ea)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=mu[(r-s-1)%mu.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new xe(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*qi-1),_=s/g,m=isFinite(s)?1+Math.floor(u*_):qi;m>qi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const p=[];let x=0;for(let T=0;T<qi;++T){const R=T/_,b=Math.exp(-R*R/2);p.push(b),T===0?x+=b:T<m&&(x+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[r],S=3*v*(r>M-Tr?r-M+Tr:0),w=4*(this._cubeSize-v);mo(e,S,w,3*v,2*v),c.setRenderTarget(e),c.render(h,Ea)}}function V1(i){const t=[],e=[],n=[];let r=i;const s=i-Tr+1+du.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Tr?c=du[o-i+Tr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){const T=w%3*2/3-1,R=w>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(b,_*g*w),M.set(d,m*g*w);const y=[w,w,w,w,w,w];v.set(y,p*g*w)}const S=new le;S.setAttribute("position",new Ze(x,_)),S.setAttribute("uv",new Ze(M,m)),S.setAttribute("faceIndex",new Ze(v,p)),t.push(S),r>Tr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vu(i,t,e){const n=new Ci(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mo(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function G1(i,t,e){const n=new Float32Array(qi),r=new D(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function _u(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function xu(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function W1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Xa||c===qa,u=c===Ur||c===Nr;if(l||u){let h=t.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new gu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&r(f)?(e===null&&(e=new gu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function X1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function q1(i,t,e,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let M=0,v=x.length;M<v;M+=3){const S=x[M+0],w=x[M+1],T=x[M+2];d.push(S,w,w,T,T,S)}}else if(g!==void 0){const x=g.array;_=g.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const S=M+0,w=M+1,T=M+2;d.push(S,w,w,T,T,S)}}else return;const m=new(gh(d)?Mh:xh)(d,1);m.version=_;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Y1(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function $1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Z1(i,t,e){const n=new WeakMap,r=new Ee;function s(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let S=a.attributes.position.count*v,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const T=new Float32Array(S*w*4*h),R=new vh(T,S,w,h);R.type=On,R.needsUpdate=!0;const b=v*4;for(let P=0;P<h;P++){const U=p[P],z=x[P],q=M[P],V=S*w*4*P;for(let k=0;k<U.count;k++){const tt=k*b;g===!0&&(r.fromBufferAttribute(U,k),T[V+tt+0]=r.x,T[V+tt+1]=r.y,T[V+tt+2]=r.z,T[V+tt+3]=0),_===!0&&(r.fromBufferAttribute(z,k),T[V+tt+4]=r.x,T[V+tt+5]=r.y,T[V+tt+6]=r.z,T[V+tt+7]=0),m===!0&&(r.fromBufferAttribute(q,k),T[V+tt+8]=r.x,T[V+tt+9]=r.y,T[V+tt+10]=r.z,T[V+tt+11]=q.itemSize===4?r.w:1)}}d={count:h,texture:R,size:new ot(S,w)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function j1(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const zh=new Ge,Mu=new Qc(1,1),kh=new vh,Hh=new H0,Vh=new Eh,yu=[],Su=[],bu=new Float32Array(16),Eu=new Float32Array(9),wu=new Float32Array(4);function Yr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=yu[r];if(s===void 0&&(s=new Float32Array(r),yu[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ie(e,n)}}function ng(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Ie(e,n)}}function ig(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(De(e,n))return;bu.set(n),i.uniformMatrix4fv(this.addr,!1,bu),Ie(e,n)}}function rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function cg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function hg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Mu.compareFunction=mh,s=Mu):s=zh,e.setTexture2D(t||s,r)}function dg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Hh,r)}function pg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Vh,r)}function mg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||kh,r)}function gg(i){switch(i){case 5126:return J1;case 35664:return K1;case 35665:return Q1;case 35666:return tg;case 35674:return eg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return og;case 35669:case 35673:return ag;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}function vg(i,t){i.uniform1fv(this.addr,t)}function _g(i,t){const e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function xg(i,t){const e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Mg(i,t){const e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){const e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sg(i,t){const e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){const e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eg(i,t){i.uniform1iv(this.addr,t)}function wg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Ag(i,t){i.uniform4iv(this.addr,t)}function Rg(i,t){i.uniform1uiv(this.addr,t)}function Cg(i,t){i.uniform2uiv(this.addr,t)}function Pg(i,t){i.uniform3uiv(this.addr,t)}function Lg(i,t){i.uniform4uiv(this.addr,t)}function Dg(i,t,e){const n=this.cache,r=t.length,s=Wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||zh,s[o])}function Ig(i,t,e){const n=this.cache,r=t.length,s=Wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Hh,s[o])}function Ug(i,t,e){const n=this.cache,r=t.length,s=Wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Vh,s[o])}function Ng(i,t,e){const n=this.cache,r=t.length,s=Wo(e,r);De(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||kh,s[o])}function Fg(i){switch(i){case 5126:return vg;case 35664:return _g;case 35665:return xg;case 35666:return Mg;case 35674:return yg;case 35675:return Sg;case 35676:return bg;case 5124:case 35670:return Eg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}class Og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gg(e.type)}}class Bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fg(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Ca=/(\w+)(\])?(\[|\.)?/g;function Tu(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){const n=i.name,r=n.length;for(Ca.lastIndex=0;;){const s=Ca.exec(n),o=Ca.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Tu(e,l===void 0?new Og(a,i,t):new Bg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new zg(a),Tu(e,h)),e=h}}}class wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);kg(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Au(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Hg=37297;let Vg=0;function Gg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ru=new Zt;function Wg(i){se._getMatrix(Ru,se.workingColorSpace,i);const t=`mat3( ${Ru.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Co:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Gg(i.getShaderSource(t),a)}else return s}function Xg(i,t){const e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qg(i,t){let e;switch(t){case t0:e="Linear";break;case e0:e="Reinhard";break;case n0:e="Cineon";break;case i0:e="ACESFilmic";break;case s0:e="AgX";break;case o0:e="Neutral";break;case r0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const go=new D;function Yg(){se.getLuminanceCoefficients(go);const i=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function Zg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ls(i){return i!==""}function Pu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(Jg,Qg)}const Kg=new Map;function Qg(i,t){let e=Jt[t];if(e===void 0){const n=Kg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const t2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(t2,e2)}function e2(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Iu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function n2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function i2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Nr&&(t="ENVMAP_MODE_REFRACTION"),t}function s2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case Qf:t="ENVMAP_BLENDING_ADD";break}return t}function o2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function a2(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=n2(e),l=i2(e),u=r2(e),h=s2(e),d=o2(e),f=$g(e),g=Zg(s),_=r.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`)):(m=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),p=[Iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Si?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),o=Rc(o),o=Pu(o,e),o=Lu(o,e),a=Rc(a),a=Pu(a,e),a=Lu(a,e),o=Du(o),a=Du(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,v=x+p+a,S=Au(r,r.VERTEX_SHADER,M),w=Au(r,r.FRAGMENT_SHADER,v);r.attachShader(_,S),r.attachShader(_,w),e.index0AttributeName!==void 0?r.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){const U=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(S)||"",q=r.getShaderInfoLog(w)||"",V=U.trim(),k=z.trim(),tt=q.trim();let I=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,w);else{const X=Cu(r,S,"vertex"),ft=Cu(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+X+`
`+ft)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||tt==="")&&(Y=!1);Y&&(P.diagnostics={runnable:I,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:tt,prefix:p}})}r.deleteShader(S),r.deleteShader(w),R=new wo(r,_),b=jg(r,_)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,Hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let c2=0;class l2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new u2(t),e.set(t,n)),n}}class u2{constructor(t){this.id=c2++,this.code=t,this.usedTimes=0}}function h2(i,t,e,n,r,s,o){const a=new Zc,c=new l2,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,P,U,z){const q=U.fog,V=z.geometry,k=b.isMeshStandardMaterial?U.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),I=tt&&tt.mapping===Oo?tt.image.height:null,Y=g[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=X!==void 0?X.length:0;let At=0;V.morphAttributes.position!==void 0&&(At=1),V.morphAttributes.normal!==void 0&&(At=2),V.morphAttributes.color!==void 0&&(At=3);let Xt,$t,Ot,K;if(Y){const oe=Fn[Y];Xt=oe.vertexShader,$t=oe.fragmentShader}else Xt=b.vertexShader,$t=b.fragmentShader,c.update(b),Ot=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);const nt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),ct=z.isInstancedMesh===!0,rt=z.isBatchedMesh===!0,_t=!!b.map,Nt=!!b.matcap,L=!!tt,j=!!b.aoMap,J=!!b.lightMap,$=!!b.bumpMap,Q=!!b.normalMap,at=!!b.displacementMap,st=!!b.emissiveMap,pt=!!b.metalnessMap,qt=!!b.roughnessMap,Ht=b.anisotropy>0,C=b.clearcoat>0,E=b.dispersion>0,B=b.iridescence>0,W=b.sheen>0,it=b.transmission>0,Z=Ht&&!!b.anisotropyMap,Dt=C&&!!b.clearcoatMap,mt=C&&!!b.clearcoatNormalMap,Ct=C&&!!b.clearcoatRoughnessMap,Pt=B&&!!b.iridescenceMap,lt=B&&!!b.iridescenceThicknessMap,St=W&&!!b.sheenColorMap,Vt=W&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,xt=!!b.specularColorMap,jt=!!b.specularIntensityMap,N=it&&!!b.transmissionMap,dt=it&&!!b.thicknessMap,gt=!!b.gradientMap,wt=!!b.alphaMap,ut=b.alphaTest>0,et=!!b.alphaHash,Lt=!!b.extensions;let Yt=Si;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const me={shaderID:Y,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:$t,defines:b.defines,customVertexShaderID:Ot,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:rt,batchingColor:rt&&z._colorsTexture!==null,instancing:ct,instancingColor:ct&&z.instanceColor!==null,instancingMorph:ct&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Fr,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:Nt,envMap:L,envMapMode:L&&tt.mapping,envMapCubeUVHeight:I,aoMap:j,lightMap:J,bumpMap:$,normalMap:Q,displacementMap:d&&at,emissiveMap:st,normalMapObjectSpace:Q&&b.normalMapType===u0,normalMapTangentSpace:Q&&b.normalMapType===ph,metalnessMap:pt,roughnessMap:qt,anisotropy:Ht,anisotropyMap:Z,clearcoat:C,clearcoatMap:Dt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Ct,dispersion:E,iridescence:B,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:W,sheenColorMap:St,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:xt,specularIntensityMap:jt,transmission:it,transmissionMap:N,thicknessMap:dt,gradientMap:gt,opaque:b.transparent===!1&&b.blending===Ar&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:ut,alphaHash:et,combine:b.combine,mapUv:_t&&_(b.map.channel),aoMapUv:j&&_(b.aoMap.channel),lightMapUv:J&&_(b.lightMap.channel),bumpMapUv:$&&_(b.bumpMap.channel),normalMapUv:Q&&_(b.normalMap.channel),displacementMapUv:at&&_(b.displacementMap.channel),emissiveMapUv:st&&_(b.emissiveMap.channel),metalnessMapUv:pt&&_(b.metalnessMap.channel),roughnessMapUv:qt&&_(b.roughnessMap.channel),anisotropyMapUv:Z&&_(b.anisotropyMap.channel),clearcoatMapUv:Dt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(b.sheenRoughnessMap.channel),specularMapUv:Ut&&_(b.specularMap.channel),specularColorMapUv:xt&&_(b.specularColorMap.channel),specularIntensityMapUv:jt&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:dt&&_(b.thicknessMap.channel),alphaMapUv:wt&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Q||Ht),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(_t||wt),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&se.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:st&&b.emissiveMap.isVideoTexture===!0&&se.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===rn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Lt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&b.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)y.push(P),y.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(x(y,b),M(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const y=g[b.type];let P;if(y){const U=Fn[y];P=Sh.clone(U.uniforms)}else P=b.uniforms;return P}function S(b,y){let P;for(let U=0,z=u.length;U<z;U++){const q=u[U];if(q.cacheKey===y){P=q,++P.usedTimes;break}}return P===void 0&&(P=new a2(i,y,b,s),u.push(P)),P}function w(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function T(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:R}}function f2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function d2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nu(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),t++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||d2),n.length>1&&n.sort(d||Uu),r.length>1&&r.sort(d||Uu)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function p2(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Nu,i.set(n,[o])):r>=s.length?(o=new Nu,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function m2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function g2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let v2=0;function _2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x2(i){const t=new m2,e=g2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const r=new D,s=new ne,o=new ne;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,M=0,v=0,S=0,w=0,T=0;l.sort(_2);for(let b=0,y=l.length;b<y;b++){const P=l[b],U=P.color,z=P.intensity,q=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*z,h+=U.g*z,d+=U.b*z;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],z);T++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const tt=P.shadow,I=e.get(P);I.shadowIntensity=tt.intensity,I.shadowBias=tt.bias,I.shadowNormalBias=tt.normalBias,I.shadowRadius=tt.radius,I.shadowMapSize=tt.mapSize,n.directionalShadow[f]=I,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=k,f++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(z),k.distance=q,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[_]=k;const tt=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,tt.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[_]=tt.matrix,P.castShadow){const I=e.get(P);I.shadowIntensity=tt.intensity,I.shadowBias=tt.bias,I.shadowNormalBias=tt.normalBias,I.shadowRadius=tt.radius,I.shadowMapSize=tt.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=V,v++}_++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(U).multiplyScalar(z),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const tt=P.shadow,I=e.get(P);I.shadowIntensity=tt.intensity,I.shadowBias=tt.bias,I.shadowNormalBias=tt.normalBias,I.shadowRadius=tt.radius,I.shadowMapSize=tt.mapSize,I.shadowCameraNear=tt.camera.near,I.shadowCameraFar=tt.camera.far,n.pointShadow[g]=I,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=k,g++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(z),k.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=T,n.version=v2++)}function c(l,u){let h=0,d=0,f=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const M=l[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Fu(i){const t=new x2(i),e=[],n=[];function r(u){l.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function M2(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Fu(i),t.set(r,[a])):s>=o.length?(a=new Fu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const y2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function b2(i,t,e){let n=new Kc;const r=new ot,s=new ot,o=new Ee,a=new Yd({depthPacking:l0}),c=new $d,l={},u=e.maxTextureSize,h={[Ai]:rn,[rn]:Ai,[gn]:gn},d=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:y2,fragmentShader:S2}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new le;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(w,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(yi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==ti&&this.type===ti,q=p===ti&&this.type!==ti;for(let V=0,k=w.length;V<k;V++){const tt=w[V],I=tt.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const Y=I.getFrameExtents();if(r.multiply(Y),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,I.mapSize.y=s.y)),I.map===null||z===!0||q===!0){const ft=this.type!==ti?{minFilter:un,magFilter:un}:{};I.map!==null&&I.map.dispose(),I.map=new Ci(r.x,r.y,ft),I.map.texture.name=tt.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const X=I.getViewportCount();for(let ft=0;ft<X;ft++){const At=I.getViewport(ft);o.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),U.viewport(o),I.updateMatrices(tt,ft),n=I.getFrustum(),v(T,R,I.camera,tt,this.type)}I.isPointLightShadow!==!0&&this.type===ti&&x(I,R),I.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,P)};function x(w,T){const R=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ci(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,R,f,_,null)}function M(w,T,R,b){let y=null;const P=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const U=y.uuid,z=T.uuid;let q=l[U];q===void 0&&(q={},l[U]=q);let V=q[z];V===void 0&&(V=y.clone(),q[z]=V,T.addEventListener("dispose",S)),y=V}if(y.visible=T.visible,y.wireframe=T.wireframe,b===ti?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=R}return y}function v(w,T,R,b,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const z=t.update(w),q=w.material;if(Array.isArray(q)){const V=z.groups;for(let k=0,tt=V.length;k<tt;k++){const I=V[k],Y=q[I.materialIndex];if(Y&&Y.visible){const X=M(w,Y,b,y);w.onBeforeShadow(i,w,T,R,z,X,I),i.renderBufferDirect(R,null,z,X,w,I),w.onAfterShadow(i,w,T,R,z,X,I)}}}else if(q.visible){const V=M(w,q,b,y);w.onBeforeShadow(i,w,T,R,z,V,null),i.renderBufferDirect(R,null,z,V,w,null),w.onAfterShadow(i,w,T,R,z,V,null)}}const U=w.children;for(let z=0,q=U.length;z<q;z++)v(U[z],T,R,b,y)}function S(w){w.target.removeEventListener("dispose",S);for(const R in l){const b=l[R],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const E2={[Ba]:za,[ka]:Ga,[Ha]:Wa,[Ir]:Va,[za]:Ba,[Ga]:ka,[Wa]:Ha,[Va]:Ir};function w2(i,t){function e(){let N=!1;const dt=new Ee;let gt=null;const wt=new Ee(0,0,0,0);return{setMask:function(ut){gt!==ut&&!N&&(i.colorMask(ut,ut,ut,ut),gt=ut)},setLocked:function(ut){N=ut},setClear:function(ut,et,Lt,Yt,me){me===!0&&(ut*=Yt,et*=Yt,Lt*=Yt),dt.set(ut,et,Lt,Yt),wt.equals(dt)===!1&&(i.clearColor(ut,et,Lt,Yt),wt.copy(dt))},reset:function(){N=!1,gt=null,wt.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,gt=null,wt=null,ut=null;return{setReversed:function(et){if(dt!==et){const Lt=t.get("EXT_clip_control");et?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),dt=et;const Yt=ut;ut=null,this.setClear(Yt)}},getReversed:function(){return dt},setTest:function(et){et?nt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(et){gt!==et&&!N&&(i.depthMask(et),gt=et)},setFunc:function(et){if(dt&&(et=E2[et]),wt!==et){switch(et){case Ba:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=et}},setLocked:function(et){N=et},setClear:function(et){ut!==et&&(dt&&(et=1-et),i.clearDepth(et),ut=et)},reset:function(){N=!1,gt=null,wt=null,ut=null,dt=!1}}}function r(){let N=!1,dt=null,gt=null,wt=null,ut=null,et=null,Lt=null,Yt=null,me=null;return{setTest:function(oe){N||(oe?nt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!N&&(i.stencilMask(oe),dt=oe)},setFunc:function(oe,$n,Nn){(gt!==oe||wt!==$n||ut!==Nn)&&(i.stencilFunc(oe,$n,Nn),gt=oe,wt=$n,ut=Nn)},setOp:function(oe,$n,Nn){(et!==oe||Lt!==$n||Yt!==Nn)&&(i.stencilOp(oe,$n,Nn),et=oe,Lt=$n,Yt=Nn)},setLocked:function(oe){N=oe},setClear:function(oe){me!==oe&&(i.clearStencil(oe),me=oe)},reset:function(){N=!1,dt=null,gt=null,wt=null,ut=null,et=null,Lt=null,Yt=null,me=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,S=null,w=null,T=new Wt(0,0,0),R=0,b=!1,y=null,P=null,U=null,z=null,q=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,tt=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=tt>=1):I.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=tt>=2);let Y=null,X={};const ft=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),Xt=new Ee().fromArray(ft),$t=new Ee().fromArray(At);function Ot(N,dt,gt,wt){const ut=new Uint8Array(4),et=i.createTexture();i.bindTexture(N,et),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<gt;Lt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(dt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return et}const K={};K[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Ir),$(!1),Q(wl),nt(i.CULL_FACE),j(yi);function nt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function bt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ct(N,dt){return h[N]!==dt?(i.bindFramebuffer(N,dt),h[N]=dt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function rt(N,dt){let gt=f,wt=!1;if(N){gt=d.get(dt),gt===void 0&&(gt=[],d.set(dt,gt));const ut=N.textures;if(gt.length!==ut.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,Lt=ut.length;et<Lt;et++)gt[et]=i.COLOR_ATTACHMENT0+et;gt.length=ut.length,wt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(gt)}function _t(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Nt={[Xi]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};Nt[Of]=i.MIN,Nt[Bf]=i.MAX;const L={[zf]:i.ZERO,[kf]:i.ONE,[Hf]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[Yf]:i.SRC_ALPHA_SATURATE,[Xf]:i.DST_COLOR,[Gf]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Wf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function j(N,dt,gt,wt,ut,et,Lt,Yt,me,oe){if(N===yi){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(nt(i.BLEND),_=!0),N!==Uf){if(N!==m||oe!==b){if((p!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,v=Xi),oe)switch(N){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Al:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,S=null,w=null,T.set(0,0,0),R=0,m=N,b=oe}return}ut=ut||dt,et=et||gt,Lt=Lt||wt,(dt!==p||ut!==v)&&(i.blendEquationSeparate(Nt[dt],Nt[ut]),p=dt,v=ut),(gt!==x||wt!==M||et!==S||Lt!==w)&&(i.blendFuncSeparate(L[gt],L[wt],L[et],L[Lt]),x=gt,M=wt,S=et,w=Lt),(Yt.equals(T)===!1||me!==R)&&(i.blendColor(Yt.r,Yt.g,Yt.b,me),T.copy(Yt),R=me),m=N,b=!1}function J(N,dt){N.side===gn?bt(i.CULL_FACE):nt(i.CULL_FACE);let gt=N.side===rn;dt&&(gt=!gt),$(gt),N.blending===Ar&&N.transparent===!1?j(yi):j(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const wt=N.stencilWrite;a.setTest(wt),wt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),st(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function Q(N){N!==Df?(nt(i.CULL_FACE),N!==P&&(N===wl?i.cullFace(i.BACK):N===If?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),P=N}function at(N){N!==U&&(k&&i.lineWidth(N),U=N)}function st(N,dt,gt){N?(nt(i.POLYGON_OFFSET_FILL),(z!==dt||q!==gt)&&(i.polygonOffset(dt,gt),z=dt,q=gt)):bt(i.POLYGON_OFFSET_FILL)}function pt(N){N?nt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function qt(N){N===void 0&&(N=i.TEXTURE0+V-1),Y!==N&&(i.activeTexture(N),Y=N)}function Ht(N,dt,gt){gt===void 0&&(Y===null?gt=i.TEXTURE0+V-1:gt=Y);let wt=X[gt];wt===void 0&&(wt={type:void 0,texture:void 0},X[gt]=wt),(wt.type!==N||wt.texture!==dt)&&(Y!==gt&&(i.activeTexture(gt),Y=gt),i.bindTexture(N,dt||K[N]),wt.type=N,wt.texture=dt)}function C(){const N=X[Y];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(N){Xt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Xt.copy(N))}function Vt(N){$t.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$t.copy(N))}function Ut(N,dt){let gt=l.get(dt);gt===void 0&&(gt=new WeakMap,l.set(dt,gt));let wt=gt.get(N);wt===void 0&&(wt=i.getUniformBlockIndex(dt,N.name),gt.set(N,wt))}function xt(N,dt){const wt=l.get(dt).get(N);c.get(dt)!==wt&&(i.uniformBlockBinding(dt,wt,N.__bindingPointIndex),c.set(dt,wt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,X={},h={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,v=null,S=null,w=null,T=new Wt(0,0,0),R=0,b=!1,y=null,P=null,U=null,z=null,q=null,Xt.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:nt,disable:bt,bindFramebuffer:ct,drawBuffers:rt,useProgram:_t,setBlending:j,setMaterial:J,setFlipSided:$,setCullFace:Q,setLineWidth:at,setPolygonOffset:st,setScissorTest:pt,activeTexture:qt,bindTexture:Ht,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:B,texImage2D:Pt,texImage3D:lt,updateUBOMapping:Ut,uniformBlockBinding:xt,texStorage2D:mt,texStorage3D:Ct,texSubImage2D:W,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Dt,scissor:St,viewport:Vt,reset:jt}}function T2(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return f?new OffscreenCanvas(C,E):Lo("canvas")}function _(C,E,B){let W=1;const it=Ht(C);if((it.width>B||it.height>B)&&(W=B/Math.max(it.width,it.height)),W<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(W*it.width),Dt=Math.floor(W*it.height);h===void 0&&(h=g(Z,Dt));const mt=E?g(Z,Dt):h;return mt.width=Z,mt.height=Dt,mt.getContext("2d").drawImage(C,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Dt+")."),mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,E,B,W,it=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=E;if(E===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),E===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),E===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),E===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){const Dt=it?Co:se.getTransfer(W);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Dt===he?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(C,E){let B;return C?E===null||E===Ri||E===_s?B=i.DEPTH24_STENCIL8:E===On?B=i.DEPTH32F_STENCIL8:E===vs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===_s?B=i.DEPTH_COMPONENT24:E===On?B=i.DEPTH_COMPONENT32F:E===vs&&(B=i.DEPTH_COMPONENT16),B}function S(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==vn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),R(E),E.isVideoTexture&&u.delete(E)}function T(C){const E=C.target;E.removeEventListener("dispose",T),y(E)}function R(C){const E=n.get(C);if(E.__webglInit===void 0)return;const B=C.source,W=d.get(B);if(W){const it=W[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(W).length===0&&d.delete(B)}n.remove(C)}function b(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const B=C.source,W=d.get(B);delete W[E.__cacheKey],o.memory.textures--}function y(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(E.__webglFramebuffer[W]))for(let it=0;it<E.__webglFramebuffer[W].length;it++)i.deleteFramebuffer(E.__webglFramebuffer[W][it]);else i.deleteFramebuffer(E.__webglFramebuffer[W]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[W])}else{if(Array.isArray(E.__webglFramebuffer))for(let W=0;W<E.__webglFramebuffer.length;W++)i.deleteFramebuffer(E.__webglFramebuffer[W]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let W=0;W<E.__webglColorRenderbuffer.length;W++)E.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[W]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const B=C.textures;for(let W=0,it=B.length;W<it;W++){const Z=n.get(B[W]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(B[W])}n.remove(C)}let P=0;function U(){P=0}function z(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function q(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function V(C,E){const B=n.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){const W=C.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(B,C,E);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+E)}function k(C,E){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){K(B,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+E)}function tt(C,E){const B=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){K(B,C,E);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+E)}function I(C,E){const B=n.get(C);if(C.version>0&&B.__version!==C.version){nt(B,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+E)}const Y={[Ro]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},X={[un]:i.NEAREST,[a0]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[jo]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},ft={[h0]:i.NEVER,[v0]:i.ALWAYS,[f0]:i.LESS,[mh]:i.LEQUAL,[d0]:i.EQUAL,[g0]:i.GEQUAL,[p0]:i.GREATER,[m0]:i.NOTEQUAL};function At(C,E){if(E.type===On&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===vn||E.magFilter===jo||E.magFilter===Hs||E.magFilter===Zi||E.minFilter===vn||E.minFilter===jo||E.minFilter===Hs||E.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,X[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ft[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===un||E.minFilter!==Hs&&E.minFilter!==Zi||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Xt(C,E){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const W=E.source;let it=d.get(W);it===void 0&&(it={},d.set(W,it));const Z=q(E);if(Z!==C.__cacheKey){it[Z]===void 0&&(it[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),it[Z].usedTimes++;const Dt=it[C.__cacheKey];Dt!==void 0&&(it[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(E)),C.__cacheKey=Z,C.__webglTexture=it[Z].texture}return B}function $t(C,E,B){return Math.floor(Math.floor(C/B)/E)}function Ot(C,E,B,W){const Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,B,W,E.data);else{Z.sort((lt,St)=>lt.start-St.start);let Dt=0;for(let lt=1;lt<Z.length;lt++){const St=Z[Dt],Vt=Z[lt],Ut=St.start+St.count,xt=$t(Vt.start,E.width,4),jt=$t(St.start,E.width,4);Vt.start<=Ut+1&&xt===jt&&$t(Vt.start+Vt.count-1,E.width,4)===xt?St.count=Math.max(St.count,Vt.start+Vt.count-St.start):(++Dt,Z[Dt]=Vt)}Z.length=Dt+1;const mt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let lt=0,St=Z.length;lt<St;lt++){const Vt=Z[lt],Ut=Math.floor(Vt.start/4),xt=Math.ceil(Vt.count/4),jt=Ut%E.width,N=Math.floor(Ut/E.width),dt=xt,gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,jt,N,dt,gt,B,W,E.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,mt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function K(C,E,B){let W=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(W=i.TEXTURE_3D);const it=Xt(C,E),Z=E.source;e.bindTexture(W,C.__webglTexture,i.TEXTURE0+B);const Dt=n.get(Z);if(Z.version!==Dt.__version||it===!0){e.activeTexture(i.TEXTURE0+B);const mt=se.getPrimaries(se.workingColorSpace),Ct=E.colorSpace===vi?null:se.getPrimaries(E.colorSpace),Pt=E.colorSpace===vi||mt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=_(E.image,!1,r.maxTextureSize);lt=qt(E,lt);const St=s.convert(E.format,E.colorSpace),Vt=s.convert(E.type);let Ut=M(E.internalFormat,St,Vt,E.colorSpace,E.isVideoTexture);At(W,E);let xt;const jt=E.mipmaps,N=E.isVideoTexture!==!0,dt=Dt.__version===void 0||it===!0,gt=Z.dataReady,wt=S(E,lt);if(E.isDepthTexture)Ut=v(E.format===Ms,E.type),dt&&(N?e.texStorage2D(i.TEXTURE_2D,1,Ut,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,Vt,null));else if(E.isDataTexture)if(jt.length>0){N&&dt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,jt[0].width,jt[0].height);for(let ut=0,et=jt.length;ut<et;ut++)xt=jt[ut],N?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt.width,xt.height,St,Vt,xt.data):e.texImage2D(i.TEXTURE_2D,ut,Ut,xt.width,xt.height,0,St,Vt,xt.data);E.generateMipmaps=!1}else N?(dt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,lt.width,lt.height),gt&&Ot(E,lt,St,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ut,lt.width,lt.height,0,St,Vt,lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){N&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,jt[0].width,jt[0].height,lt.depth);for(let ut=0,et=jt.length;ut<et;ut++)if(xt=jt[ut],E.format!==_n)if(St!==null)if(N){if(gt)if(E.layerUpdates.size>0){const Lt=fu(xt.width,xt.height,E.format,E.type);for(const Yt of E.layerUpdates){const me=xt.data.subarray(Yt*Lt/xt.data.BYTES_PER_ELEMENT,(Yt+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Yt,xt.width,xt.height,1,St,me)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,xt.width,xt.height,lt.depth,St,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ut,xt.width,xt.height,lt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,xt.width,xt.height,lt.depth,St,Vt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ut,xt.width,xt.height,lt.depth,0,St,Vt,xt.data)}else{N&&dt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,jt[0].width,jt[0].height);for(let ut=0,et=jt.length;ut<et;ut++)xt=jt[ut],E.format!==_n?St!==null?N?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,xt.width,xt.height,St,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ut,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt.width,xt.height,St,Vt,xt.data):e.texImage2D(i.TEXTURE_2D,ut,Ut,xt.width,xt.height,0,St,Vt,xt.data)}else if(E.isDataArrayTexture)if(N){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,lt.width,lt.height,lt.depth),gt)if(E.layerUpdates.size>0){const ut=fu(lt.width,lt.height,E.format,E.type);for(const et of E.layerUpdates){const Lt=lt.data.subarray(et*ut/lt.data.BYTES_PER_ELEMENT,(et+1)*ut/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,lt.width,lt.height,1,St,Vt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Vt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,lt.width,lt.height,lt.depth,0,St,Vt,lt.data);else if(E.isData3DTexture)N?(dt&&e.texStorage3D(i.TEXTURE_3D,wt,Ut,lt.width,lt.height,lt.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Vt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,lt.width,lt.height,lt.depth,0,St,Vt,lt.data);else if(E.isFramebufferTexture){if(dt)if(N)e.texStorage2D(i.TEXTURE_2D,wt,Ut,lt.width,lt.height);else{let ut=lt.width,et=lt.height;for(let Lt=0;Lt<wt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Ut,ut,et,0,St,Vt,null),ut>>=1,et>>=1}}else if(jt.length>0){if(N&&dt){const ut=Ht(jt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ut.width,ut.height)}for(let ut=0,et=jt.length;ut<et;ut++)xt=jt[ut],N?gt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St,Vt,xt):e.texImage2D(i.TEXTURE_2D,ut,Ut,St,Vt,xt);E.generateMipmaps=!1}else if(N){if(dt){const ut=Ht(lt);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ut.width,ut.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Vt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Vt,lt);m(E)&&p(W),Dt.__version=Z.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function nt(C,E,B){if(E.image.length!==6)return;const W=Xt(C,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+B);const Z=n.get(it);if(it.version!==Z.__version||W===!0){e.activeTexture(i.TEXTURE0+B);const Dt=se.getPrimaries(se.workingColorSpace),mt=E.colorSpace===vi?null:se.getPrimaries(E.colorSpace),Ct=E.colorSpace===vi||Dt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,lt=E.image[0]&&E.image[0].isDataTexture,St=[];for(let et=0;et<6;et++)!Pt&&!lt?St[et]=_(E.image[et],!0,r.maxCubemapSize):St[et]=lt?E.image[et].image:E.image[et],St[et]=qt(E,St[et]);const Vt=St[0],Ut=s.convert(E.format,E.colorSpace),xt=s.convert(E.type),jt=M(E.internalFormat,Ut,xt,E.colorSpace),N=E.isVideoTexture!==!0,dt=Z.__version===void 0||W===!0,gt=it.dataReady;let wt=S(E,Vt);At(i.TEXTURE_CUBE_MAP,E);let ut;if(Pt){N&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,Vt.width,Vt.height);for(let et=0;et<6;et++){ut=St[et].mipmaps;for(let Lt=0;Lt<ut.length;Lt++){const Yt=ut[Lt];E.format!==_n?Ut!==null?N?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Yt.width,Yt.height,Ut,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Yt.width,Yt.height,Ut,xt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,jt,Yt.width,Yt.height,0,Ut,xt,Yt.data)}}}else{if(ut=E.mipmaps,N&&dt){ut.length>0&&wt++;const et=Ht(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,et.width,et.height)}for(let et=0;et<6;et++)if(lt){N?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,St[et].width,St[et].height,Ut,xt,St[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,St[et].width,St[et].height,0,Ut,xt,St[et].data);for(let Lt=0;Lt<ut.length;Lt++){const me=ut[Lt].image[et].image;N?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,me.width,me.height,Ut,xt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,jt,me.width,me.height,0,Ut,xt,me.data)}}else{N?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,xt,St[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,Ut,xt,St[et]);for(let Lt=0;Lt<ut.length;Lt++){const Yt=ut[Lt];N?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,Ut,xt,Yt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,jt,Ut,xt,Yt.image[et])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Z.__version=it.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function bt(C,E,B,W,it,Z){const Dt=s.convert(B.format,B.colorSpace),mt=s.convert(B.type),Ct=M(B.internalFormat,Dt,mt,B.colorSpace),Pt=n.get(E),lt=n.get(B);if(lt.__renderTarget=E,!Pt.__hasExternalTextures){const St=Math.max(1,E.width>>Z),Vt=Math.max(1,E.height>>Z);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Ct,St,Vt,E.depth,0,Dt,mt,null):e.texImage2D(it,Z,Ct,St,Vt,0,Dt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),st(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,it,lt.__webglTexture,0,at(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,it,lt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(C,E,B){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const W=E.depthTexture,it=W&&W.isDepthTexture?W.type:null,Z=v(E.stencilBuffer,it),Dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=at(E);st(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,Z,E.width,E.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{const W=E.textures;for(let it=0;it<W.length;it++){const Z=W[it],Dt=s.convert(Z.format,Z.colorSpace),mt=s.convert(Z.type),Ct=M(Z.internalFormat,Dt,mt,Z.colorSpace),Pt=at(E);B&&st(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,E.width,E.height):st(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(E.depthTexture);W.__renderTarget=E,(!W.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const it=W.__webglTexture,Z=at(E);if(E.depthTexture.format===xs)st(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(E.depthTexture.format===Ms)st(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function _t(C){const E=n.get(C),B=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const W=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),W){const it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,W.removeEventListener("dispose",it)};W.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=W}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const W=C.texture.mipmaps;W&&W.length>0?rt(E.__webglFramebuffer[0],C):rt(E.__webglFramebuffer,C)}else if(B){E.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[W]),E.__webglDepthbuffer[W]===void 0)E.__webglDepthbuffer[W]=i.createRenderbuffer(),ct(E.__webglDepthbuffer[W],C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}else{const W=C.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ct(E.__webglDepthbuffer,C,!1);else{const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(C,E,B){const W=n.get(C);E!==void 0&&bt(W.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&_t(C)}function L(C){const E=C.texture,B=n.get(C),W=n.get(E);C.addEventListener("dispose",T);const it=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=E.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer[mt]=[];for(let Ct=0;Ct<E.mipmaps.length;Ct++)B.__webglFramebuffer[mt][Ct]=i.createFramebuffer()}else B.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){B.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)B.__webglFramebuffer[mt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let mt=0,Ct=it.length;mt<Ct;mt++){const Pt=n.get(it[mt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&st(C)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){const Ct=it[mt];B.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[mt]);const Pt=s.convert(Ct.format,Ct.colorSpace),lt=s.convert(Ct.type),St=M(Ct.internalFormat,Pt,lt,Ct.colorSpace,C.isXRRenderTarget===!0),Vt=at(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,St,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,B.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(B.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),At(i.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)bt(B.__webglFramebuffer[mt][Ct],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Ct);else bt(B.__webglFramebuffer[mt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let mt=0,Ct=it.length;mt<Ct;mt++){const Pt=it[mt],lt=n.get(Pt);let St=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(St=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,lt.__webglTexture),At(St,Pt),bt(B.__webglFramebuffer,C,Pt,i.COLOR_ATTACHMENT0+mt,St,0),m(Pt)&&p(St)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,W.__webglTexture),At(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Ct=0;Ct<E.mipmaps.length;Ct++)bt(B.__webglFramebuffer[Ct],C,E,i.COLOR_ATTACHMENT0,mt,Ct);else bt(B.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,mt,0);m(E)&&p(mt),e.unbindTexture()}C.depthBuffer&&_t(C)}function j(C){const E=C.textures;for(let B=0,W=E.length;B<W;B++){const it=E[B];if(m(it)){const Z=x(C),Dt=n.get(it).__webglTexture;e.bindTexture(Z,Dt),p(Z),e.unbindTexture()}}}const J=[],$=[];function Q(C){if(C.samples>0){if(st(C)===!1){const E=C.textures,B=C.width,W=C.height;let it=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),mt=E.length>1;if(mt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const Ct=C.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const lt=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,B,W,0,0,B,W,it,i.NEAREST),c===!0&&(J.length=0,$.length=0,J.push(i.COLOR_ATTACHMENT0+Pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(J.push(Z),$.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);const lt=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(C){return Math.min(r.maxSamples,C.samples)}function st(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(C){const E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function qt(C,E){const B=C.colorSpace,W=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Fr&&B!==vi&&(se.getTransfer(B)===he?(W!==_n||it!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),E}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=tt,this.setTextureCube=I,this.rebindTextures=Nt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=st}function A2(i,t){function e(n,r=vi){let s;const o=se.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===ch)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===fh)return i.RGB;if(n===_n)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===yo||n===So||n===bo||n===Eo)if(o===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Za||n===ja||n===Ja)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Qa||n===tc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ka||n===Qa)return o===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===tc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ec)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===vc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return o===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===xc||n===Mc||n===yc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const R2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class P2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Th(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Je({vertexShader:R2,fragmentShader:C2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L2 extends Wr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new P2,p={},x=e.getContextAttributes();let M=null,v=null;const S=[],w=[],T=new ot;let R=null;const b=new wn;b.viewport=new Ee;const y=new wn;y.viewport=new Ee;const P=[b,y],U=new Jd;let z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let nt=S[K];return nt===void 0&&(nt=new va,S[K]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(K){let nt=S[K];return nt===void 0&&(nt=new va,S[K]=nt),nt.getGripSpace()},this.getHand=function(K){let nt=S[K];return nt===void 0&&(nt=new va,S[K]=nt),nt.getHandSpace()};function V(K){const nt=w.indexOf(K.inputSource);if(nt===-1)return;const bt=S[nt];bt!==void 0&&(bt.update(K.inputSource,K.frame,l||o),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",tt);for(let K=0;K<S.length;K++){const nt=w[K];nt!==null&&(w[K]=null,S[K].disconnect(nt))}z=null,q=null,m.reset();for(const K in p)delete p[K];t.setRenderTarget(M),f=null,d=null,h=null,r=null,v=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(M=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,ct=null,rt=null;x.depth&&(rt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=x.stencil?Ms:xs,ct=x.stencil?_s:Ri);const _t={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(_t),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ci(d.textureWidth,d.textureHeight,{format:_n,type:Vn,depthTexture:new Qc(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const bt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,bt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ci(f.framebufferWidth,f.framebufferHeight,{format:_n,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ot.setContext(r),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(K){for(let nt=0;nt<K.removed.length;nt++){const bt=K.removed[nt],ct=w.indexOf(bt);ct>=0&&(w[ct]=null,S[ct].disconnect(bt))}for(let nt=0;nt<K.added.length;nt++){const bt=K.added[nt];let ct=w.indexOf(bt);if(ct===-1){for(let _t=0;_t<S.length;_t++)if(_t>=w.length){w.push(bt),ct=_t;break}else if(w[_t]===null){w[_t]=bt,ct=_t;break}if(ct===-1)break}const rt=S[ct];rt&&rt.connect(bt)}}const I=new D,Y=new D;function X(K,nt,bt){I.setFromMatrixPosition(nt.matrixWorld),Y.setFromMatrixPosition(bt.matrixWorld);const ct=I.distanceTo(Y),rt=nt.projectionMatrix.elements,_t=bt.projectionMatrix.elements,Nt=rt[14]/(rt[10]-1),L=rt[14]/(rt[10]+1),j=(rt[9]+1)/rt[5],J=(rt[9]-1)/rt[5],$=(rt[8]-1)/rt[0],Q=(_t[8]+1)/_t[0],at=Nt*$,st=Nt*Q,pt=ct/(-$+Q),qt=pt*-$;if(nt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(qt),K.translateZ(pt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),rt[10]===-1)K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Ht=Nt+pt,C=L+pt,E=at-qt,B=st+(ct-qt),W=j*L/C*Ht,it=J*L/C*Ht;K.projectionMatrix.makePerspective(E,B,W,it,Ht,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ft(K,nt){nt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(nt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let nt=K.near,bt=K.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),U.near=y.near=b.near=nt,U.far=y.far=b.far=bt,(z!==U.near||q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,q=U.far),U.layers.mask=K.layers.mask|6,b.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;const ct=K.parent,rt=U.cameras;ft(U,ct);for(let _t=0;_t<rt.length;_t++)ft(rt[_t],ct);rt.length===2?X(U,b,y):U.projectionMatrix.copy(b.projectionMatrix),At(K,U,ct)};function At(K,nt,bt){bt===null?K.matrix.copy(nt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(nt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(nt.projectionMatrix),K.projectionMatrixInverse.copy(nt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ys*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let Xt=null;function $t(K,nt){if(u=nt.getViewerPose(l||o),g=nt,u!==null){const bt=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let ct=!1;bt.length!==U.cameras.length&&(U.cameras.length=0,ct=!0);for(let L=0;L<bt.length;L++){const j=bt[L];let J=null;if(f!==null)J=f.getViewport(j);else{const Q=h.getViewSubImage(d,j);J=Q.viewport,L===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let $=P[L];$===void 0&&($=new wn,$.layers.enable(L),$.viewport=new Ee,P[L]=$),$.matrix.fromArray(j.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(j.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),L===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ct===!0&&U.cameras.push($)}const rt=r.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const L=h.getDepthInformation(bt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<bt.length;L++){const j=bt[L].camera;if(j){let J=p[j];J||(J=new Th,p[j]=J);const $=h.getCameraImage(j);J.sourceTexture=$}}}}for(let bt=0;bt<S.length;bt++){const ct=w[bt],rt=S[bt];ct!==null&&rt!==void 0&&rt.update(ct,nt,l||o)}Xt&&Xt(K,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Ot=new Bh;Ot.setAnimationLoop($t),this.setAnimationLoop=function(K){Xt=K},this.dispose=function(){}}}const zi=new Ln,D2=new ne;function I2(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(zi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function U2(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=r[x.id];v===void 0&&(g(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));const S=M.program;n.updateUBOMapping(x,S);const w=t.render.frame;s[x.id]!==w&&(d(x),s[x.id]=w)}function u(x){const M=h();x.__bindingPointIndex=M;const v=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=r[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=v.length;w<T;w++){const R=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,y=R.length;b<y;b++){const P=R[b];if(f(P,w,b,S)===!0){const U=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let V=0;V<z.length;V++){const k=z[V],tt=_(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+q,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,q),q+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,v,S){const w=x.value,T=M+"_"+v;if(S[T]===void 0)return typeof w=="number"||typeof w=="boolean"?S[T]=w:S[T]=w.clone(),!0;{const R=S[T];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[T]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(x){const M=x.uniforms;let v=0;const S=16;for(let T=0,R=M.length;T<R;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,P=b.length;y<P;y++){const U=b[y],z=Array.isArray(U.value)?U.value:[U.value];for(let q=0,V=z.length;q<V;q++){const k=z[q],tt=_(k),I=v%S,Y=I%tt.boundary,X=I+Y;v+=Y,X!==0&&S-X<tt.storage&&(v+=S-X),U.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=tt.storage}}}const w=v%S;return w>0&&(v+=S-w),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class Gh{constructor(t={}){const{canvas:e=U0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let S=!1;this._outputColorSpace=tn;let w=0,T=0,R=null,b=-1,y=null;const P=new Ee,U=new Ee;let z=null;const q=new Wt(0);let V=0,k=e.width,tt=e.height,I=1,Y=null,X=null;const ft=new Ee(0,0,k,tt),At=new Ee(0,0,k,tt);let Xt=!1;const $t=new Kc;let Ot=!1,K=!1;const nt=new ne,bt=new D,ct=new Ee,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function Nt(){return R===null?I:1}let L=n;function j(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kc}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){const F="webgl2";if(L=j(F,A),L===null)throw j(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let J,$,Q,at,st,pt,qt,Ht,C,E,B,W,it,Z,Dt,mt,Ct,Pt,lt,St,Vt,Ut,xt,jt;function N(){J=new X1(L),J.init(),Ut=new A2(L,J),$=new B1(L,J,t,Ut),Q=new w2(L,J),$.reversedDepthBuffer&&d&&Q.buffers.depth.setReversed(!0),at=new $1(L),st=new f2,pt=new T2(L,J,Q,st,$,Ut,at),qt=new k1(v),Ht=new W1(v),C=new tp(L),xt=new F1(L,C),E=new q1(L,C,at,xt),B=new j1(L,E,C,at),lt=new Z1(L,$,pt),mt=new z1(st),W=new h2(v,qt,Ht,J,$,xt,mt),it=new I2(v,st),Z=new p2,Dt=new M2(J),Pt=new N1(v,qt,Ht,Q,B,f,c),Ct=new b2(v,B,$),jt=new U2(L,at,$,Q),St=new O1(L,J,at),Vt=new Y1(L,J,at),at.programs=W.programs,v.capabilities=$,v.extensions=J,v.properties=st,v.renderLists=Z,v.shadowMap=Ct,v.state=Q,v.info=at}N();const dt=new L2(v,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(A){A!==void 0&&(I=A,this.setSize(k,tt,!1))},this.getSize=function(A){return A.set(k,tt)},this.setSize=function(A,F,H=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,tt=F,e.width=Math.floor(A*I),e.height=Math.floor(F*I),H===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(k*I,tt*I).floor()},this.setDrawingBufferSize=function(A,F,H){k=A,tt=F,I=H,e.width=Math.floor(A*H),e.height=Math.floor(F*H),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,F,H,G){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,F,H,G),Q.viewport(P.copy(ft).multiplyScalar(I).round())},this.getScissor=function(A){return A.copy(At)},this.setScissor=function(A,F,H,G){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,F,H,G),Q.scissor(U.copy(At).multiplyScalar(I).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(A){Q.setScissorTest(Xt=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){X=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,H=!0){let G=0;if(A){let O=!1;if(R!==null){const ht=R.texture.format;O=ht===qc||ht===Xc||ht===Wc}if(O){const ht=R.texture.type,yt=ht===Vn||ht===Ri||ht===vs||ht===_s||ht===Vc||ht===Gc,Rt=Pt.getClearColor(),Et=Pt.getClearAlpha(),kt=Rt.r,Gt=Rt.g,Ft=Rt.b;yt?(g[0]=kt,g[1]=Gt,g[2]=Ft,g[3]=Et,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=kt,_[1]=Gt,_[2]=Ft,_[3]=Et,L.clearBufferiv(L.COLOR,0,_))}else G|=L.COLOR_BUFFER_BIT}F&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Pt.dispose(),Z.dispose(),Dt.dispose(),st.dispose(),qt.dispose(),Ht.dispose(),B.dispose(),xt.dispose(),jt.dispose(),W.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Nn),dt.removeEventListener("sessionend",_l),Di.stop()};function gt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=at.autoReset,F=Ct.enabled,H=Ct.autoUpdate,G=Ct.needsUpdate,O=Ct.type;N(),at.autoReset=A,Ct.enabled=F,Ct.autoUpdate=H,Ct.needsUpdate=G,Ct.type=O}function ut(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){const F=A.target;F.removeEventListener("dispose",et),Lt(F)}function Lt(A){Yt(A),st.remove(A)}function Yt(A){const F=st.get(A).programs;F!==void 0&&(F.forEach(function(H){W.releaseProgram(H)}),A.isShaderMaterial&&W.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,H,G,O,ht){F===null&&(F=rt);const yt=O.isMesh&&O.matrixWorld.determinant()<0,Rt=bf(A,F,H,G,O);Q.setMaterial(G,yt);let Et=H.index,kt=1;if(G.wireframe===!0){if(Et=E.getWireframeAttribute(H),Et===void 0)return;kt=2}const Gt=H.drawRange,Ft=H.attributes.position;let Qt=Gt.start*kt,ue=(Gt.start+Gt.count)*kt;ht!==null&&(Qt=Math.max(Qt,ht.start*kt),ue=Math.min(ue,(ht.start+ht.count)*kt)),Et!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,Et.count)):Ft!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,Ft.count));const be=ue-Qt;if(be<0||be===1/0)return;xt.setup(O,G,Rt,H,Et);let ve,fe=St;if(Et!==null&&(ve=C.get(Et),fe=Vt,fe.setIndex(ve)),O.isMesh)G.wireframe===!0?(Q.setLineWidth(G.wireframeLinewidth*Nt()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(O.isLine){let Bt=G.linewidth;Bt===void 0&&(Bt=1),Q.setLineWidth(Bt*Nt()),O.isLineSegments?fe.setMode(L.LINES):O.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else O.isPoints?fe.setMode(L.POINTS):O.isSprite&&fe.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Ss("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Bt=O._multiDrawStarts,Me=O._multiDrawCounts,re=O._multiDrawCount,sn=Et?C.get(Et).bytesPerElement:1,or=st.get(G).currentProgram.getUniforms();for(let on=0;on<re;on++)or.setValue(L,"_gl_DrawID",on),fe.render(Bt[on]/sn,Me[on])}else if(O.isInstancedMesh)fe.renderInstances(Qt,be,O.count);else if(H.isInstancedBufferGeometry){const Bt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Me=Math.min(H.instanceCount,Bt);fe.renderInstances(Qt,be,Me)}else fe.render(Qt,be)};function me(A,F,H){A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,ks(A,F,H),A.side=Ai,A.needsUpdate=!0,ks(A,F,H),A.side=gn):ks(A,F,H)}this.compile=function(A,F,H=null){H===null&&(H=A),p=Dt.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),A!==H&&A.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){const Rt=ht[yt];me(Rt,H,O),G.add(Rt)}else me(ht,H,O),G.add(ht)}),p=M.pop(),G},this.compileAsync=function(A,F,H=null){const G=this.compile(A,F,H);return new Promise(O=>{function ht(){if(G.forEach(function(yt){st.get(yt).currentProgram.isReady()&&G.delete(yt)}),G.size===0){O(A);return}setTimeout(ht,10)}J.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let oe=null;function $n(A){oe&&oe(A)}function Nn(){Di.stop()}function _l(){Di.start()}const Di=new Bh;Di.setAnimationLoop($n),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(A){oe=A,dt.setAnimationLoop(A),A===null?Di.stop():Di.start()},dt.addEventListener("sessionstart",Nn),dt.addEventListener("sessionend",_l),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),p=Dt.get(A,M.length),p.init(F),M.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$t.setFromProjectionMatrix(nt,Bn,F.reversedDepth),K=this.localClippingEnabled,Ot=mt.init(this.clippingPlanes,K),m=Z.get(A,x.length),m.init(),x.push(m),dt.enabled===!0&&dt.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&$o(ht,F,-1/0,v.sortObjects)}$o(A,F,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Y,X),_t=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,_t&&Pt.addToRenderList(m,A),this.info.render.frame++,Ot===!0&&mt.beginShadows();const H=p.state.shadowsArray;Ct.render(H,A,F),Ot===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const ht=F.cameras;if(O.length>0)for(let yt=0,Rt=ht.length;yt<Rt;yt++){const Et=ht[yt];Ml(G,O,A,Et)}_t&&Pt.render(A);for(let yt=0,Rt=ht.length;yt<Rt;yt++){const Et=ht[yt];xl(m,A,Et,Et.viewport)}}else O.length>0&&Ml(G,O,A,F),_t&&Pt.render(A),xl(m,A,F);R!==null&&T===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),xt.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],Ot===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function $o(A,F,H,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$t.intersectsSprite(A)){G&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const yt=B.update(A),Rt=A.material;Rt.visible&&m.push(A,yt,Rt,H,ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$t.intersectsObject(A))){const yt=B.update(A),Rt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ct.copy(yt.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Rt)){const Et=yt.groups;for(let kt=0,Gt=Et.length;kt<Gt;kt++){const Ft=Et[kt],Qt=Rt[Ft.materialIndex];Qt&&Qt.visible&&m.push(A,yt,Qt,H,ct.z,Ft)}}else Rt.visible&&m.push(A,yt,Rt,H,ct.z,null)}}const ht=A.children;for(let yt=0,Rt=ht.length;yt<Rt;yt++)$o(ht[yt],F,H,G)}function xl(A,F,H,G){const O=A.opaque,ht=A.transmissive,yt=A.transparent;p.setupLightsView(H),Ot===!0&&mt.setGlobalState(v.clippingPlanes,H),G&&Q.viewport(P.copy(G)),O.length>0&&zs(O,F,H),ht.length>0&&zs(ht,F,H),yt.length>0&&zs(yt,F,H),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Ml(A,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ci(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Us:Vn,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ht=p.state.transmissionRenderTarget[G.id],yt=G.viewport||P;ht.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);const Rt=v.getRenderTarget(),Et=v.getActiveCubeFace(),kt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(q),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),_t&&Pt.render(H);const Gt=v.toneMapping;v.toneMapping=Si;const Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),Ot===!0&&mt.setGlobalState(v.clippingPlanes,G),zs(A,H,G),pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht),J.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ue=0,be=F.length;ue<be;ue++){const ve=F[ue],fe=ve.object,Bt=ve.geometry,Me=ve.material,re=ve.group;if(Me.side===gn&&fe.layers.test(G.layers)){const sn=Me.side;Me.side=rn,Me.needsUpdate=!0,yl(fe,H,G,Bt,Me,re),Me.side=sn,Me.needsUpdate=!0,Qt=!0}}Qt===!0&&(pt.updateMultisampleRenderTarget(ht),pt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Rt,Et,kt),v.setClearColor(q,V),Ft!==void 0&&(G.viewport=Ft),v.toneMapping=Gt}function zs(A,F,H){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,ht=A.length;O<ht;O++){const yt=A[O],Rt=yt.object,Et=yt.geometry,kt=yt.group;let Gt=yt.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),Rt.layers.test(H.layers)&&yl(Rt,F,H,Et,Gt,kt)}}function yl(A,F,H,G,O,ht){A.onBeforeRender(v,F,H,G,O,ht),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(v,F,H,G,A,ht),O.transparent===!0&&O.side===gn&&O.forceSinglePass===!1?(O.side=rn,O.needsUpdate=!0,v.renderBufferDirect(H,F,G,O,A,ht),O.side=Ai,O.needsUpdate=!0,v.renderBufferDirect(H,F,G,O,A,ht),O.side=gn):v.renderBufferDirect(H,F,G,O,A,ht),A.onAfterRender(v,F,H,G,O,ht)}function ks(A,F,H){F.isScene!==!0&&(F=rt);const G=st.get(A),O=p.state.lights,ht=p.state.shadowsArray,yt=O.state.version,Rt=W.getParameters(A,O.state,ht,F,H),Et=W.getProgramCacheKey(Rt);let kt=G.programs;G.environment=A.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(A.isMeshStandardMaterial?Ht:qt).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",et),kt=new Map,G.programs=kt);let Gt=kt.get(Et);if(Gt!==void 0){if(G.currentProgram===Gt&&G.lightsStateVersion===yt)return bl(A,Rt),Gt}else Rt.uniforms=W.getUniforms(A),A.onBeforeCompile(Rt,v),Gt=W.acquireProgram(Rt,Et),kt.set(Et,Gt),G.uniforms=Rt.uniforms;const Ft=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=mt.uniform),bl(A,Rt),G.needsLights=wf(A),G.lightsStateVersion=yt,G.needsLights&&(Ft.ambientLightColor.value=O.state.ambient,Ft.lightProbe.value=O.state.probe,Ft.directionalLights.value=O.state.directional,Ft.directionalLightShadows.value=O.state.directionalShadow,Ft.spotLights.value=O.state.spot,Ft.spotLightShadows.value=O.state.spotShadow,Ft.rectAreaLights.value=O.state.rectArea,Ft.ltc_1.value=O.state.rectAreaLTC1,Ft.ltc_2.value=O.state.rectAreaLTC2,Ft.pointLights.value=O.state.point,Ft.pointLightShadows.value=O.state.pointShadow,Ft.hemisphereLights.value=O.state.hemi,Ft.directionalShadowMap.value=O.state.directionalShadowMap,Ft.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ft.spotShadowMap.value=O.state.spotShadowMap,Ft.spotLightMatrix.value=O.state.spotLightMatrix,Ft.spotLightMap.value=O.state.spotLightMap,Ft.pointShadowMap.value=O.state.pointShadowMap,Ft.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Gt,G.uniformsList=null,Gt}function Sl(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=wo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function bl(A,F){const H=st.get(A);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function bf(A,F,H,G,O){F.isScene!==!0&&(F=rt),pt.resetTextureUnits();const ht=F.fog,yt=G.isMeshStandardMaterial?F.environment:null,Rt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Fr,Et=(G.isMeshStandardMaterial?Ht:qt).get(G.envMap||yt),kt=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Gt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ft=!!H.morphAttributes.position,Qt=!!H.morphAttributes.normal,ue=!!H.morphAttributes.color;let be=Si;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(be=v.toneMapping);const ve=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fe=ve!==void 0?ve.length:0,Bt=st.get(G),Me=p.state.lights;if(Ot===!0&&(K===!0||A!==y)){const Xe=A===y&&G.id===b;mt.setState(G,A,Xe)}let re=!1;G.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Me.state.version||Bt.outputColorSpace!==Rt||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isBatchedMesh&&Bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Bt.instancingMorph===!1&&O.morphTexture!==null||Bt.envMap!==Et||G.fog===!0&&Bt.fog!==ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==mt.numPlanes||Bt.numIntersection!==mt.numIntersection)||Bt.vertexAlphas!==kt||Bt.vertexTangents!==Gt||Bt.morphTargets!==Ft||Bt.morphNormals!==Qt||Bt.morphColors!==ue||Bt.toneMapping!==be||Bt.morphTargetsCount!==fe)&&(re=!0):(re=!0,Bt.__version=G.version);let sn=Bt.currentProgram;re===!0&&(sn=ks(G,F,O));let or=!1,on=!1,$r=!1;const ye=sn.getUniforms(),fn=Bt.uniforms;if(Q.useProgram(sn.program)&&(or=!0,on=!0,$r=!0),G.id!==b&&(b=G.id,on=!0),or||y!==A){Q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(L,"projectionMatrix",A.projectionMatrix),ye.setValue(L,"viewMatrix",A.matrixWorldInverse);const Qe=ye.map.cameraPosition;Qe!==void 0&&Qe.setValue(L,bt.setFromMatrixPosition(A.matrixWorld)),$.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ye.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,on=!0,$r=!0)}if(O.isSkinnedMesh){ye.setOptional(L,O,"bindMatrix"),ye.setOptional(L,O,"bindMatrixInverse");const Xe=O.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ye.setValue(L,"boneTexture",Xe.boneTexture,pt))}O.isBatchedMesh&&(ye.setOptional(L,O,"batchingTexture"),ye.setValue(L,"batchingTexture",O._matricesTexture,pt),ye.setOptional(L,O,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",O._indirectTexture,pt),ye.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",O._colorsTexture,pt));const dn=H.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&lt.update(O,H,sn),(on||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,ye.setValue(L,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(fn.envMap.value=Et,fn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(fn.envMapIntensity.value=F.environmentIntensity),on&&(ye.setValue(L,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ef(fn,$r),ht&&G.fog===!0&&it.refreshFogUniforms(fn,ht),it.refreshMaterialUniforms(fn,G,I,tt,p.state.transmissionRenderTarget[A.id]),wo.upload(L,Sl(Bt),fn,pt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(wo.upload(L,Sl(Bt),fn,pt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ye.setValue(L,"center",O.center),ye.setValue(L,"modelViewMatrix",O.modelViewMatrix),ye.setValue(L,"normalMatrix",O.normalMatrix),ye.setValue(L,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Xe=G.uniformsGroups;for(let Qe=0,Zo=Xe.length;Qe<Zo;Qe++){const Ii=Xe[Qe];jt.update(Ii,sn),jt.bind(Ii,sn)}}return sn}function Ef(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function wf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,H){const G=st.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),st.get(A.texture).__webglTexture=F,st.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){const H=st.get(A);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};const Tf=L.createFramebuffer();this.setRenderTarget=function(A,F=0,H=0){R=A,w=F,T=H;let G=!0,O=null,ht=!1,yt=!1;if(A){const Et=st.get(A);if(Et.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Et.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(Et.__hasExternalTextures)pt.rebindTextures(A,st.get(A.texture).__webglTexture,st.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ft=A.depthTexture;if(Et.__boundDepthTexture!==Ft){if(Ft!==null&&st.has(Ft)&&(A.width!==Ft.image.width||A.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}const kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(yt=!0);const Gt=st.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?O=Gt[F][H]:O=Gt[F],ht=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?O=st.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[H]:O=Gt,P.copy(A.viewport),U.copy(A.scissor),z=A.scissorTest}else P.copy(ft).multiplyScalar(I).floor(),U.copy(At).multiplyScalar(I).floor(),z=Xt;if(H!==0&&(O=Tf),Q.bindFramebuffer(L.FRAMEBUFFER,O)&&G&&Q.drawBuffers(A,O),Q.viewport(P),Q.scissor(U),Q.setScissorTest(z),ht){const Et=st.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,H)}else if(yt){const Et=F;for(let kt=0;kt<A.textures.length;kt++){const Gt=st.get(A.textures[kt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+kt,Gt.__webglTexture,H,Et)}}else if(A!==null&&H!==0){const Et=st.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Et.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(A,F,H,G,O,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Et){Q.bindFramebuffer(L.FRAMEBUFFER,Et);try{const kt=A.textures[Rt],Gt=kt.format,Ft=kt.type;if(!$.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&H>=0&&H<=A.height-O&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt),L.readPixels(F,H,G,O,Ut.convert(Gt),Ut.convert(Ft),ht))}finally{const kt=R!==null?st.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(A,F,H,G,O,ht,yt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=st.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Et=Et[yt]),Et)if(F>=0&&F<=A.width-G&&H>=0&&H<=A.height-O){Q.bindFramebuffer(L.FRAMEBUFFER,Et);const kt=A.textures[Rt],Gt=kt.format,Ft=kt.type;if(!$.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.bufferData(L.PIXEL_PACK_BUFFER,ht.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Rt),L.readPixels(F,H,G,O,Ut.convert(Gt),Ut.convert(Ft),0);const ue=R!==null?st.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,ue);const be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await N0(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ht),L.deleteBuffer(Qt),L.deleteSync(be),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,H=0){const G=Math.pow(2,-H),O=Math.floor(A.image.width*G),ht=Math.floor(A.image.height*G),yt=F!==null?F.x:0,Rt=F!==null?F.y:0;pt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,yt,Rt,O,ht),Q.unbindTexture()};const Af=L.createFramebuffer(),Rf=L.createFramebuffer();this.copyTextureToTexture=function(A,F,H=null,G=null,O=0,ht=null){ht===null&&(O!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=O,O=0):ht=0);let yt,Rt,Et,kt,Gt,Ft,Qt,ue,be;const ve=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(H!==null)yt=H.max.x-H.min.x,Rt=H.max.y-H.min.y,Et=H.isBox3?H.max.z-H.min.z:1,kt=H.min.x,Gt=H.min.y,Ft=H.isBox3?H.min.z:0;else{const dn=Math.pow(2,-O);yt=Math.floor(ve.width*dn),Rt=Math.floor(ve.height*dn),A.isDataArrayTexture?Et=ve.depth:A.isData3DTexture?Et=Math.floor(ve.depth*dn):Et=1,kt=0,Gt=0,Ft=0}G!==null?(Qt=G.x,ue=G.y,be=G.z):(Qt=0,ue=0,be=0);const fe=Ut.convert(F.format),Bt=Ut.convert(F.type);let Me;F.isData3DTexture?(pt.setTexture3D(F,0),Me=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pt.setTexture2DArray(F,0),Me=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(F,0),Me=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const re=L.getParameter(L.UNPACK_ROW_LENGTH),sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),or=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),$r=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,kt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ft);const ye=A.isDataArrayTexture||A.isData3DTexture,fn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const dn=st.get(A),Xe=st.get(F),Qe=st.get(dn.__renderTarget),Zo=st.get(Xe.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zo.__webglFramebuffer);for(let Ii=0;Ii<Et;Ii++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,st.get(A).__webglTexture,O,Ft+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,st.get(F).__webglTexture,ht,be+Ii)),L.blitFramebuffer(kt,Gt,yt,Rt,Qt,ue,yt,Rt,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||st.has(A)){const dn=st.get(A),Xe=st.get(F);Q.bindFramebuffer(L.READ_FRAMEBUFFER,Af),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rf);for(let Qe=0;Qe<Et;Qe++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,O,Ft+Qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,O),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,ht,be+Qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xe.__webglTexture,ht),O!==0?L.blitFramebuffer(kt,Gt,yt,Rt,Qt,ue,yt,Rt,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(Me,ht,Qt,ue,be+Qe,kt,Gt,yt,Rt):L.copyTexSubImage2D(Me,ht,Qt,ue,kt,Gt,yt,Rt);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Me,ht,Qt,ue,be,yt,Rt,Et,fe,Bt,ve.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,ht,Qt,ue,be,yt,Rt,Et,fe,ve.data):L.texSubImage3D(Me,ht,Qt,ue,be,yt,Rt,Et,fe,Bt,ve):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ht,Qt,ue,yt,Rt,fe,Bt,ve.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ht,Qt,ue,ve.width,ve.height,fe,ve.data):L.texSubImage2D(L.TEXTURE_2D,ht,Qt,ue,yt,Rt,fe,Bt,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,re),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,or),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$r),ht===0&&F.generateMipmaps&&L.generateMipmap(Me),Q.unbindTexture()},this.initRenderTarget=function(A){st.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),Q.unbindTexture()},this.resetState=function(){w=0,T=0,R=null,Q.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const ns=new D;function mn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;ns.copy(t),ns[n]=0,ns.normalize();const l=.5*o/(o+a),u=1-ns.angleTo(i)/c;return Math.sign(ns[e])===1?u*l:a/(o+a)+l+l*(1-u)}class Xo extends xn{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,u=new D(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,_=new D,m=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*s,h[p+1]=u.y*Math.sign(c.y)+l.y*s,h[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[x+0]=mn(_,l,"z","y",s,n),f[x+1]=1-mn(_,l,"y","z",s,e);break;case 1:_.set(-1,0,0),f[x+0]=1-mn(_,l,"z","y",s,n),f[x+1]=1-mn(_,l,"y","z",s,e);break;case 2:_.set(0,1,0),f[x+0]=1-mn(_,l,"x","z",s,t),f[x+1]=mn(_,l,"z","x",s,n);break;case 3:_.set(0,-1,0),f[x+0]=1-mn(_,l,"x","z",s,t),f[x+1]=1-mn(_,l,"z","x",s,n);break;case 4:_.set(0,0,1),f[x+0]=1-mn(_,l,"x","y",s,t),f[x+1]=1-mn(_,l,"y","x",s,e);break;case 5:_.set(0,0,-1),f[x+0]=mn(_,l,"x","y",s,t),f[x+1]=1-mn(_,l,"y","x",s,e);break}}static fromJSON(t){return new Xo(t.width,t.height,t.depth,t.segments,t.radius)}}const ie=Math.PI*2,To=i=>Math.min(1,Math.max(0,i)),en=(i,t,e)=>Cn.smoothstep(e,i,t);function Wn(i){return()=>(i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296)}const Mt=Wn(630);function ze(i){return i[Math.floor(Mt()*i.length)]}const Ne=(i,t,e)=>new D(i,t,e),Dn=(i,t=1)=>new Wt(i).multiplyScalar(t),Wh=new xn,N2=new nl(1,0),F2=new Vo(1,1),O2=new Vo(1,0),Xh=new We(1,1,1,8),B2=new We(.025,1,1,8),z2=new Xo(1,1,1,1,.11),k2={box:Wh,rock:N2,blob:F2,detail:O2,tube:Xh,cone:B2,bevel:z2},Ou=new Li,vo=new ne,H2=new Ln,V2=Ne(0,0,0),Bu=Ne(1,1,1),ki=new Wt,G2=Ne(0,1,0);class Ke{p=[];n=[];c=[];ix=[];add(t,e,n,r=0){const s=this.p.length/3,o=t.attributes,a=new Zt().getNormalMatrix(e),c=new D,l=t.index;ki.set(n);for(let u=0;u<o.position.count;u++){const h=1+r*o.position.getY(u);c.fromBufferAttribute(o.position,u).applyMatrix4(e),this.p.push(c.x,c.y,c.z),c.fromBufferAttribute(o.normal,u).applyNormalMatrix(a),this.n.push(c.x,c.y,c.z),o.color?this.c.push(ki.r*o.color.getX(u)*h,ki.g*o.color.getY(u)*h,ki.b*o.color.getZ(u)*h):this.c.push(ki.r*h,ki.g*h,ki.b*h)}for(let u=0;u<(l?l.count:o.position.count);u++)this.ix.push(s+(l?l.getX(u):u))}put(t,e,n,r,s,o,a,c,l=0,u=0,h=0,d=0){vo.compose(V2.set(n,r,s),Ou.setFromEuler(H2.set(u,l,h,"YXZ")),Bu.set(o,a,c)),this.add(typeof t=="string"?k2[t]:t,vo,e,d)}beam(t,e,n,r,s=!1,o=n){const a=new D(...t),c=new D(...e),l=c.clone().sub(a),u=s?n*.5:n;vo.compose(a.lerp(c,.5),Ou.setFromUnitVectors(G2,l.clone().normalize()),Bu.set(u,l.length(),s?o*.5:o)),this.add(s?Xh:Wh,vo,r)}mesh(t=new oi({vertexColors:!0,roughness:.92})){const e=new le;e.setAttribute("position",new zt(this.p,3)),e.setAttribute("normal",new zt(this.n,3)),e.setAttribute("color",new zt(this.c,3)),e.setIndex(this.ix),this.p=[],this.c=[],this.ix=[],this.n=[];const n=new xe(e,t);return n.castShadow=n.receiveShadow=!0,n}}function qh(i){const t=new Ke,e=[];i.updateWorldMatrix(!0,!0);const n=i.matrixWorld.clone().invert();function r(s){if(!(s.userData.dynamic||!s.visible)){if(s instanceof xe){const o=s.material;o.color&&!o.map&&!o.transparent&&!(s instanceof ad)&&s.geometry.attributes.normal&&(t.add(s.geometry,new ne().multiplyMatrices(n,s.matrixWorld),o.color),e.push(s))}for(const o of s.children)r(o)}}r(i);for(const s of e)s.removeFromParent();t.p.length&&i.add(t.mesh(new oi({vertexColors:!0,roughness:.85,side:gn})))}const de={night:{value:0},dawn:{value:0},rain:{value:0},mist:{value:0},overcast:{value:0},storm:{value:0},snow:{value:0},evening:{value:0},time:{value:0}};function As(i,t){const e=i.material;return e.onBeforeCompile=n=>{n.uniforms.uSnow=de.snow,n.fragmentShader=`uniform float uSnow;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.97,1.),uSnow*${t.toFixed(2)}*smoothstep(.02,.77,inverseTransformDirection(normalize(vNormal),viewMatrix).y));`)},e.customProgramCacheKey=()=>"frost"+t,i}const Oe={x:.26,z:5.24,y:.64,rot:-.42};function Yh(i){return 1+.038*Math.cos(3*i+.36)+.047*Math.sin(5*i-.57)+.018*Math.cos(9*i)+.014*Math.sin(13*i+.1)+.008*Math.cos(i*21)}function is(i,t=1){const e=Yh(i)*t;return[8.52*Math.cos(i)*e,5.85*Math.sin(i)*e]}function bi(i,t){return Math.hypot(i/8.52,t/5.85)/Yh(Math.atan2(t/5.85,i/8.52))}function Rs(i,t){return(1-en(1.25,4.1,Math.abs(i-.6)))*en(2.3,4.86,t)}function ee(i,t){const e=1-en(1.6,5.45,Math.hypot((i+3.45)*.82,t+2.86)),n=1-en(-2.2,2.6,t),r=.05*Math.sin(1.3*i+.6*t)+.045*Math.sin(.63*i-1.42*t);let s=.91+.51*n+.54*e+r;return s=Cn.lerp(s,1.94,1-en(1.22,2.35,Math.hypot(i+3.35,t+2.62))),s=Cn.lerp(s,1.44,1-en(1.8,2.68,Math.hypot(i-2.1,(t+3.18)*1.25))),s=Cn.lerp(s,1.08,1-en(1.77,2.5,Math.hypot(i-4.72,(t-.42)*1.16))),Cn.lerp(s,.65-.22*(t-4.9),Rs(i,t))}const cl=[{kind:"mill",x:-3.35,z:-2.62,rot:.29},{kind:"farm",x:2.1,z:-3.18,rot:-.31},{kind:"bakery",x:4.72,z:.42,rot:-.53}],W2=[[1.32,[[.15,5.6],[.51,4.66],[.12,3.54],[-.73,2.26],[-.89,.8],[-1.28,-.35],[-2.8,-1.04],[-3.14,-1.93]]],[1.12,[[-1.48,-.52],[-.19,-.46],[.92,-.9],[1.84,-2.36]]],[1.28,[[-.7,1.72],[.6,1.9],[1.67,1.41],[2.98,1.27],[3.84,1.12]]],[.99,[[.49,4.31],[1.9,3.6],[3.68,3.23],[4.42,2.31]]],[.84,[[-2.22,-.83],[-3.55,-.56],[-5.19,.03],[-6.74,.44]]],[.84,[[-.66,2.47],[-1.94,3.1],[-3.68,3.7],[-4.7,3.47]]],[.86,[[1.55,1.55],[1.8,.33],[1.17,-1.34]]],[.84,[[-.34,-.67],[-.92,-1.74],[-.46,-3.3]]]],Cc=W2.map(([i,t])=>({w:i,pts:new Ho(t.map(([e,n])=>new ot(e,n))).getPoints(48)}));function ms(i,t,e=0){return Cc.some(({pts:n,w:r})=>n.some(s=>(s.x-i)**2+(s.y-t)**2<(r*.53+e)**2))}function X2(i){const t=["#a1bd50","#79b75b","#f4cd81","#eaf7ff","#e59c5b","#6888b5"],e=["#f3ca79","#edc99f","#ffe4aa","#b7dafa","#ffc777","#b5a4ce"],n=t[i],r=Wn(1273),s=document.createElement("canvas"),o=s.width=s.height=i?896:1536,a=s.getContext("2d");a.scale(o/20,o/20),a.translate(10,10),a.fillStyle=n,a.fillRect(-10,-10,20,20);function c(u,h,d,f){const g=a.createRadialGradient(u,h,0,u,h,d);g.addColorStop(0,f),g.addColorStop(1,f+"00"),a.fillStyle=g,a.fillRect(u-d,h-d,2*d,2*d)}for(let u=0;u<420;u++)c(18*r()-9,13*r()-6.5,r()*1.7+.3,i?"#"+Dn(n,.83+r()*.33).getHexString():["#86b34a","#b5ca53","#7bad45","#c4cd59","#91b845"][u%5]);for(const[u,h]of[[-5,-2],[4,-3],[6,0],[-7,.7],[1.7,4.7],[-3,4]])c(u,h,2.5,i?n:"#709e49");i!==3&&i!==5&&c(.6,6.1,3.85,"#f9d680"),i!==3&&i!==5&&c(.15,5.35,2.1,"#ffde87");for(let u=0;u<(i?6700:19e3);u++)a.fillStyle=r()<.5?"#edf55d35":"#53691e15",a.beginPath(),a.ellipse(18*r()-9,13*r()-6.5,r()*.057+.007,r()*.031+.006,r(),0,ie),a.fill();for(let u=0;u<3;u++)for(const{w:h,pts:d}of Cc)a.fillStyle=i?"#"+Dn(e[i],[.74,.884,1][u]).getHexString():["#a38c43a3","#e5b35d","#f3ca79"][u],d.forEach(({x:f,y:g},_)=>{const m=h*(.5+.035*Math.sin(_*.39)+r()*.055+(1-u)*.061);a.beginPath(),a.arc(f,g,m,0,ie),a.fill()});for(const{w:u,pts:h}of Cc)for(let d=0;d<430;d++){const{x:f,y:g}=h[Math.floor(r()*h.length)],_=ie*r(),m=r()*u*.69;a.fillStyle=["#ffe9a8a6","#a577372f","#fff4b152","#df9c4c67"][d%4],a.beginPath(),a.ellipse(f+m*Math.cos(_),g+m*Math.sin(_),.008+r()**3*.068,.007+r()**3*.046,r()*ie,0,ie),a.fill()}if(!i)for(const{x:u,z:h,kind:d}of cl)c(u,h,d==="mill"?2.27:2.89,"#6d5129"),c(u,h,d==="mill"?1.96:2.53,"#754321");for(const[u,h,d]of Os)c(u,h,d,["#4a552b","#49572b","#bd783c","#96afce","#b55226","#384183"][i]);const l=new md(s);return l.colorSpace=tn,l.anisotropy=4,l}const Os=[];function $h(i,t,e){const[n,r,s]=La[e],o=n*Math.cos(t*.92)+i*(r-1+s*Math.sin(t*.75));return i+o*en(3,7.5,Math.abs(i))}function q2(i=0){const t=new ke,e=196,n=79,r=[],s=[],o=[];for(let f=0;f<=n;f++){const g=f/n;for(let _=0;_<e;_++){const m=ie*_/e,[p,x]=is(m,g),M=ee(p,x)-.098*en(.979,1,g);if(r.push(p,M,x),s.push(p/20+.5,.5-x/20),f){const v=(f-1)*e+_,S=(f-1)*e+(_+1)%e;o.push(v,S,v+e,S,S+e,v+e)}}}const a=new le;a.setAttribute("position",new zt(r,3)),a.setAttribute("uv",new zt(s,2)),a.setIndex(o),a.computeVertexNormals();const c=new xe(a,new oi({map:X2(i),roughness:1}));c.receiveShadow=!0,t.add(As(c,.85));const l=new Ke;for(let f=0;f<e;f++){let g=function(y,P,U){return[[p*y,P+w*U,x*y],[M*y,P+T*U,v*y]]};const _=f*ie/e,m=(f+1)*ie/e,[p,x]=is(_),[M,v]=is(m),S=Rs(p,x),w=ee(p,x)-.098,T=ee(M,v)-.098,R=[g(1,0,1),g(1.003,-.12,.99),g(1.002,-.16,.98),g(1.023+Mt()*.015,.005,.35),g(1.046+S*.11,-.115,0)],b=ze(["#ae8058","#be8f68","#a57b58","#b79067"]);for(let y=0;y<R.length-1;y++){const[P,U]=R[y],[z,q]=R[y+1],V=new Wt(["#829f44","#938341",b,"#97755d"][y]).lerp(Dn("#e9b86e"),S),k=new le;k.setAttribute("position",new zt([...P,...U,...z,...z,...U,...q],3)),k.computeVertexNormals(),l.add(k,new ne,V)}}const u=["#837f75","#99958c","#ad9f8c","#9e9384","#a29883","#b2a898","#797971"],h=(f,g,_,m,p,x,M,v)=>{l.put("rock",Dn(M,.88+.17*Mt()),f,g,_,m,p,x,v,Mt()*.6,.5*Mt()-.25,.36)};for(let f=0;f<86;f++){const g=ie*(f+Mt()*.56)/86,[_,m]=is(g,1.005+Mt()*.025);if(Rs(_,m)>.68)continue;const p=ee(_,m),x=.79+.35*Math.sin(g*7+1.6)+.28*Mt(),M=-g,v=Mt()*.22+.48;h(_,p*.32,m,x*.63,p*(Mt()*.23+.4),v,ze(u),M),Mt()>.16&&h(_*1.044,p*.13,m*1.044,x*.44,p*(.18+Mt()*.35),Mt()*.35+.23,ze(u),M);for(let S=0;S<3;S++){const[w,T]=is(g+.1*Mt(),1.049+.096*Mt()),R=.044+Mt()**2*.27;h(w,.022,T,R,R*(.42+.71*Mt()),R*.85,ze(u),Mt()*6)}}for(const[f,g,_]of[[-7.45,4.12,.51],[-9.82,-.76,.46],[8.46,3.46,.38],[7.09,4.44,.24],[9.43,-2.44,.67],[4.08,6.34,.33],[-4.33,6.2,.22]])h(f,.1,g,_,_*.81,_*.73,ze(u),Mt()*5),h(f-_,.025,g+_*.33,_*.53,_*.38,_*.47,ze(u),Mt()*5);for(let f=0;f<115;f++){const g=Mt()*4.6-1.99,_=5.1+Mt()*1.5;if(bi(g,_)>1.115||Math.abs(g-.16)<.73)continue;const m=.025+Mt()**4*.112,p=bi(g,_)<.99?ee(g,_):Math.max(0,ee(g,_)-.1-(bi(g,_)-1)*2.8);h(g,p,_,m,m*.57,m*.8,ze(["#eac182","#ffe4a6","#fff0d3","#bc9160"]),Mt()*5)}const d=l.mesh();if(d.material.color.set(["#ffffff","#d6e0e9","#ffdeac","#bfdffa","#ffad75","#b9acff"][i]),t.add(As(d,.65)),i)for(const f of[c,d]){const g=f.geometry.attributes.position;for(let _=0;_<g.count;_++)g.setX(_,$h(g.getX(_),g.getZ(_),i));f.geometry.computeVertexNormals()}return t}function Y2(){const t=new Uint8Array(1048576),{x:e,z:n,rot:r}=Oe,s=Math.cos(r),o=Math.sin(r),a=[[-7.45,4.12,.51],[-9.82,-.76,.46],[8.46,3.46,.38],[7.09,4.44,.24],[9.43,-2.44,.67],[4.08,6.34,.33],[-4.33,6.2,.22]];for(let l=0;l<512;l++)for(let u=0;u<512;u++){const h=(u/512-.5)*32,d=(l/512-.5)*32,f=Rs(h,d),g=4*(l*512+u),_=(bi(h,d)-1.049)*6.7-f*.17,m=(h-e)*s-(d-n)*o,p=(h-e)*o+(d-n)*s,x=Math.hypot((m-1.72)*1.61,p-3.22)-1.24,M=Math.max(Math.abs(m)-.74,Math.abs(p-2)-2);let v=20;if(_>0&&_<5)for(const[S,w,T]of a)v=Math.min(v,Math.hypot(h-S,d-w)-T);t[g]=To((_+1)/7)*255,t[g+1]=To((Math.min(x,v,M+.06)+1)/3)*255,t[g+2]=To(f*(1-en(0,2.1,_)))*255,t[g+3]=255}const c=new Jc(t,512,512,_n);return c.magFilter=c.minFilter=vn,c.needsUpdate=!0,c}function $2(){const t=new Uint8Array(65536),e=Wn(944);for(let o=0;o<t.length;o++)t[o]=e()*255;const n=new Jc(t,256,256,Bo);n.magFilter=n.minFilter=vn,n.wrapS=n.wrapT=Ro,n.needsUpdate=!0;const r=new Je({lights:!0,uniforms:{...Sh.clone(vt.lights),...de,first:{value:new ot},second:{value:new ot},shapeA:{value:new D(0,1,0)},shapeB:{value:new D(0,1,0)},water:{value:new D(1,1,1)},coast:{value:Y2()},randMap:{value:n}},vertexShader:`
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
    }`,fragmentShader:`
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
    }`}),s=new xe(new qr(145,145,164,164),r);return s.renderOrder=5,s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s}const Z2=["#ed6b26","#ffad14","#a6c634","#62a037","#45843e","#327859","#216858","#dd4024"],Zh=[[-7.36,-.52,2.16,4],[-6.33,-1.47,3.26,0],[-6.92,-2.16,2.51,5],[-5.69,-2.95,2.1,2],[-5.25,-3.39,3.08,6],[-4.67,-4.32,2.04,3],[-2.06,-4.49,2.86,5],[-1.42,-4.19,1.66,2],[-.64,-4.8,2.54,1],[.21,-4.61,1.84,0],[3.77,-4.24,2.84,6],[4.51,-3.52,2.53,5],[5.45,-2.74,2.96,1],[6.58,-1.78,2.44,7],[7.28,-.55,2.1,5],[7.09,.24,1.45,3],[6.77,1.58,2.46,2],[6.22,2.54,1.38,1],[5.15,3.33,1.64,4],[4.05,4.26,.87,0],[-6.91,1.68,1.46,1],[-6.15,2.58,1.9,3],[-5.28,3.48,1.62,0],[-3.24,4.62,.76,2],[-1.99,4.67,.96,5],[-.17,-2.3,1.97,0]];function j2(i,t,e,n,r,s){const o=ee(e,n),a=Z2[s],c=r/2.5,l=s===5||s===6;if(Os.push([e,n,.56*r]),i.put(new We(.047,.132,.66,7),"#784124",e,o+r*.296,n,r*.57,r,r*.57,Mt(),.033,.035,.43),l)for(let u=0;u<4;u++){const h=(.59-u*.088)*c;t.put("cone",Dn(a,.71+.146*u),e,o+r*(.382+u*.155),n,h,r*(.42-.028*u),h,u*1.6,.02,-.025,.43)}else{const u=Mt()>.64;for(let d=0;d<5;d++){const f=d*2.39+r,g=Math.sin(f),_=Math.cos(f),m=c*(.375+Mt()*.16),p=o+r*(.25+.06*d);i.beam([e,p,n],[e+g*m,p+.42*c,n+_*m],.079*c,"#7c4227",!0)}const h=u?.77:1;t.put("blob",a,e,o+r*.72,n,.78*c*h,r*.321,.72*c*h,Mt()*3,.23,0,.29);for(let d=0;d<10;d++){const f=d*2.399,g=c*(.52+Mt()*.172)*h*(d>=6?.69:1),_=e+Math.sin(f)*g,m=n+Math.cos(f)*g,p=o+r*(.534+.05*Mt()+(d>=6?.22:0)),x=(.385+.151*Mt())*c*h,M=Dn(a,.79+Mt()*.32+(d>=6?.108:0));t.put("blob",M,_,p,m,x,x*(u?1.39:1.04),x,f,Mt()*.53,Mt()*.46,.31),d%2===0&&t.put("rock",M,_+.27*c*Math.sin(f),p-.048*r,m+.24*c*Math.cos(f),.22*c,.25*c,.23*c,Mt(),Mt(),.2,.26)}}}function rs(i,t,e=.46){const n=["#b67437","#a36230","#c48742"];for(let r=0;r<t.length;r++){const[s,o]=t[r],a=ee(s,o),c=e*(.98+Mt()*.13),l=Mt()*.22;if(i.put("bevel",ze(n),s,a+c*.41,o,.135,c*1.19,.135,l,.027,Mt()*.126-.063,.25),i.put("box","#f5bd71",s,a+c,o,.124,.014,.124,l),!r)continue;const[u,h]=t[r-1];for(const d of[.29,.742])i.beam([u,ee(u,h)+e*d,h],[s,a+e*d,o],.081,ze(n),!1,.069)}}function J2(){const i=new Ke,t=new Ke,e=new We(.54,.91,1,5,1,!1),n=new We(.92,1,1,4,1,!0),r=["#ffbd12","#ffce21","#ffde40","#ffa811","#ffce18","#ffdb34"],s=["#dd840c","#f09a0a","#f7a912"];for(let l=0;l<18;l++)for(let u=0;u<32;u++){const h=(u+Mt()*.79)/32,d=(l+Mt()*.7)/18,f=-6.46+4.19*h+d*(1.82-1.08*h),g=.89-1.19*h+d*(2.32+.22*h),_=.425+.088*Math.cos(4*f-1.45*g)+Mt()*.14,m=ee(f,g),p=.132*Mt()-.06,x=.19*Mt()-.095;t.put(n,ze(s),f,m+_*.35,g,.038,_*.9,.035,Mt(),p,x,.35),i.put(e,ze(r),f,m+_*.88,g,.079,_*.49,.067,Mt(),p,x,.22),i.put("detail",ze(r),f+.003,m+_*1.098,g,.051,.098,.048,Mt(),p,x)}const o=i.mesh(),a=t.mesh(),c=o.material;return c.onBeforeCompile=l=>{l.uniforms.uTime=de.time,l.uniforms.uSnow=de.snow,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float wind=sin(3.35*position.x+1.79*position.z-uTime*2.07)+.6*sin(4.6*position.z+1.1*position.x-uTime*1.667);
      transformed.x+=.028*wind+.016;
      transformed.y+=.027*wind;
    `),l.fragmentShader=`uniform float uSnow;
`+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.97,.85),uSnow*.56);`)},o.castShadow=!1,[o,a]}function K2(i){const t=["#fff7dd","#fff8e4","#ffcb13","#fc5321","#fffaff","#ffa62a"],e=["#69a433","#86b035","#549034","#589444","#84ae29","#b2c638"];function n(s,o,a,c,l=!1){const u=c*(.074+.15*Mt()),h=ie*Mt();for(let f=0;f<3;f++){const g=h+f*2.1;i.put("detail",ze(e),s+Math.sin(g)*.047*c,a+.35*u,o+Math.cos(g)*.047*c,.04*c,u*.615,.038*c,g,.3+Mt()*.78,0,.38)}if(!l)return;i.put("tube","#749634",s,a+u*.5,o,.011,u,.011);const d=ze(t);i.put("rock",d,s,a+u,o,.065*c,.041*c,.063*c,Mt(),.4*Mt(),0,.12),i.put("detail","#ffac19",s,a+u+.031*c,o+.012*c,.03*c,.021*c,.032*c)}function r(s,o,a){const c=ee(s,o),l=ze(["#59932b","#80b42b","#a8c430","#558e31","#497d37"]);Os.push([s,o,a*1.34]);for(let u=0;u<6;u++){const h=u*2.4,d=u===0?0:a*(.32+.29*Mt()),f=a*(u?.33+.29*Mt():.75);i.put("rock",Dn(l,.82+.35*Mt()),s+Math.sin(h)*d,c+f*.36,o+Math.cos(h)*d,f,f*(.75+Mt()*.36),f,Mt(),0,Mt(),.4)}}for(const[s,o,a]of Zh)for(let c=0;c<4;c++){const l=ie*Mt(),u=s+Math.cos(l)*a*.26,h=o+Math.sin(l)*a*.26;bi(u,h)<.96&&!ms(u,h,.07)&&r(u,h,.28+Mt()*.25)}for(const[s,o]of[[-5.3,-.93],[-4.67,-.88],[-1.95,-1.38],[.32,.41],[.75,.34],[2.69,-.88],[3.56,-1.09],[5.95,2.1],[2.34,4.77],[1.84,4.83],[-1.55,3.64],[-.98,4.14],[-4.06,4.4]])r(s,o,.258+Mt()*.23);for(let s=0;s<1280;s++){const o=Mt()*16.86-8.34,a=Mt()*11.3-5.6;if(bi(o,a)>.99||ms(o,a,.045)||Rs(o,a)>.68||o<-1.8&&o>-6.51&&a<3.12&&a>-.8||cl.some(l=>Math.abs(l.x-o)<1.46&&Math.abs(l.z-a)<1.04))continue;const c=ee(o,a);if(Mt()<.166){const l=.032+Mt()**3*.149;i.put("rock",ze(["#c8af83","#a39573","#bda680"]),o,c,a,l,l*.6,l*.76,Mt(),.17,0,.3)}else{const l=Mt()<.22;n(o,a,c,.57+Mt()*.59,l),l&&n(o+.132,a+.09,c,.92,!0)}}for(let s=0;s<280;s++){const o=Mt()*12-6,a=Mt()*8-3.1;if(!ms(o,a,-.022))continue;const c=Mt()**3*.083+.022;i.put("rock",ze(["#ffe4a0","#cd9555","#f8d790","#e4ac64"]),o,ee(o,a)+.009,a,c,.017,c*.7,Mt()*3)}}function Q2(i){rs(i,[[-6.64,.72],[-5.64,.48],[-4.46,.11],[-3.4,-.17],[-2.25,-.54],[-2.02,.58],[-1.73,1.58]]),rs(i,[[-1.56,2.26],[-2.54,2.63],[-3.54,2.96],[-4.72,3.36],[-5.18,2.76]]),rs(i,[[2.62,-1.59],[3.41,-1.7],[4.24,-1.87],[5.05,-2.23]]),rs(i,[[2.33,4.44],[3.14,4.11],[4.04,3.98]],.39),rs(i,[[-7.36,.1],[-7.19,-.89],[-6.33,-1.01]],.42);const t=.29,e=.52,n=ee(t,e);i.put("bevel","#834626",t,n+.557,e,.122,1.24,.124,.13);for(const[r,s,o]of[[.97,-.21,"#c7762d"],[.727,.44,"#e49835"]]){const a=r>.8?-1:1;i.put("bevel",o,t+.042*a,n+r,e+.07,.883,.203,.074,s,0,.055*a,.36);const c=Math.cos(s)*a*.459,l=-Math.sin(s)*a*.459;i.put("box",o,t+c,n+r+.021,e+l+.07,.149,.149,.067,s,0,.785);for(let u=0;u<2;u++)i.put("tube","#ffefb6",t+a*.183,n+r+.019+(u?-.03:.03),e-Math.sin(s)*a*.183+.12,.013,.124,.013,s,0,(u?1:-1)*a*1.01)}for(const[r,s,o]of[[-5.42,-.75,1],[-5.04,-1.27,.83],[-4.87,-.86,.75],[-1.83,-2.18,.74]]){const a=.46*o,c=ee(r,s);i.put("bevel","#eb9d22",r,c+a*.46,s,.64*o,a,.49*o,.21,.03,.046,.33);for(const l of[-.187,.187])i.put("box","#9f6427",r+l*o,c+a*.47,s-l*o*.217,.026,a*1.01,.5*o,.21)}for(const[r,s]of[[-1.88,2.84],[2.61,-.028],[5.23,2.33],[-4.49,-1.19]])for(let o=0;o<4;o++){const a=r+o%2*.24,c=s+Math.floor(o/2)*.18,l=.088+Mt()*.098,u=ee(a,c)+l*.67;for(let h=0;h<5;h++)i.put("detail",h%2?"#fa6d05":"#ff9220",a+Math.sin(h*1.257)*l*.52,u,c+Math.cos(h*1.257)*l*.52,l*.72,l*.94,l*.72);i.put("tube","#536d21",a,u+l,c,.019,.106,.019,.56,.27)}}function tv(){const i=new Ke,t=new Ke;for(const[o,a,c,l]of Zh)j2(i,t,o,a,c,l);K2(i),Q2(i);const e=new ke,n=As(t.mesh(),.97),r=n.material,s=r.onBeforeCompile;return r.onBeforeCompile=(o,a)=>{s.call(r,o,a),o.uniforms.uTime=de.time,o.vertexShader=`uniform float uTime;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    transformed.x+=.013*sin(position.z+.8*uTime+position.x*.91)*position.y;`)},r.customProgramCacheKey=()=>"canopy",e.add(As(i.mesh(),.83),n,...J2()),e}const Re=Math.PI,Mn=10772536,ge=6895396,zr=4663588,Pi=13337160,Cs=16772545,jh=16770743,qo=3360855,kr=16168007,Ps=2982792,ll=11947056,Ei=16383231,ul=16560723,Hr=[14304294,15620139,15289382,15821364,15028772,14237216],ev=[2585515,3115463,3179453,4100550,2913462,3440564],Pc=[11967361,11834743,13678232,12821635],Cr=new Map;function Te(i,t=0,e=0,n=0,r=0){const s=new ke;return s.position.set(t,e,n),s.rotation.y=r,i.add(s),s}function ci(i,t,e,n,r,s){Cr.has(t)||Cr.set(t,new oi({color:t,roughness:.82}));const o=new xe(e,Cr.get(t));return o.position.set(n,r,s),o.castShadow=o.receiveShadow=!0,i.add(o),o}function Tt(i,t,e,n,r,s,o,a,c=0){const l=c?new Xo(s,o,a,1,c):new xn(s,o,a);return ci(i,t,l,e,n,r)}function ai(i,t,e,n,r,s,o,a){const c=ci(i,t,new Ns(1,8,5),e,n,r);return c.scale.set(s,o,a),c}function Ce(i,t,e,n,r,s,o,a,c=12){return ci(i,t,new We(s,o,a,c),e,n,r)}function tr(i,t,e,n,r,s=r){const o=new D(...e),a=new D(...n),c=o.clone().lerp(a,.5),l=Tt(i,t,c.x,c.y,c.z,r,o.distanceTo(a),s);return l.quaternion.setFromUnitVectors(new D(0,1,0),a.sub(o).normalize()),l}function _o(i,t,e,n,r,s){const o=new Xr,a=e/2;o.moveTo(-a,0),o.lineTo(a,0),o.lineTo(a,n-a),o.absarc(0,n-a,a,0,Re,!1),o.closePath();const c=new sr(o,{depth:s,bevelEnabled:!1,curveSegments:7});ci(i,t,c,0,0,r)}function hl(i,t,e,n){const r=Te(i,t,.082,e);_o(r,ge,.805,1.21,-.09,.16),_o(r,zr,.675,1.148,.06,.016),_o(r,n,.625,1.119,.074,.015);for(let o=-2;o<=2;o++)Tt(r,5386281,o*.12,.39,.092,.01,.78,.008);Tt(r,ge,0,.786,.104,.641,.065,.04);const s=Te(r,0,.822);_o(s,qo,.485,.25,.085,.011);for(const o of[-.75,0,.75])tr(s,Pi,[0,0,.109],[Math.sin(o)*.245,Math.cos(o)*.245,.109],.022);for(const o of[.13,.671])Tt(r,zr,-.239,o,.112,.205,.043,.033);ai(r,kr,.222,.405,.134,.05,.051,.045),Tt(r,9991772,0,-.048,.17,1,.135,.405,.036),Tt(r,13414807,0,-.072,.4,1.09,.094,.22,.029)}function nv(i,t,e,n,r){Tt(i,ge,t,e-.045,n,r,.145,.193,.023),Tt(i,Pi,t,e+.021,n,r+.058,.042,.218);const s=[16761401,15024439,16445633,16011302];for(let o=0;o<7;o++){const a=t+r*(o/7-.43),c=e+.086+Math.sin(o*5)*.023;ai(i,o%2?7640112:5080885,a,c,n+.018,.103,.086,.12),ai(i,s[o%4],a,c+.079,n+.045+Math.sin(o)*.042,.051,.051,.051)}}function Ls(i,t,e,n,r,s=!1){const o=Te(i,t,e,n);if(Tt(o,ge,0,0,0,.654,.766,.103,.024),Tt(o,qo,0,0,.052,.526,.619,.036),Tt(o,ul,0,-.138,.074,.485,.268,.023),Tt(o,Cs,0,0,.094,.038,.646,.041),Tt(o,Cs,0,.016,.095,.541,.044,.044),Tt(o,Mn,0,-.365,.081,.79,.085,.18,.018),r)for(const a of[-1,1]){const c=Te(o,.437*a,0,.057,-.22*a);Tt(c,r,0,0,0,.193,.666,.066,.017);for(const l of[.219,-.219])Tt(c,ge,0,l,.032,.182,.043,.024)}return s&&nv(o,0,-.369,.172,.745),o}function Jh(i,t,e,n){const r=Te(i,t,e,n);Tt(r,zr,0,.176,.081,.051,.048,.226),Ce(r,zr,0,.109,.167,.027,.117,.11,6),Ce(r,ul,0,-.022,.167,.093,.074,.174,6),Ce(r,ge,0,-.134,.167,.099,.061,.054,6)}function Kh(i,t,e,n){const r=Te(i,t,n,e);Tt(r,11097910,0,-.716,0,.425,1.235,.436,.028);for(let s=0;s<6;s++){const o=-.82+s*.116;Tt(r,s%2?12149827:13464645,s%2?-.098:.079,o,.219,.179,.092,.016),Tt(r,s%2?ll:12345399,.213,o,s%2?.074:-.084,.019,.089,.184)}Tt(r,9323818,0,-.171,0,.49,.097,.502,.01),Tt(r,14988427,0,-.065,0,.563,.13,.564,.021),Tt(r,zr,0,.002,0,.323,.021,.329);for(const s of[-1,1])Tt(r,Ei,0,.027,s*.225,.568,.094,.134,.04);return new D(t,n+.01,e)}function zu(i,t,e){const n=new Xr,r=i/2,s=t/2;return n.moveTo(-r,s),n.lineTo(r,s),n.lineTo(r,-s+.028),n.quadraticCurveTo(0,-s-.026,-r,-s+.028),n.closePath(),new sr(n,{depth:e,bevelEnabled:!1,curveSegments:3}).translate(0,0,-e/2).rotateX(-Re/2)}function Qh(i,t,e,n,r,s,o=!1){const a=t+(o?.254:.407),c=Math.atan2(r-n,e/2),l=(e/2+(o?.089:.195))/Math.cos(c),u=Math.round(l/.287),h=Math.round(a/.299),d=l/u,f=a/h,g=s===Hr?10891550:2117746,_=s===Hr?16021049:5284042,m=zu(f-.005,d+.054,.069),p=zu(f/2-.005,d+.054,.069);for(const v of[0,1]){const S=Te(i,0,r,0,Re*v);S.rotation.order="YXZ",S.rotation.x=c,Tt(S,g,0,0,l/2,a,.125,l,.027),Tt(S,ge,0,-.055,l-.059,a+.047,.104,.147,.021);for(let T=0;T<u;T++){const R=T%2;for(let b=0;b<h+R;b++){const y=R&&(b===0||b===h),P=y?(b===0?-1:1)*(a/2-f/4):(b-(h-1+R)/2)*f,U=Math.floor(Math.abs(Math.cos(b*1.78+T*7.15)*437.9))%s.length,z=ci(S,s[U],y?p:m,P,.088+.004*Math.sin(b*9+T),(T+.5)*d);z.rotation.x=-.108}}for(const T of[-1,1])Tt(S,Mn,a/2*T,-.023,l/2,.076,.202,l+.042,.023),Tt(S,_,a/2*T,.095,l/2,.09,.082,l+.053,.022);const w=l-(o?.208:.357);Tt(S,Ei,0,.157,w/2,a-.028,.129,w+.084,.058);for(let T=0;T<h;T++){const R=-a/2+(T+.5)*f,b=.59+.23*Math.cos(T*1.33)+.17*Math.sin(T*4.93);ai(S,Ei,R,.147,w-.028,f*.696,.08+.011*Math.sin(T*2),(l-w)*b+.043)}}const x=Math.round(a/.347),M=(a+.139)/x;for(let v=0;v<x;v++)Ce(i,s[v%2?3:1],(v-(x-1)/2)*M,r+.126,0,.123,.143,M,12).rotation.z=Re/2;Tt(i,Ei,0,r+.247,0,a+.17,.143,.385,.07)}function tf(i,t,e,n,r,s,o){const a=new Xr;a.moveTo(-e/2,n),a.lineTo(e/2,n),a.lineTo(e/2,r),a.lineTo(0,s),a.lineTo(-e/2,r),a.closePath();const c=new sr(a,{depth:t,bevelEnabled:!1});ci(i,o,c,-t/2,0,0).rotation.y=Re/2}function ef(i,t){const e=t?3.1:3.55,n=t?2.05:2.45,r=t?1.55:1.634,s=t?2.29:2.677;tf(i,e,n,-.055,r,s,t?16767369:jh),Qh(i,e,n,r,s,t?ev:Hr),Tt(i,9598044,0,.097,0,e+.123,.269,n+.115);for(let o=0;o<4;o++){const a=o%2?n:e,c=Te(i,0,0,0,o*Re/2);c.translateZ((o%2?e:n)/2);const l=Math.ceil(a/.41);for(let u=0;u<l;u++)Tt(c,Pc[(u+o)%Pc.length],(u-(l-1)/2)*a/l,.115,.052,a/l-.009,.253+.034*Math.sin(u*3.6),.091,.019);if(Tt(c,ge,0,r-.14,0,a+.089,.131,.131),Tt(c,Mn,0,.27,.036,a,.087,.069),Tt(c,ge,-a/2,r/2,0,.145,r,.145,.017),o%2){const u=a/2;for(const h of[-1,1])tr(c,Mn,[0,s-.1,.03],[h*u,r-.106,.03],.098),tr(c,ge,[h*u,r-.683,.026],[h*(u-.53),r-.173,.026],.098);if(t)Ce(c,ge,0,1.797,.023,.26,.26,.103,16).rotation.x=Re/2,Ce(c,qo,0,1.797,.088,.191,.191,.049,16).rotation.x=Re/2,Tt(c,Cs,0,1.797,.119,.377,.036,.037),Tt(c,Cs,0,1.797,.119,.036,.377,.037);else for(const h of[-.49,0,.49]){const d=h===0?1:.6;Tt(c,Mn,h,r-.14+d/2,0,.101,d,.083)}Ls(c,0,.88,0,t?Ps:ll,o===1)}}}function iv(i){ef(i,!1),hl(i,-.19,1.273,12805422),Jh(i,.404,1.066,1.24);for(const n of[-1.169,1.058])Ls(i,n,.901,1.221,Ps,!0);for(const n of[-.64,.274])Tt(i,Mn,n,.862,1.24,.099,1.207,.093);const t=Te(i,.227,0,.69,Re/2);tf(t,.93,1.099,1.697,2.265,2.721,Cs),Qh(t,.93,1.099,2.265,2.721,Hr,!0);const e=Te(t,-.467,0,0,-Re/2);for(const n of[-.482,.482])Tt(e,Mn,n,2.071,0,.085,.417,.079);return Ls(e,0,2.167,0,Ps).scale.setScalar(.737),Kh(i,-1.024,-.236,3.305)}function xo(i,t,e,n,r=!1){const s=Te(i,t,e,n),o=r?.322:.139,a=r?.069:.086;ai(s,15307561,0,0,0,o,a,.085);for(const c of[-1,0,1])ai(s,16768131,c*o*.39,a*(c===0?.709:.601),.041,r?.027:.013,.021,.055).rotation.y=.424;return s}function rv(i){ef(i,!0),hl(i,-1.05,1.07,Ps);const t=Te(i,.436,0,1.026);Tt(t,ge,0,.855,0,1.868,1.126,.141,.03),Tt(t,5058597,0,.787,.068,1.651,.94,.072),Tt(t,Mn,0,.79,.146,1.69,.053,.131);for(let o=0;o<5;o++)xo(t,(o-2)*.308,.876,.163);Tt(t,Mn,0,.253,.395,1.796,.529,.556,.02);for(let o=0;o<10;o++)Tt(t,o%2?12614464:11758135,(o-4.5)*.176,.261,.672,.167,.449,.042);Tt(t,ge,0,.074,.689,1.817,.069,.052),Tt(t,Pi,0,.502,.402,1.919,.089,.659,.026);for(const o of[-1,1])Tt(t,ge,o*.427,.569,.426,.82,.083,.517,.026),Tt(t,14193992,o*.427,.592,.674,.81,.066,.047),Tt(t,ge,o*.919,.859,.568,.072,.689,.071),tr(t,Pi,[o*.919,.699,.578],[o*.919,1.143,.143],.062);for(let o=0;o<4;o++){const a=xo(t,-.708+o*.183,.789,.412,!0);a.rotation.z=1.44-o*.052,a.rotation.x=-.489}for(let o=0;o<5;o++)xo(t,.164+o%3*.246+.031*o,o<3?.668:.769,o<3?.514:.324);const e=new Xr;e.moveTo(-.112,.073),e.lineTo(.112,.073),e.lineTo(.112,-.02),e.quadraticCurveTo(0,-.171,-.112,-.02),e.closePath();const n=new sr(e,{depth:.042,bevelEnabled:!1,curveSegments:6});for(let o=-4;o<=4;o++){const a=o%2?16774352:15157809;Tt(t,a,o*.225,1.278,.394,.225,.063,.828,.019).rotation.x=.289,ci(t,a,n,o*.225,1.109,.753)}const r=Te(t,-.073,1.747,.219);r.rotation.x=-.163,Tt(r,ge,0,0,0,1.083,.444,.157,.073),Tt(r,kr,0,0,.067,1.009,.389,.06,.029),Tt(r,8732969,0,0,.094,.965,.354,.048,.024);const s=xo(r,0,0,.122,!0);s.rotation.set(.836,0,.112),s.scale.set(1.09,1.681,1.3);for(const o of[-.426,.426])ai(r,kr,o,0,.127,.029,.029,.021);return Kh(i,.983,-.209,2.933)}function sv(i){Ce(i,ge,0,1.506,0,1.292,1.272,.123,20),Ce(i,Pi,0,1.579,0,1.296,1.301,.044,20);const t=Re/10;for(let e=0;e<20;e++){const n=Te(i,0,0,0,e*t);Tt(n,ge,0,1.759,1.262,.057,.416,.062),e%2===0&&tr(n,ge,[0,1.056,.954],[0,1.49,1.228],.087);const r=Te(n,0,0,0,t/2);Tt(r,Mn,0,1.771,1.246,.402,.044,.044),Tt(r,Pi,0,1.964,1.246,.418,.063,.077),Tt(r,Ei,0,2.015,1.246,.416,.052,.085)}}function ov(i){Ce(i,ge,0,3.397,0,1.068,.902,.173,24),Ce(i,Pi,0,3.437,0,1.095,1.074,.073,24);const t=[[3.46,1.067],[3.627,.891],[3.834,.809],[4.024,.698],[4.215,.558],[4.383,.389],[4.514,.136]];for(let e=0;e<t.length-1;e++){const[n,r]=t[e],[s,o]=t[e+1],a=Math.round(r*19),c=Re*2/a;Ce(i,10890270,0,(n+s)/2,0,o,r,s-n+.028,24);for(let l=0;l<a;l++){const u=new We(o+.023,r+.053,s-n,2,1,!0,l*c+e*.11,c-.007);ci(i,Hr[(e*3+l*7)%Hr.length],u,0,(n+s)/2,0)}e>0&&Ce(i,Ei,0,(n+s)/2+.047,0,o+.071,r+.067,s-n+.019,24)}Ce(i,ge,0,4.539,0,.069,.168,.091),ai(i,kr,0,4.623,0,.09,.106,.09)}function av(i){Tt(i,ge,0,1.08,0,.106,2.174,.124,.023),Tt(i,Pi,-.008,1.194,.064,.052,1.916,.018),tr(i,ge,[.32,.587,0],[.547,2.12,0],.056);const t=new Xr;t.moveTo(.021,.896),t.lineTo(.369,.914),t.lineTo(.533,2.097),t.lineTo(.025,2.118),t.closePath(),ci(i,16773838,new sr(t,{depth:.044,bevelEnabled:!1}),0,0,-.029);for(let e=0;e<6;e++){const n=e/5,r=.413+.224*n;Tt(i,e===0||e===5?ge:Mn,r/2-.044,.602+n*1.507,.024,r,e<2||e===5?.055:.032,.036)}tr(i,Mn,[.163,.611,.041],[.282,2.113,.041],.023);for(const e of[.377,.524])Tt(i,kr,0,e,0,.147,.061,.148)}function cv(i){Ce(i,jh,0,1.703,0,.698,1.134,3.461,24),Ce(i,9991772,0,.143,0,1.132,1.155,.302,24);for(let n=0;n<22;n++){const r=Te(i,0,0,0,n*Re/11);Tt(r,Pc[n%4],0,.133,1.122,.319,.312+Math.sin(n*3.19)*.04,.114,.026)}const t=Te(i,0,0,1.12);t.rotation.x=-.125,hl(t,0,0,12145706),Jh(t,.508,.951,-.091);for(const n of[-1,1]){const r=Te(i,0,0,0,n*1.247);Ls(r,0,.846,1.008,Ps,!0).rotation.x=-.125}for(let n=0;n<4;n++){const r=Te(i,0,0,0,n*Re/2),s=Ls(r,0,2.364,.817,ll);s.rotation.x=-.126,s.scale.setScalar(.827)}sv(i),ov(i),Ce(i,ge,0,3.05,1.037,.142,.198,.854,12).rotation.x=Re/2;const e=Te(i,0,3.05,1.458);for(let n=0;n<4;n++){const r=Te(e);r.rotation.z=n*Re/2,av(r)}return Ce(e,ge,0,0,0,.261,.256,.249,16).rotation.x=Re/2,Ce(e,14317621,0,0,.123,.211,.222,.069,16).rotation.x=Re/2,Ce(e,zr,0,0,.171,.127,.127,.071,12).rotation.x=Re/2,ai(e,kr,0,0,.228,.089,.089,.063),qh(e),e.userData.dynamic=!0,e}function lv(i){const t=new Ke,e=new Ke,n=[];i.updateMatrixWorld(!0),i.traverse(a=>{if(!(a instanceof xe))return;const c=a.material;if(c===Cr.get(Ei))t.add(a.geometry,a.matrixWorld,Ei);else if(c===Cr.get(qo)||c===Cr.get(ul))e.add(a.geometry,a.matrixWorld,c.color);else return;n.push(a)});for(const a of n)a.removeFromParent();const r=t.mesh(new oi({vertexColors:!0,transparent:!0,roughness:.88})),s=new oi({vertexColors:!0,emissive:16749357,roughness:.46}),o=e.mesh(s);return r.userData.dynamic=o.userData.dynamic=!0,i.add(r,o),{frost:r,light:s}}function uv(i){const t=new ke,e=[],n=i==="mill"?cv(t):void 0;i==="farm"&&e.push(iv(t)),i==="bakery"&&e.push(rv(t));const{frost:r,light:s}=lv(t);function o(a,c){n&&(n.rotation.z=.782-a*.181),s.emissiveIntensity=1.65*de.night.value+.35*de.dawn.value+.92*de.evening.value+.179*c,r.visible=c>.005,r.position.y=(c-1)*.159,r.material.opacity=Math.min(1,c*1.35),r.castShadow=c>.61}return o(0,0),{root:t,chimneys:e,update:o}}const ei=16774358,Ds=15221028,Be=2112593,Ao=16233282,xi=10047790,Pr=15312738,Lr=15055225,nf=4669767,rf=new ne,Lc=.735,Yi=[.19,1.4,2.67,3.94];function Yo(i,t,e,n,r=8){const s=new Ah(t.map(o=>Ne(...o)));i.add(new ol(s,r,e,6),rf,n)}function sf(i,t,e,n,r){const s=[];for(let o=0;o<=48;o++){const a=o*ie/16,c=r*(.23+.77*o/48);s.push([t+c*Math.cos(a),e+r*.095,n+1.24*c*Math.sin(a)])}Yo(i,s,r*.096,Lr,42)}function of(i,t,e,n,r,s=0){for(let o=0;o<4;o++){const a=Math.PI*o/2+.17;for(const[c,l,u]of[[a,1.08,Ds],[a+1.08,Math.PI/2-1.08,ei]]){const h=new si(r*.77,r*.23,8,Math.ceil(l*5),l);i.put(h,u,t,e,n,1,1,1,s,0,c)}}}function hv(i,t,e){i.put("bevel",11889463,t,.837,e,.433,.394,.43);for(const n of[-1,1]){i.put("box",Pr,t,.84+.16*n,e,.462,.056,.46);for(const r of[-1,1])i.put("box",13863245,t+n*.191,.84,e+r*.19,.07,.39,.07)}i.put("box",Pr,t,.84,e+.217,.42,.046,.026,0,0,.7),i.put("box",Pr,t+.217,.84,e,.026,.046,.42,0,-.7);for(const n of[-1,1])i.put("box",xi,t+.071*n,1.036,e,.012,.005,.377)}function ku(i,t,e){const n=new Go([new ot(.171,0),new ot(.196,.104),new ot(.206,.22),new ot(.196,.336),new ot(.171,.44)],14);i.put(n,11757364,t,.64,e,1,1,1);const r=new We(.206,.206,.046,14);for(const s of[-1,1])i.put(r,nf,t,.86+s*.122,e,1,1,1);i.put("tube",Pr,t,1.071,e,.175,.018,.175),i.put("tube",xi,t+.077,1.089,e+.028,.03,.021,.03),i.put(new si(.168,.014,5,14),xi,t,1.08,e,1,1,1,0,Math.PI/2)}function fv(){const i=new Ke,t=Wn(987),e=[13535047,14324567,12680006,14851419,13469772,14585674];for(const a of[-1,1])i.put("bevel",7879717,a*.493,.447,2.035,.172,.182,4.07);for(const a of Yi)i.put("bevel",xi,0,.444,a,1.54,.207,.175);i.put("bevel",xi,0,.464,4.011,1.443,.17,.086);for(let a=0;a<15;a++){const c=.27*(a+.5),l=(t()-.5)*.011,u=e[Math.floor(t()*e.length)];i.put("bevel",u,(t()-.5)*.03,.582,c,1.458+t()*.05,.116,.258,l);for(const h of[-1,1])i.put("tube",nf,.493*h,.639,c,.018,.009,.018);a%3!==0&&i.put("box",11363646,t()*.76-.38,.641,c+.062,.126+t()*.43,.002,.009,l)}for(const a of[-1,1]){const c=a*Lc;Yi.forEach((l,u)=>{const h=.934+.054*t();i.put("tube",xi,c,h/2-.117,l,.103,h+.234,.103),i.put("tube",Pr,c,h,l,.103,.015,.103),i.put("tube",12876349,c,h+.01,l,.064,.006,.064);for(let d=0;d<2;d++)i.put(new si(.106,.022,6,12),Lr,c,.828+d*.042,l,1,1,1,0,Math.PI/2);u!==0&&(a===-1||u===1)&&Yo(i,[[c,.85,Yi[u-1]],[c,.728,(l+Yi[u-1])*.5],[c,.85,l]],.023,Lr)})}hv(i,-.437,.51),ku(i,-.468,1.02),sf(i,.445,.64,2.236,.161),ku(i,-.469,3.54),of(i,-.172,.427,4.109,.257);for(const a of[-1,1])i.beam([-.17+a*.137,.633,4.022],[-.17+a*.137,.57,4.112],.027,Lr,!0);const n=-.474,r=2.04;i.put("bevel",2314331,n,.691,r,.41,.098,.638);for(let a=0;a<6;a++)i.put(new si(.2,.015,5,10,Math.PI),a%5===0?xi:5472635,n,.724,r+.121*(a-2.5),1,1,1);for(let a=0;a<7;a++){const c=Math.PI*a/6;i.put("box",2909286,n+.199*Math.cos(c),.724+.199*Math.sin(c),r,.019,.019,.65)}i.put("blob",16351262,n+.041,.966,r+.148,.081,.081,.081),i.put("blob",ei,n+.157,.89,r+.232,.074,.074,.074);const s=-Lc,o=Yi[3];i.put("tube",Be,s,1.007,o,.099,.063,.099),i.put("tube",16767603,s,1.123,o,.077,.19,.077),i.put(new We(.036,.122,.089,8),Be,s,1.246,o,1,1,1);for(const a of[-1,1])i.put("tube",Be,s+.078*a,1.126,o,.012,.211,.012);return i.put("blob",Ao,s,1.304,o,.032,.032,.032),i.mesh()}const Fo=[[0,-1.35,.04],[.318,-1.346,.04],[.446,-1.302,.033],[.513,-1.191,.025],[.58,-.87,.011],[.61,-.49,0],[.615,-.064,0],[.592,.347,.014],[.537,.667,.038],[.433,.93,.077],[.292,1.152,.125],[.117,1.322,.17],[0,1.381,.182]],Dc=[...Fo];for(let i=Fo.length-2;i>0;i--){const[t,e,n]=Fo[i];Dc.push([-t,e,n])}function dv(i){const t=[[-.265,.61,.8,0,Be],[-.024,.836,.918,.1,Be],[.065,.911,.941,.35,Be],[.277,.992,.985,.8,Ds],[.369,1,.997,.97,Ds],[.389,1.018,1,1,ei],[.491,1.012,1,1,ei],[.495,1.033,1.009,1,Be],[.541,1.033,1.009,1,Be],[.555,1.009,1,1,Be],[.555,.89,.941,1,11627575],[.53,.89,.941,1,8734247],[.334,.845,.903,0,ei],[.334,0,0,0,15247455]];let e=[];for(const[n,r,s,o,a]of t){const c=Dc.flatMap(([l,u,h])=>[l*r,n+h*o,u*s]);if(e.length){const l=Dc.length,u=[];for(let d=0;d<l;d++){const f=(d+1)%l;r!==0?u.push(d,l+d,l+f,d,l+f,f):u.push(d,l+d,f)}const h=new le;h.setAttribute("position",new zt(e.concat(c),3)),h.setIndex(u),h.computeVertexNormals(),i.add(h,rf,a)}e=c}for(let n=0;n<5;n++)i.put("box",12351294,(n-2)*.138,.334,.701,.009,.006,.641-Math.abs(n-2)*.128)}function pv(){const i=new Ke;dv(i),i.put("bevel",Be,0,.418,-.287,.898,.185,.971),i.put("bevel",ei,0,.786,-.287,.835,.734,.894),i.put("bevel",Be,0,.774,-.287,.851,.052,.916),i.put("bevel",ei,0,1.158,-.287,.968,.075,1.034),i.put("bevel",Ds,0,1.217,-.287,.99,.105,1.056),i.put("bevel",16210477,0,1.27,-.287,.895,.043,.965);const t=2589334,e=1389642;for(const n of[-1,1]){i.put("bevel",e,n*.173,.96,.162,.312,.294,.033),i.put("bevel",t,n*.173,.967,.178,.254,.215,.013),i.put("box",9232351,n*.173-.048,.971,.187,.041,.219,.005,0,0,-.39),i.put("bevel",e,n*.173,.96,-.73,.312,.294,.033);for(const s of[-.462,-.115])i.put("bevel",e,n*.418,.96,s,.026,.294,.305),i.put("bevel",t,n*.433,.967,s,.012,.218,.248),i.put("box",9232351,n*.441,.967,s-.024,.005,.224,.036,0,.41);for(const s of[-.74,.307]){const o=s<0?.601:.617;i.put(new si(.11,.047,7,16),2172981,o*n,.286,s,1,1,1,Math.PI/2);for(const a of[-1,1])i.beam([n*o,.39,s+a*.05],[n*(o-.027),.57,s+a*.054],.021,Lr,!0)}const r=[];for(const s of[8,10,12]){const[o,a,c]=Fo[s],l=[n*o*.945,.741+c,a*.966];r.push(l),(s!==12||n===1)&&i.beam([l[0],.54+c,l[2]],l,.029,ei,!0)}Yo(i,r,.019,ei)}of(i,0,.648,.204,.151),i.put("bevel",2590347,.095,.417,.661,.495,.151,.323),i.put("bevel",8441540,.095,.495,.661,.506,.039,.334),i.put("box",2314342,.095,.516,.661,.425,.012,.273);for(const n of[-1,1]){const r=.662+n*.058;i.put("blob",n<0?12773865:7980758,.095+n*.021,.545,r,.14,.044,.052),i.put("cone",5739180,.095-n*.132,.545,r,.052,.077,.049,0,0,-n*Math.PI/2),i.put("detail",Be,.095+n*.115,.573,r+.014,.013,.013,.013)}return sf(i,-.217,.334,.94,.096),i.put("bevel",Pr,0,.427,-1.003,.691,.08,.23),i.put("tube",Be,-.142,1.356,-.436,.084,.144,.084),i.put("tube",15247446,-.142,1.631,-.436,.032,.647,.032),i.put("blob",Ao,-.142,1.986,-.436,.058,.058,.058),i.put("tube",Be,.24,1.401,-.576,.088,.251,.088),i.put("tube",Ds,.24,1.492,-.576,.094,.069,.094),i.put("tube",Be,.24,1.547,-.576,.109,.047,.109),i.put("tube",Be,0,1.314,.046,.086,.07,.086),i.put("blob",Ao,0,1.369,.046,.072,.089,.072),i.put("tube",Be,-.244,1.335,-.042,.022,.13,.022),i.put(new We(.069,.024,.191,10),Ao,-.244,1.403,.017,1,1,1,0,Math.PI/2),i.put("tube",xi,-.244,1.403,.115,.049,.008,.049,0,Math.PI/2),i.mesh(new oi({vertexColors:!0,roughness:.65}))}function mv(){const i=new le;i.setAttribute("position",new zt([0,0,0,0,-.259,0,.185,-.04,.056,.182,-.22,.056,.332,-.03,-.013,.33,-.141,-.013,.54,-.061,.027],3)),i.setIndex([0,1,2,2,1,3,2,3,4,4,3,5,4,5,6]),i.computeVertexNormals();const t=new xe(i,new oi({color:16728098,side:gn}));return t.position.set(-.142,1.929,-.436),t.castShadow=!0,t}function gv(){const i=new ke,t=new ke;t.userData.dynamic=!0,i.add(fv(),t);const e=pv(),n=mv();e.add(n),t.add(e);const r=[{post:Yi[2],cleat:Ne(-.557,.564,-.802)},{post:Yi[3],cleat:Ne(-.492,.595,.667)}].map(({post:l,cleat:u})=>{const h=new Ke;Yo(h,[[0,0,0],[0,-.117,.5],[0,0,1]],.017,Lr);const d=h.mesh();return d.position.set(Lc,.845,l),t.add(d),{line:d,cleat:u}}),s=new D,o=new ne,a=Ne(0,1,0);function c(l){const u=l*1.14,h=l*1.72;e.position.set(1.738+.016*Math.sin(u),.034*Math.sin(h)+.009*Math.sin(u),3.22+.016*Math.cos(u)),e.rotation.set(.022*Math.sin(h+.8),.065+.017*Math.cos(u*.64),.034*Math.cos(h+.35),"YXZ"),n.rotation.y=.12+.19*Math.sin(l*2.9),n.rotation.z=.07*Math.sin(l*3.4),e.updateMatrix();for(const{line:d,cleat:f}of r)s.copy(f).applyMatrix4(e.matrix),d.scale.z=d.position.distanceTo(s),d.quaternion.setFromRotationMatrix(o.lookAt(s,d.position,a))}return c(0),{root:i,update:c,boat:e}}function vv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new le;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(const u in s){const h=Hu(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);const g=Hu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Hu(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const o=new t(s),a=new Ze(o,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const _=u.getComponent(d,g);a.setComponent(d+h,g,_)}}else o.set(u.array,c);c+=u.count*e}return r!==void 0&&(a.gpuType=r),a}const ni="#fff3d4",kn="#de4534",ii="#ffbd37",Ic="#254064",ss="#844323",fl={farmer:{skin:"#ffb57d",hair:"#713d23",pants:"#386987",trim:kn},baker:{skin:"#ffcea2",hair:"#b95a28",pants:"#674838",trim:kn},sailor:{skin:"#e79965",hair:"#37222a",pants:Ic,trim:ni},postman:{skin:"#ffc292",hair:"#4d3023",pants:"#303c5c",trim:ii},gardener:{skin:"#ffbe94",hair:"#8f4026",pants:"#457461",trim:ni}};class os{parts=[];add(t,e,n=0,r=0,s=0){t.translate(n,r,s),t.deleteAttribute("uv");const o=new Wt(e),a=new Float32Array(t.attributes.position.count*3);for(let c=0;c<a.length;c+=3)o.toArray(a,c);t.setAttribute("color",new Ze(a,3)),this.parts.push(t)}oval(t,e,n,r,s,o,a,c=0,l=0,u=10){const h=new Ns(1,u,Math.ceil(u*.65));h.scale(s,o,a).rotateZ(c).rotateY(l),this.add(h,t,e,n,r)}profile(t,e,n=.91,r=0,s=0,o=16){const a=e.map(([c,l])=>new ot(c,l));this.add(new Go(a,o).scale(1,1,n),t,r,0,s)}line(t,e,n,r,s=!1){const o=new D(...n),a=new D(...r).sub(o),c=o.addScaledVector(a,.5),l=a.length(),u=s?new tl(e,l,2,8):new We(e,e,l,7);u.applyQuaternion(new Li().setFromUnitVectors(new D(0,1,0),a.normalize())),this.add(u,t,c.x,c.y,c.z)}finish(t,e,n,r){const s=vv(this.parts).translate(-e,-n,-r),o=new xe(s,t);return o.position.set(e,n,r),o.castShadow=o.receiveShadow=!0,o}}function _v(i,{role:t,hat:e}){const n=new Wt(e).multiplyScalar(.7);switch(t){case"farmer":i.profile(e,[[0,.844],[.255,.844],[.335,.827],[.35,.839],[.343,.856],[.265,.88],[.218,.885],[.193,.975],[.151,1.017],[.081,1.027],[0,1.027]],.95,0,0,22),i.profile(kn,[[.222,.879],[.221,.897],[.212,.93]],.95),i.profile(n,[[.35,.837],[.351,.846],[.346,.852]],.95,0,0,22),i.oval(kn,.193,.908,.098,.036,.028,.023);break;case"baker":i.profile(e,[[0,.824],[.217,.824],[.23,.84],[.222,.936],[0,.957]]),i.profile(n,[[.231,.84],[.231,.856]]);for(let r=0;r<7;r++){const s=2*Math.PI*r/7;i.oval(e,.15*Math.sin(s),.979+.012*Math.cos(s*2),.136*Math.cos(s),.116,.115,.109)}i.oval(e,0,1.009,0,.156,.109,.15);break;case"sailor":i.profile(e,[[0,.836],[.206,.836],[.25,.913],[.258,.948],[.235,.981],[.136,1.002],[0,1.008]]),i.profile(Ic,[[.219,.837],[.234,.884],[.232,.901]]),i.oval(ii,0,.871,.21,.027,.026,.008),i.oval(kn,0,1.017,0,.053,.047,.053);for(const r of[-1,1])i.line(Ic,.023,[0,.869,-.19],[r*.081,.719,-.258],!0);break;case"postman":i.oval("#392f32",0,.839,.141,.213,.022,.17,0,0,16),i.profile(e,[[0,.832],[.211,.832],[.239,.898],[.273,.946],[.256,.99],[.208,1.005],[0,1.017]]),i.profile(n,[[.218,.834],[.241,.9]]),i.profile(ii,[[.227,.849],[.23,.863]]),i.oval(ii,0,.934,.243,.041,.04,.016);break;case"gardener":i.profile(n,[[0,.823],[.222,.829],[.229,.867]]),i.oval(e,.026,.914,-.025,.276,.111,.253,-.16,0,16),i.oval(e,.059,1.019,-.034,.024,.027,.024);for(let r=0;r<5;r++){const s=2*Math.PI*r/5;i.oval(ni,-.144+.037*Math.sin(s),.92+.037*Math.cos(s),.175+.02*Math.sin(s),.023,.024,.021,0,0,7)}i.oval(ii,-.144,.92,.191,.025,.025,.02);break}}function xv(i,t,e){const{hair:n,skin:r}=fl[e];i.oval(n,0,.729,-.04,.252,.222,.21,0,0,16),i.oval(r,0,.701,.018,.247,.214,.215,0,0,18);for(const o of[-1,1])i.oval(r,o*.231,.677,.022,.044,.055,.043),i.oval(n,o*.207,.779,.075,.047,.101,.056,o*.24),i.oval("#ff876b",o*.146,.662,.186,.041,.022,.009,0,o*.58),t.oval("#271e23",o*.091,.708,.217,.019,.029,.012,0,o*.29),t.oval("#fffce9",o*.091-.004,.718,.227,.005,.006,.004,0,0,6),e==="gardener"&&(i.oval(n,o*.221,.616,-.056,.074,.1,.085,o*.28),i.oval(ii,o*.24,.552,-.056,.055,.029,.061),i.oval(n,o*.256,.509,-.061,.051,.057,.063,o*.48));const s=e==="baker"||e==="postman"?1:-1;i.oval(n,s*.106,.822,.157,.102,.044,.045,-s*.35),i.oval(n,-s*.092,.832,.161,.085,.034,.032,s*.28),i.oval("#f29268",0,.679,.23,.017,.013,.011);for(const o of[-1,1])i.line("#873831",.005,[0,.64,.225],[o*.024,.649,.224],!0)}function Mv(i,{role:t,coat:e}){const{trim:n,pants:r}=fl[t];if(i.oval(r,0,.228,0,.162,.08,.113),i.profile(e,[[0,.214],[.164,.214],[.184,.242],[.176,.364],[.164,.414],[.121,.484],[.073,.506],[0,.507]],.78),i.profile(n,[[.096,.46],[.144,.482],[.13,.512],[.098,.521]],.95),t==="farmer"||t==="gardener"){i.profile(r,[[.164,.207],[.19,.224],[.186,.297]],.805),i.add(new xn(.196,.118,.043),r,0,.336,.128);for(const s of[-1,1])i.line(r,.019,[s*.08,.39,.134],[s*.12,.469,.056],!0),i.oval(ii,s*.08,.383,.151,.015,.015,.008)}else if(t==="baker")i.profile(ni,[[.178,.205],[.197,.23],[.184,.312]],.814),i.oval(ni,0,.347,.122,.111,.116,.039),i.oval(kn,0,.448,.135,.026,.062,.025,-.32);else if(t==="postman")i.line(ss,.027,[-.143,.444,.087],[.005,.373,.151],!0),i.line(ss,.027,[.005,.373,.151],[.181,.277,.112],!0),i.line(ss,.027,[-.143,.444,-.079],[.005,.373,-.146],!0),i.line(ss,.027,[.005,.373,-.146],[.181,.277,-.136],!0),i.add(new xn(.104,.153,.213),ss,.172,.252,-.015),i.add(new xn(.117,.067,.223),"#b56534",.18,.297,-.015),i.oval(ii,.239,.267,-.015,.011,.021,.022);else{for(const s of[-1,1])i.line(ni,.021,[s*.12,.469,.079],[0,.393,.141],!0);i.oval(kn,0,.365,.148,.023,.061,.019,-.25),i.profile(ni,[[.186,.248],[.185,.27]],.79)}}function yv(i,t){if(i.profile("#b7682f",[[0,.18],[.105,.18],[.148,.306],[0,.306]],.78,0,.225,12),i.profile("#efab52",[[.145,.28],[.154,.292],[.152,.316],[.124,.316]],.78,0,.225,12),t)for(const e of[-1,0,1])i.oval(e?kn:ii,.079*e,.34,.254-.05*Math.abs(e),.059,.056,.059),i.oval("#71a538",.078*e+.018,.392,.257-.05*Math.abs(e),.031,.014,.017,.51);else for(let e=-2;e<=2;e++){const n=e*.041,r=.477-.02*Math.abs(e);i.line("#eaa32e",.01,[n,.297,.238],[1.35*n,r,.249]),i.oval("#ffcf48",1.38*n,r-.038,.25,.034,.08,.035,-e*.18);for(const s of[-1,1])i.oval("#ffe774",1.35*n+s*.013,r-.05,.275,.014,.035,.013,-s*.44-e*.18,0,6)}}function Sv(i,t){if(t==="baker"){i.oval("#d57c27",.273,.377,.179,.067,.218,.065,-.43,0,14);for(let e=0;e<3;e++)i.oval("#ffe3a2",.274+e*.025,.385+e*.056,.239-e*e*.004,.041,.012,.009,-.1)}else if(t==="sailor")for(let e=0;e<8;e++){const n=new si(.117,.037,6,5,Math.PI/4);n.rotateZ(e*Math.PI/4).rotateY(1.05),i.add(n,e%2?kn:ni,.296,.214,.067)}else if(t==="postman"){i.add(new xn(.182,.123,.018),ni,-.243,.364,.194);for(const e of[-1,1])i.line("#d69a58",.005,[-.243+e*.089,.422,.204],[-.243,.356,.204]);i.oval(kn,-.243,.356,.206,.021,.021,.007)}}function af(i){const{role:t,coat:e}=i,{skin:n,pants:r}=fl[t],s=t==="farmer"||t==="gardener",o=new ke;o.name=t;const a=new oi({vertexColors:!0,roughness:.88}),c=new os,l=new os,u=new os;xv(l,u,t),_v(l,i),Mv(c,i),s&&yv(c,t==="gardener");const h=c.finish(a,0,.35,0),d=l.finish(a,0,.702,0),f=u.finish(a,0,.708,0);f.position.y-=d.position.y,d.position.y-=h.position.y,o.add(h),h.add(d),d.add(f);const g=[-1,1].map(p=>{const x=new os;x.line(r,.064,[p*.077,.105,0],[p*.077,.204,0],!0),x.oval("#563128",p*.077,.058,.024,.077,.058,.109);const M=x.finish(a,p*.077,.21,0);o.add(M);const v=new os,S=s||p===(t==="postman"?-1:1),w=[p*.155,.426,0],T=s?[p*.165,.302,.198]:S?[p*.247,.319,t==="sailor"?.079:t==="baker"?.225:.17]:t==="postman"?[.258,.248,.097]:[p*.21,.226,.023];v.line(e,.064,w,[T[0],T[1]+.035,T[2]*.74],!0),S&&!s&&Sv(v,t),v.oval(n,...T,.056,.057,.058);const R=v.finish(a,...w);return R.position.y-=h.position.y,h.add(R),{leg:M,arm:R,loaded:S,s:p}}),_=Math.random()*2*Math.PI;function m(p,x){const M=p+_,v=9.2*p+_,S=x*Math.sin(v),w=x*Math.cos(v),T=Math.sin(M*2.7);h.position.y=.35+.004*T+.014*w*w,h.rotation.z=.012*Math.sin(1.6*M)+.038*S,h.rotation.y=.095*S,d.rotation.x=-.208+.025*Math.sin(M*2.2)+.018*w,d.rotation.y=.19*Math.sin(M*1.1)-.081*S,d.rotation.z=.043*Math.cos(M*1.47)-.022*S,f.scale.y=Math.min(1,.08+14*Math.abs(M%4.1-2));for(const{leg:R,arm:b,loaded:y,s:P}of g){R.rotation.x=-.52*P*S;const U=Math.sin(R.rotation.x),z=Math.cos(R.rotation.x),q=.152*z+.024*U+Math.hypot(.058*z,.109*U);R.position.y=q+.038*Math.max(0,P*w),b.rotation.x=(y?.035:.49)*P*S+.022*T}}return m(0,0),{root:o,animate:m}}function Mo(i){return[Oe.x+Math.sin(Oe.rot)*i,Oe.z+Math.cos(Oe.rot)*i]}const bv={field:[[[-6.57,.35],[-5.48,.01],[-4.01,-.44]],[[-4.39,3.54],[-3.61,3.63],[-2.8,3.44],[-1.63,3.04]],[[-1.11,.22],[-.96,1.31],[-.88,2.1],[-.52,2.78]]],mill:[[[-3.52,-.65],[-2.78,-.9],[-1.91,-.69],[-1.35,-.38]],[[-.57,-.56],[.28,-.7],[.81,-.96],[1.35,-1.47]]],bakery:[[[1.63,-.44],[1.78,.44],[1.87,1.23],[2.94,1.43]],[[1.71,3.82],[2.6,3.39],[3.58,3.27],[4.12,2.81]],[[-.18,1.88],[.67,1.94],[1.34,1.64]]],dock:[[Mo(.69),Mo(2.42),Mo(3.77)],[[-.16,3.12],[.34,3.96],[.41,4.81],Mo(.18)]]},Ev=Object.fromEntries(Object.entries(bv).map(([i,t])=>[i,t.map(e=>new Ho(e.map(([n,r])=>new ot(n,r))))]));function Er(i,t){return(i-Oe.x)*Math.sin(Oe.rot)+(t-Oe.z)*Math.cos(Oe.rot)>-.18&&Math.abs((i-Oe.x)*Math.cos(Oe.rot)-(t-Oe.z)*Math.sin(Oe.rot))<.75?Oe.y:ee(i,t)+.012}function wv(i){i.removeFromParent();const t=new Set;i.traverse(e=>{e instanceof xe&&(e.geometry.dispose(),t.add(e.material))}),t.forEach(e=>e.dispose())}function Tv(i,t,e,n,r){const{root:s,animate:o}=af(i),a=new ot,c=new ot,l=n%3?1:-1;t.getPointAt(e,a);const u=new el(.33,24).rotateX(-Math.PI*.5),h=new xe(u,new Je({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){gl_FragColor=vec4(.155,.058,.013,.48*(1.-smoothstep(.0,.51,length(vUv-.5))));}"})),d=Ne(a.x,Er(a.x,a.y),a.y),f=new ke;return f.add(h,s),f.position.copy(d),s.rotation.y=(n%2?1:-1)*.52,{data:i,wrapper:f,root:s,animate:o,curve:t,progress:e,direction:l,dist:t.getLength(),walk:0,turn:0,timer:r?2.45:n%3===0?.1:1+n*.24,walking:!1,curr:a,next:c,age:r?0:100,scale:1,look:n%2===0?.57:-.32,speed:.37+.116*Math.random(),shadow:h,screen:Ne(0,0,0)}}function Av(i,t){const e=new Map;let n="",r=1,s="",o=!1;const a=new xe(new sl(.391,.43,48).rotateX(-Math.PI/2),new bs({color:16777167,transparent:!0,side:gn,depthTest:!1,opacity:.95}));a.renderOrder=10,i.add(a);function c(h,d=""){const f=new Map(h.map(g=>[g.id,g]));for(const[g,_]of e)JSON.stringify(f.get(g))!==JSON.stringify(_.data)&&(wv(_.wrapper),e.delete(g));for(const[g,_]of h.entries()){if(e.has(_.id))continue;const m=Ev[_.area],p=h.slice(0,g).filter(S=>S.area===_.area).length;let x=m[p%m.length],M=[.3,.32,.53,.44,.73,.85,.66,.42,.699,.54][g]??.36;if(_.id===d||p>=m.length){let S=-1;for(const w of m)for(let T=0;T<11;T++){const R=.03+.094*T,b=w.getPointAt(R);let y=1/0;for(const P of e.values())y=Math.min(y,P.curr.distanceTo(b));y>S&&(S=y,x=w,M=R)}}const v=Tv(_,x,M,g,_.id===d);e.set(_.id,v),i.add(v.wrapper)}}function l(h,d){r=innerHeight*t.zoom/(t.top-t.bottom),a.visible=!1;for(const f of e.values()){const{wrapper:g,root:_,curve:m,curr:p,next:x,data:M}=f,v=M.id===n||M.id===s;f.age+=d;let S=!1;if(!v&&(f.timer-=d,f.timer<=0&&(f.walking=!f.walking,f.timer=f.walking?1.9+Math.random()*3.8:1.55+Math.random()*3.3,f.walking||(f.look=(Math.random()-.5)*1.62)),f.walking)){const y=To(f.progress+f.speed*f.direction*d/f.dist);m.getPointAt(y,x),Array.from(e.values()).some(U=>U!==f&&U.curr.distanceToSquared(x)<.67**2&&U.curr.distanceToSquared(x)<U.curr.distanceToSquared(p))||y===0||y===1?(f.direction*=-1,f.walking=!1,f.timer=.8+Math.random()*2):(f.turn=Math.atan2(x.x-p.x,x.y-p.y),f.progress=y,p.copy(x),S=!0)}const w=v?Math.atan2(t.position.x,t.position.z):S?f.turn:f.look;_.rotation.y+=Math.atan2(Math.sin(w-_.rotation.y),Math.cos(w-_.rotation.y))*(1-Math.exp(-7*d)),f.walk=Cn.damp(f.walk,+S,11,d),f.animate(h,f.walk);const T=p.x,R=p.y;g.position.set(T,Er(T,R),R),f.shadow.rotation.z=Math.atan((Er(T+.06,R)-Er(T-.06,R))/.12),f.shadow.rotation.x=-Math.atan((Er(T,R+.06)-Er(T,R-.06))/.12),f.shadow.position.y=.024;const b=1-en(.03,.46,f.age);_.position.y=b*.84+.085*Math.sin(Math.PI*en(.46,.79,f.age)),f.scale=Cn.damp(f.scale,v?1.16:1,12,d),_.scale.setScalar(f.scale*(1-.18*b)),!o&&(v||!n&&f.age<1.6)&&(a.visible=!0,a.position.copy(g.position),a.position.y+=.031,a.scale.setScalar(v?1+.055*Math.sin(h*5):1+en(.45,1.6,f.age)),a.material.opacity=v?.96:1-en(.65,1.6,f.age)),f.screen.copy(g.position).add(i.position),f.screen.y+=.56*f.scale+_.position.y,f.screen.project(t),f.screen.x=(f.screen.x+1)*innerWidth/2,f.screen.y=(1-f.screen.y)*innerHeight/2}}function u(h,d,f=!1){let g=1,_;const m=Math.max(r*.46,f?23:16);for(const p of e.values()){const x=m*(p.data.id===n?1.17:1),M=((p.screen.x-h)/x)**2+((p.screen.y-d)/Math.max(x,r*.68))**2;M<g&&(g=M,_=p)}return _?.data}return{sync:c,update:l,hit:u,hide(h){o=h},focus(h=""){n=h},select(h=""){s=h},anchor(h){const d=e.get(h);return d?{x:d.screen.x,y:d.screen.y-r*.69-11,unit:r}:null}}}function Rv(i,t){const e=new Qc(1,1,Ri),n=new Ci(1,1,{depthTexture:e,samples:4,colorSpace:tn}),r=new jc,s=new Fs(-1,1,1,-1,0,2),o=new ot,a={value:1},c=new Je({uniforms:{image:{value:n.texture},zbuffer:{value:e},size:{value:o},unit:a,...de},vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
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
    `,depthWrite:!1,depthTest:!1}),l=new xe(new qr(2,2),c);return l.frustumCulled=!1,r.add(l),u=>{i.getDrawingBufferSize(o),n.setSize(o.x,o.y),a.value=o.y*t.zoom/(t.top-t.bottom),i.setRenderTarget(n),i.render(u,t),i.setRenderTarget(null),i.render(r,s)}}function Cv(){const i=Wn(1367),t=new le,e=[];for(let s=0;s<1800;s++)e.push(i()*36-18,i()*16,i()*39-20);t.setAttribute("position",new zt(e,3));const n=new Je({transparent:!0,depthWrite:!1,uniforms:{...de},vertexShader:`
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
    }`,fragmentShader:`
    uniform float snow;varying float alpha;
    void main(){gl_FragColor=vec4(1.,1.,1.,(1.-smoothstep(.2,.51,length(gl_PointCoord-.5)))*snow*alpha);}`}),r=new wh(t,n);return r.frustumCulled=!1,r}function Pv(i){const t=Wn(708),e=new Ke,n=[];for(const[a,c]of i.entries())for(let l=0;l<10;l++){const u=e.p.length/3,h=.38*t(),d=.162+r(l);e.put("blob","#fff9ec",c.x+Math.sin(l)*h,c.y,c.z+.1*Math.cos(l),d,d*.95,d,t()*6,.33);for(let f=u;f<e.p.length/3;f++)n.push(l/10+a*.283)}function r(a){return a%2?.052*t():.01*t()}const s=new Je({transparent:!0,depthWrite:!1,uniforms:{...de},vertexShader:`
    attribute float phase;uniform float time;
    varying float alpha;
    void main(){
      float t=fract(time*.177+phase);
      vec3 p=position;
      p.x+=1.02*t*t+.123*t*sin(.74*time+phase*9.);
      p.y+=1.97*t-.095;
      alpha=(1.-smoothstep(.06,1.,t))*.68*smoothstep(0.,.144,t);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(1.,.972,.92,alpha);}"}),o=e.mesh(s);return o.castShadow=!1,o.geometry.setAttribute("phase",new zt(n,1)),o}function Lv(){const i=Wn(511),t=[];for(let r=0;r<350;r++){const s=i()*37-18.5,o=i()*39-20;bi(s,o)>1.18&&t.push(s,i(),o)}const e=new le;e.setAttribute("position",new zt(t,3));const n=new Je({uniforms:{...de},transparent:!0,depthWrite:!1,vertexShader:`
    varying float amount; uniform float time;
    void main(){
      amount=pow(.5+.5*sin(time*(1.72+position.y*1.41)+position.x*5.),7.);
      gl_PointSize=amount*(9.+position.y*14.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x+.08*sin(time),.088,position.z,1.);
    }`,fragmentShader:`
    varying float amount;
    void main(){
      vec2 p=abs(gl_PointCoord-.5)*2.;
      float star=1.-smoothstep(.65,1.,sqrt(p.x)+sqrt(p.y));
      gl_FragColor=vec4(1.,1.,1.,amount*(star+.31*exp(-4.*length(p))));
    }`});return new wh(e,n)}function Dv(){const i=new ke,t=new Ke;t.put("blob","#fffbee",0,0,.013,.105,.094,.245),t.put("blob","#ffffff",0,.067,.166,.099,.098,.101),t.put("cone","#f19b1c",0,.058,.282,.043,.15,.046,0,Math.PI/2),t.put("detail","#fffbee",0,.021,-.231,.124,.05,.16);for(const n of[-1,1])t.put("detail","#3b2920",n*.074,.099,.208,.016,.018,.018);i.add(t.mesh());const e=[-1,1].map(n=>{const r=new Ke;r.put("detail","#fffbee",n*.202,.068,.011,.26,.049,.142,0,0,n*.287),r.put("detail","#ffffff",n*.532,.11,-.04,.214,.034,.099,.33*n,0,-n*.144),r.put("detail","#636677",n*.709,.068,-.124,.092,.019,.045,.58*n,0,-n*.21);const s=r.mesh();return i.add(s),s});return{g:i,wings:e}}function Iv(){const i=Wn(319),t=[];for(let o=0;o<3450;o++){const a=i()*40-20,c=i()*44-22,l=i()*16;t.push(a,l,c,0,a,l,c,1)}const e=new sd(new Float32Array(t),4),n=new le;n.setAttribute("position",new Do(e,3,0)),n.setAttribute("tip",new Do(e,1,3));const r=new Je({transparent:!0,depthWrite:!1,uniforms:{...de},vertexShader:`attribute float tip; uniform float time,storm; varying float opacity;
 void main(){
 vec3 p=position;
 p.y=mod(p.y-time*(6.+fract(p.x)*3.),16.);
 p.x-=p.y*(.14+.14*storm);
 p+=tip*vec3(-.04-.08*storm,.24+.19*storm,0.);
 opacity=(1.-tip*.95)*smoothstep(0.,.5,p.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,fragmentShader:`uniform float rain; varying float opacity;
 void main(){gl_FragColor=vec4(.8,.92,1.,rain*opacity*.83);}`}),s=new dd(n,r);return s.frustumCulled=!1,s}function Uv(i){const t=Cv(),e=Iv(),n=Lv();i.add(t,n,e);const r=Array.from({length:3},()=>Dv());return r.forEach(({g:s},o)=>{i.add(s),s.scale.setScalar(.81-.138*o)}),function(o){e.visible=de.rain.value>.005,n.visible=de.overcast.value<.32,t.visible=de.snow.value>.005,r.forEach(({g:a,wings:c},l)=>{const u=o*.072+l*.18+(l===2?.35:3.26),h=10.72*Math.cos(u),d=9.83*Math.sin(u);a.position.set(h,1.62+.266*Math.cos(u*4)+l*.35,d),a.rotation.y=-u,a.rotation.z=.14*Math.sin(o*.57+l)-.138,c[0].rotation.z=-(c[1].rotation.z=.21+.29*Math.sin(o*4.17+l)*(.5+.5*Math.sin(o*.9+l)))})}}const te="#ffc14c",pe="#fff0c9",hn="#462731",Pe="#98502f",ce="#da3421",wi="#fffcf1",_e="#29465e",Vr="#19928a",Tn="#edfaff",Uc=(i,t,e=16)=>new We(i,t,1,e),dl=new Ns(1,24,10,0,ie,0,Math.PI/2),Nv=new si(1,.052,6,36),Hn=Math.PI/2;class Hi extends Ke{box(t,e,n,r,s,o,a,c=0,l=0,u=0){this.put("bevel",t,e,n,r,s,o,a,c,l,u,.12)}ball(t,e,n,r,s,o=s,a=s){this.put("blob",t,e,n,r,s,o,a,0,0,0,.24)}cyl(t,e,n,r,s,o,a=s,c=16){this.put(Uc(a,s,c),t,e,n,r,1,o,1,0,0,0,.21)}ring(t,e,n,r,s,o=Hn,a=0){this.put(Nv,t,e,n,r,s,s,s,a,o)}finial(t,e=0,n=0){this.cyl(te,e,t+.31,n,.07,.63,.009),this.ball(te,e,t+.14,n,.125),this.ball(te,e,t+.36,n,.07)}window(t,e,n,r,s,o=hn){this.box(o,t,e,n,r+.14,s+.14,.105),this.box(_e,t,e,n+.04,r,s,.074),this.box("#ffc568",t,e+.018,n+.075,r*.89,s*.88,.04),this.box(o,t,e,n+.105,.041,s,.045),this.box(o,t,e,n+.108,r,.045,.045),this.box(pe,t,e-s/2-.055,n+.08,r+.23,.07,.2)}arch(t,e,n,r,s,o){this.box(o,t,e+s*.5,n,r,s,.1),this.put("tube",o,t,e+s,n,r*.5,.101,r*.5,0,Hn)}}function Fv(i,t,e,n){if(t===3){i.cyl(Pe,0,.25*e,0,.075*e,.56*e);for(let o=0;o<4;o++){const a=(.37+o*.16)*e,c=(.295-.044*o)*e;i.cyl(o%2?"#165557":"#287263",0,a,0,c,.39*e,.022,10),i.cyl(Tn,0,a+.045*e,0,.91*c,.38*e,.01,10)}return}if(t===2||t===4){const o=t===4?.76:1;for(let a=0;a<11;a++){const c=a/11;i.cyl(a%2?"#854427":"#ad6437",-.17*e*Math.sin(c*3),e*(c*.72+.019),0,e*(.064-.025*c),e*.107,e*(.05-.02*c),9)}for(let a=0;a<11;a++){const c=ie*a/11,l=a%2?.13:.27,u=.74,h=t===4?["#409447","#197363","#68a544"]:["#61bc35","#2d9e45","#95c923"];for(let d=0;d<4;d++){const f=(d+.5)/4,g=f*.46*e*o;i.put("detail",h[a%3],Math.sin(c)*g,e*(u+.16*Math.sin(f*2.7)-f*f*l),Math.cos(c)*g,.082*e*(1-f*.58),.032*e,.122*e*o,c,-(.86*Math.cos(f*2.7)-f*l*4),0,.15)}}for(let a=0;a<3;a++)i.ball("#6e381e",Math.sin(a*2.1)*e*.073,.69*e,Math.cos(a*2.1)*e*.073,.065*e);return}const s=t===1?["#f880aa","#ffbbcc","#ff94ba","#ffd1dc"]:["#513087","#7261d4","#a480eb","#695cd0"];i.beam([0,0,0],[-.08*e,.49*e,.014*e],e*.127,hn,!0);for(let o=0;o<8;o++){const a=o*2.4,c=(.197+n()*.083)*e,l=o>4?.11:.249,u=Math.cos(a)*e*l,h=Math.sin(a)*e*l,d=e*(o>4?.82:.61)+.14*n();i.beam([-.047*e,.3*e,0],[u,d,h],e*.067,Pe,!0),i.ball(s[o%4],u,d,h,c,c*.81,c);for(let f=0;f<4;f++)i.put("rock",s[(o+f)%4],u+Math.sin(f*1.6)*c*.78,d+n()*.12,h+Math.cos(f*1.6)*c*.78,c*.59,c*.62,c*.61,a,0,0,.31)}}function Ov(i,t,e,n,r){for(let s of[-1,1])for(let o=-10;o<=10;o++){const a=o*e/21,c=.17*(o/10)**4;for(let l=0;l<4;l++){const u=(l+.5)/4,h=r*(1-u)**1.62;i.box(l%2?"#264359":"#304c66",a,t+h+c*u,s*u*n/2,e/20,.127,n*.173,0,s*Math.atan((r*3.24*(1-u)**.62-c*2)/n))}i.ball(o%3===0?te:"#53748c",a,t+c,s*n*.495,e/42,.049,.062)}i.box(ce,0,t-.11,0,e*.918,.16,n*.88),i.box(te,0,t-.035,0,e*.93,.046,n*.9),i.box("#273842",0,t+r+.025,0,e+.12,.14,.18);for(const s of[-1,1])i.ball(te,s*e/2,t+r+.09,0,.087)}function Bv(i,t,e,n){for(let r=0;r<4;r++){const s=r*Hn,o=(a,c)=>{const l=c/5,u=a/8,h=e*.5*(1-.79*l);return[h*(u*Math.cos(s)+Math.sin(s)),t+n*l**1.67+.157*(1-l)*u**4,h*(Math.cos(s)-u*Math.sin(s))]};for(let a=-8;a<8;a++){for(let c=0;c<5;c++){const l=o(a,c),u=o(a+1,c),h=o(a,c+1),d=o(a+1,c+1);lf(i,[...l,...u,...h,...h,...u,...d],c%2?"#294559":"#32536b"),i.beam(l,h,a===-8?.066:.032,a===-8?te:"#53718b",!0)}i.beam(o(a,0),o(a+1,0),.079,_e),i.ball(a%4===0?te:"#52718b",...o(a,0),.041)}i.ball(te,...o(-8,0),.086)}i.box(ce,0,t-.079,0,e*.75,.142,e*.75),i.box(te,0,t-.022,0,e*.777,.049,e*.777)}function zv(i){i.box("#9b8985",0,.015,0,2.38,.36,2.33);for(let t=0;t<5;t++){const e=.18+.783*t,n=1.86-t*.195;i.box(pe,0,e+.28,0,n,.61,n),i.box(ce,0,e+.12,0,n+.12,.17,n+.12);for(const r of[-1,1]){for(const s of[-1,1])i.cyl(ce,r*n/2,e+.28,s*n/2,.078,.66);for(let s=-2;s<=2;s++)i.box(hn,r*n/2,e+.368,s*n*.152,.068,.296,n*.11),i.box(s===0?te:hn,s*n*.152,e+.368,r*n/2,n*.11,.296,.091)}Bv(i,e+.62,n+.942,t===4?.594:.394);for(const r of[-1,1]){i.box(ce,0,e+.23,r*n*.555,n+.313,.049,.043);for(let s=-4;s<=4;s++)i.box(ce,s*n*.124,e+.176,r*n*.555,.042,.193,.054)}}i.finial(4.48),i.arch(0,.141,.976,.486,.312,hn);for(let t=0;t<3;t++)i.box("#bfaa98",0,.135-t*.055,1.16+t*.147,1.02,.16,.28)}function cf(i,t,e,n){i.ball("#ff4628",t,e,n,.144,.208,.146),i.cyl(hn,t,e+.185,n,.096,.065),i.cyl(te,t,e-.18,n,.09,.04),i.cyl("#ffbc44",t,e-.27,n,.019,.19)}function kv(i){for(const t of[-1,1])i.cyl(ce,t*1.09,1.06,0,.147,2.27,.101),i.cyl(_e,t*1.09,.22,0,.17,.56,.165),i.cyl(te,t*1.09,.49,0,.17,.076),cf(i,t*.804,1.28,0);i.box(ce,0,1.65,0,2.97,.153,.136),i.box(ce,0,2.054,0,3.38,.226,.255),i.box(hn,0,2.23,0,3.56,.168,.34),i.box(te,0,1.885,.163,.36,.49,.077),i.box(_e,0,1.885,.21,.286,.41,.026);for(let t of[-1,1])i.box(hn,t*1.733,2.287,0,.47,.165,.343,0,0,t*.257)}function Hv(i){i.box(Pe,0,.18,0,3.28,.45,2.07),i.box(pe,0,.96,0,2.84,1.47,1.75);for(let t=-4;t<=4;t++)i.box(hn,t*.347,.97,.88,.066,1.42,.079);for(let t=-1;t<=1;t++)i.box(hn,0,.98+t*.54,.89,2.89,.054,.072);Ov(i,1.86,3.55,2.56,.67);for(let t=-3;t<=3;t++)i.box(t%2?"#38697b":"#315269",t*.282,1.416,1.07,.27,.54,.04);for(let t of[-1,1])i.box(ce,t*1.37,.924,1.02,.127,1.68,.125),cf(i,t*1.19,1.368,1.242);i.box(Pe,0,.27,1.167,1.27,.185,.39)}function Vv(i){for(let t=0;t<5;t++){const e=.983-.095*t,n=.332+.66*t;i.cyl(t%2?"#e34229":wi,0,n,0,e,.69,e-.095,24),t%2===0&&i.window(0,n,e-.045,.229,.323,_e)}for(const[t,e,n]of[[.08,1.05,_e],[3.32,.82,ce],[3.415,.877,_e],[4.12,.672,_e]])i.cyl(n,0,t,0,e,.134,e,24);i.cyl("#ffde72",0,3.788,0,.486,.72);for(let t=0;t<12;t++){const e=ie*t/12,n=Math.sin(e),r=Math.cos(e);i.cyl(_e,n*.498,3.78,r*.498,.03,.69),i.cyl(_e,n*.834,3.633,r*.834,.021,.378)}i.ring(_e,0,3.819,0,.837),i.cyl("#ec3824",0,4.36,0,.747,.458,.133,24),i.finial(4.55),i.arch(0,.089,.959,.485,.662,Pe)}function Vu(i,t,e,n=!1){i.box(Pe,0,.139,0,3.15,.369,2.09),i.box(e,0,.926,0,2.833,1.356,1.786);for(let r of[-1,1]){for(let s=0;s<11;s++){const o=(s-5)*.318;i.box(s%2?t:Dn(t,.9),o,2.086,r*.643,.355,.182,1.606,0,r*.608),i.box(pe,o,1.627,r*1.278,.337,.147,.175)}i.box(Pe,r*1.342,1,.889,.125,1.64,.155),i.window(r*.882,.968,.916,.506,.546,pe);for(let s=0;s<7;s++)i.box(e,r*1.354,1.647+s*.118,0,.143,.137,1.86-s*.258)}for(let r=-1;r<=1;r+=2){for(let s=1;s<=4;s++)i.box(Dn(t,.81),0,1.593+s*.19,r*(1.281-s*.269),3.493,.047,.067,0,r*.607);for(let s=-1;s<=1;s++)i.box(pe,r*.89+s*.167,1.452,1.011,.036,.235,.026)}if(i.box(pe,0,2.586,0,3.58,.17,.163),i.box(Pe,0,.842,.907,.638,1.184,.175),i.ball(te,.207,.852,1,.064),n){i.box(Pe,0,.486,1.136,2.409,.61,.536);for(let r=-4;r<=4;r++){i.box(r%2?pe:ce,r*.3,1.499,1.193,.3,.091,.755,0,.201),i.box(r%2?pe:ce,r*.3,1.339,1.535,.298,.205,.088);for(let s=0;s<2;s++)i.ball([ce,te,"#a5cf3b"][Math.abs(r)%3],r*.236,.865,1.008+s*.204,.112)}}}function Gu(i,t){i.cyl(Pe,0,.629,0,.048,1.52);for(let e=0;e<10;e++)i.put(new We(.026,.858,.398,2,1,!1,e*ie/10,ie/10),e%2?wi:t,0,1.405,0,1,1,1),i.ball(e%2?wi:t,Math.sin((e+.5)*ie/10)*.806,1.216,Math.cos((e+.5)*ie/10)*.806,.144,.104,.144);i.ball(te,0,1.652,0,.077);for(let e of[-1,1])i.box(wi,e*.457,.128,.436,.49,.101,.932),i.box(t,e*.457,.19,.436,.37,.056,.834),i.box(t,e*.457,.353,-.084,.416,.081,.603,0,.98)}function Wu(i,t){i.box("#625458",0,.026,0,3.126,.5,2.185);for(let e=0;e<16;e++){const n=Math.min(3.038,3.02-(e-8)*.363);i.box(e%2?"#9b4628":"#b36236",0,.314+e*.193,0,n,.192,2.114)}for(let e of[-1,1]){const n=e*.79;i.box(t,e*.885,2.376,0,2.76,.247,2.852,0,0,-n),i.box(Tn,e*.87,2.57,0,2.645,.193,2.931,0,0,-n);for(let r=0;r<11;r++)i.ball(Tn,e*1.737,1.658,(r-5)*.251,.182,.128,.203),i.ball(Tn,e*r*.168,3.409-r*.171,1.406,.147,.154,.143);i.window(e*.885,.963,1.064,.552,.602,pe)}i.box(Pe,0,.802,1.105,.671,1.26,.105),i.arch(0,.438,1.153,.404,.521,hn),i.window(0,2.346,1.081,.621,.619,ce),i.box(Pe,0,1.874,1.27,2.085,.106,.54),i.box(ce,0,2.235,1.529,2.048,.086,.093);for(let e=-5;e<=5;e++)i.box(Pe,e*.195,2.053,1.517,.06,.33,.054);i.box("#9b4a3c",.972,2.915,-.49,.409,1.394,.435),i.box(Tn,.972,3.63,-.49,.502,.123,.515),i.box(hn,.972,3.703,-.49,.321,.025,.278)}function Gv(i){i.ball(wi,0,.363,0,.447),i.ball(wi,0,.934,0,.337),i.cyl(ce,0,.666,0,.32,.151),i.box(ce,.168,.543,.333,.161,.378,.081),i.cyl(_e,0,1.218,0,.401,.076),i.cyl(_e,0,1.372,0,.245,.31),i.cyl(ce,0,1.29,0,.25,.074);for(const t of[-1,1])i.ball(hn,t*.124,1,.294,.037),i.beam([t*.334,.512,0],[t*.736,.771,0],.06,Pe,!0);i.put("cone","#f77623",0,.933,.404,.078,.297,.073,0,Hn)}function lf(i,t,e){const n=new le;n.setAttribute("position",new zt(t,3)),n.computeVertexNormals(),i.add(n,new ne,e)}function Wv(i,t,e){const n=Wn(Math.round(100*e)),r=13,s=Array.from({length:r},(a,c)=>({a:c*ie/r,w:t*(.88+.264*n()),snow:.538+.232*n()}));function o(a,c){const l=s[a%r],u=[-.24,.211,.427,l.snow,.867,1][c],h=(1-u)*l.w*(a%r%2?.83:1);return[h*Math.sin(l.a)+t*u*.157,e*u,h*Math.cos(l.a)+t*u*.071]}for(let a=0;a<r;a++)for(let c=0;c<5;c++){const l=o(a,c),u=o(a+1,c),h=o(a,c+1),d=o(a+1,c+1);lf(i,[...l,...u,...h,...h,...u,...d],Dn(["#575976","#78799a","#8493ad","#eaf5fe","#ffffff"][c],.93+.126*n()))}}function Nc(i,t,e,n,r){i.cyl(pe,t,e,0,n,.222,n,24),i.cyl(te,t,e+.14,0,n*1.023,.074,n*1.023,24),i.put(dl,r,t,e+.165,0,n,n*1.16,n);for(let s=0;s<16;s++){const o=s*ie/16;i.put("blob",Dn(r,s%2?1.13:.9),t+n*.62*Math.sin(o),e+.165+n*.65,.62*n*Math.cos(o),n*.122,n*.679,n*.224,o,-.74)}i.finial(e+n*1.14,t)}function Xv(i){i.box("#edaa5b",0,1.056,0,3.51,2.294,2.407),i.box(pe,0,2.118,0,3.669,.226,2.531),i.box(Vr,0,1.94,0,3.54,.088,2.478),i.box(pe,0,1.208,1.24,1.253,2.498,.276),i.arch(0,.063,1.408,.935,1.279,_e),i.arch(0,.053,1.455,.708,1.162,Vr);for(const t of[-1,1]){i.arch(t*1.125,.651,1.227,.516,.574,pe),i.arch(t*1.125,.711,1.287,.373,.47,_e);for(let e=-1;e<=1;e++)i.box("#af643c",t*1.741,1.032,e*.711,.102,.918,.335);i.cyl(pe,t*1.614,1.101,1.136,.129,2.41),i.ball(te,t*1.614,2.344,1.136,.159),Nc(i,t*1.404,2.295,.452,"#eb7033")}Nc(i,0,2.354,1.099,"#10ada9")}function qv(i){i.cyl("#db8843",0,1.577,0,.79,3.224,.526,10);for(let t=0;t<3;t++){const e=.234+t*1.465,n=.976-t*.091;i.cyl(pe,0,e,0,n,.208),i.cyl(Vr,0,e+.142,0,n,.119),i.cyl(te,0,e+.233,0,n*.98,.077);for(let r=0;r<10;r++){const s=ie*r/10;i.box(pe,Math.sin(s)*n*.918,e+.379,Math.cos(s)*n*.918,.125,.246,.115,s)}}i.cyl(pe,0,3.807,0,.476,.871);for(let t=0;t<3;t++)i.arch(0,.558+t*1.472,.745-t*.123,.247,.551,_e);Nc(i,0,4.145,.61,Vr)}function Yv(i){i.box("#cd7747",0,.832,0,2.96,1.789,1.82),i.box("#f9c471",0,1.726,0,3.167,.25,2.015);for(let t=-4;t<=4;t++){i.box("#fcbe69",t*.336,1.946,.92,.175,.34,.19);const e=t%2?"#c73c59":"#ffa82b";i.box(e,t*.361,1.527,1.153,.362,.12,1.135,0,.29),i.box(e,t*.361,1.259,1.679,.361,.237,.073)}for(let t=-2;t<=2;t++)i.cyl(Pe,t*.51,.259,1.202,.239,.543,.245),i.cyl(te,t*.51,.506,1.202,.25,.052),i.ball(["#db3729","#ffb900","#aa3763","#e65414","#9bbc43"][t+2],t*.51,.528,1.202,.218,.204,.221);for(let t of[-1,1])i.cyl(Pe,t*1.525,.683,1.61,.053,1.454)}function $v(i){i.cyl("#5957a5",0,1.184,0,1.492,2.486,1.312,20);for(const r of[.164,1.99,2.344])i.cyl("#372e68",0,r,0,1.583,.208,1.584,24),i.cyl(te,0,r+.112,0,1.57,.048,1.57,24);for(let r=0;r<12;r++){const s=ie*r/12,o=Math.sin(s),a=Math.cos(s);i.box("#352a66",o*1.42,1.15,a*1.42,.393,1.069,.133,s),i.box("#ffcb6a",o*1.48,1.15,a*1.48,.272,.879,.085,s),i.box(Pe,o*1.53,1.15,a*1.53,.042,.882,.042,s)}i.put(dl,"#41529b",0,2.46,0,1.507,1.511,1.507);for(let r=0;r<12;r++){const s=r*ie/12;for(let o=0;o<7;o++){const a=c=>[Math.sin(s)*1.51*Math.cos(c*Hn/7),2.46+1.516*Math.sin(c*Hn/7),Math.cos(s)*1.51*Math.cos(c*Hn/7)];i.beam(a(o),a(o+1),.044,te,!0)}}i.finial(3.958),i.arch(0,.126,1.529,.837,.948,te),i.arch(0,.125,1.586,.666,.862,"#3f2a59");const t=1.003,e=-.89,n=(r,s,o,a)=>{i.put("tube",a,r*Math.sin(t)*Math.sin(e),2.61+r*Math.cos(t),r*Math.sin(t)*Math.cos(e),s,o,s,e,t)};n(1.893,.361,1.502,"#242152"),n(1.486,.421,.38,"#cf752f"),n(2.514,.452,.377,te),n(2.713,.395,.036,_e),n(2.751,.322,.042,"#52dbea")}function Zv(i){i.cyl("#e3ab86",0,.88,0,1.16,1.937,1.032);for(let t=-1;t<=1;t++)i.window(t*.898,.931,t?.675:1.116,.429,.579,"#673755");i.arch(0,0,1.164,.647,.979,"#604074");for(let t=0;t<6;t++){const e=1.597-t*.244;i.cyl(t%2?"#423178":"#5f48a3",t*t*.018,1.92+t*.355,0,e,.539,e*.58,16),i.cyl(t===0?te:"#9872c8",t*t*.018,1.679+t*.355,0,e,.069,e,16)}i.finial(3.941,.513)}function jv(i,t,e,n,r,s){i.cyl(pe,t,e+.569*r,n,.385*r,1.23*r,.229*r),i.put(dl,s,t,e+r,n,r,.972*r,r),i.cyl("#ffd8aa",t,e+r,n,.942*r,.129*r);for(let o=0;o<7;o++){const a=ie*o/7;i.ball(pe,t+.825*r*Math.sin(a),e+r*1.523,n+.825*r*Math.cos(a),.141*r)}i.ball(pe,t,e+r*1.922,n,.211*r,.092*r,.211*r)}function Xu(i,t,e,n,r){for(let s=-1;s<=1;s++){const o=["#9d75ff","#66ebf9","#ee95ff"][s+1],a=s===0?r:r*.586;i.put(Uc(.153*r,.192*r,5),o,t+s*r*.21,e+a*.415,n,1,a*.89,1,0,0,-s*.29,.52),i.put(Uc(0,.153*r,5),o,t+s*r*.318,e+a*.98,n,1,a*.305,1,0,0,-s*.29)}}function Jv(i){const t=new ke,e=Wn(315*i),n=new Hi,r=new Hi,s=[],o=[];function a(x,M,v,S,w,T=ee(x,M)){const R=new Hi;w(R);const b=R.mesh(),y=new ne().compose(Ne(x,T,M),new Li().setFromAxisAngle(Ne(0,1,0),v),Ne(S,S,S));n.add(b.geometry,y,c),b.geometry.dispose(),b.material.dispose(),Os.push([x,M,S>1.3?.48*S:1.41*S])}const c="#ffffff";function l(x,M){const v=x.mesh();t.add(v),s.push(S=>M(v,S))}const u=x=>{for(const[M,v,S]of x)a(M,v,e()*ie,S,w=>Fv(w,i,1,e))},h=(x=!1)=>{const S=ee(-4.064,1.536)+.272;n.put("tube",x?"#c5edfa":"#78ceaa",-4.064,S-.23,1.536,1.953,.432,1.231,.241),n.put("tube",x?"#72c6e4":"#2099ac",-4.064,S-.202,1.536,1.855,.42,1.138,.241);for(let w=0;w<35;w++){const T=ie*w/35,R=1.915*Math.cos(T),b=1.205*Math.sin(T),y=.177+.132*e();n.put("rock",x?Tn:w%3?"#818582":"#9d968e",-4.064+R*.971+b*.238,S-.094,1.536+b*.971-R*.238,y,y*1.29,y,e(),0,.143,.31)}for(let w=0;w<9;w++){const T=w*2.39;n.put("tube",x?Tn:"#7fc157",-4.064+Math.cos(T)*1.354,S+.018,1.536+Math.sin(T)*.789-Math.cos(T)*.329,.078+e()*.115,.022,.102,.2)}if(!x)for(let w=0;w<4;w++){const T=new Hi;T.ball(w%2?"#ff6339":pe,0,0,0,.074,.043,.175),T.ball(ce,0,0,.078,.073,.051,.069),T.put("detail",pe,0,0,-.165,.079,.034,.081),l(T,(R,b)=>{const y=w*1.513+b*.53;R.position.set(-4.064+Math.sin(y)*1.127,S+.034,1.536+.492*Math.cos(y)-.23*Math.sin(y)),R.rotation.y=y+Hn+.13*Math.sin(b*5)})}};if(i===1){a(-3.29,-2.841,.19,.936,zv),a(2.64,-3.12,-.22,1.177,kv),a(4.908,.132,-.49,1,Hv),h(),u([[-6.53,-1.583,2.77],[-5.427,-2.849,2.456],[-1.606,-4.119,2.94],[.195,-3.528,2.292],[4.713,-3.385,3.257],[6.39,-1.793,2.489],[7.122,.99,2.47],[-6.712,1.959,1.775],[5.386,3.224,1.652]]);for(let S=-6;S<=6;S++){const w=S*.127;n.box("#b84127",-4.14,.24+1.559-.392*w*w,1.71+w,.821,.137,.138);for(let T of[-1,1])n.box(ce,-4.14+T*.397,2.119-.392*w*w,1.71+w,.076,.075,.162),S%3===0&&n.cyl(ce,-4.14+T*.397,1.936-.392*w*w,1.71+w,.048,.479)}for(const[S,w]of[[-5.22,-.86],[-1.82,-1.58],[.59,.396],[3.209,2.787],[-1.421,4.07],[5.74,2.157]]){const T=ee(S,w);n.cyl("#777374",S,T+.266,w,.091,.616,.091,6),n.cyl("#777374",S,T+.589,w,.189,.106),r.box("#ffd393",S,T+.77,w,.219,.31,.217),n.cyl(_e,S,T+.988,w,.351,.245,.052,4)}const x=new Hi,M=[];for(let S=0;S<165;S++){const w=e()*8;for(x.put("detail","#ffafd3",e()*17-8.5,w,e()*10-5,.054,.014,.031,e()*6,e()*6);M.length<x.p.length/3;)M.push(w)}const v=x.mesh();v.castShadow=!1,v.geometry.setAttribute("originY",new zt(M,1)),v.material.onBeforeCompile=S=>{S.uniforms.uTime=de.time,S.vertexShader=`attribute float originY; uniform float uTime;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   transformed.y=position.y-originY+mod(originY-uTime*.66,8.);
   transformed.x+=.6*sin(transformed.y*1.7+position.z)+.49*cos(uTime+position.z);`)},t.add(v)}else if(i===2){a(-3.435,-2.737,.33,1,Vv),a(2.241,-3.021,-.228,1.03,v=>Vu(v,"#0c9d9a","#fb7652")),a(4.863,.122,-.612,.951,v=>Vu(v,"#f89125","#5cbdb2",!0)),u([[-6.758,-.847,3.15],[-5.623,-2.526,2.886],[-1.417,-3.279,3.17],[-.562,-2.594,1.92],[4.613,-2.845,2.923],[6.071,-1.479,3.357],[6.889,1.386,2.245],[-6.59,1.99,2.12],[5.324,3.369,1.854]]),a(-4.846,1.643,.3,1,v=>Gu(v,ce)),a(-2.913,1.062,.248,.924,v=>Gu(v,"#12bcb4"));for(let v=0;v<3;v++){const S=-2.867+.356*v,w=-2.108;n.put("blob",[te,"#2fcac8",ce][v],S,ee(S,w)+.509,w,.195,.808,.079,0,.16,.141)}for(let v=0;v<4;v++){const S=-1.263+v*.306,w=-2.004;n.put("blob",[ce,te,wi,Vr][v],S,ee(S,w)+.202,w,.145,.118,.282)}for(const[v,S]of[[-5.01,3.043],[3.046,4.413],[.442,.358],[-1.88,3.919]]){const w=ee(v,S);for(let T=0;T<5;T++)n.put("detail","#fb6530",v+Math.sin(T*ie/5)*.12,w+.062,S+Math.cos(T*ie/5)*.12,.06,.053,.155,T*ie/5)}const x=new ke,M=new bs({color:"#fff8af",transparent:!0,opacity:.08,depthWrite:!1,blending:Na});for(const v of[-1,1]){const S=new xe(new We(.66,.155,4.2,24,1,!0),M);S.position.x=2.2*v,S.rotation.z=-v*Hn,x.add(S)}x.position.set(-3.435,ee(-3.435,-2.737)+3.78,-2.737),t.add(x),s.push(v=>{x.rotation.y=.72*v,M.opacity=.063+.17*de.night.value+.116*de.evening.value}),r.cyl("#ffdb65",-3.435,x.position.y,-2.737,.487,.568)}else if(i===3){for(const[v,S,w,T]of[[-3.98,-3.117,4.21,2.148],[-1.594,-3.757,3.126,1.49],[-5.917,-2.113,2.661,1.332],[5.425,-2.751,2.98,1.689]])a(v,S,e(),1,R=>Wv(R,T,w));a(2.119,-3.23,-.266,1,v=>Wu(v,ce)),a(4.963,.387,-.47,.828,v=>Wu(v,_e)),o.push(Ne(3.18,5.118,-3.39),Ne(5.865,4.069,.393)),h(!0),u([[-7.153,-.26,2.626],[-6.179,-1.121,2.24],[-5.515,-1.29,1.563],[-2.367,-1.653,1.788],[-.697,-2.634,2.194],[.042,-2.949,2.573],[4.164,-2.43,2.214],[6.732,-1.488,2.834],[7.06,-.23,1.852],[6.744,1.357,2.32],[5.282,3.02,1.817],[-6.693,1.669,1.869],[-5.447,3.218,1.297]]),a(.443,.436,-.33,.79,Gv);for(const[v,S]of[[-3.68,4.19],[2.932,4.04],[-5.791,2.625]]){const w=ee(v,S);for(let T=0;T<3;T++)n.ball(Tn,v+T*.211,w+.065,S+e()*.217,.246,.14,.192)}const x=Ne(-6.07,4.668,-.844),M=Ne(.048,3.899,-1.922);for(const v of[x,M])n.cyl(_e,v.x,v.y-1.62,v.z,.073,3.26),n.box(_e,v.x,v.y,v.z,.18,.18,.86);for(const v of[-1,1]){n.beam([x.x,x.y,x.z+v*.34],[M.x,M.y,M.z+v*.34],.027,_e);const S=new Hi;S.cyl(_e,0,-.194,0,.036,.398),S.box(v>0?ce:te,0,-.689,0,.765,.689,.584),S.box(_e,0,-.65,0,.779,.35,.607),S.box(wi,0,-.332,0,.807,.099,.612),S.box(pe,0,-.626,.309,.041,.354,.026),l(S,(w,T)=>{w.position.lerpVectors(x,M,.5+v*.44*Math.sin(.335*T)),w.position.z+=v*.34})}}else if(i===4){a(-3.445,-2.665,.31,.969,qv),a(2.016,-3.25,-.246,1,Xv),a(4.961,.129,-.561,.993,Yv),h(),u([[-6.942,-.616,3.236],[-5.508,-2.154,2.127],[-1.24,-3.051,2.572],[4.921,-2.559,2.86],[6.724,-1.054,3.327],[6.732,1.599,2.26],[-6.153,1.584,1.91]]);for(const[x,M]of[[-5.951,-2.188],[-1.064,-4.241],[5.644,-2.826]]){const v=ee(x,M);for(let S=0;S<5;S++)n.box(S%2?"#d56839":"#e4824b",x,v+S*.476,M,1.82-S*.242,.611,1.752-S*.201,.15)}for(const[x,M]of[[-5.76,2.86],[.564,.434],[4.756,3.063],[-2.65,4.19],[-6.99,1.029]]){const v=ee(x,M),S=e()*.29+.68;n.cyl("#438559",x,v+S*.456,M,.144,S),n.ball("#438559",x,v+S*.956,M,.144);for(let w of[-1,1])n.beam([x,v+S*.261,M],[x+w*.229,v+S*.476,M],.145,"#397b50",!0),n.cyl("#397b50",x+w*.229,v+S*.594,M,.076,.298),n.ball("#f8476a",x+w*.229,v+S*.784,M,.066)}for(const x of[-1.87,4.046]){const M=ee(x,-1.94);n.cyl(Pe,x,(4.32+M)/2,-1.94,.054,4.32-M),n.ball(te,x,4.32,-1.94,.102)}for(let x=0;x<12;x++){const M=-1.87+x*.493,v=3.828+.013*(x-5)**2;n.beam([M,v,-1.94],[M+.493,3.828+.013*(x-4)**2,-1.94],.036,Pe),n.put("cone",[Vr,ce,te][x%3],M,v-.18,-1.94,.165,.362,.039,0,0,Math.PI)}}else{a(-3.28,-2.758,.185,.993,$v),a(4.745,.179,-.43,.934,Zv),u([[-6.336,-1.066,2.372],[-5.456,-2.736,3.137],[-1.549,-3.615,2.127],[4.827,-2.958,2.778],[6.139,-1.593,2.38],[6.884,1.123,2.087],[-6.186,1.456,1.545]]);for(let M=0;M<26;M++){const v=-5.66+e()*3.311,S=1.42+e()*1.264;Xu(n,v,ee(v,S),S,.34+e()*.878)}for(const[M,v,S]of[[-5.02,1.78,.896],[3.876,-2.514,1.12],[-5.678,2.551,.686],[5.11,2.858,.642],[.435,.485,.512],[-1.38,4.446,.45]])jv(n,M,ee(M,v),v,S,"#e44575");n.cyl("#544084",1.883,1.674,-3.227,1.324,.472,1.15),n.cyl(te,1.883,1.913,-3.227,1.189,.085),n.cyl(_e,1.883,2.24,-3.227,.232,.708);for(let M=0;M<14;M++){const v=ie*M/14,S=1.883+Math.cos(v)*1.084,w=-3.227+Math.sin(v)*1.084;n.cyl("#493a79",S,2.049,w,.073,.27),r.ball("#ffdf84",S,2.212,w,.095)}const x=new Hi;x.ball("#4656c8",0,0,0,.938),x.ring(te,0,0,0,1.464,Hn),x.ring("#fab448",0,0,0,1.635,.3),x.ring("#ffe7ab",0,0,0,1.254,.26,1.192),x.ball("#ffcf50",1.459,0,0,.239),x.ball("#ff8766",-1.458,0,0,.169);for(let M=0;M<20;M++)x.ball(te,.938*Math.cos(M*ie/20),0,.938*Math.sin(M*ie/20),.034);l(x,(M,v)=>{M.position.set(1.883,3.998+.135*Math.sin(v),-3.227),M.rotation.set(.27,v*.283,.366)})}function d(x,M,v,S,w){const T=i===1?ce:i===3?"#83432c":i===5?"#584283":"#a66a39";for(let R=0;R<=w;R++){const b=x+R*v,y=M+R*S,P=ee(b,y);if(n.cyl(T,b,P+.187,y,.072,.479,.062,8),n.ball(i===3?Tn:te,b,P+.438,y,.083,.05,.083),R)for(const U of[.123,.314])n.beam([b-v,ee(b-v,y-S)+U,y-S],[b,P+U,y],.063,i===2?pe:T,!0)}}i!==4&&(d(-4.561,4.063,.693,.104,3),d(2.237,4.427,.616,-.228,3)),(i===1||i===5)&&d(2.187,-1.827,.573,-.132,4);for(let x=0;x<85;x++){const M=-6.414+e()*13.24,v=-1+e()*5.537;ms(M,v,-.11)&&n.put("rock",i===3?Tn:pe,M,ee(M,v)+.008,v,.086,.016,.06,e()*6)}const f=[[],["#4ba057","#8ec644","#236f4a"],["#309a5c","#adc83a","#219777"],[Tn,"#b3d5eb","#478681"],["#b28b40","#517e4a","#c7aa56"],["#6953b5","#308e96","#ae65bc"]][i];for(let x=0;x<1150;x++){const M=17*e()-8.5,v=11*e()-5.5,S=$h(M,v,i),w=bi(M,v);if(w>.992||ms(S,v,.065)||Math.abs(S)<1.9&&v>4.25||S<-2&&S>-6&&v>.25&&v<3.12)continue;const T=ee(M,v),R=(.052+.25*e()**3)*(w>.797?1.5:.729),b=f[x%3];if(i===5&&x%9===0){Xu(n,S,T,v,R*2.173);continue}if((i===2||i===4)&&x%3!==0){n.put("detail",x%2?"#fff5b9":"#dc8b4f",S,T,v,R*.47,R*.24,R*.364);continue}if(R>.201)n.put("rock",b,S,T+.17*R,v,R,.84*R,R,7*e(),0,.14,.4);else for(let y=0;y<3;y++)n.put("detail",b,S,T+R*.477,v,R*.237,R,.337*R,y*2,.76,0,.332);x%3===0&&i!==3&&n.ball([pe,"#ff7685",te,"#ffd9f2"][x%4],S,T+R,v,.068,.054,.074)}const g=n.mesh(),_=g.geometry.getAttribute("color"),m=new Float32Array(_.count);for(let x=0;x<_.count;x++)_.getX(x)>.91&&_.getY(x)>.51&&_.getY(x)<.655&&_.getZ(x)>.105&&_.getZ(x)<.165&&(m[x]=1);g.geometry.setAttribute("pane",new Ze(m,1)),As(g,.889);const p=g.material.onBeforeCompile;return g.material.onBeforeCompile=(x,M)=>{p.call(g.material,x,M),x.uniforms.uDusk=de.evening,x.uniforms.uNight=de.night,x.vertexShader=`attribute float pane; varying float windowLight;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 windowLight=pane;`),x.fragmentShader=`varying float windowLight;uniform float uNight,uDusk;
`+x.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance+=vec3(1.,.47,.07)*windowLight*(uDusk*.65+uNight*1.35);`)},g.material.customProgramCacheKey=()=>"destinationLights",t.add(g),r.p.length&&t.add(r.mesh(new bs({vertexColors:!0}))),{group:t,chimneys:o,update:x=>s.forEach(M=>M(x))}}function Kv(i){const t=new Gh({canvas:i,antialias:!1,alpha:!1});t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,t.shadowMap.type=rh;const e=new jc,n=new Fs(-12,12,7,-7,.5,110),r=new Tc("#ffefd9",2.45),s=new Oh("#fff9ef","#ffe3cc",1.62),o=new Tc("#ffefd3",.48);o.position.set(1,1,-1.3),r.position.set(-8,13,6),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-12,right:12,top:11,bottom:-11,near:.1,far:44}),r.shadow.mapSize.set(2048,2048),r.shadow.bias=-32e-5,r.shadow.normalBias=.023,r.shadow.radius=3,e.add(r,s,o);const a=$2(),c=new ke;e.add(a,c);const l=Av(c,n),u=Rv(t,n),h=Uv(e);function d(ct){Os.length=0;const rt=new ke,_t=[],Nt=gv();Nt.root.position.set(Oe.x,0,Oe.z),Nt.root.rotation.y=Oe.rot,rt.add(Nt.root);const L=[Nt.update];if(ct===0){rt.add(tv());for(const{kind:j,x:J,z:$,rot:Q}of cl){const at=uv(j);qh(at.root),at.root.position.set(J,ee(J,$)-.028,$),at.root.rotation.y=Q,rt.add(at.root),at.root.updateMatrixWorld(!0);for(const st of at.chimneys)_t.push(st.clone().applyMatrix4(at.root.matrixWorld));L.push(at.update)}}else{const j=Jv(ct);rt.add(j.group),_t.push(...j.chimneys),L.push(j.update)}return _t.length&&rt.add(Pv(_t)),rt.add(q2(ct)),rt.visible=!1,e.add(rt),{root:rt,boat:Nt.boat,id:ct,update:(j,J)=>L.forEach($=>$(j,J))}}const f=new Map;function g(ct){return f.has(ct)||f.set(ct,d(ct)),f.get(ct)}let _=g(eh()),m=_,p=0,x=1,M=0,v=!1,S=0,w=0,T;const R=a.material.uniforms,b=[[1,1,1],[1.33,.96,1.05],[.79,1.08,.96],[1.19,.942,1.069],[.97,1,.91],[1.4,.797,1.14]].map(ct=>new D().fromArray(ct)),y=new Kd;function P(ct,rt){return m!==_?!1:(y.setFromCamera(new ot(ct/innerWidth*2-1,1-rt/innerHeight*2),n),y.intersectObject(_.boat,!0).length!==0)}function U(){_.root.visible=m.root.visible=!1,M===1&&(_=m),m=_,p=M=0,v=!1}function z(ct,rt,_t){!v&&M===1&&m.id!==ct&&U(),m.id!==ct&&(m.root.visible=!1,m=g(ct),p=0),x=rt,v=_t!==void 0,v&&(p=_t),M=v||_===m?0:1,S=0,w=p}function q(ct,rt,_t,Nt){if(!v&&m!==_){S+=rt;const J=Math.min(1,S/(.19+.44*Math.abs(M-w)));p=w+(M-w)*J*J*(3-2*J),Math.abs(p-M)<.003&&U()}const L=Math.max(22.8,(n.right-n.left)/n.zoom*.62+10.2)*x;function j(J,$){J.root.visible=!0,J.root.position.set(Math.cos(Nt)*$,0,-Math.sin(Nt)*$),J.update(ct,_t)}j(_,-L*p),m!==_&&j(m,L*(1-p)),c.position.copy(_.root.position),m!==_?(T||(T=c.clone(),e.add(T)),T.position.copy(m.root.position)):T&&(T.removeFromParent(),T=void 0),R.first.value.set(_.root.position.x,_.root.position.z),R.second.value.set(m.root.position.x,m.root.position.z),R.shapeA.value.fromArray(La[_.id]),R.shapeB.value.fromArray(La[m.id]),R.water.value.copy(b[_.id]).lerp(b[m.id],p),_!==m&&(t.shadowMap.needsUpdate=!0)}let V="day",k="autumn";const tt={yaw:0,pitch:.595,zoom:1},I=Ne(0,.92,0);let Y=.595,X=1,ft=0,At=0,Xt=1;function $t(){const ct=innerWidth,rt=innerHeight,_t=ct/rt<.95,Nt=rt<=760&&ct/rt>=1.25,L=Math.max(_t?21.54:22.9,15.77*ct/rt),j=L*rt/ct;Y=_t?.76:.595,I.y=_t?.43:Nt||ct/rt<1.38?.92:Math.min(.84,Math.max(.26,1.97-1325/rt)),n.left=-L/2,n.right=L/2,n.top=j/2,n.bottom=-j/2,n.updateProjectionMatrix(),ft=0,At=0,Xt=1,t.setPixelRatio(Math.min(window.devicePixelRatio,2,Math.sqrt(28e5/(ct*rt)))),t.setSize(ct,rt)}window.addEventListener("resize",$t),$t();let Ot=0,K=performance.now(),nt=0;function bt(ct){const rt=Math.max(0,Math.min(.08,(ct-K)/1e3));if(K=ct,document.hidden)return;Ot+=rt,ft<62&&Ot>1&&(At+=rt,ft++,ft===62&&At>2.65&&(Xt=Math.max(.78,Math.sqrt(2.24/At)),t.setPixelRatio(t.getPixelRatio()*Xt)));const{snow:_t,evening:Nt}=de;de.time.value=Ot,_t.value=Cn.damp(_t.value,+(k==="snow"),3.5,rt),Nt.value=Cn.damp(Nt.value,+(V==="dusk"),3.5,rt);const L=_t.value,j=Nt.value;r.color.set("#fff0d8").lerp(new Wt("#fff9f9"),L).lerp(new Wt("#ff9f51"),j),s.color.set("#e5f1ff").lerp(new Wt("#d5e7ff"),L).lerp(new Wt("#ffd3db"),j),s.intensity=1.46-j*.42+L*.38,r.intensity=2.78+j*1.6-L*.86,r.position.set(-10,11-5.5*j,4-13*j),o.intensity=.48+.34*j;const J={night:+(V==="night"),dawn:+(V==="dawn"),rain:k==="storm"?1:k==="rain"?.56:0,storm:+(k==="storm"),mist:+(k==="mist"),overcast:k==="storm"?1:k==="rain"?.84:k==="cloud"?.65:k==="mist"?.38:0};for(const Ht of Object.keys(J)){const C=de[Ht];C.value=Cn.damp(C.value,J[Ht],3,rt)}const $=de.night.value,Q=de.dawn.value,at=de.overcast.value;r.intensity*=(1-.81*at)*(1-.54*$),r.color.lerp(new Wt("#ffb87d"),Q).lerp(new Wt("#7caaff"),$),s.color.lerp(new Wt("#accde8"),at).lerp(new Wt("#7898df"),$),s.intensity*=1-.08*$,r.position.x+=20*Q,r.position.y-=4*Q,o.intensity*=1-.85*$;const st=tt.pitch-.595+Y,pt=tt.yaw;X=1-Math.max(0,st-Y)*.824,n.position.copy(I).add(Ne(Math.sin(pt)*Math.cos(st),Math.sin(st),Math.cos(pt)*Math.cos(st)).multiplyScalar(44)),n.lookAt(I),n.zoom=Cn.damp(n.zoom,tt.zoom*X,9,rt),n.updateProjectionMatrix(),n.updateMatrixWorld(),q(Ot,rt,L,pt),l.update(Ot,rt),h(Ot),Ot>=nt&&(t.shadowMap.needsUpdate=!0,nt=Ot+.064),u(e)}return t.setAnimationLoop(bt),{scene:e,view:tt,camera:n,renderer:t,people:l,slide:z,boatAt:P,cancelSlide(){v&&(w=p,S=0,M=0,v=!1)},moving:()=>m!==_,setTheme(ct,rt){V=rt,k=ct}}}const uf={field:"麦田",mill:"风车",bakery:"面包房",dock:"码头"},Fc={farmer:"农夫",baker:"面包师",sailor:"水手",postman:"邮差",gardener:"园丁"},qu=["#ee5845","#ffbd32","#fff1d2","#75ad66","#3e99ad","#325da5","#9264b5","#ed8d92","#a76236"],hf=[{id:"1",name:"百度",url:"https://www.baidu.com/",role:"farmer",area:"field",hat:"#ffcf56",coat:"#4385be"},{id:"2",name:"哔哩哔哩",url:"https://www.bilibili.com/",role:"gardener",area:"field",hat:"#ef6256",coat:"#ffeeab"},{id:"3",name:"Google",url:"https://www.google.com/",role:"farmer",area:"field",hat:"#efb537",coat:"#e96333"},{id:"4",name:"GitHub",url:"https://github.com/",role:"postman",area:"mill",hat:"#3766bb",coat:"#2e70b9"},{id:"5",name:"知乎",url:"https://www.zhihu.com/",role:"gardener",area:"mill",hat:"#bb5553",coat:"#4b935e"},{id:"6",name:"小红书",url:"https://www.xiaohongshu.com/",role:"baker",area:"bakery",hat:"#fff6e5",coat:"#f05942"},{id:"7",name:"豆瓣",url:"https://www.douban.com/",role:"farmer",area:"bakery",hat:"#80b757",coat:"#32918b"},{id:"8",name:"YouTube",url:"https://www.youtube.com/",role:"baker",area:"bakery",hat:"#fff4d8",coat:"#478aae"},{id:"9",name:"维基百科",url:"https://zh.wikipedia.org/",role:"sailor",area:"dock",hat:"#fff7ed",coat:"#376a9b"},{id:"10",name:"Gmail",url:"https://mail.google.com/",role:"postman",area:"dock",hat:"#db4335",coat:"#e6553b"}],pl="islet.people.v1";function Oc(i){const t=i.trim();if(!t||/[\s\\]/.test(t))return null;const e=/^(?:localhost|127(?:\.\d+){3}|\[::1\])(?=[:/?#]|$)/i.test(t),n=/^https?:\/\//i.test(t);try{const r=new URL(n?t:(e?"http://":"https://")+t);return!["https:","http:"].includes(r.protocol)||!r.hostname||r.password||r.username||!n&&!e&&!r.hostname.includes(".")&&!r.hostname.startsWith("[")?null:r.href}catch{return null}}function ff(){try{const i=JSON.parse(localStorage.getItem(pl)??"null");if(Array.isArray(i)&&i.every(t=>t&&typeof t.name=="string"&&typeof t.id=="string"&&Object.hasOwn(Fc,t.role)&&Object.hasOwn(uf,t.area)&&typeof t.url=="string"&&Oc(t.url)===t.url&&/^#[a-f\d]{6}$/i.test(t.hat)&&/^#[a-f\d]{6}$/i.test(t.coat)))return i}catch{}return hf.slice()}function Qv(i){try{return localStorage.setItem(pl,JSON.stringify(i)),!0}catch{return!1}}const t_=i=>i===pl;const e_={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const df=([i,t,e])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(t).forEach(r=>{n.setAttribute(r,String(t[r]))}),e?.length&&e.forEach(r=>{const s=df(r);n.appendChild(s)}),n},pf=(i,t={})=>{const n={...e_,...t};return df(["svg",n,i])};const n_=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const i_=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const r_=[["path",{d:"M20 6 9 17l-5-5"}]];const s_=[["path",{d:"m6 9 6 6 6-6"}]];const o_=[["path",{d:"m15 18-6-6 6-6"}]];const a_=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];const c_=[["path",{d:"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"}],["path",{d:"m13 12-3 5h4l-3 5"}]];const l_=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const u_=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];const h_=[["path",{d:"M12 2v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"M20 12h2"}],["path",{d:"m19.07 4.93-1.41 1.41"}],["path",{d:"M15.947 12.65a4 4 0 0 0-5.925-4.128"}],["path",{d:"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6"}]];const f_=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];const d_=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const p_=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5"}]];const m_=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];const g_=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const v_=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const __=[["path",{d:"m4.557 12.585 3.161 3.1a1 1 0 0 0 1.475-.082l1.835-2.248a1 1 0 0 1 1.49-.068l1.407 1.438a1 1 0 0 0 1.347.076l3.821-3.114"}],["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.06.135-6 17A1 1 0 0 0 3.001 21h18a1 1 0 0 0 .941-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z"}]];const x_=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{d:"m15 5 4 4"}]];const Yu=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const M_=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const $u=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const y_=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const S_=[["path",{d:"M12 2v2"}],["path",{d:"M12 9.189V13"}],["path",{d:"M19 12V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"}],["path",{d:"M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"}],["path",{d:"M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const b_=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];const mf=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const E_=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];const w_=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];const T_=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]];const Zu=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const A_=[["path",{d:"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"}],["path",{d:"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"}],["path",{d:"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35"}],["path",{d:"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"}]];const R_=[["path",{d:"M2 21a8 8 0 0 1 13.292-6"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M19 16v6"}],["path",{d:"M22 19h-6"}]];const C_=[["path",{d:"M18 21a8 8 0 0 0-16 0"}],["circle",{cx:"10",cy:"8",r:"5"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"}]];const P_=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const ju=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const L_=[["path",{d:"M2 22 16 8"}],["path",{d:"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94"}],["path",{d:"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4"}],["path",{d:"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}],["path",{d:"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0"}]];const D_=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];function I_(){let i,t;const e=new jc,n=new Fs(-.65,.65,1.26,-.1,.1,12);n.position.set(1.46,1.28,5),n.lookAt(0,0,0);const r=new Tc("#fff0d3",2.24);r.position.set(-3,6,5),e.add(r,new Oh("#fffdfa","#ffdda8",1.8));function s(){if(!t)return;t.root.removeFromParent();const a=new Set;t.root.traverse(c=>{c instanceof xe&&(c.geometry.dispose(),a.add(c.material))}),a.forEach(c=>c.dispose()),t=void 0}function o(a,c){if(s(),!i){const l=document.createElement("canvas");if(!l.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!0})){a.hidden=!0;return}i=new Gh({canvas:l,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),i.setSize(252,264,!1)}a.append(i.domElement),t=af(c),t.animate(.4,0),e.add(t.root),i.render(e,n)}return{render:o,stop:s}}const Sr={autumn:[mf,"秋日暖阳"],cloud:[h_,"多云"],mist:[a_,"薄雾"],rain:[l_,"细雨"],storm:[c_,"雷雨"],snow:[u_,"初雪"]},br={dawn:[E_,"清晨"],day:[mf,"白天"],dusk:[w_,"黄昏"],night:[v_,"月夜"]};function U_(i){return i>=95?"storm":i===85||i===86||i>=71&&i<=77?"snow":i>=51?"rain":i>=45?"mist":i>=2?"cloud":"autumn"}function N_(){const i=new Date().getHours();return i<5||i>=19?"night":i<8?"dawn":i<17?"day":"dusk"}function Pa(i){const t=pf(i);return t.setAttribute("width","18"),t.setAttribute("height","18"),t.outerHTML}function F_(i,t,e,n){const r="islet.climate",s={sky:"autumn",period:"day",clock:!1,live:!1,updated:0};try{const T=JSON.parse(localStorage.getItem(r)||"null");if(T&&Object.hasOwn(Sr,T.sky)&&Object.hasOwn(br,T.period))Object.assign(s,T);else{const R=localStorage.getItem("islet.theme");R==="dusk"&&(s.period="dusk"),R==="snow"&&(s.sky="snow")}}catch{}const o=T=>Object.entries(T).map(([R,[b,y]])=>`<button data-mode="${R}"><span class="sky ${R}">${Pa(b)}</span>${y}</button>`).join("");t.innerHTML=`
 <label class="switch">跟随本机时间<input type="checkbox" id="clockAuto"></label>
 <div class="modes periods">${o(br)}</div>
 <label class="switch">跟随城市天气<input type="checkbox" id="liveWeather"></label>
 <div class="modes">${o(Sr)}</div>
 <div id="cityBox">
 <form><input placeholder="输入城市名或拼音" aria-label="城市" required maxlength="60"><button>查找</button></form>
 <div id="results"></div>
 <small role="status"></small>
 <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">天气数据由 Open-Meteo 提供</a>
 </div>`;const a=t.querySelector("#clockAuto"),c=t.querySelector("#liveWeather"),l=t.querySelector("#cityBox"),u=t.querySelector("form"),h=u.querySelector("input"),d=t.querySelector("#results"),f=t.querySelector("small");let g=0,_=0,m=0,p=!1;function x(T=!0){const R=s.clock?N_():s.period,b=s.live&&s.observed?s.observed:s.sky,[y,P]=b==="autumn"&&R!=="day"?br[R]:Sr[b];if(i.innerHTML=`<span class="sky ${b==="autumn"?R:b}">${Pa(y)}</span><span>${P}</span>${Pa(s_)}`,i.title=br[R][1]+" · "+Sr[b][1],e(b,R),a.checked=s.clock,c.checked=s.live,l.hidden=!s.live,t.querySelectorAll("button[data-mode]").forEach(U=>U.setAttribute("aria-pressed",String([R,b].includes(U.getAttribute("data-mode"))))),T)try{localStorage.setItem(r,JSON.stringify(s))}catch{}}function M(){g++,_++,p=!1,m=0,d.replaceChildren()}t.querySelectorAll("button[data-mode]").forEach(T=>T.onclick=()=>{const R=T.dataset.mode;Object.hasOwn(br,R)?(s.period=R,s.clock=!1):(s.sky=R,s.live=!1,M()),x(),n()}),a.onchange=()=>{s.clock=a.checked,x()};async function v(T){const R=await fetch(T,{signal:AbortSignal.timeout(1e4),credentials:"omit"});if(!R.ok)throw Error();return R.json()}async function S(){if(!s.live||p)return;const T=s.city;if(!T){f.textContent="查找并选择城市后，每 30 分钟自动更新";return}const R=()=>f.textContent=T.name+" · "+Sr[s.observed][1]+" · "+new Date(s.updated).toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit"})+" 更新";if(s.observed&&Date.now()-s.updated<18e5){R();return}if(Date.now()<m)return;const b=++g;p=!0,f.textContent="正在更新 "+T.name+"…";try{const y=await v(`https://api.open-meteo.com/v1/forecast?latitude=${T.latitude}&longitude=${T.longitude}&current=weather_code`);if(g!==b)return;const P=y.current?.weather_code;if(!Number.isInteger(P))throw Error();s.observed=U_(P),s.updated=Date.now(),x(),R()}catch{b===g&&(m=Date.now()+3e5,f.textContent=T.name+" 更新失败，保留当前天气，5 分钟后重试")}finally{b===g&&(p=!1)}}c.onchange=()=>{s.live=c.checked,M(),x(),s.live&&(S(),s.city||h.focus())},u.onsubmit=async T=>{T.preventDefault();const R=++_;d.textContent="查找中…";try{const b=await v("https://geocoding-api.open-meteo.com/v1/search?language=zh&count=5&name="+encodeURIComponent(h.value.trim()));if(R!==_)return;d.textContent=b.results?.length?"":"未找到城市，请尝试拼音";for(const y of b.results||[]){const P=document.createElement("button");P.textContent=[y.name,y.admin1,y.country].filter(Boolean).join(" · "),P.onclick=()=>{M(),s.city={name:y.name,latitude:y.latitude,longitude:y.longitude},s.updated=0,s.observed=void 0,h.value="",x(),S()},d.append(P)}}catch{R===_&&(d.textContent="查找失败，请检查网络后重试")}},window.addEventListener("storage",T=>{if(T.key!==r||!T.newValue)return;const R=JSON.parse(T.newValue);!Object.hasOwn(Sr,R.sky)||!Object.hasOwn(br,R.period)||(M(),Object.assign(s,{observed:void 0,city:void 0},R),x(!1),S())});function w(){document.hidden||(x(!1),S())}x(!1),S(),setInterval(w,6e4),document.addEventListener("visibilitychange",w)}const Xn='<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>',qn='</title><path d="',Yn='"/></svg>',O_={title:"Baidu",slug:"baidu",get svg(){return Xn+"Baidu"+qn+this.path+Yn},path:"M9.154 0C7.71 0 6.54 1.658 6.54 3.707c0 2.051 1.171 3.71 2.615 3.71 1.446 0 2.614-1.659 2.614-3.71C11.768 1.658 10.6 0 9.154 0zm7.025.594C14.86.58 13.347 2.589 13.2 3.927c-.187 1.745.25 3.487 2.179 3.735 1.933.25 3.175-1.806 3.422-3.364.252-1.555-.995-3.364-2.362-3.674a1.218 1.218 0 0 0-.261-.03zM3.582 5.535a2.811 2.811 0 0 0-.156.008c-2.118.19-2.428 3.24-2.428 3.24-.287 1.41.686 4.425 3.297 3.864 2.617-.561 2.262-3.68 2.183-4.362-.125-1.018-1.292-2.773-2.896-2.75zm16.534 1.753c-2.308 0-2.617 2.119-2.617 3.616 0 1.43.121 3.425 2.988 3.362 2.867-.063 2.553-3.238 2.553-3.988 0-.745-.62-2.99-2.924-2.99zm-8.264 2.478c-1.424.014-2.708.925-3.323 1.947-1.118 1.868-2.863 3.05-3.112 3.363-.25.309-3.61 2.116-2.864 5.42.746 3.301 3.365 3.237 3.365 3.237s1.93.19 4.171-.31c2.24-.495 4.17.123 4.17.123s5.233 1.748 6.665-1.616c1.43-3.364-.808-5.109-.808-5.109s-2.99-2.306-4.736-4.798c-1.072-1.665-2.348-2.268-3.528-2.257zm-2.234 3.84l1.542.024v8.197H7.758c-1.47-.291-2.055-1.292-2.13-1.462-.072-.173-.488-.976-.268-2.343.635-2.049 2.447-2.196 2.447-2.196h1.81zm3.964 2.39v3.881c.096.413.612.488.612.488h1.614v-4.343h1.689v5.782h-3.915c-1.517-.39-1.59-1.465-1.59-1.465v-4.317zm-5.458 1.147c-.66.197-.978.708-1.05.928-.076.22-.247.78-.1 1.269.294 1.095 1.248 1.144 1.248 1.144h1.37v-3.34z",source:"https://www.baidu.com",hex:"2932E1"},B_={title:"Bilibili",slug:"bilibili",get svg(){return Xn+"Bilibili"+qn+this.path+Yn},path:"M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z",source:"https://www.bilibili.com",hex:"00A1D6"},z_={title:"Douban",slug:"douban",get svg(){return Xn+"Douban"+qn+this.path+Yn},path:"M.51 3.06h22.98V.755H.51V3.06Zm20.976 2.537v9.608h-2.137l-1.669 5.76H24v2.28H0v-2.28h6.32l-1.67-5.76H2.515V5.597h18.972Zm-5.066 9.608H7.58l1.67 5.76h5.501l1.67-5.76ZM18.367 7.9H5.634v5.025h12.733V7.9Z",source:"https://www.douban.com/about",hex:"2D963D",license:{type:"custom",url:"https://www.douban.com/about/legal#info_data"}},k_={title:"GitHub",slug:"github",get svg(){return Xn+"GitHub"+qn+this.path+Yn},path:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",source:"https://github.com/logos",hex:"181717",guidelines:"https://github.com/logos"},H_={title:"Gmail",slug:"gmail",get svg(){return Xn+"Gmail"+qn+this.path+Yn},path:"M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z",source:"https://fonts.gstatic.com/s/i/productlogos/gmail_2020q4/v8/192px.svg",hex:"EA4335"},V_={title:"Google",slug:"google",get svg(){return Xn+"Google"+qn+this.path+Yn},path:"M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",source:"https://partnermarketinghub.withgoogle.com",hex:"4285F4",guidelines:"https://about.google/brand-resource-center/brand-elements/"},G_={title:"Wikipedia",slug:"wikipedia",get svg(){return Xn+"Wikipedia"+qn+this.path+Yn},path:"M12.09 13.119c-.936 1.932-2.217 4.548-2.853 5.728-.616 1.074-1.127.931-1.532.029-1.406-3.321-4.293-9.144-5.651-12.409-.251-.601-.441-.987-.619-1.139-.181-.15-.554-.24-1.122-.271C.103 5.033 0 4.982 0 4.898v-.455l.052-.045c.924-.005 5.401 0 5.401 0l.051.045v.434c0 .119-.075.176-.225.176l-.564.031c-.485.029-.727.164-.727.436 0 .135.053.33.166.601 1.082 2.646 4.818 10.521 4.818 10.521l.136.046 2.411-4.81-.482-1.067-1.658-3.264s-.318-.654-.428-.872c-.728-1.443-.712-1.518-1.447-1.617-.207-.023-.313-.05-.313-.149v-.468l.06-.045h4.292l.113.037v.451c0 .105-.076.15-.227.15l-.308.047c-.792.061-.661.381-.136 1.422l1.582 3.252 1.758-3.504c.293-.64.233-.801.111-.947-.07-.084-.305-.22-.812-.24l-.201-.021c-.052 0-.098-.015-.145-.051-.045-.031-.067-.076-.067-.129v-.427l.061-.045c1.247-.008 4.043 0 4.043 0l.059.045v.436c0 .121-.059.178-.193.178-.646.03-.782.095-1.023.439-.12.186-.375.589-.646 1.039l-2.301 4.273-.065.135 2.792 5.712.17.048 4.396-10.438c.154-.422.129-.722-.064-.895-.197-.172-.346-.273-.857-.295l-.42-.016c-.061 0-.105-.014-.152-.045-.043-.029-.072-.075-.072-.119v-.436l.059-.045h4.961l.041.045v.437c0 .119-.074.18-.209.18-.648.03-1.127.18-1.443.421-.314.255-.557.616-.736 1.067 0 0-4.043 9.258-5.426 12.339-.525 1.007-1.053.917-1.503-.031-.571-1.171-1.773-3.786-2.646-5.71l.053-.036z",source:"https://commons.wikimedia.org/wiki/File:Wikipedia-logo-v2.svg",hex:"000000"},W_={title:"Xiaohongshu",slug:"xiaohongshu",get svg(){return Xn+"Xiaohongshu"+qn+this.path+Yn},path:"M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972.794.794 0 0 0-.884-.618.795.795 0 0 0-.692.794c0 .101-.002.666.001.777zm-11.509 4.808c-.203.001-1.353.004-1.685.003a2.528 2.528 0 0 1-.766-.126.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124.66.01 1.32.002 1.981 0 .01 0 .02-.006.023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01a.834.834 0 0 0-.01.08c-.027.397-.038.495-.234 3.06-.012.24-.034.389-.135.607-.026.057-.033.042.003.112.046.092.681 1.523.787 1.74.008.015.011.02.017.02.008 0 .033-.026.047-.044.147-.187.268-.391.371-.606.306-.635.44-1.325.486-1.706.014-.11.021-.22.03-.33l.204-2.616.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.427 1.427 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.443.443 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293c.076.982.153 1.964.233 2.946.05.4.186 1.085.487 1.706.103.215.223.419.37.606.015.018.037.051.048.049.02-.003.742-1.642.804-1.765.036-.07.03-.055.003-.112zm3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56c-.01 0-.02.006-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.534.534 0 0 0-.02.191.46.46 0 0 0 .23.378.981.981 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.53.53 0 0 0-.023.172.465.465 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001c.01 0 .02-.006.023-.015l.575-1.28a.025.025 0 0 0-.024-.035zm-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829 0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047.001.037.465 1.064.555 1.263.01.02.03.033.051.033.157.003.767.009.938-.014.153-.02.3-.06.438-.132.3-.156.49-.419.595-.765.052-.172.075-.353.075-.533.002-2.33 0-4.66-.007-6.991a.032.032 0 0 0-.032-.032zm11.784 6.896c0-.014-.01-.021-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084-.37 0-1.11-.002-1.304 0-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036c.006.01.013.008.058.008 1.748.003 3.495.002 5.243.002.03-.001.034-.006.035-.033v-1.539zm4.177-3.43c0 .013-.007.023-.02.024-.346.006-.692.004-1.037.004-.014-.002-.022-.01-.022-.024-.005-.434-.007-.869-.01-1.303 0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015.093.025.16.107.165.204.006.431.002 1.153.001 1.153zm2.67.244a1.953 1.953 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21c0-.132-.007-.263-.025-.394a1.823 1.823 0 0 0-.153-.53 1.533 1.533 0 0 0-.677-.71 2.167 2.167 0 0 0-1-.258c-.153-.003-.567 0-.72 0-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007c-.006.006-.008.012-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128V11.19s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003c.098 0 .191.02.28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185 0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033.184.437.374.871.57 1.303a.045.045 0 0 0 .04.026c.17.005.34.002.51.003.15-.002.517.004.666-.01a2.03 2.03 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981c0-.128-.01-.254-.034-.38 0 .078-.029-.641-.724-.998z",source:"https://pro.xiaohongshu.com",hex:"FF2442"},X_={title:"YouTube",slug:"youtube",get svg(){return Xn+"YouTube"+qn+this.path+Yn},path:"M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",source:"https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors",hex:"FF0000",guidelines:"https://www.youtube.com/howyoutubeworks/resources/brand-resources/#logos-icons-and-colors"},q_={title:"Zhihu",slug:"zhihu",get svg(){return Xn+"Zhihu"+qn+this.path+Yn},path:"M5.721 0C2.251 0 0 2.25 0 5.719V18.28C0 21.751 2.252 24 5.721 24h12.56C21.751 24 24 21.75 24 18.281V5.72C24 2.249 21.75 0 18.281 0zm1.964 4.078c-.271.73-.5 1.434-.68 2.11h4.587c.545-.006.445 1.168.445 1.171H9.384a58.104 58.104 0 01-.112 3.797h2.712c.388.023.393 1.251.393 1.266H9.183a9.223 9.223 0 01-.408 2.102l.757-.604c.452.456 1.512 1.712 1.906 2.177.473.681.063 2.081.063 2.081l-2.794-3.382c-.653 2.518-1.845 3.607-1.845 3.607-.523.468-1.58.82-2.64.516 2.218-1.73 3.44-3.917 3.667-6.497H4.491c0-.015.197-1.243.806-1.266h2.71c.024-.32.086-3.254.086-3.797H6.598c-.136.406-.158.447-.268.753-.594 1.095-1.603 1.122-1.907 1.155.906-1.821 1.416-3.6 1.591-4.064.425-1.124 1.671-1.125 1.671-1.125zM13.078 6h6.377v11.33h-2.573l-2.184 1.373-.401-1.373h-1.219zm1.313 1.219v8.86h.623l.263.937 1.455-.938h1.456v-8.86z",source:"https://www.zhihu.com",hex:"0084FF"},It=i=>document.querySelector(i);function Fe(i,t=20){const e=pf(i);return e.setAttribute("width",String(t)),e.setAttribute("height",String(t)),e.setAttribute("stroke-width","1.9"),e.setAttribute("aria-hidden","true"),e.outerHTML}function mi(i,t,e,n=20){return`<button id="${i}" type="button" class="icon" aria-label="${t}" data-hint="${t}">${Fe(e,n)}</button>`}const Ju={"baidu.com":O_,"github.com":k_,"google.com":V_,"bilibili.com":B_,"zhihu.com":q_,"xiaohongshu.com":W_,"douban.com":z_,"youtube.com":X_,"zh.wikipedia.org":G_,"mail.google.com":H_};function Ku(i){const t=document.createElement("span");t.className="website";const e=new URL(i.url).hostname.replace(/^www\./,""),n=document.createElement("strong");n.setAttribute("aria-hidden","true");const r=Object.hasOwn(Ju,e)?Ju[e]:null;n.style.background=r?"#"+r.hex:"#3a929f",r?n.innerHTML=`<svg viewBox="0 0 24 24" width="17" height="17" fill="white"><path d="${r.path}"/></svg>`:n.textContent=Array.from(i.name)[0]?.toUpperCase()??"↗";const s=document.createElement("span");return s.textContent=i.name,t.append(n,s),t}function Y_(i){const t=()=>{const[I,Y,X]=gi[i.current()].areas;return{...uf,field:I,mill:Y,bakery:X}},e=[L_,p_,A_,__,m_,T_],n=It("#ui");n.innerHTML=`
    <div id="labels"></div><div id="clock"><time></time><span id="date"></span></div>
    <div class="top">
      <div class="choose">
        <button id="theme" class="glass" aria-expanded="false" aria-label="天气与时段" aria-controls="seasons"></button>
        <div id="seasons" class="glass panel" hidden>
        </div>
      </div>
      ${mi("sound","开启音效",ju)}
      ${mi("hide","隐藏界面 · H",d_)}
    </div>
    <nav id="controls" aria-label="岛屿导航" class="glass">
      <button id="find" aria-label="搜索" data-hint="搜索或输入网址">${Fe($u,21)} <span>搜索</span> <kbd>/</kbd></button>
      <i></i>
      ${mi("atlas","切换小岛 · 1–6",g_,21)}
      <div id="routes" class="glass panel" hidden>
      <strong>选择小岛</strong>
      <div>${gi.map(({name:I,color:Y,tint:X},ft)=>`<button data-island="${ft}" style="--ink:${Y};--paper:${X}"><span>${Fe(e[ft],20)}</span>${I}<small>${ft+1}</small></button>`).join("")}</div>
      <p>左右拖动切岛 · 点击小船前往下一岛</p>
      </div>
      ${mi("manage","管理村民",C_,22)}
      ${mi("add","新增村民",Yu,24)}
    </nav>
    ${mi("settings","首页设置",y_,21)}
    <form id="searchbar" hidden class="glass panel" role="search">
      ${Fe($u,22)}<input name="query" aria-label="搜索或输入网址" placeholder="搜索或输入网址" type="text" autocomplete="off" spellcheck="false">
      <button type="submit" class="icon" aria-label="前往">${Fe(n_)}</button>
    </form>
    <div id="arrival" hidden class="glass"></div>
    <div id="nextBoat" hidden class="glass">${Fe(S_,16)}<span></span></div>
    <aside id="tip" class="glass" hidden></aside>
    <div id="note" role="status" hidden></div>
    <dialog aria-labelledby="modal-heading" class="glass" id="modal"></dialog>
  `;try{n.dataset.labels=localStorage.getItem("islet.labels")||"on"}catch{}const r=It("#controls"),s=It("#seasons"),o=It("#theme"),a=It("#searchbar"),c=It("#searchbar input"),l=It("#modal"),u=It("#tip"),h=It("#sound"),d=I_();let f=!1,g=0,_=!1;const m=()=>{const I=new Date;It("time").textContent=[I.getHours(),I.getMinutes()].map(Y=>String(Y).padStart(2,"0")).join(":"),It("#date").textContent=`${I.getMonth()+1}月${I.getDate()}日  ·  星期${"日一二三四五六"[I.getDay()]}`};m(),setInterval(m,4e3);function p(I){const Y=It("#note");Y.textContent=I,Y.hidden=!1,clearTimeout(g),g=window.setTimeout(()=>Y.hidden=!0,2250)}function x(I){u.hidden=!I||_||l.open,!(!I||u.hidden)&&(u.replaceChildren(Ku(I)),u.insertAdjacentHTML("beforeend",Fe(i_,16)))}function M(I,Y){const X=u.offsetWidth/2+8;u.style.left=Math.max(X,Math.min(innerWidth-X,I))+"px",u.style.top=Math.max(58,Y)+"px"}function v(){a.hidden||(c.blur(),a.hidden=!0,r.hidden=!1,c.value="")}const S=It("#atlas"),w=It("#routes");let T=0;function R(I=!1){const Y=i.current();if(S.dataset.number=String(Y+1),S.setAttribute("aria-label","切换小岛，当前"+gi[Y].name),It("#nextBoat span").textContent="前往"+gi[gs(Y+1)].name,w.querySelectorAll("button").forEach((X,ft)=>X.setAttribute("aria-pressed",String(Y===ft))),I&&!_){const X=It("#arrival");X.innerHTML=Fe(e[Y],18)+" "+(Y+1)+" · "+gi[Y].name,X.hidden=!1,clearTimeout(T),T=window.setTimeout(()=>X.hidden=!0,1440)}}R(),S.onclick=()=>{const I=w.hidden;y(),w.hidden=!I,S.setAttribute("aria-expanded",String(I))};for(const[I,Y]of w.querySelectorAll("button").entries())Y.onclick=()=>{y(),i.travel(I)};function b(){It("#nextBoat").hidden=!0,w.hidden=!0,S.setAttribute("aria-expanded","false"),s.hidden=!0,o.setAttribute("aria-expanded","false")}function y(){i.unhover(),b(),v()}F_(o,s,i.season,b),o.onclick=()=>{if(!s.hidden){b();return}y(),s.hidden=!1,o.setAttribute("aria-expanded","true")},document.addEventListener("pointerdown",I=>{I.target.closest(".choose,#atlas,#routes")||b()}),h.onclick=()=>{f=!f,i.mute(f),h.innerHTML=Fe(f?P_:ju),h.setAttribute("aria-pressed",String(f)),h.dataset.hint=f?"关闭音效":"开启音效",h.setAttribute("aria-label",h.dataset.hint),i.tone()};function P(I){y(),l.open&&l.close(),_=I,n.hidden=_,i.quiet(I),n.classList.toggle("return",!I)}It("#hide").onclick=()=>P(!0);function U(){_||l.open||(y(),r.hidden=!0,a.hidden=!1,c.focus())}It("#find").onclick=U,a.onpointerdown=I=>{I.target!==c&&(I.preventDefault(),c.focus())},a.addEventListener("focusout",()=>{queueMicrotask(()=>{a.contains(document.activeElement)||v()})}),a.onsubmit=I=>{I.preventDefault();const Y=c.value.trim();if(!Y){c.focus();return}const X=Oc(Y)??Pf(Y);i.open(X)},document.addEventListener("keydown",I=>{if(!(I.target instanceof HTMLInputElement&&I.key!=="Escape")&&!(I.isComposing||I.altKey||I.ctrlKey||I.metaKey||l.open)){if(I.key==="Escape"){I.preventDefault(),_?P(!1):s.hidden&&a.hidden&&i.resetView(),y();return}if(!(!a.hidden||I.repeat)){if(/^[1-6]$/.test(I.key)){y(),i.travel(Number(I.key)-1);return}if(I.key.toLowerCase()==="h"){P(!_);return}I.key==="/"&&!_&&(I.preventDefault(),U())}}});function z(I,Y,X){y(),d.stop(),l.innerHTML=`
      <header>${X?mi("back","返回",o_):""}<h2 id="modal-heading">${I}</h2>${mi("close","关闭",D_)}</header>
      ${Y}`,X&&(It("#back").onclick=X),It("#close").onclick=()=>l.close(),l.open||l.showModal()}l.onclose=()=>d.stop(),l.addEventListener("click",I=>{if(I.target!==l)return;const Y=l.getBoundingClientRect();(I.clientX<Y.left||I.clientX>Y.right||I.clientY<Y.top||I.clientY>Y.bottom)&&l.close()});function q(I,Y,X,ft,At){z(I,`
      <p class="prompt"></p>
      <div class="actions">
        <button class="secondary" id="cancel">取消</button>
        <button class="danger" id="confirm">${X}</button>
      </div>`),It(".prompt").textContent=Y,It("#cancel").onclick=At,It("#confirm").onclick=ft}function V(I,Y){q("删除村民",`确定要从岛上移除「${I.name}」和对应的书签吗？`,"删除",()=>{i.change(i.data().filter(X=>X.id!==I.id)),k()},Y)}function k(){z("岛上村民",`
      <label class="switch">显示头顶昵称<input type="checkbox" id="showNames"></label><div id="list"></div>
      <div class="actions">
        <button id="restore" class="subtle">${Fe(M_,16)}恢复默认</button>
        <button id="create" class="primary">${Fe(R_,17)}新增村民</button>
      </div>`);const I=It("#showNames");I.checked=n.dataset.labels!=="off",I.onchange=()=>{n.dataset.labels=I.checked?"on":"off";try{localStorage.setItem("islet.labels",n.dataset.labels)}catch{}};const Y=It("#list");for(const X of i.data()){const ft=document.createElement("div");ft.className="person-row";const At=document.createElement("button");At.className="person-link",At.append(Ku(X)),At.title=X.url,At.onclick=()=>i.open(X.url);const Xt=document.createElement("span");Xt.textContent=t()[X.area];const $t=document.createElement("button");$t.className="icon",$t.innerHTML=Fe(x_,17),$t.setAttribute("aria-label","编辑 "+X.name),$t.onclick=()=>tt(X,k);const Ot=document.createElement("button");Ot.className="icon delete",Ot.innerHTML=Fe(Zu,17),Ot.setAttribute("aria-label","删除 "+X.name),Ot.onclick=()=>V(X,k),ft.append(At,Xt,$t,Ot),Y.append(ft)}i.data().length||(Y.innerHTML='<p class="prompt">岛上还没有村民，邀请第一位居民吧。</p>'),It("#restore").onclick=()=>q("恢复默认村民","现有书签和人物外观将替换为最初的 10 位村民。","恢复默认",()=>{i.change([],"reset"),l.close()},k),It("#create").onclick=()=>tt(void 0,k)}function tt(I,Y){const X=I?{...I}:{name:"",url:"",area:"field",role:"farmer",coat:"#325da5",hat:"#ffbd32",id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-")};z(I?"编辑村民":"新增村民",`
      <form id="resident">
        <div class="fields">
          <label>网站名称<input name="name" required placeholder="例如，海岛日记" autocomplete="off" maxlength="48"></label>
          <label>村民昵称<input name="nickname" maxlength="16" placeholder="留空使用网站名称" autocomplete="off"></label>
          <label>网站链接<div class="address">${Fe(f_,17)}<input name="url" type="text" required inputmode="url" placeholder="https://example.com" autocomplete="off" spellcheck="false" maxlength="4096"></div></label>
          <div class="character">
            <div id="portrait"></div>
            <div class="traits">
              <div><label for="job">职业</label><button type="button" id="random">${Fe(b_,14)}随机外观</button></div>
              <select id="job">${Object.entries(Fc).map(([_t,Nt])=>`<option value="${_t}">${Nt}</option>`).join("")}</select>
              <div class="dyes">${["帽子","服装"].map((_t,Nt)=>`<label><input id="${Nt?"coat":"hat"}" aria-label="${_t}颜色" type="color">${_t}</label>`).join("")}</div>
            </div>
          </div>
          <fieldset><legend>活动区域</legend><div class="zones">${Object.entries(t()).map(([_t,Nt])=>`<button type="button" data-zone="${_t}">${Nt}</button>`).join("")}</div></fieldset>
        </div>
        <div class="actions">
          ${I?'<button type="button" class="subtle delete" id="remove">'+Fe(Zu,16)+"删除村民</button>":""}
          <button type="submit" class="primary">${Fe(I?r_:Yu,18)}${I?"保存修改":"加入海岛"}</button>
        </div>
      </form>`,Y);const ft=It('[name="name"]'),At=It('[name="url"]');ft.value=X.name;const Xt=It('[name="nickname"]');Xt.value=X.nickname||"",At.value=X.url,ft.oninput=At.oninput=()=>{ft.setCustomValidity(""),At.setCustomValidity("")};const $t=It("#job"),Ot=It("#hat"),K=It("#coat");function nt(){$t.value=X.role,Ot.value=X.hat,K.value=X.coat,d.render(It("#portrait"),X)}nt(),$t.onchange=()=>{X.role=$t.value,nt()},Ot.oninput=K.oninput=()=>{X.hat=Ot.value,X.coat=K.value,nt()};const bt=_t=>_t[Math.floor(Math.random()*_t.length)];It("#random").onclick=()=>{X.role=bt(Object.keys(Fc)),X.hat=bt(qu),X.coat=bt(qu.filter(_t=>_t!==X.hat)),i.tone(720),nt()};const ct=[...l.querySelectorAll("[data-zone]")];function rt(_t){X.area=_t,ct.forEach(Nt=>Nt.setAttribute("aria-pressed",String(Nt.dataset.zone===_t)))}rt(X.area),ct.forEach(_t=>_t.onclick=()=>rt(_t.dataset.zone)),I&&(It("#remove").onclick=()=>V(X,()=>tt(X,Y))),It("#resident").onsubmit=_t=>{_t.preventDefault();const Nt=Oc(At.value);if(!ft.value.trim()){ft.setCustomValidity("请输入网站名称"),ft.reportValidity();return}if(!Nt){At.setCustomValidity("请填写可访问的 HTTP 或 HTTPS 网址"),At.reportValidity();return}X.nickname=Xt.value.trim(),X.name=ft.value.trim(),X.url=Nt;const L=i.data();l.close(),i.change(I?L.map(j=>j.id===X.id?X:j):[...L,X],X.id),i.tone(810)},I||ft.focus()}return It("#add").onclick=()=>tt(),It("#manage").onclick=k,Lf(z,p),{form:tt,showTip:x,placeTip:M,message:p,mark:R,blocked:()=>!w.hidden||l.open||!a.hidden||!s.hidden,quiet:()=>_,restore:()=>P(!1),clear:y}}const je=It("#island"),ml=je.getContext("webgl2",{alpha:!1,antialias:!1}),nn=ml?Kv(je):{view:{yaw:0,pitch:.595,zoom:1},people:{sync:()=>{},hit:()=>{},focus:()=>{},select:()=>{},anchor:()=>null,hide:()=>{}},setTheme:()=>{},slide:()=>{},cancelSlide:()=>{},moving:()=>!1,boatAt:()=>!1},{people:In,view:er}=nn;let ln=ff();In.sync(ln);let Vi,gf=!1;function Bs(i=610){if(!gf||!window.AudioContext)return;Vi??=new AudioContext,Vi.state==="suspended"&&Vi.resume();const t=Vi.createOscillator(),e=Vi.createGain(),n=Vi.currentTime;t.frequency.value=i,e.gain.setValueAtTime(1e-4,n),e.gain.exponentialRampToValueAtTime(.038,n+.017),e.gain.exponentialRampToValueAtTime(1e-4,n+.43),t.connect(e),e.connect(Vi.destination),t.start(),t.stop(n+.46)}let ji="",Ji=!1,Ti="",Qu=0;const $_=()=>Object.assign(er,{yaw:0,pitch:.595,zoom:1});function vf(i){if(!Ji){if(Ji=!0,It("#tip").classList.add("visit"),Bs(880),Cf()){window.open(i,"_blank","noopener,noreferrer"),window.setTimeout(()=>{Ji=!1,It("#tip").classList.remove("visit"),we.clear()},160);return}window.setTimeout(()=>location.assign(i),150)}}window.addEventListener("pageshow",()=>{Ji=!1,It("#tip").classList.remove("visit"),we.clear()});function Un(i){Ji||ji===(i?.id??"")&&!Ti||(i&&ji!==i.id&&Bs(648),ji=i?.id??"",Ti="",In.select(),In.focus(ji),je.classList.toggle("aiming",!!i),we.showTip(i),gl())}function gl(){const i=In.anchor(ji||Ti);i&&we.placeTip(i.x,i.y)}function Z_(i,t=""){Un(),ln=t==="reset"?hf.slice():i,In.sync(ln,t),Qv(ln)||we.message("存储不可用，本次修改仅在当前页面生效");const e=ln.find(n=>n.id===t);e&&(Ti=t,In.select(t),clearTimeout(Qu),requestAnimationFrame(()=>{Ti===t&&(gl(),we.showTip(e),Qu=window.setTimeout(()=>{Ti===t&&Un()},1900))}))}let Ki=eh();function Bc(i,t){if(ml){if(we.clear(),It("#nextBoat").hidden=!0,i===Ki){Pn==="slide"&&nn.cancelSlide();return}nn.slide(i,t??(gs(i-Ki)<=3?1:-1)),Ki=i,we.mark(!0),Bs(490);try{localStorage.setItem("islet.island",String(i))}catch{}}}const we=Y_({travel:Bc,current:()=>Ki,data:()=>ln,change:Z_,season:nn.setTheme,quiet:In.hide,tone:Bs,mute:i=>gf=i,resetView:$_,open:vf,unhover:()=>Un()});ml||(It("#ui").insertAdjacentHTML("beforeend",`<section class="glass help">
    <h2>无法开启 3D 场景</h2>
    <p>请在浏览器中启用硬件加速，使用支持 WebGL 2 的设备重新打开页面。</p>
    <button class="primary" id="fallback-list">查看网站书签</button>
  </section>`),It("#fallback-list").onclick=()=>It("#manage").click(),It(".choose").hidden=!0,It("#hide").hidden=!0,It("#atlas").hidden=!0);window.addEventListener("storage",i=>{t_(i.key)&&(Un(),ln=ff(),In.sync(ln))});const yn=new Map;let us={x:0,y:0,yaw:0,pitch:0},Mi=!1,_i,Pn="",Is=0,_f=!1;function xf(){Pn==="slide"&&nn.cancelSlide(),Pn="",Is=0}let Dr=0,Gr=0;function Mf(){const[i,t]=[...yn.values()];return Math.hypot(i.x-t.x,i.y-t.y)}function yf(i){const t=innerWidth<innerHeight?1.26:1.115;er.zoom=Math.min(t,Math.max(.82,er.zoom*i))}function vl(i){return In.hit(i.clientX,i.clientY,"pointerType"in i&&i.pointerType!=="mouse")}je.addEventListener("pointerdown",i=>{if(!(Ji||i.button!==0)&&(It("#nextBoat").hidden=!0,!(nn.moving()&&!yn.size&&Pn!=="slide"))){if(we.blocked()){we.clear();return}if(yn.set(i.pointerId,{x:i.clientX,y:i.clientY}),je.setPointerCapture(i.pointerId),yn.size>1){Mi=!0,xf(),Dr=Mf(),Un(),clearTimeout(Gr);return}us={x:i.clientX,y:i.clientY,yaw:er.yaw,pitch:er.pitch},Mi=!1,Pn=i.shiftKey?"rotate":"",Is=0,_f=nn.boatAt(i.clientX,i.clientY),_i=we.quiet()?void 0:vl(i),_i&&(Un(_i),i.pointerType==="touch"&&(Gr=window.setTimeout(()=>{_i&&!Mi&&(Mi=!0,we.form(_i))},570)))}});je.addEventListener("pointermove",i=>{if(Ji)return;const{clientX:t,clientY:e}=i;if(!yn.has(i.pointerId)){if(!nn.moving()&&!we.blocked()&&!we.quiet()&&i.pointerType==="mouse"){const s=vl(i);Un(s);const o=!s&&nn.boatAt(t,e);je.classList.toggle("aiming",!!s||o);const a=It("#nextBoat");a.hidden=!o,o&&(a.style.left=t+"px",a.style.top=e-20+"px")}return}if(yn.set(i.pointerId,{x:t,y:e}),yn.size>1){const s=Mf();yf(s/Math.max(1,Dr)),Dr=s;return}const n=t-us.x,r=e-us.y;if(!(Dr>0||Math.hypot(n,r)<6&&!Mi)){if(Mi=!0,clearTimeout(Gr),je.classList.add("dragging"),Un(),Pn||(Pn=Math.abs(n)>Math.abs(r)?"slide":"tilt"),Pn==="slide"){if(Is=n,Math.abs(n)<3){nn.cancelSlide();return}const s=n<0?1:-1;nn.slide(gs(Ki+s),s,Math.min(.96,Math.abs(n)/(innerWidth*.72)));return}Pn==="rotate"&&(er.yaw=Math.max(-.51,Math.min(.51,us.yaw-n*.0046))),er.pitch=Math.max(.46,Math.min(.705,us.pitch+r*.0028))}});je.addEventListener("pointerleave",()=>{It("#nextBoat").hidden=!0,yn.size||Un()});je.addEventListener("pointercancel",()=>{xf(),yn.clear(),Dr=0,clearTimeout(Gr),Un(),je.classList.remove("dragging")});je.addEventListener("pointerup",i=>{if(!yn.delete(i.pointerId)||yn.size)return;if(Dr=0,clearTimeout(Gr),je.classList.remove("dragging"),Pn==="slide"){const e=Is<0?1:-1;Math.abs(Is)>Math.min(innerWidth*.16,112)?Bc(gs(Ki+e),e):nn.cancelSlide(),Pn="";return}if(Mi||we.blocked())return;if(_f&&!_i){Bc(gs(Ki+1),1);return}if(we.quiet()){we.restore();return}if(_i){vf(_i.url);return}const t=document.createElement("span");t.className="ripple",t.style.left=i.clientX+"px",t.style.top=i.clientY+"px",It("#ui").append(t),window.setTimeout(()=>t.remove(),900),Bs(370)});je.addEventListener("contextmenu",i=>{if(i.preventDefault(),clearTimeout(Gr),nn.moving()||we.blocked()||we.quiet()||Mi&&yn.size)return;const t=vl(i);t&&we.form(t)});je.addEventListener("wheel",i=>{i.preventDefault(),we.blocked()||(Un(),yf(Math.exp(-i.deltaY*75e-5)))},{passive:!1});let th=[];window.addEventListener("storage",i=>{i.key==="islet.labels"&&(It("#ui").dataset.labels=i.newValue||"on")});const as=It("#labels");function Sf(){if(as.hidden=nn.moving(),!as.hidden&&!document.hidden&&!we.quiet()&&It("#ui").dataset.labels!=="off"){th!==ln&&(th=ln,as.replaceChildren(...ln.map(s=>{const o=document.createElement("span");return o.textContent=s.nickname||s.name,o})));const i=[],e=Array.from(as.children).map(s=>s.offsetWidth||60),r=innerWidth<660?17:21;for(const s of ln){const o=In.anchor(s.id);o&&i.push([o.x,o.y+11+o.unit*.5+r/2,o.unit*.5])}ln.forEach((s,o)=>{const a=as.children[o],c=In.anchor(s.id);if(a.hidden=!c||s.id===ji||s.id===Ti,!c||a.hidden)return;const l=e[o];let u=c.x,h=c.y+10;for(let d=0;d<=i.length;d++){const f=i.filter(([,p])=>Math.abs(p-h)<r),g=p=>(p+l)/2+3,m=[c.x,...f.flatMap(([p,,x])=>[p-g(x),p+g(x)])].filter(p=>Math.abs(p-c.x)<=l*.57+4&&f.every(([x,,M])=>Math.abs(p-x)>=g(M))).sort((p,x)=>Math.abs(p-c.x)-Math.abs(x-c.x))[0];if(m!==void 0){u=m;break}h-=r}i.push([u,h,l]),a.style.transform="translate("+Math.round(u)+"px,"+Math.round(h)+"px) translate(-50%,-100%)"})}!document.hidden&&(ji||Ti)&&gl(),requestAnimationFrame(Sf)}requestAnimationFrame(Sf);
