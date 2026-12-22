
// The 3D cabinet at the top of the stories list, in plain WebGL: drag to turn it, tap a number for that part's story.
// The cabinet's outline is traced from the real side art. If anything fails, the section goes and the list below stays.
(() => {
const box_ = document.getElementById('cabinet'), gone = () => box_.remove();
// pictures: [file, left edge of the 400 x 254 screen in it]
const SCREENS = { fire: ['../img/stories/fire_three.webp', 408], midway: ['../img/shots/arcade_stats_menu.webp', 0], shove: ['../img/stories/shove_seq.webp', 408],
  opmenu: ['../img/stories/opmenu_tournament.webp', 408], heads: ['../img/shots/arcmu_bighead.webp', 0], records: ['../img/stories/records_tables.webp', 0], comeback: ['../img/stories/comeback_shotpct.webp', 0] };
const ART = { logo: '../img/logo_nbajam.webp', marquee: '../img/cabinet/marquee.jpg', panel: '../img/cabinet/panel.jpg', left: '../img/cabinet/side_left.jpg', right: '../img/cabinet/side_right.jpg' };
// part, title, line, link, anchor, outward normal, camera [target, yaw, pitch, distance], screen picture
const P=[
['Marquee','All the secret codes','Every version, every code, searchable.','../codes.html',[.35,1.87,.1],[0,0,1],[[0,1.62,0],.25,.0,1.7],'logo'],
['Screen','How to catch fire','Three in a row lights it. What puts it out, and a rule that was never switched on.','arcade-on-fire.html',[.27,1.35,-.02],[0,.6,.8],[[0,1.22,.05],0,.35,1.6],'fire'],
['Speakers','The lines the arcade never said','Calls recorded for the game that nobody heard. Listen to them.','te-unused-commentary.html',[-.2,1.57,-.01],[0,-.3,1],[[-.05,1.5,0],-.3,-.05,1.5],'comeback'],
['Joystick','The Secret Midway Menu','Two codes in attract mode open a hidden stats screen.','arcade-secret-midway-menu.html',[-.47,1.07,.36],[0,1,.6],[[-.2,.93,.4],-.3,.75,1.5],'midway'],
['Buttons','What a shove really does','A shove that reaches someone nearly always floors him.','arcade-shoving.html',[.43,.96,.43],[0,1,.6],[[.2,.93,.4],.3,.75,1.5],'shove'],
['Coin door','The settings behind the coin door','What an arcade owner could change, and settings the menu never shows.','arcade-operator-menu.html',[0,.45,.47],[0,0,1],[[0,.42,.4],-.3,.1,1.7],'opmenu'],
['Side','Big heads are the real heads','Every head is a shrunk photo. The code just shrinks it less.','big-heads.html',[.39,.75,-.13],[1,0,0],[[.2,.95,0],1.2,.08,2.9],'heads'],
['Back','The cabinet remembers you','Initials, five leaderboards, and 23 records already saved on day one.','arcade-records.html',[0,1,-.48],[0,0,-1],[[0,1,-.3],2.75,.1,2.8],'records']];
const stage=box_.querySelector('.stage'),cv=stage.querySelector('canvas'),gl=cv.getContext('webgl2');
if(!gl)return gone();
cv.addEventListener('webglcontextlost',gone);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---- vectors
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b,k=1)=>a.map((v,i)=>v+b[i]*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)o[c*4+r]+=a[k*4+r]*b[c*4+k];return o};
const persp=(f,a,n,z)=>{const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0])};
const ortho=(s,n,z)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(z-n),0,0,0,-(z+n)/(z-n),1]);
const look=(e,t)=>{const f=nrm(sub(t,e)),s=nrm(cross(f,[0,1,0])),u=cross(s,f);return new Float32Array([s[0],u[0],-f[0],0,s[1],u[1],-f[1],0,s[2],u[2],-f[2],0,-dot(s,e),-dot(u,e),dot(f,e),1])};
// ---- geometry: pos3 normal3 uv2 colour3 material1
const V=[];
const vtx=(p,n,u,c,m)=>V.push(...p,...n,...u,...c,m);
const A=2048;
function quad(a,b,c,d,col,m=0,r=[0,0,0,0]){const n=nrm(cross(sub(d,a),sub(b,a))),u=[[r[0],r[1]],[r[0]+r[2],r[1]],[r[0]+r[2],r[1]+r[3]],[r[0],r[1]+r[3]]].map(q=>m==3?q:[q[0]/A,q[1]/A]);
 for(const i of[0,1,2,0,2,3])vtx([a,b,c,d][i],n,u[i],col,m)}
