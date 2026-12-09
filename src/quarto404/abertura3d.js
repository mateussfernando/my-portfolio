import * as THREE from 'three';
import D from './cena';
const P=(x,y,z)=>new THREE.Vector3(x,z,-y); // coordenadas do Blender -> three
const ss=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
export const DUR=10.9;const PUSH=8.3,FIM=9.4;
function tex(src,wrap){return new Promise((r,x)=>new THREE.TextureLoader().load(src,t=>{t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.NoColorSpace;r(t)},undefined,()=>x(Error(src))))}
// pixel nitido: cada ponto da textura fica chapado e so a emenda e suavizada, do tamanho de um pixel da tela
const PX=`vec3 px(sampler2D m,vec2 u){vec2 s=vec2(textureSize(m,0)),p=u*s,w=fwidth(p),b=floor(p+.5),q=b+clamp((p-b)/max(w,vec2(1e-4)),-.5,.5);q=mix(q,p,step(vec2(1.),w));return textureGrad(m,q/s,dFdx(u),dFdy(u)).rgb;}`;
const LUZ=`vec3 luz(vec3 s){return -log(max(vec3(.02),1.-pow(s,vec3(2.15))))/4.3;}`;
// chaves da camera: t, posicao, alvo, fov (coords Blender)
const K=[
 [0.0,[0,-1.72,1.56],[0,0,1.56],46],
 [1.5,[0,-1.50,1.58],[0,0,1.52],46],
 [2.9,[0.02,-.35,1.60],[-.1,2.4,1.15],58],
 [4.0,[-.05,.55,1.60],[-.75,2.5,1.20],64],
 [5.2,[-.34,1.35,1.56],[-.02,3.2,1.03],60],
 [6.2,[-.10,1.90,1.40],[.10,3.2,.98],55],
 [6.8,[.02,2.02,1.14],[.15,3.0,1.00],52],
 [7.1,[.02,2.02,1.17],[.15,3.0,1.02],51],
 [8.0,[.02,2.06,1.15],[.12,3.0,1.04],49],
 [FIM,[0,2.14,1.13],[.03,3.1,1.085],45]];
const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
function cam(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const k=j=>K[Math.max(0,Math.min(K.length-1,j))];let u=Math.min(1,Math.max(0,(t-K[i][0])/(K[i+1][0]-K[i][0])));
 const g=(s,n)=>cr(k(i-1)[s][n],k(i)[s][n],k(i+1)[s][n],k(i+2)[s][n],u);
 return{p:[0,1,2].map(n=>g(1,n)),l:[0,1,2].map(n=>g(2,n)),f:cr(k(i-1)[3],k(i)[3],k(i+1)[3],k(i+2)[3],u)}}