function box(x0,x1,y0,y1,z0,z1,c,m=0){const q=(...p)=>quad(...p,c,m);
 q([x0,y1,z1],[x1,y1,z1],[x1,y0,z1],[x0,y0,z1]);q([x0,y1,z0],[x1,y1,z0],[x1,y0,z0],[x0,y0,z0]);q([x0,y1,z0],[x0,y1,z1],[x0,y0,z1],[x0,y0,z0]);
 q([x1,y1,z0],[x1,y1,z1],[x1,y0,z1],[x1,y0,z0]);q([x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]);q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1])}
const DN=nrm([0,.38,.08]),DZ=nrm([0,-.08,.38]),DX=[1,0,0];
const on=(o,x,y,z)=>add(add(add(o,DX,x),DN,y),DZ,z);
function lathe(o,pts,col,m,N=20){const nv=(a,l)=>nrm(on([0,0,0],Math.cos(a)*l[0],l[1],Math.sin(a)*l[0]));
 for(let j=0;j<pts.length-1;j++){const[r0,y0,q0]=pts[j],[r1,y1,q1]=pts[j+1],e=[y1-y0,r0-r1].map(v=>v/(Math.hypot(y1-y0,r0-r1)||1));
 for(let i=0;i<N;i++){const a=i/N*6.2832,b=(i+1)/N*6.2832,g=(t,r,y,n)=>vtx(on(o,Math.cos(t)*r,y,Math.sin(t)*r),nv(t,n||e),[0,0],col,m);
 g(a,r0,y0,q0);g(b,r0,y0,q0);g(b,r1,y1,q1);g(a,r0,y0,q0);g(b,r1,y1,q1);g(a,r1,y1,q1)}}}
function ears(p){const ix=p.map((_,i)=>i),out=[],ar=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});s=Math.sign(s);
 for(let g=0;ix.length>3&&g<500;g++)for(let i=0;i<ix.length;i++){const[a,b,c]=[ix[(i+ix.length-1)%ix.length],ix[i],ix[(i+1)%ix.length]];
 if(ar(p[a],p[b],p[c])*s<=1e-9)continue;if(ix.some(k=>k!=a&&k!=b&&k!=c&&[[a,b],[b,c],[c,a]].every(([u,v])=>ar(p[u],p[v],p[k])*s>=0)))continue;out.push([a,b,c]);ix.splice(i,1);break}
 out.push(ix);return out}
const blk=[.012,.012,.015],D=.54,DL=.388,O0=[0,.97,.25];
const deckAt=(x,y)=>[(x-700)/1400*2*D,y/500*DL]; // a spot on the flattened panel photo
const STICK=[[160,192,0],[467,282,0],[851,318,1],[1197,300,1]],BLUE=[.01,.09,.6],RED=[.75,.015,.015],WHITE=[.8,.8,.8],ORANGE=[.9,.16,.01];
const BTN=[[196,330,WHITE],[240,274,RED],[290,330,BLUE],[566,369,WHITE],[612,300,RED],[670,322,BLUE],[955,368,WHITE],[990,300,RED],[1045,288,BLUE],[1298,225,WHITE],[1243,166,RED],[1255,105,BLUE],[278,66,ORANGE],[566,66,ORANGE],[845,68,ORANGE],[1120,70,ORANGE]];
function build(){
 // outline traced from the side art: [z,y]
 const pf=[[-.466,.004],[-.466,1.78],[.083,1.873],[.121,1.653],[-.150,1.52],[-.168,1.497],[-.155,1.47],[.25,.955],[.258,.94],[.258,.762],[.444,.76],[.444,.004]],W=.35;
 for(let i=0;i<pf.length-1;i++){const a=pf[i],b=pf[i+1];quad([-W,a[1],a[0]],[W,a[1],a[0]],[W,b[1],b[0]],[-W,b[1],b[0]],i?blk:[.035,.028,.022])}
 for(const sd of[-1,1]){const xi=sd*W,xo=sd*.375,Y=sd<0?0:1010,uv=([z,y])=>{const u=((z+.47)/.0019+6)/491;return[(1550+(sd<0?u:1-u)*490)/A,(Y+992-y/.0019)/A]};
  for(const t of ears(pf))for(const x of[xi,xo])for(const i of t)vtx([x,pf[i][1],pf[i][0]],[sd*(x==xo?1:-1),0,0],uv(pf[i]),x==xo?[1,1,1]:blk,x==xo?1:0);
  pf.forEach((a,i)=>{const b=pf[(i+1)%pf.length];quad([xi,a[1],a[0]],[xo,a[1],a[0]],[xo,b[1],b[0]],[xi,b[1],b[0]],[.02,.02,.022],4)})}
 // back: vents, door, lock
 for(let i=0;i<7;i++)box(-.2,.2,1.35+i*.035,1.36+i*.035,-.472,-.466,[.005,.005,.005]);
 box(-.24,.24,.6,1.15,-.474,-.466,[.07,.055,.04]);box(.18,.2,.86,.9,-.482,-.474,[.6,.6,.6],6);
 // a panel lying on the slope between two outline points, w wide, from t0 to t1 of the way, lifted by e
 const slope=(a,b,w,t0,t1,e,col,m,rg)=>{const d=nrm([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],p=(x,t)=>[x,a[1]+(b[1]-a[1])*t+n[1]*e,a[0]+(b[0]-a[0])*t+n[0]*e];quad(p(-w,t0),p(w,t0),p(w,t1),p(-w,t1),col,m,rg)};
 slope(pf[2],pf[3],.347,.03,.97,.004,[1,1,1],2,[2,2,1020,298]);
 slope(pf[3],pf[4],.33,.06,.94,.003,[1,1,1],1,[512,950,1024,160]);
 slope(pf[6],pf[7],.315,.10,.90,.004,[.02,.02,.023],4);
 slope(pf[6],pf[7],.285,.15,.80,.010,[1,1,1],3,[0,0,1,1]);
 slope(pf[6],pf[7],.24,.835,.885,.008,[1,1,1],1,[512,1120,800,60]);
 // control deck: the real panel photo on a black box
 const o=O0,c=(x,z,y=0)=>on(o,x,y,z);
 quad(c(-D,0),c(D,0),c(D,DL),c(-D,DL),[.5,.5,.5],1,[0,310,1400,500]);
 quad(c(-D,DL),c(D,DL),c(D,DL,-.012),c(-D,DL,-.012),[.02,.02,.02],4);quad(c(-D,0,-.012),c(D,0,-.012),c(D,DL,-.012),c(-D,DL,-.012),blk);
 for(const x of[-D,D])quad(c(x,0),c(x,DL),c(x,DL,-.012),c(x,0,-.012),[.02,.02,.02]);
 const F=.515,z=.605,T=.885,B0=.745;quad([-F,T,z],[F,T,z],[F,B0,z],[-F,B0,z],[1,1,1],1,[0,830,1400,110]);quad([-F,B0,.2],[F,B0,.2],[F,B0,z],[-F,B0,z],blk);
 for(const x of[-F,F]){quad([x,.955,.258],[x,T,z],[x,B0,z],[x,B0,.258],[1,1,1],1,[500,830,400,110])}quad([-F,.955,.2],[F,.955,.2],[F,B0,.2],[-F,B0,.2],blk);
 for(const[x,y,q]of BTN){const[X,Z]=deckAt(x,y),p=on(o,X,0,Z);lathe(p,[[.021,0],[.021,.006],[.015,.008]],q,4);lathe(p,[[.0145,.006],[.0145,.014,[.7,.7]],[.010,.017,[.2,1]],[0,.017,[0,1]]],q,4)}
 // coin door: slots above, cash box below
 box(-.15,.15,.40,.69,.444,.452,[.03,.03,.033],4);box(-.17,.17,.08,.36,.444,.452,[.03,.03,.033],4);
 for(const x of[-.05,.05]){box(x-.028,x+.028,.56,.64,.452,.462,[.03,.03,.03],4);box(x-.018,x+.018,.575,.625,.462,.465,[.95,.05,.02],5);box(x-.03,x+.03,.44,.49,.452,.458,[.012,.012,.012],4)}
 for(const y of[.52,.22])box(.115,.13,y,y+.02,.452,.46,[.7,.7,.7],6);
 // the tall bat-top sticks
 for(const[x,y,q]of STICK){const[X,Z]=deckAt(x,y),p=on(o,X,0,Z);lathe(p,[[.036,.001],[.03,.007],[0,.007]],[.03,.03,.03],4);
  lathe(p,[[.007,.005],[.008,.03],[.013,.062,[1,-.1]],[.0155,.082,[1,.05]],[.013,.096,[.8,.6]],[.007,.103,[.4,.9]],[0,.105,[0,1]]],q?RED:BLUE,4)}
}
// ---- painted panels
const im={};let atlas;
function paint(){const c=atlas=document.createElement('canvas');c.width=c.height=A;const x=c.getContext('2d'),F=(s,f='Anton,Impact,sans-serif')=>x.font=s+'px '+f;
 const clip=(X,Y,w,h,f)=>{x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.translate(X,Y);f(w,h);x.restore()};
 x.imageSmoothingQuality='high';x.drawImage(im.marquee,0,0,1024,302);x.drawImage(im.panel,0,310,1400,500);x.drawImage(im.left,1550,0,490,1000);x.drawImage(im.right,1550,1010,490,1000);
 clip(0,830,1400,110,(w,h)=>{x.fillStyle='#08080a';x.fillRect(0,0,w,h);x.fillStyle='#1c50c8';x.fillRect(0,10,w,6);x.fillStyle='#d8481c';x.fillRect(0,h-18,w,6);const L=im.logo,k=92/L.height;x.drawImage(L,700-L.width*k/2,8,L.width*k,92)});
 clip(512,1120,800,60,(w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1c3fb0';x.fillRect(150,4,500,52);x.fillStyle='#14141a';x.fillRect(4,4,142,52);x.fillRect(654,4,142,52);x.fillStyle='#fff';x.textAlign='center';F(30);x.fillText('TURBO   SHOOT   PASS',400,42);F(28);x.fillText('NBA',75,41);x.fillText('MIDWAY',725,41)});
 clip(512,950,1024,160,(w,h)=>{x.fillStyle='#0b0b0e';x.fillRect(0,0,w,h);x.fillStyle='#34343c';for(const s of[215,809])for(let r=0;r<7;r++)for(let k=-9;k<10;k++){if((k*k)/90+((r-3)*(r-3))/12<1){x.beginPath();x.arc(s+k*17,20+r*20,5,0,7);x.fill()}}});
}
// ---- the cabinet's own screen
const sc=document.createElement('canvas');sc.width=800;sc.height=600;const sx=sc.getContext('2d');let glow=[.5,.4,.3];
function screen(key){const c=sx,i=im[key];if(!i)return;c.fillStyle='#14207c';c.fillRect(0,0,800,600);c.imageSmoothingEnabled=false;if(key=='logo')c.drawImage(i,400-i.width*480/i.height/2,60,i.width*480/i.height,480);else c.drawImage(i,SCREENS[key][1],0,400,254,0,0,800,600);
 const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');g.drawImage(sc,0,0,1,1);glow=[...g.getImageData(0,0,1,1).data].slice(0,3).map(v=>v/255);
 {gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,stex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc);gl.generateMipmap(gl.TEXTURE_2D)}}
// ---- shaders
const VS=`#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 u;layout(location=3)in vec3 c;layout(location=4)in float m;
uniform mat4 VP,L;out vec3 P,N,C;out vec2 U;out vec4 S;flat out float M;
void main(){P=p;N=n;C=c;U=u;M=m;S=L*vec4(p+n*.004,1);gl_Position=VP*vec4(p,1);}`;
const FS=`#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N,C;in vec2 U;in vec4 S;flat in float M;
uniform sampler2D at,sc;uniform sampler2DShadow sh;uniform vec3 eye,sun,glow;out vec4 o;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 v=normalize(eye-P),n=normalize(N);if(dot(n,v)<0.)n=-n;
 vec3 a=C;float gloss=.15,al=1.,em=0.;
 if(M>.5&&M<2.5){a*=texture(at,U).rgb;a=pow(a,vec3(2.2));gloss=.3;if(M>1.5)em=1.;}
 if(M>2.5&&M<3.5){vec2 q=U-.5;q*=1.+dot(q,q)*.09;vec2 w=q+.5;a=pow(texture(sc,clamp(w,0.,1.)).rgb,vec3(2.2));float in_=step(abs(q.x),.5)*step(abs(q.y),.5);a*=in_*(1.05-dot(q,q)*.7);em=1.35;}
 if(M>3.5&&M<4.5)gloss=.8;if(M>4.5&&M<5.5)em=1.2;if(M>5.5&&M<6.5)gloss=1.6;
 if(M>6.5){ // floor
  float r=length(P.xz-vec2(0,.2));gloss=.5;
  {vec2 k=floor(P.xz*2.7);float h=hash(k);vec2 f=fract(P.xz*2.7)-.5;a=vec3(.03,.02,.09);float sh_=h<.3?step(length(f),.22):h<.6?step(abs(f.x+f.y),.09)*step(abs(f.x),.35):h<.8?step(max(abs(f.x),abs(f.y)),.17):0.;a=mix(a,h<.3?vec3(.9,.1,.4):h<.6?vec3(.05,.7,.7):vec3(.9,.6,.05),sh_*.8);}
  al=max(al,smoothstep(1.2,2.6,r));}
 float s=0.;vec3 q=S.xyz*.5+.5;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)/900.,q.z-.0025));s/=9.;
 float key=max(dot(n,sun),0.)*s;vec3 hv=normalize(sun+v);
 vec3 amb=vec3(.42,.38,.55);
 vec3 kc=vec3(1.25,1.1,.95);
 vec3 l=amb*(.75+.25*n.y)+kc*key;
 vec3 d1=vec3(0,1.25,.32)-P;float k1=max(dot(n,normalize(d1)),0.)/(.12+dot(d1,d1)*2.2);l+=glow*k1*.55;
 vec3 d2=vec3(0,1.7,.5)-P;float k2=max(dot(n,normalize(d2)),0.)/(.15+dot(d2,d2)*2.);l+=vec3(.35,.45,1.)*k2*.33;
 vec3 rim=vec3(.55,.18,.75)*pow(1.-max(dot(n,v),0.),3.)*.1;
 vec3 c=a*l+(kc*s*pow(max(dot(n,hv),0.),gloss>1.?30.:60.)*.55+rim*.4+glow*pow(max(dot(n,normalize(normalize(d1)+v)),0.),50.)*.25)*gloss*(M>6.5?.3:1.);
 if(M>5.5&&M<6.5)c+=a*(.25+.35*smoothstep(-.2,.9,reflect(-v,n).y));
 if(em>0.)c=a*em+(M<3.5&&M>2.5?vec3(.003):vec3(0));
 c=pow(1.-exp(-c*1.35),vec3(1./2.2));
 if(M>6.5){vec3 bg=vec3(.075,.04,.16);c=mix(c,bg,smoothstep(1.1,3.2,length(P.xz-vec2(0,.2))));}
 {ivec2 b=ivec2(gl_FragCoord.xy)&3;float d=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.)[b.y*4+b.x]/16.-.47;c=floor(c*9.+d*.6+.5)/9.;}
 o=vec4(c,al);}`;
let prog,U={},stex,shadowT,shadowF,vao,floorAt,L;
function init(){
 const mk=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(h);gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);return p};
 prog=mk(VS,FS);gl.useProgram(prog);for(const k of['VP','L','at','sc','sh','eye','sun','glow'])U[k]=gl.getUniformLocation(prog,k);
 build();floorAt=V.length/12;quad([-6,0,-6],[6,0,-6],[6,0,6],[-6,0,6],[1,1,1],7);
 vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
 let o=0;[3,3,2,3,1].forEach((n,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,48,o);o+=n*4});
 const tex=(u)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,8);return t};
 tex(0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);gl.generateMipmap(gl.TEXTURE_2D);stex=tex(1);
 shadowT=tex(2);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1024,1024,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
 shadowF=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,shadowF);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,shadowT,0);
 const sun=nrm([-.55,1.1,.95]);L=mul(ortho(1.45,.1,6),look(add([0,.9,0],sun,3),[0,.9,0]));
 gl.uniformMatrix4fv(U.L,false,L);gl.uniform3fv(U.sun,sun);gl.uniform1i(U.at,0);gl.uniform1i(U.sc,1);gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
}
const geom=()=>gl.drawArrays(gl.TRIANGLES,0,floorAt);
// ---- state
let sel=-1,cam,goal,dirty=true,touched=false,VPm,eye;
const HOME=[[0,.93,.03],-.72,.18,3.45];
const cp=v=>[[...v[0]],...v.slice(1)];
const spots=P.map((p,i)=>{const b=document.createElement('button');b.className='spot';b.innerHTML=`<i>${i+1}</i>`;b.setAttribute('aria-label',p[0]+': '+p[1]);b.type='button';b.hidden=true;b.onclick=()=>pick(i);stage.append(b);return b});
function card(i){const c=box_.querySelector('.card'),p=P[i];c.querySelector('b').textContent=p?p[1]:'Drag to turn it, tap a number';c.querySelector('span').textContent=p?p[0]+'. '+p[2]:'Each part of the cabinet opens a story.';const a=c.querySelector('a');a.hidden=!p;if(p){a.href=p[3];a.textContent=i?'Read the story':'Open the codes'}}
function pick(i){sel=i;touched=true;spots.forEach((s,k)=>s.setAttribute('aria-pressed',k==i));card(i);goal=cp(P[i][6]);if(i==6&&Math.sin(cam[1])<0){goal[0][0]*=-1;goal[1]*=-1}goal[1]+=Math.round((cam[1]-goal[1])/6.2832)*6.2832;if(cv.clientWidth<600)goal[3]*=1.15;screen(P[i][7]);dirty=true}
let drag=null;cv.onpointerdown=e=>{drag=[e.clientX,e.clientY,goal[1],goal[2]];cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];touched=true;turn(drag[2]-dx*.009,drag[3]+dy*.005)};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
function turn(y,p){goal[1]=y;goal[2]=Math.max(-.05,Math.min(1,p));dirty=true}
cv.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();touched=true;turn(goal[1]+k*.25,goal[2])}};
const proj=p=>{const v=[0,1,3].map(r=>VPm[r]*p[0]+VPm[4+r]*p[1]+VPm[8+r]*p[2]+VPm[12+r]);return[(v[0]/v[2]*.5+.5)*cv.clientWidth,(.5-v[1]/v[2]*.5)*cv.clientHeight]};
let last=0,frameN=0,demo=0,seen=true;
new IntersectionObserver(e=>seen=e[e.length-1].isIntersecting).observe(stage);
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.25,(t-last)/1000);last=t;if(document.hidden||!seen)return;
 if(!still&&!touched){goal[1]=HOME[1]+Math.sin(t/3200)*.45;dirty=true}
 if(!still&&sel<0&&t-demo>3500){demo=t;screen(['comeback','logo','shove','records','heads','fire'][frameN++%6]);dirty=true}
 const k=still?1:1-Math.exp(-dt*6);let mv=0;const ease=(a,b)=>{const d=b-a;mv+=Math.abs(d);return a+d*k};cam[0]=cam[0].map((v,i)=>ease(v,goal[0][i]));for(const i of[1,2,3])cam[i]=ease(cam[i],goal[i]);
 const w=cv.clientWidth,h=cv.clientHeight,pr=300/h,W=Math.round(w*pr),H=Math.round(h*pr);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H;dirty=true}
 if(!dirty&&mv<.0005)return;dirty=false;draw(w/h,W,H);
 P.forEach((p,i)=>{const sd=i==6&&eye[0]<0?-1:1,at=[p[4][0]*sd,p[4][1],p[4][2]],q=proj(at),f=dot(nrm(sub(eye,at)),nrm([p[5][0]*sd,p[5][1],p[5][2]]));spots[i].hidden=f<.18;spots[i].style.transform=`translate(${q[0]-22}px,${q[1]-22}px)`})}