export async function createIntro(canvas,hero){
 const R=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});R.outputColorSpace=THREE.LinearSRGBColorSpace;R.autoClear=false;
 const names=Object.keys(D.tex),TX={};
 const [lm1,lm2,lm3,lm4]=await Promise.all([tex(D.lm1),...D.lm2.map(q=>tex(q)),...names.map(async n=>TX[n]=await tex(D.tex[n],n!=='city'))]);
 for(const l of[lm1,lm2,lm3,lm4]){l.magFilter=l.minFilter=THREE.LinearFilter;l.generateMipmaps=false;if(l!==lm1)l.format=THREE.RedFormat}
 const U={lm1:{value:lm1},lm2:{value:lm2},lm3:{value:lm3},lm4:{value:lm4},uWin:{value:1},uMon:{value:new THREE.Color(0,0,0)},uHall:{value:new THREE.Color(0,0,0)},uAmb:{value:new THREE.Color(.034,.028,.058)}};
 const scene=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.02,30);
 const VS=`attribute vec2 uv2;varying vec2 vUv,vL;varying vec3 vP;void main(){vUv=uv;vL=uv2;vec4 m=modelViewMatrix*vec4(position,1.);vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*m;}`;
 const mk=(n)=>new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{...U,map:{value:TX[n]},uEm:{value:({rack:.9,tower:.9,rgbkeys:.8,rgbfront:.45,rgbbase:.34,led:.9,mouse:.8,regua:.8})[n]||0}},vertexShader:VS,fragmentShader:`
 uniform sampler2D map,lm1,lm2,lm3,lm4;uniform float uWin,uEm;uniform vec3 uMon,uHall,uAmb;varying vec2 vUv,vL;${PX}
 void main(){vec3 t=px(map,vUv);vec3 c=t*t;vec3 a=texture2D(lm1,vL).rgb;a*=a*${D.S.win.toFixed(2)};vec3 b=vec3(texture2D(lm2,vL).r,texture2D(lm3,vL).r,texture2D(lm4,vL).r);
 vec3 L=a*uWin+b.r*b.r*${D.S.mon.toFixed(2)}*uMon+b.g*b.g*${D.S.hall.toFixed(2)}*uHall+b.b*b.b*uAmb;
 float mx=max(t.r,max(t.g,t.b)),mn=min(t.r,min(t.g,t.b));vec3 e=uEm*step(.8,mx)*step(.45,mx-mn)*c;gl_FragColor=vec4(c*L+e,1.);}`});
 const f=new Int16Array(await(await fetch(D.bin)).arrayBuffer()),n=D.meta.n,fl=(a,b,k)=>Float32Array.from(f.subarray(a,b),v=>v/k);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(fl(0,n*3,4000),3));g.setAttribute('uv',new THREE.BufferAttribute(fl(n*3,n*5,2000),2));g.setAttribute('uv2',new THREE.BufferAttribute(fl(n*5,n*7,32000),2));
 const ix=[];let b0=0;D.meta.groups.forEach((q,k)=>{const s0=ix.length;for(const[ni,nj,c]of q.runs)for(let z=0;z<c;z++){for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const a=b0+j*(ni+1)+i,d=a+ni+1;ix.push(a,a+1,d+1,a,d+1,d)}b0+=(ni+1)*(nj+1)}g.addGroup(s0,ix.length-s0,k)});g.setIndex(ix);
 const room=new THREE.Mesh(g,D.meta.groups.map(q=>mk(q.mat)));room.frustumCulled=false;scene.add(room);
 // porta
 const dg=new THREE.BoxGeometry(.9,2.1,.05);dg.translate(.45,1.05,0);{const u=dg.attributes.uv;for(let i=0;i<16;i++)u.setX(i,.02+.03*u.getX(i))}
 const dm=new THREE.ShaderMaterial({uniforms:{...U,map:{value:TX.door}},vertexShader:`varying vec2 vUv;varying vec3 vP,vN;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform sampler2D map;uniform vec3 uHall,uAmb;uniform float uWin;varying vec2 vUv;varying vec3 vP,vN;${PX}void main(){vec3 c=px(map,vUv);c*=c;vec3 d=vec3(0.,2.35,.95)-vP;float r=dot(d,d);float l=max(0.,dot(normalize(d),normalize(vN)))*1.5/(r+.15);vec3 w=normalize(vec3(-2.,1.6,-1.9)-vP);gl_FragColor=vec4(c*(uHall*l+uAmb*1.5+uWin*vec3(.02,.05,.08)*max(0.,dot(w,normalize(vN)))),1.);}`});
 const door=new THREE.Group();door.position.copy(P(-.45,-.07,0));door.add(new THREE.Mesh(dg,dm));scene.add(door);
 // cidade fora da janela
 for(const[n,x,y,z,w]of[['cidade1',-7,5.8,1.35,11.5],['cidade2',-5.6,4,1.4,9.2],['cidade3',-4.3,3.1,1.45,7]]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/2),new THREE.ShaderMaterial({uniforms:{map:{value:TX[n]}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D map;varying vec2 vUv;${LUZ}${PX}void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(luz(px(map,vUv)),1.);}`}));m.position.copy(P(x,y,z));m.rotation.y=Math.PI/2;scene.add(m)}
 // lampada do corredor
 const bulb=new THREE.Mesh(new THREE.BoxGeometry(.1,.03,.1),new THREE.MeshBasicMaterial({color:0}));bulb.position.copy(P(0,-.95,2.53));scene.add(bulb);
 // feixes de luz
 const add=(v,fr,u={})=>new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:v,fragmentShader:fr});
 const rp=[],ru=[];for(let i=0;i<9;i++){const z=1.98-i*.1,a=[-1.97,1.26,z],b=[-1.97,2.64,z],dir=[3.4*.85,.4*.85,-2.35*.85],c=a.map((v,j)=>v+dir[j]),e=b.map((v,j)=>v+dir[j]);for(const[q,u]of[[a,[0,0]],[b,[1,0]],[e,[1,1]],[a,[0,0]],[e,[1,1]],[c,[0,1]]]){const v=P(...q);rp.push(v.x,v.y,v.z);ru.push(...u)}}
 const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(rp,3));rg.setAttribute('uv',new THREE.Float32BufferAttribute(ru,2));
 const rays=new THREE.Mesh(rg,add(`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`uniform float uWin;varying vec2 vUv;void main(){float s=smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x)*(1.-smoothstep(.44,.52,abs(vUv.x-.5)*0.+abs(fract(vUv.x*2.)-.5)));gl_FragColor=vec4(vec3(.10,.55,.75)*.0013*uWin*s*pow(1.-vUv.y,1.4),1.);}`,{uWin:U.uWin}));scene.add(rays);
 // poeira
 const dp=[];for(let i=0;i<70;i++){const v=P(-1.8+Math.random()*2.6,.6+Math.random()*2.6,.3+Math.random()*1.8);dp.push(v.x,v.y,v.z)}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(dp,3));const uT={value:0},uS={value:1};
 scene.add(new THREE.Points(pg,add(`uniform float uT,uS;varying float a;void main(){vec3 p=position;p.y+=sin(uT*.4+p.x*9.)*.06;p.x+=sin(uT*.3+p.z*7.)*.07;a=.5+.5*sin(uT*1.3+p.x*40.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=1.6*uS;}`,`varying float a;void main(){gl_FragColor=vec4(vec3(.25,.5,.6)*.16*a*smoothstep(.5,.2,length(gl_PointCoord-.5)),1.);}`,{uT,uS})));
 // telas: a cor que sai no fim e a mesma da imagem (desfaz a exposicao do pos)
 const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.colorSpace=THREE.NoColorSpace;return[c.getContext('2d'),t]};
 const[x,st]=tela(1424,800),uG={value:1},uN={value:0};
 const vsh=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(.6,.3375),new THREE.ShaderMaterial({uniforms:{map:{value:st},uG},vertexShader:vsh,fragmentShader:`uniform sampler2D map;uniform float uG;varying vec2 vUv;${LUZ}${PX}void main(){gl_FragColor=vec4(luz(px(map,vUv))+mix(vec3(.0022,.0010,.0022),vec3(.0012,.0010,.0022),vUv.y)*uG,1.);}`}));screen.position.copy(P(0,3.0985,1.1));scene.add(screen);
 const FALA=[['mateus@quarto404:~$ ','#6fe8ff'],['abrir blog\n','#ffffff'],['procurando página ...\n','#b9add4'],['erro 404: ','#ff6ab8'],['não encontrada\n\n','#b9add4'],['então eu escrevo.','#ffffff']];let stage;
 function drawScreen(t){const o=t-7.15,s=o<0?'off':o<.2?'a'+Math.floor(o/.04):o<1.65?'b'+Math.min(99,Math.floor((o-.2)/.035)):o<2.65?'c'+Math.floor((o-1.65)*60):'h';if(s===stage)return;stage=s;st.needsUpdate=true;
  x.imageSmoothingEnabled=false;x.fillStyle='#000';x.fillRect(0,0,1424,800);if(s==='off')return;if(s==='h'){x.drawImage(hero,0,0,1424,800);return}
  const g=s[0]==='a'?(+s.slice(1)+1)/5:1;x.fillStyle=`rgb(${22*g|0},${15*g|0},${44*g|0})`;x.fillRect(0,0,1424,800);if(s[0]==='a')return;
  const em=C.aspect<1,q=em?80:96;x.font=q+'px VT323, monospace';x.textBaseline='top';let n=s[0]==='c'?999:(+s.slice(1)+1)*3.2|0,mx=em?210:88,px=mx,py=128;for(const[f,c]of FALA){x.fillStyle=c;for(const h of f){if(n--<=0)break;if(h==='\n'){px=mx;py+=q*1.1|0}else{x.fillText(h,px,py);px+=x.measureText(h).width}}}x.fillStyle='#cfc6ea';x.fillRect(px+6,py+q*.14|0,q*.36|0,q*.72|0);if(s[0]==='c'){x.globalAlpha=ss(0,60,+s.slice(1));x.drawImage(hero,0,0,1424,800);x.globalAlpha=1}}
 // notebook: editor de codigo
 const[v,vt]=tela(512,306),ng=new THREE.BufferGeometry(),C4=D.meta.nb;ng.setAttribute('position',new THREE.Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>C4[i]),3));ng.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));
 scene.add(new THREE.Mesh(ng,new THREE.ShaderMaterial({side:THREE.DoubleSide,uniforms:{map:{value:vt},uN},vertexShader:vsh,fragmentShader:`uniform sampler2D map;uniform float uN;varying vec2 vUv;${LUZ}void main(){gl_FragColor=vec4(luz(texture2D(map,vUv).rgb)*uN+vec3(.004,.003,.007)*(1.-uN),1.);}`})));
 const nbk=room.material[D.meta.groups.findIndex(q=>q.mat==='nbkeys')].uniforms.uEm;
 const COD=`import { useEffect } from 'react'
import * as THREE from 'three'
import posts from './posts'

// a luz ja vem pronta do Blender
const luz = carregar('neon.webp')

function abrirPorta(t) {
  const giro = suave(1.3, 2.7, t)
  porta.rotation.y = giro * 1.82
  if (giro === 1) entrar()
}

function ligarMonitor(t) {
  if (t < 7.15) return
  tela.texto('PROCURANDO PAGINA')
  tela.texto('ERRO 404')
  abrirBlog()
}

export default function Quarto() {
  useEffect(() => ligarMonitor, [])
  return (
    <Blog nome="Quarto 404">
      {posts.map(post => (
        <Post key={post.id} {...post} />
      ))}
    </Blog>
  )
}`.split('\n'),TK=/(\/\/.*)|('[^']*'|"[^"]*")|\b(import|from|const|function|return|if|export|default|as)\b|(\b\d[\d.]*)|([A-Za-z_]\w*)(?=\()|(<\/?[A-Z]\w*)|([A-Za-z_]\w*)|(\s+)|(.)/g,TC=['','#6a9955','#d69d85','#c586c0','#b5cea8','#dcdcaa','#4ec9b0','#9cdcfe','','#c8cbd6'];
 const R4=(c,a,b,w,h)=>{v.fillStyle=c;v.fillRect(a,b,w,h)},tx=(q,a,b,c)=>{v.fillStyle=c;v.fillText(q,a,b);return a+v.measureText(q).width},fo=q=>v.font=q+'px "IBM Plex Mono", monospace';let vs=-1;
 function drawCode(t){const n=t<5.3?0:Math.floor(t*12);if(n===vs)return;vs=n;vt.needsUpdate=true;v.textBaseline='alphabetic';
  R4('#1b1d29',0,0,512,306);R4('#2a2d3c',0,0,512,19);R4('#3a3e52',170,4,172,11);fo(8);tx('quarto-404',232,13,'#b9bfd6');R4('#9aa1bd',456,9,7,1);v.strokeStyle='#9aa1bd';v.strokeRect(474.5,5.5,7,7);v.beginPath();v.moveTo(492,5);v.lineTo(499,12);v.moveTo(499,5);v.lineTo(492,12);v.stroke();
  R4('#232634',0,19,24,271);for(let i=0;i<5;i++){v.strokeStyle=i?'#7d84a0':'#e2e6f4';v.strokeRect(7.5,28.5+i*25,9,10);R4(v.strokeStyle,10,32+i*25,4,1)}R4('#4aa3ff',0,24,2,20);
  R4('#20222f',24,19,88,271);fo(8.5);tx('QUARTO-404',32,33,'#aab0c8');['app','blog','skills','hero.js','intro.js','posts.js','quarto.jsx','tex.py'].forEach((f,i)=>{const y=50+i*17;if(i===6)R4('#35406a',24,y-12,88,17);R4(i<3?'#d7a95c':f.endsWith('py')?'#5aa7e0':'#e6cf5a',32+(i>2?6:0),y-6,6,6);tx(f,44+(i>2?5:0),y,i===6?'#ffffff':'#b4b9cf')});
  R4('#252837',112,19,400,22);R4('#181a25',112,19,96,22);R4('#4aa3ff',112,19,96,2);tx('quarto.jsx',128,34,'#ffffff');tx('posts.js',226,34,'#9499b2');
  R4('#181a25',112,41,400,172);fo(10);const ini=8,vis=13;let left=Math.max(0,COD.slice(ini,ini+7).join(' ').length+Math.floor((t-5.4)*48)),cx=142,cy=54;
  for(let i=0;i<vis;i++){const l=COD[ini+i],y=54+i*12.6|0;tx(String(ini+i+1).padStart(2),120,y,'#5a6080');if(left<=0||l===undefined)continue;cx=142;cy=y;for(const m of l.slice(0,left).matchAll(TK)){const k=m.slice(1).findIndex(q=>q!==undefined)+1;cx=tx(m[0],cx,y,TC[k]||'#d4d7e2')}left-=l.length+1}
  if(n%8<5)R4('#ffffff',cx+1,cy-9,1.5,11);COD.forEach((l,i)=>R4(['#54597a','#6a4f74','#4f6a74'][i%3],478,48+i*4.4,Math.min(26,l.trim().length*.7),2));
  R4('#14161f',112,213,400,77);R4('#34384e',112,213,400,1);fo(9.5);let e=tx('~/quarto404 $ ',122,229,'#4ee07a');tx('npm run dev',e,229,'#d4d7e2');tx('pronto em 404ms',122,245,'#4ee07a');tx('localhost:3000',122,261,'#6fe8ff');e=tx('~/quarto404 $ ',122,277,'#4ee07a');if(n%10<6)R4('#d4d7e2',e,268,6,11);
  R4('#0a74cc',0,290,512,16);fo(8.5);tx('main',10,301,'#ffffff');tx('UTF-8   JSX',440,301,'#ffffff')}
 // fumaca do cafe: dois fios subindo
 const fp=[],fs=[];for(let i=0;i<64;i++){const q=P(-.46+(i%2?.012:-.012),2.85,.835);fp.push(q.x,q.y,q.z);fs.push(i/64,i%2)}
 const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));fg.setAttribute('s',new THREE.Float32BufferAttribute(fs,2));
 scene.add(new THREE.Points(fg,add(`attribute vec2 s;uniform float uT,uS;varying float a;void main(){float k=s.x;vec3 p=position;p.y+=k*.16;p.x+=sin(k*6.-uT*1.6+s.y*2.4)*.009*(k+.1);a=sin(k*3.14159)*(.6+.4*sin(k*7.-uT*1.7+s.y*3.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uS*(5.+k*13.);}`,`varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.42,.36,.5)*.016*max(a,0.)*smoothstep(.5,0.,d),1.);}`,{uT,uS})));
 // pos: cena na resolucao da tela com borda suavizada, brilho suave por cima
 const gl=R.getContext(),cel=matchMedia('(pointer:coarse)').matches;let ms=0;try{const a=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES);ms=Math.min(4,a&&a.length?a[0]:0)}catch{}
 const ps=new THREE.Scene(),pc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qd=new THREE.Mesh(new THREE.PlaneGeometry(2,2));qd.frustumCulled=false;ps.add(qd);
 const fx=(u,f)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:'varying vec2 v;'+f});
 const mB=fx({t:{value:null},p:{value:new THREE.Vector2()}},`uniform sampler2D t;uniform vec2 p;void main(){vec3 o=vec3(0.);float n=0.;for(int i=0;i<4;i++){vec2 d=vec2(i==0||i==2?-1.:1.,i<2?-1.:1.);vec3 c=texture2D(t,v+d*p).rgb;float w=1./(1.+max(c.r,max(c.g,c.b)));o+=c*w;n+=w;}o/=n;float l=max(o.r,max(o.g,o.b));gl_FragColor=vec4(min(o*smoothstep(.45,1.5,l),vec3(1.6)),1.);}`);
 const mG=fx({t:{value:null},d:{value:new THREE.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227027;c+=(texture2D(t,v+d*1.384615).rgb+texture2D(t,v-d*1.384615).rgb)*.316216;c+=(texture2D(t,v+d*3.230769).rgb+texture2D(t,v-d*3.230769).rgb)*.070270;gl_FragColor=vec4(c,1.);}`);
 const pm=fx({t:{value:null},b:{value:null},p:{value:new THREE.Vector2()},f:{value:0},k:{value:0}},`uniform sampler2D t,b;uniform vec2 p;uniform float f,k;
 vec3 tm(vec3 c){return pow(1.-exp(-c*4.3),vec3(1./2.15));}
 void main(){vec3 h=texture2D(t,v).rgb,c=tm(h+texture2D(b,v).rgb*.20*(1.-k));
 vec3 m=.25*(tm(texture2D(t,v+vec2(p.x,0.)).rgb)+tm(texture2D(t,v-vec2(p.x,0.)).rgb)+tm(texture2D(t,v+vec2(0.,p.y)).rgb)+tm(texture2D(t,v-vec2(0.,p.y)).rgb));
 c+=clamp(c-m,-.06,.06)*.30*(1.-k);c=clamp(c,0.,1.);
 c=mix(c,c*c*(3.-2.*c),.16*(1.-k));vec2 w=v-.5;c*=1.-dot(w,w)*.22*(1.-k);
 c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c*f,1.);}`);
 let rt,b1,b2,Q=1;
 function size(){const w=innerWidth,h=innerHeight;let d=Math.min(devicePixelRatio||1,2);d*=Math.min(1,Math.sqrt((cel?2e6:3.4e6)/(w*h*d*d)))*Q;const W=Math.max(2,Math.round(w*d)),H=Math.max(2,Math.round(h*d));R.setPixelRatio(1);R.setSize(W,H,false);[rt,b1,b2].forEach(x=>x?.dispose());
  rt=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,samples:ms,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});const o={type:THREE.HalfFloatType,depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};b1=new THREE.WebGLRenderTarget(Math.ceil(W/4),Math.ceil(H/4),o);b2=new THREE.WebGLRenderTarget(Math.ceil(W/4),Math.ceil(H/4),o);
  pm.uniforms.t.value=rt.texture;pm.uniforms.b.value=b1.texture;pm.uniforms.p.value.set(1/W,1/H);mB.uniforms.t.value=rt.texture;mB.uniforms.p.value.set(1/W,1/H);uS.value=Math.min(W*1.2,H)/900;C.aspect=w/h}
 const passa=(m,to)=>{qd.material=m;R.setRenderTarget(to);R.render(ps,pc)};
 size();addEventListener('resize',size);
 const V=new THREE.Vector3();
 function render(t){uT.value=t;const q=cam(Math.min(t,FIM)),tall=C.aspect<1;
  if(tall){const c=1-ss(5.4,6.6,t);q.p[0]*=c;q.l[0]=q.l[0]*c+.52*ss(4.8,5.6,t)*(1-ss(5.9,6.8,t))}
  let fov=q.f*(tall?1.28:1);
  // entra na tela ate ela cobrir a janela inteira, igual ao topo do blog
  if(t>PUSH){let e=Math.min(1,(t-PUSH)/(DUR-PUSH));e=e*e*e*(e*(e*6-15)+10);const h=Math.min(.3375,.6/C.aspect),y=3.0985-h/2/Math.tan(19*Math.PI/180)*.99,m=(a,b)=>a+(b-a)*e;const d0=3.0985-q.p[1];q.p=[m(q.p[0],0),3.0985-d0*Math.pow((3.0985-y)/d0,e),m(q.p[2],1.1)];q.l=[m(q.l[0],0),3.3,m(q.l[2],1.1)];fov=m(fov,38)}
  const walk=ss(1.6,2.4,t)*(1-ss(6.1,6.7,t)),bob=Math.sin(t*8.4)*.011*walk,sway=Math.sin(t*4.2)*.008*walk,br=Math.sin(t*1.7)*.004*(1-ss(8.3,10,t));
  C.position.copy(P(q.p[0]+sway,q.p[1],q.p[2]+bob+br));V.copy(P(q.l[0]+sway*.5,q.l[1],q.l[2]+bob*.5));C.up.set(Math.sin(t*4.2)*.006*walk,1,0);C.lookAt(V);
  C.fov=Math.min(84,fov);C.updateProjectionMatrix();uG.value=1-ss(7.15,7.4,t);uN.value=t<5.4?0:t<5.5?.5:t<5.58?.1:ss(5.4,5.9,t);nbk.value=uN.value*.9;pm.uniforms.k.value=ss(9.3,10.7,t);
  // porta abre
  door.rotation.y=ss(1.35,2.75,t)*1.82;
  // corredor piscando
  let fl=.85+.15*Math.sin(t*31);if((t>.55&&t<.63)||(t>.78&&t<.84))fl=.06;const hi=fl*ss(.05,.5,t)*(1-.75*ss(4.0,5.4,t));U.uHall.value.setRGB(1.0*hi,.36*hi,.22*hi);bulb.material.color.setRGB(2.4*hi,1.1*hi,.6*hi);
  // neon da rua
  U.uWin.value=.9+.1*Math.sin(t*2.1);
  // monitor
  const o=t-7.15,m=U.uMon.value;if(o<0)m.setRGB(0,0,0);else if(o<1.65){const a=Math.min(1,o/.25);m.setRGB(.42*a,.36*a,.72*a)}else{const a=ss(1.65,2.65,o);m.setRGB(.42+.4*a,.36+.26*a,.72+.9*a)}
  drawScreen(t);drawCode(t);
  pm.uniforms.f.value=ss(0,.35,t);
  R.setRenderTarget(rt);R.setClearColor(0x000000);R.clear();R.render(scene,C);passa(mB,b1);for(const r of[1,2.2]){mG.uniforms.t.value=b1.texture;mG.uniforms.d.value.set(r/b1.width,0);passa(mG,b2);mG.uniforms.t.value=b2.texture;mG.uniforms.d.value.set(0,r/b1.height);passa(mG,b1)}passa(pm,null)}
 return{render,size,leve(){Q*=.75;size();return Q},destroy(){removeEventListener('resize',size);scene.traverse(o=>{o.geometry?.dispose?.();[].concat(o.material||[]).forEach(m=>m.dispose())});Object.values(TX).forEach(t=>t.dispose());[lm1,lm2,lm3,lm4].forEach(t=>t.dispose());[rt,b1,b2,mB,mG,pm].forEach(x=>x.dispose());R.dispose();R.forceContextLoss?.()}}
}