function draw(asp,W,H){const[t,y,p,d0]=cam,d=d0*Math.max(1,.72/asp);eye=add(t,[Math.sin(y)*Math.cos(p)*d,Math.sin(p)*d,Math.cos(y)*Math.cos(p)*d]);eye[1]=Math.max(.08,eye[1]);
 VPm=mul(persp(.66,asp,.05,20),look(eye,t));
 gl.uniform1i(U.sh,2);gl.uniform3fv(U.eye,eye);gl.uniform3fv(U.glow,glow);
 // shadow pass: unit 2 gets a harmless stand-in while its texture is being drawn to
 gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.bindFramebuffer(gl.FRAMEBUFFER,shadowF);gl.viewport(0,0,1024,1024);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(U.VP,false,L);gl.colorMask(false,false,false,false);geom();gl.colorMask(true,true,true,true);
 gl.bindTexture(gl.TEXTURE_2D,shadowT);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(.075,.04,.16,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(U.VP,false,VPm);
 gl.enable(gl.BLEND);gl.drawArrays(gl.TRIANGLES,floorAt,6);gl.disable(gl.BLEND);geom()}
(async()=>{
 const load=(k,src)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(im[k]=i);i.onerror=no;i.src=src});
 await Promise.all([...Object.entries(ART).map(([k,f])=>load(k,f)),load('fire',SCREENS.fire[0])]);
 await Promise.race([Promise.all([document.fonts.load('40px Anton'),document.fonts.load('bold 20px Barlow')]).catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
 paint();init();goal=cp(HOME);cam=cp(goal);card(-1);screen('fire');requestAnimationFrame(frame);
 for(const[k,[f]]of Object.entries(SCREENS))if(!im[k])load(k,f).then(()=>{if(sel>=0&&P[sel][7]==k){screen(k);dirty=true}},()=>{}); // the other screens can come later
})().catch(gone);
})();
