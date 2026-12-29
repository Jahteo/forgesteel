import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,Q as g,R as _,S as v,T as y,U as b,V as x,W as S,X as C,Z as w,_ as T,b as E,c as D,et as O,f as k,g as A,i as ee,j,k as M,l as te,m as N,n as ne,nt as re,o as ie,p as ae,q as P,r as oe,s as F,t as I,tt as L,u as R,v as se,x as ce,y as le,z as ue}from"./RoomEnvironment-DoyKKd9U.js";import{t as de}from"./dice-markings-CDxtT_rj.js";import{n as fe,r as pe,t as me}from"./die-type-CbCzOQcZ.js";var he={roughness:.45,metalness:0,clearcoat:.6,clearcoatRoughness:.3},ge={roughness:.3,metalness:1,clearcoat:0,clearcoatRoughness:0,inkRoughness:.6,inkMetalness:0,reflection:1.25},_e={roughness:.9,metalness:0,clearcoat:.05,clearcoatRoughness:.8},et={roughness:.55,metalness:0,clearcoat:.25,clearcoatRoughness:.3},tt={roughness:.08,metalness:0,clearcoat:1,clearcoatRoughness:.03,inkRoughness:.5,inkMetalness:0,seeThrough:!0},nt={roughness:.05,metalness:0,clearcoat:.6,clearcoatRoughness:.05,reflection:.22,seeThrough:!0},rt={roughness:.5,metalness:.6,clearcoat:0,clearcoatRoughness:0,inkRoughness:.8,inkMetalness:0,reflection:.3,film:{strength:1,thickness:[240,420]}},it={roughness:.28,metalness:1,clearcoat:0,clearcoatRoughness:0,inkRoughness:.8,inkMetalness:0,reflection:.5,film:{strength:1,thickness:[180,620]}},at={roughness:.6,metalness:0,clearcoat:.15,clearcoatRoughness:.1,inkRoughness:.8,inkMetalness:0,reflection:.45},ot={roughness:.06,metalness:0,clearcoat:.6,clearcoatRoughness:.05,reflection:.25,seeThrough:!0},st={roughness:1,metalness:0,clearcoat:0,clearcoatRoughness:0},ct=`#ffc53d`,z=(e,t)=>{let n={h:0,s:0,l:0};return e.getHSL(n,s),new R().setHSL((n.h+(t.turn||0)/360+1)%1,Math.min(n.s*(t.strength??1),1),Math.min(Math.max(t.lightness?t.lightness(n.l):n.l,0),1),s)},lt=(e,t,n)=>z(e,{lightness:e=>Math.min(Math.max(e,t),n)}),B=e=>`#${e.getHexString(s)}`,ut=(e,t)=>{let{r:n,g:r,b:i}=e.getRGB({r:0,g:0,b:0},s);return`rgba(${[n,r,i].map(e=>Math.round(e*255)).join(`, `)}, ${t})`},dt=e=>e.r*.2126+e.g*.7152+e.b*.0722,ft=(e,t)=>{let[n,r]=[dt(e),dt(t)].sort((e,t)=>e-t);return(r+.05)/(n+.05)},pt=e=>{let t=/^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(e);return new R(t?`rgb(${t[1]}, ${t[2]}, ${t[3]})`:e)},mt={plastic:[.11,.89],metal:[.31,.91],stone:[.25,.88],marble:[.14,.9],gem:[0,1],glass:[.19,.87],pearl:[.26,.77],glitter:[.12,.85],iridescent:[.34,.73],velvet:[.1,.8],liquid:[.2,.82]},ht=.35,gt=e=>{let t=e=>{let{r:t,g:n,b:r}=e.getRGB({r:0,g:0,b:0},s),i=Math.max(t,n,r,.01),a=.25+.65*Math.min(i*1.2,1);return[t,n,r].map(e=>Math.min(Math.max(a*(e/i)**1.5,.05),.92))};return{across:t(e),along:t(z(e,{turn:-14}))}},_t=(e,t,n,r=null)=>{let[i,a]=mt[e],o=lt(new R(t),n&&e!==`gem`?Math.max(i,ht):i,a),c=dt(o)>.36,l=o.getHSL({h:0,s:0,l:0},s).s,u=(e,t=0)=>z(o,{turn:t,lightness:t=>t+e}),d=r&&de(e)?new R(r):null,f=(e,t=0)=>B(z(d,{turn:t,lightness:t=>t+e})),p={name:`${e}-${B(o)}${d?`-${B(d)}`:``}${n?`-on-dark`:``}`,pale:c,face:B(o),ink:c?`#121214`:`#ffffff`,rim:c?`rgba(0, 0, 0, 0.2)`:`rgba(255, 255, 255, ${n?.45:.16})`};switch(e){case`plastic`:return p;case`metal`:return{...p,rim:c?`rgba(0, 0, 0, 0.3)`:`rgba(255, 255, 255, ${n?.45:.25})`,surface:{...ge,roughness:ge.roughness+.12*l,...n&&!c?{metalness:.7,reflection:.9-.45*l}:{reflection:1.25-.75*l}}};case`stone`:return{...p,surface:_e,pattern:{type:`flecks`,colors:d?[B(d),f(.08),B(u(-.13)),B(d)]:[B(u(.13)),B(u(-.13)),B(u(c?-.24:.26)),B(o.clone().lerp(new R(`#8a7f72`),.6))]}};case`marble`:return{...p,halo:d?p.face:void 0,surface:et,pattern:{type:`veins`,colors:d?[ut(d,.9),ut(d,.6)]:c?[ut(u(-.42),.55),ut(u(-.28,15),.4)]:[ut(u(.5),.75),ut(u(.32,15),.6)]}};case`gem`:return{...p,rim:`transparent`,surface:tt,gem:gt(o)};case`glass`:return{...p,face:ut(o,n?.8:c?.5:.72),rim:`rgba(255, 255, 255, 0.8)`,surface:nt};case`pearl`:return{...p,surface:c?rt:{...rt,metalness:.85,roughness:.42,reflection:.75-.25*l,film:{strength:1-.7*l,thickness:[240,420]}}};case`glitter`:{let e=c?o:z(o,{lightness:e=>e*.6});return{...p,face:B(e),halo:B(z(e,{lightness:e=>c?e+.12:e*.65})),rim:c?`rgba(0, 0, 0, 0.3)`:`rgba(255, 255, 255, 0.25)`,surface:at,pattern:{type:`flakes`,colors:d?[B(d),f(.12),B(u(.04)),B(u(-.06)),B(u(.12))]:(c?[u(.05),u(-.1),u(.12),u(-.03,18),u(-.03,-18)]:[u(.1),u(.24),u(.12,28),u(.16,-28),u(.42)]).map(B)}}}case`iridescent`:return{...p,halo:c?`#d9dce4`:void 0,rim:c?`rgba(0, 0, 0, 0.4)`:`rgba(255, 255, 255, 0.35)`,surface:c?{...it,roughness:.42,reflection:.5,film:{strength:.65-.2*l,thickness:[220,480]}}:{...it,film:{strength:1-.45*l,thickness:[180,620]}}};case`liquid`:{let e=z(o,{strength:1.15});return{...p,face:ut(o,n?.2:.13),halo:c?`rgba(255, 255, 255, 0.6)`:`rgba(0, 0, 0, 0.55)`,rim:n?`rgba(255, 255, 255, 0.5)`:c?`rgba(0, 0, 0, 0.25)`:`rgba(255, 255, 255, 0.5)`,surface:ot,core:{colors:[B(e),B(z(e,{turn:40,lightness:e=>Math.min(e+.2,.86)})),B(z(e,{turn:-55,lightness:e=>Math.max(e-.14,.1)}))],film:.6-.3*l,size:.74,face:n?.2:.13}}}case`velvet`:{let e=z(o,{strength:1.1,lightness:e=>Math.max(e*(c?.82:.6),Math.min(e,n?ht:i))}),t=t=>B(z(e,{lightness:e=>e+t}));return{...p,face:B(e),rim:c?`rgba(0, 0, 0, 0.12)`:`rgba(255, 255, 255, ${n?.3:.1})`,surface:{...st,sheen:{strength:1,roughness:.35,color:B(z(o,{strength:.85,lightness:e=>Math.min(e+(c?.22:.34),.94)}))}},pattern:{type:`nap`,colors:[t(c?.08:.1),t(c?-.1:-.07),t(c?.03:.04)]}}}}},en=(e,t)=>{if(t===`high`)return{...e,name:`${e.name}-high`,glow:{color:`#ffffff`,from:`die`}};let n=e.surface||he,r=e.pale?`#8a5a00`:ct,i=e.pale&&(n.film||n.metalness===1||e.pattern?.type===`flakes`)||ft(pt(e.face),new R(r))<3;return{...e,name:`${e.name}-crit`,ink:r,halo:i?`#3a2400`:e.halo,rim:e.pale?`rgba(138, 90, 0, 0.8)`:`rgba(255, 197, 61, 0.85)`,glow:{color:e.pale?`#c98a00`:ct,from:`ink`},surface:e.pale?{...n,inkMetalness:0,inkRoughness:.5}:{...n,inkMetalness:1,inkRoughness:.28,reflection:Math.max(n.reflection||0,.3)}}},tn=(e,t)=>{let n=pt(t),r=pt(e.face),i=Math.hypot(n.r-r.r,n.g-r.g,n.b-r.b)<.35,a=e.gem||i&&!e.pale?n.lerp(new R(`#ffffff`),i?.65:.4).getStyle():t;return{...e,name:`${e.name}-highlight`,rim:a}},nn=1.49,rn=3.2,an=.85,on=9,sn=class{turn={value:new m};stir={value:0};flow={value:Math.random()*40};facing=new n;last=new n;started=!1;rest=e=>{this.facing.copy(e),this.last.copy(e),this.started=!0,this.stir.value=0,this.setTurn(e)};update=(e,t)=>{if(!this.started)return this.rest(e),!1;let n=Math.min(Math.max(t,0),.1);if(n>0){let t=this.last.angleTo(e)/n,r=Math.min(t/on,1);this.stir.value=r>this.stir.value?this.stir.value+(r-this.stir.value)*(1-Math.exp(-n*8)):Math.max(r,this.stir.value*Math.exp(-n*an)),this.flow.value+=n*(.04+1.5*this.stir.value),this.facing.slerp(e,1-Math.exp(-n*rn)),this.last.copy(e)}return this.setTurn(e),this.stir.value>.015||this.facing.angleTo(e)>.01};setTurn=e=>{this.turn.value.setFromMatrix4(new M().makeRotationFromQuaternion(this.facing.clone().invert().multiply(e)))}},cn=`
uniform vec3 coreSun;
varying vec3 vCorePosition;
varying vec3 vCoreNormal;
varying vec3 vCoreRay;
varying vec3 vCoreSun;
`,ln=`
vCorePosition = position;
vCoreNormal = normal;
// The line of sight and the way to the sun, in the die's own space
mat3 coreToDie = inverse( mat3( modelMatrix ) );
vec3 coreLook = isOrthographic ? - vec3( viewMatrix[ 0 ][ 2 ], viewMatrix[ 1 ][ 2 ], viewMatrix[ 2 ][ 2 ] ) : normalize( ( modelMatrix * vec4( position, 1.0 ) ).xyz - cameraPosition );
vCoreRay = coreToDie * coreLook;
vCoreSun = coreToDie * coreSun;
`,un=`
uniform vec3 coreColors[ 3 ];
uniform float coreFilm;
uniform float coreRadius;
uniform float coreFace;
uniform mat3 coreTurn;
uniform float coreStir;
uniform float coreFlow;
uniform float coreShown;
varying vec3 vCorePosition;
varying vec3 vCoreNormal;
varying vec3 vCoreRay;
varying vec3 vCoreSun;

// Where a place in the liquid has been carried to by its swirls: they fold over each other, more tightly the more it's been stirred
vec3 coreSwirl( vec3 p, float t, float stir ) {
	float reach = 0.5 + 0.4 * stir;
	p += reach * sin( p.yzx * 1.7 + vec3( t, t * 0.7, - t * 0.9 ) );
	p += reach * 0.6 * sin( p.zxy * 3.1 + vec3( - t * 1.3, t * 1.1, t * 0.5 ) );
	p += reach * 0.35 * sin( p.yzx * 5.3 + vec3( t * 1.7, - t * 1.5, t * 1.2 ) );
	return p;
}

// The colours of a thin film, like oil on water: they run through the rainbow as it thickens
vec3 coreSheen( float thickness ) {
	return 0.5 + 0.5 * cos( 6.2832 * ( thickness + vec3( 0.0, 0.33, 0.67 ) ) );
}

// What's seen of the liquid from a place on the die, along a line into it: its colour, and how much of it there is (none, if the line misses the hollow)
vec4 coreLiquid( vec3 from, vec3 along ) {
	vec3 line = normalize( along );
	float near = dot( from, line );
	float off = sqrt( max( dot( from, from ) - near * near, 0.0 ) );
	float amount = smoothstep( 0.0, max( fwidth( off ) * 1.5, 0.002 ), coreRadius - off ) * step( near, 0.0 );
	if ( amount <= 0.0 ) {
		return vec4( 0.0 );
	}

	// Where the line meets the hollow's wall
	vec3 at = from + line * ( - near - sqrt( max( coreRadius * coreRadius - off * off, 0.0 ) ) );
	vec3 wall = at / coreRadius;
	float facing = saturate( - dot( wall, line ) );
	vec3 sun = normalize( vCoreSun );

	// The liquid is seen at its surface, and a little way into it
	vec3 shallow = coreSwirl( coreTurn * wall * 1.6, coreFlow, coreStir );
	vec3 sunk = coreSwirl( coreTurn * normalize( at + line * coreRadius * 0.4 ) * 1.3 + 3.7, coreFlow * 0.8, coreStir );
	float band = 0.5 + 0.5 * sin( 3.0 * ( shallow.x + shallow.y * 0.6 + shallow.z * 0.3 ) );
	float deep = 0.5 + 0.5 * sin( 2.4 * ( sunk.x - sunk.y * 0.5 + sunk.z ) );
	// Fine lines of whatever shimmers in it, drawn out along its swirls
	float streak = 0.5 + 0.5 * sin( 9.0 * shallow.y + 4.0 * shallow.x );
	float shimmer = pow( streak, 3.0 ) * ( 0.35 + 0.65 * band );

	vec3 body = mix( coreColors[ 0 ], coreColors[ 1 ], smoothstep( 0.2, 0.8, band ) );
	body = mix( body, coreColors[ 2 ], smoothstep( 0.5, 0.95, deep ) * 0.75 );
	float lit = 0.5 + 0.5 * dot( wall, sun );
	vec3 color = body * ( 0.4 + 0.8 * lit );

	// The film of colours over it changes with the swirls, and with how it's looked at
	vec3 sheen = coreSheen( band * 0.7 + deep * 0.35 + ( 1.0 - facing ) * 0.6 );
	color = mix( color, color * 0.5 + mix( sheen, body, 0.3 ) * ( 0.35 + 0.55 * lit ), coreFilm * ( 0.4 + 0.6 * shimmer ) );
	color += sheen * shimmer * 0.22 * lit;

	// It's darker towards its edge, where it's looked through the most of
	color *= mix( 0.42, 1.0, pow( facing, 0.6 ) );
	// And the wall of the hollow is polished: the sun shows in it
	color += vec3( 0.85 ) * pow( saturate( dot( reflect( line, wall ), sun ) ), 48.0 );

	return vec4( color, amount );
}
`,dn=`
{
	// The die's face bends the line of sight as it goes in
	vec4 coreSeen = coreLiquid( vCorePosition, refract( normalize( vCoreRay ), normalize( vCoreNormal ), 1.0 / CORE_IOR ) );
	// Whatever is painted on the face (its number, its edges) is in front of the liquid
	float corePaint = smoothstep( coreFace + 0.02, 0.95, diffuseColor.a / max( opacity, 0.001 ) );
	float coreAmount = coreSeen.a * coreShown * ( gl_FrontFacing ? 1.0 - corePaint : 0.0 );
	totalEmissiveRadiance += coreSeen.rgb * coreAmount;
	diffuseColor.rgb *= 1.0 - coreAmount;
	// The page isn't seen through the liquid
	diffuseColor.a = mix( diffuseColor.a, opacity, coreAmount );
}
`,fn=(e,t,n)=>(e.includes(t)||console.error(`Liquid core dice: the shader has no "${t}"`),e.replace(t,`${t}
${n}`)),pn=class extends f{core=null;liquid=new sn;shown={value:1};constructor(e,t,n){super(),e&&t&&n&&(this.core={coreColors:{value:e.colors.map(e=>new R(e))},coreFilm:{value:e.film},coreRadius:{value:t*e.size},coreFace:{value:e.face},coreSun:{value:n}},this.setDefines())}setDefines=()=>{this.core&&(this.defines={...this.defines,CORE_IOR:nn.toFixed(2)})};setLiquid=e=>{this.liquid=e};setShown=e=>{this.shown.value=Math.min(Math.max(e,0),1)};copy(e){return super.copy(e),this.core=e.core,this.liquid=e.liquid,this.shown={value:e.shown.value},this.setDefines(),this}onBeforeCompile(e){if(!this.core)return;let t=()=>this.liquid;Object.assign(e.uniforms,this.core,{coreTurn:{get value(){return t().turn.value}},coreStir:{get value(){return t().stir.value}},coreFlow:{get value(){return t().flow.value}},coreShown:this.shown}),e.vertexShader=fn(fn(e.vertexShader,`#include <common>`,cn),`#include <begin_vertex>`,ln),e.fragmentShader=fn(fn(e.fragmentShader,`#include <common>`,un),`#include <emissivemap_fragment>`,dn)}customProgramCacheKey(){return`core`}},mn=320,hn=12,gn=.05,_n=18,er=.12,tr=e=>Math.min(Math.max((e.speed-1.5)/14,0),1),nr=`
	attribute vec4 tint;
	attribute vec3 shape;
	uniform float uScale;
	varying vec4 vTint;
	varying vec2 vTurn;
	varying float vStretch;

	void main() {
		vTint = tint;
		vTurn = vec2(cos(shape.y), sin(shape.y));
		vStretch = shape.z;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
		gl_PointSize = shape.x * uScale;
	}
`,rr=`
	varying vec4 vTint;
	varying vec2 vTurn;
	varying float vStretch;

	void main() {
		vec2 p = (gl_PointCoord - 0.5) * 2.0;
		p = vec2(dot(p, vTurn), dot(p, vec2(-vTurn.y, vTurn.x)) * vStretch);
		float soft = 1.0 - smoothstep(0.0, 1.0, length(p));
		// Dust is soft all through; a spark is solid with a soft edge
		float amount = vTint.a * (vStretch > 1.5 ? min(soft * 2.5, 1.0) : soft);
		if (amount < 0.004) {
			discard;
		}
		gl_FragColor = vec4(vTint.rgb, amount);
	}
`,ir=(e,t)=>e+Math.random()*(t-e),ar=class{scene;points;particles=[];streaks=[];simulation=null;styles=[];look=`plastic`;onDark=!1;last=0;constructor(e,t){this.scene=e;let n=new F;n.setAttribute(`position`,new A(new Float32Array(mn*3),3)),n.setAttribute(`tint`,new A(new Float32Array(mn*4),4)),n.setAttribute(`shape`,new A(new Float32Array(mn*3),3)),n.setDrawRange(0,0),this.points=new _(n,new P({vertexShader:nr,fragmentShader:rr,uniforms:{uScale:{value:t}},transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1}start=(e,n,r,i)=>{this.clear(),this.simulation=e,this.styles=n,this.look=r,this.onDark=i,this.last=0,this.scene.add(this.points),this.streaks=e.tracks.map((e,n)=>{let r=new F;r.setAttribute(`position`,new A(new Float32Array(108),3)),r.setAttribute(`color`,new A(new Float32Array(144),4)),r.setIndex(Array.from({length:11},(e,t)=>[0,1].flatMap(e=>{let n=t*3+e;return[n,n+1,n+3,n+1,n+4,n+3]})).flat());let a=this.getFace(n).lerp(new R(i?`#ffffff`:`#30343c`),.35),o=new t(r,new j({color:a,vertexColors:!0,transparent:!0,depthWrite:!1,side:2}));return o.frustumCulled=!1,o.visible=!1,o.renderOrder=-1,this.scene.add(o),{mesh:o,width:e.definition.inradius*1.15}})};update=e=>{let t=this.simulation;if(!t)return[];if(e>=t.duration)return this.clear(),[];let n=this.last;this.last=e;let r=t.bounces.filter(t=>t.time>n&&t.time<=e&&e-t.time<er);return r.forEach(this.kickUp),this.moveParticles(Math.min(Math.max(e-n,0),.05),t.duration-e),this.streaks.forEach((n,r)=>this.drawStreak(t,n,r,e)),r};clear=()=>{this.simulation=null,this.particles=[],this.points.geometry.setDrawRange(0,0),this.points.removeFromParent(),this.streaks.forEach(({mesh:e})=>{e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}),this.streaks=[]};dispose=()=>{this.clear(),this.points.geometry.dispose(),this.points.material.dispose()};getFace=e=>{let t=/^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(this.styles[e].face);return new R(t?`rgb(${t[1]}, ${t[2]}, ${t[3]})`:this.styles[e].face)};kickUp=e=>{if(e.against===`wall`)return;let t=tr(e);if(t<.2)return;let n=this.look===`metal`||this.look===`iridescent`,r=this.look===`gem`||this.look===`glass`||this.look===`glitter`;if(!n&&!r&&e.against===`die`)return;if(n||r){let r=this.getFace(e.die).lerp(new R(this.onDark?`#ffffff`:`#3c4a66`),.35).getRGB({r:0,g:0,b:0},`srgb`),i=Math.round(3+t*(n?8:5));for(let a=0;a<i;++a){let i=Math.random()*Math.PI*2,a=ir(6,9)+t*ir(1,6),o=Math.random();this.add({position:new O(e.x,e.y+.1,e.z),velocity:new O(Math.cos(i)*a,ir(1,6),Math.sin(i)*a),drag:3.5,gravity:18,life:ir(.12,.24),from:n?.42:.28,to:.12,alpha:.7,color:n?[1,(this.onDark?.6:.42)+o*.3,o*(this.onDark?.45:.1)]:[r.r,r.g,r.b],stretch:n?5:2.4})}return}let i=this.onDark?.78:.42,a=Math.round(10+t*14),o=Math.random()*Math.PI*2;for(let n=0;n<a;++n){let r=o+(n+ir(-.35,.35))/a*Math.PI*2,s=ir(2.5,4)+t*ir(2,5);this.add({position:new O(e.x+Math.cos(r)*.35,.05,e.z+Math.sin(r)*.35),velocity:new O(Math.cos(r)*s,.4,Math.sin(r)*s),drag:6,gravity:0,life:ir(.22,.38),from:.6,to:ir(.9,1.3)+t*.4,alpha:.04+t*.09,color:[i,i*.98,i*.95],stretch:1})}};add=e=>{this.particles.length<mn&&this.particles.push({...e,age:0})};moveParticles=(e,t)=>{this.particles=this.particles.filter(t=>(t.age+=e,t.age<t.life));let{position:n,tint:r,shape:i}=this.points.geometry.attributes,a=Math.min(t/.12,1);this.particles.forEach((t,o)=>{t.velocity.multiplyScalar(Math.exp(-t.drag*e)),t.velocity.y-=t.gravity*e,t.position.addScaledVector(t.velocity,e),t.position.y=Math.max(t.position.y,.04);let s=t.age/t.life;n.setXYZ(o,t.position.x,t.position.y,t.position.z),r.setXYZW(o,...t.color,t.alpha*(1-s*s)*a),i.setXYZ(o,t.from+(t.to-t.from)*(1-(1-s)**2),Math.atan2(t.velocity.z,t.velocity.x),t.stretch)}),[n,r,i].forEach(e=>e.needsUpdate=!0),this.points.geometry.setDrawRange(0,this.particles.length)};drawStreak=(e,t,n,r)=>{let i=e.tracks[n],a=e.frameCount/e.duration,o=t=>{let n=Math.min(Math.max(t*a,0),e.frameCount-1),r=Math.floor(n),o=Math.min(r+1,e.frameCount-1),s=e=>i.positions[r*3+e]+(i.positions[o*3+e]-i.positions[r*3+e])*(n-r);return{x:s(0),y:s(1),z:s(2)}},s=o(r),c=o(r-.02),l=Math.hypot(s.x-c.x,s.z-c.z)/.02,u=Math.min(Math.max((l-_n)/22,0),1);if(t.mesh.visible=u>0,u===0)return;let{position:d,color:f}=t.mesh.geometry.attributes,p=Array.from({length:hn},(e,t)=>o(r-t/11*gn)),m={x:0,z:0};p.forEach((e,n)=>{let r=p[Math.min(n+1,11)],i=p[Math.max(n-1,0)],a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o);m=s>1e-4?{x:-o/s,z:a/s}:m;let c=n/11,l=t.width*(1-c*.85),h=.24*u*(1-c)**1.5;[1,0,-1].forEach((t,r)=>{d.setXYZ(n*3+r,e.x+m.x*l*t,e.y,e.z+m.z*l*t),f.setXYZW(n*3+r,1,1,1,t===0?h:0)})}),d.needsUpdate=!0,f.needsUpdate=!0}},or=class e{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new V);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new V);let n=this.elements,r=e.x,i=e.y,a=e.z;return t.x=n[0]*r+n[1]*i+n[2]*a,t.y=n[3]*r+n[4]*i+n[5]*a,t.z=n[6]*r+n[7]*i+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(t,n){n===void 0&&(n=new e);let r=this.elements,i=t.elements,a=n.elements,o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],h=i[0],g=i[1],_=i[2],v=i[3],y=i[4],b=i[5],x=i[6],S=i[7],C=i[8];return a[0]=o*h+s*v+c*x,a[1]=o*g+s*y+c*S,a[2]=o*_+s*b+c*C,a[3]=l*h+u*v+d*x,a[4]=l*g+u*y+d*S,a[5]=l*_+u*b+d*C,a[6]=f*h+p*v+m*x,a[7]=f*g+p*y+m*S,a[8]=f*_+p*b+m*C,n}scale(t,n){n===void 0&&(n=new e);let r=this.elements,i=n.elements;for(let e=0;e!==3;e++)i[3*e+0]=t.x*r[3*e+0],i[3*e+1]=t.y*r[3*e+1],i[3*e+2]=t.z*r[3*e+2];return n}solve(e,t){t===void 0&&(t=new V);let n=[],r,i;for(r=0;r<12;r++)n.push(0);for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+4*i]=this.elements[r+3*i];n[3]=e.x,n[7]=e.y,n[11]=e.z;let a=3,o=a,s,c;do{if(r=o-a,n[r+4*r]===0){for(i=r+1;i<o;i++)if(n[r+4*i]!==0){s=4;do c=4-s,n[c+4*r]+=n[c+4*i];while(--s);break}}if(n[r+4*r]!==0)for(i=r+1;i<o;i++){let e=n[r+4*i]/n[r+4*r];s=4;do c=4-s,n[c+4*i]=c<=r?0:n[c+4*i]-n[c+4*r]*e;while(--s)}}while(--a);if(t.z=n[11]/n[10],t.y=(n[7]-n[6]*t.z)/n[5],t.x=(n[3]-n[2]*t.z-n[1]*t.y)/n[0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e=``;for(let t=0;t<9;t++)e+=this.elements[t]+`,`;return e}reverse(t){t===void 0&&(t=new e);let n=sr,r,i;for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+6*i]=this.elements[r+3*i];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,o=a,s,c;do{if(r=o-a,n[r+6*r]===0){for(i=r+1;i<o;i++)if(n[r+6*i]!==0){s=6;do c=6-s,n[c+6*r]+=n[c+6*i];while(--s);break}}if(n[r+6*r]!==0)for(i=r+1;i<o;i++){let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=c<=r?0:n[c+6*i]-n[c+6*r]*e;while(--s)}}while(--a);r=2;do{i=r-1;do{let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=n[c+6*i]-n[c+6*r]*e;while(--s)}while(i--)}while(--r);r=2;do{let e=1/n[r+6*r];s=6;do c=6-s,n[c+6*r]=n[c+6*r]*e;while(--s)}while(r--);r=2;do{i=2;do{if(c=n[3+i+6*r],isNaN(c)||c===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,i,c)}while(i--)}while(r--);return t}setRotationFromQuaternion(e){let t=e.x,n=e.y,r=e.z,i=e.w,a=t+t,o=n+n,s=r+r,c=t*a,l=t*o,u=t*s,d=n*o,f=n*s,p=r*s,m=i*a,h=i*o,g=i*s,_=this.elements;return _[0]=1-(d+p),_[1]=l-g,_[2]=u+h,_[3]=l+g,_[4]=1-(c+p),_[5]=f-m,_[6]=u-h,_[7]=f+m,_[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new e);let n=this.elements,r=t.elements,i;return r[0]=n[0],r[4]=n[4],r[8]=n[8],i=n[1],r[1]=n[3],r[3]=i,i=n[2],r[2]=n[6],r[6]=i,i=n[5],r[5]=n[7],r[7]=i,t}},sr=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],V=class e{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(t,n){n===void 0&&(n=new e);let r=t.x,i=t.y,a=t.z,o=this.x,s=this.y,c=this.z;return n.x=s*a-c*i,n.y=c*r-o*a,n.z=o*i-s*r,n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,n){if(n)n.x=t.x+this.x,n.y=t.y+this.y,n.z=t.z+this.z;else return new e(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,n){if(n)n.x=this.x-t.x,n.y=this.y-t.y,n.z=this.z-t.z;else return new e(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new or([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,r=Math.sqrt(e*e+t*t+n*n);if(r>0){let e=1/r;this.x*=e,this.y*=e,this.z*=e}else this.x=0,this.y=0,this.z=0;return r}unit(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=Math.sqrt(n*n+r*r+i*i);return a>0?(a=1/a,t.x=n*a,t.y=r*a,t.z=i*a):(t.x=1,t.y=0,t.z=0),t}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return Math.sqrt((i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r))}distanceSquared(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return(i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r)}scale(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z;return n.x=t*r,n.y=t*i,n.z=t*a,n}vmul(t,n){return n===void 0&&(n=new e),n.x=t.x*this.x,n.y=t.y*this.y,n.z=t.z*this.z,n}addScaledVector(t,n,r){return r===void 0&&(r=new e),r.x=this.x+t*n.x,r.y=this.y+t*n.y,r.z=this.z+t*n.z,r}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(e,t){let n=this.length();if(n>0){let r=cr,i=1/n;r.set(this.x*i,this.y*i,this.z*i);let a=lr;Math.abs(r.x)<.9?(a.set(1,0,0),r.cross(a,e)):(a.set(0,1,0),r.cross(a,e)),r.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let r=this.x,i=this.y,a=this.z;n.x=r+(e.x-r)*t,n.y=i+(e.y-i)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(ur),ur.almostEquals(e,t)}clone(){return new e(this.x,this.y,this.z)}};V.ZERO=new V(0,0,0),V.UNIT_X=new V(1,0,0),V.UNIT_Y=new V(0,1,0),V.UNIT_Z=new V(0,0,1);var cr=new V,lr=new V,ur=new V,H=class e{constructor(e){e===void 0&&(e={}),this.lowerBound=new V,this.upperBound=new V,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,r){let i=this.lowerBound,a=this.upperBound,o=n;i.copy(e[0]),o&&o.vmult(i,i),a.copy(i);for(let t=1;t<e.length;t++){let n=e[t];o&&(o.vmult(n,dr),n=dr),n.x>a.x&&(a.x=n.x),n.x<i.x&&(i.x=n.x),n.y>a.y&&(a.y=n.y),n.y<i.y&&(i.y=n.y),n.z>a.z&&(a.z=n.z),n.z<i.z&&(i.z=n.z)}return t&&(t.vadd(i,i),t.vadd(a,a)),r&&(i.x-=r,i.y-=r,i.z-=r,a.x+=r,a.y+=r,a.z+=r),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new e().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound,a=r.x<=n.x&&n.x<=i.x||t.x<=i.x&&i.x<=n.x,o=r.y<=n.y&&n.y<=i.y||t.y<=i.y&&i.y<=n.y,s=r.z<=n.z&&n.z<=i.z||t.z<=i.z&&i.z<=n.z;return a&&o&&s}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound;return t.x<=r.x&&n.x>=i.x&&t.y<=r.y&&n.y>=i.y&&t.z<=r.z&&n.z>=i.z}getCorners(e,t,n,r,i,a,o,s){let c=this.lowerBound,l=this.upperBound;e.copy(c),t.set(l.x,c.y,c.z),n.set(l.x,l.y,c.z),r.set(c.x,l.y,l.z),i.set(l.x,c.y,l.z),a.set(c.x,l.y,c.z),o.set(c.x,c.y,l.z),s.copy(l)}toLocalFrame(e,t){let n=fr,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToLocal(r,r)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=fr,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToWorld(r,r)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,r=1/t.x,i=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*r,s=(this.upperBound.x-n.x)*r,c=(this.lowerBound.y-n.y)*i,l=(this.upperBound.y-n.y)*i,u=(this.lowerBound.z-n.z)*a,d=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,s),Math.min(c,l)),Math.min(u,d)),p=Math.min(Math.min(Math.max(o,s),Math.max(c,l)),Math.max(u,d));return!(p<0||f>p)}},dr=new V,fr=[new V,new V,new V,new V,new V,new V,new V,new V],pr=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:r}=t;if(r>n){let e=r;r=n,n=e}return this.matrix[(n*(n+1)>>1)+r-1]}set(e,t,n){let{index:r}=e,{index:i}=t;if(i>r){let e=i;i=r,r=e}this.matrix[(r*(r+1)>>1)+i-1]=+!!n}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners!==void 0&&this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let r=n[e].indexOf(t);return r!==-1&&n[e].splice(r,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let t=this._listeners[e.type];if(t!==void 0){e.target=this;for(let n=0,r=t.length;n<r;n++)t[n].call(this,e)}return this}},U=class e{constructor(e,t,n,r){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=1),this.x=e,this.y=t,this.z=n,this.w=r}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new V),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let t=hr,n=gr;e.tangents(t,n),this.setFromAxisAngle(t,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z,o=this.w,s=t.x,c=t.y,l=t.z,u=t.w;return n.x=r*u+o*s+i*l-a*c,n.y=i*u+o*c+a*s-r*l,n.z=a*u+o*l+r*c-i*s,n.w=o*u-r*s-i*c-a*l,n}inverse(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=this.w;this.conjugate(t);let o=1/(n*n+r*r+i*i+a*a);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new V);let n=e.x,r=e.y,i=e.z,a=this.x,o=this.y,s=this.z,c=this.w,l=c*n+o*i-s*r,u=c*r+s*n-a*i,d=c*i+a*r-o*n,f=-a*n-o*r-s*i;return t.x=l*c+f*-a+u*-s-d*-o,t.y=u*c+f*-o+d*-a-l*-s,t.z=d*c+f*-s+l*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t=`YZX`);let n,r,i,a=this.x,o=this.y,s=this.z,c=this.w;switch(t){case`YZX`:let e=a*o+s*c;if(e>.499&&(n=2*Math.atan2(a,c),r=Math.PI/2,i=0),e<-.499&&(n=-2*Math.atan2(a,c),r=-Math.PI/2,i=0),n===void 0){let t=a*a,l=o*o,u=s*s;n=Math.atan2(2*o*c-2*a*s,1-2*l-2*u),r=Math.asin(2*e),i=Math.atan2(2*a*c-2*o*s,1-2*t-2*u)}break;default:throw Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=r,e.x=i}setFromEuler(e,t,n,r){r===void 0&&(r=`XYZ`);let i=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),s=Math.sin(e/2),c=Math.sin(t/2),l=Math.sin(n/2);return r===`XYZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`YXZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`ZXY`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`ZYX`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`YZX`?(this.x=s*a*o+i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o-s*c*l):r===`XZY`&&(this.x=s*a*o-i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o+s*c*l),this}clone(){return new e(this.x,this.y,this.z,this.w)}slerp(t,n,r){r===void 0&&(r=new e);let i=this.x,a=this.y,o=this.z,s=this.w,c=t.x,l=t.y,u=t.z,d=t.w,f,p,m,h,g;return(p=i*c+a*l+o*u+s*d)<0&&(p=-p,c=-c,l=-l,u=-u,d=-d),1-p>1e-6?(f=Math.acos(p),m=Math.sin(f),h=Math.sin((1-n)*f)/m,g=Math.sin(n*f)/m):(h=1-n,g=n),r.x=h*i+g*c,r.y=h*a+g*l,r.z=h*o+g*u,r.w=h*s+g*d,r}integrate(t,n,r,i){i===void 0&&(i=new e);let a=t.x*r.x,o=t.y*r.y,s=t.z*r.z,c=this.x,l=this.y,u=this.z,d=this.w,f=n*.5;return i.x+=f*(a*d+o*u-s*l),i.y+=f*(o*d+s*c-a*u),i.z+=f*(s*d+a*l-o*c),i.w+=f*(-a*c-o*l-s*u),i}},hr=new V,gr=new V,_r={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},W=class e{constructor(t){t===void 0&&(t={}),this.id=e.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=!t.collisionResponse||t.collisionResponse,this.collisionFilterGroup=t.collisionFilterGroup===void 0?1:t.collisionFilterGroup,this.collisionFilterMask=t.collisionFilterMask===void 0?-1:t.collisionFilterMask,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,r){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};W.idCounter=0,W.types=_r;var G=class e{constructor(e){e===void 0&&(e={}),this.position=new V,this.quaternion=new U,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(t,n){return e.pointToLocalFrame(this.position,this.quaternion,t,n)}pointToWorld(t,n){return e.pointToWorldFrame(this.position,this.quaternion,t,n)}vectorToWorldFrame(e,t){return t===void 0&&(t=new V),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,r){return r===void 0&&(r=new V),n.vsub(e,r),t.conjugate(ei),ei.vmult(r,r),r}static pointToWorldFrame(e,t,n,r){return r===void 0&&(r=new V),t.vmult(n,r),r.vadd(e,r),r}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new V),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,r){return r===void 0&&(r=new V),t.w*=-1,t.vmult(n,r),t.w*=-1,r}},ei=new U,ti=class e extends W{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:r=[],axes:i,boundingSphereRadius:a}=e;super({type:W.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=r,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=i?i.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let r=new V;for(let i=0;i!==e.length;i++){let a=e[i],o=a.length;for(let e=0;e!==o;e++){let i=(e+1)%o;t[a[e]].vsub(t[a[i]],r),r.normalize();let s=!1;for(let e=0;e!==n.length;e++)if(n[e].almostEquals(r)||n[e].almostEquals(r)){s=!0;break}s||n.push(r.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let t=0;t<this.faces[e].length;t++)if(!this.vertices[this.faces[e][t]])throw Error(`Vertex ${this.faces[e][t]} not found!`);let t=this.faceNormals[e]||new V;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let t=0;t<this.faces[e].length;t++)console.warn(`.vertices[${this.faces[e][t]}] = Vec3(${this.vertices[this.faces[e][t]].toString()})`)}}}getFaceNormal(t,n){let r=this.faces[t],i=this.vertices[r[0]],a=this.vertices[r[1]],o=this.vertices[r[2]];e.computeNormal(i,a,o,n)}static computeNormal(e,t,n,r){let i=new V,a=new V;t.vsub(e,a),n.vsub(t,i),i.cross(a,r),r.isZero()||r.normalize()}clipAgainstHull(e,t,n,r,i,a,o,s,c){let l=new V,u=-1,d=-Number.MAX_VALUE;for(let e=0;e<n.faces.length;e++){l.copy(n.faceNormals[e]),i.vmult(l,l);let t=l.dot(a);t>d&&(d=t,u=e)}let f=[];for(let e=0;e<n.faces[u].length;e++){let t=n.vertices[n.faces[u][e]],a=new V;a.copy(t),i.vmult(a,a),r.vadd(a,a),f.push(a)}u>=0&&this.clipFaceAgainstHull(a,e,t,f,o,s,c)}findSeparatingAxis(e,t,n,r,i,a,o,s){let c=new V,l=new V,u=new V,d=new V,f=new V,p=new V,m=Number.MAX_VALUE,h=this;if(h.uniqueAxes)for(let o=0;o!==h.uniqueAxes.length;o++){n.vmult(h.uniqueAxes[o],c);let s=h.testSepAxis(c,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(c))}else{let s=o?o.length:h.faces.length;for(let l=0;l<s;l++){let s=o?o[l]:l;c.copy(h.faceNormals[s]),n.vmult(c,c);let u=h.testSepAxis(c,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(c))}}if(e.uniqueAxes)for(let o=0;o!==e.uniqueAxes.length;o++){i.vmult(e.uniqueAxes[o],l);let s=h.testSepAxis(l,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(l))}else{let o=s?s.length:e.faces.length;for(let c=0;c<o;c++){let o=s?s[c]:c;l.copy(e.faceNormals[o]),i.vmult(l,l);let u=h.testSepAxis(l,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(l))}}for(let o=0;o!==h.uniqueEdges.length;o++){n.vmult(h.uniqueEdges[o],d);for(let o=0;o!==e.uniqueEdges.length;o++)if(i.vmult(e.uniqueEdges[o],f),d.cross(f,p),!p.almostZero()){p.normalize();let o=h.testSepAxis(p,e,t,n,r,i);if(o===!1)return!1;o<m&&(m=o,a.copy(p))}}return r.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(t,n,r,i,a,o){let s=this;e.project(s,t,r,i,ni),e.project(n,t,a,o,ri);let c=ni[0],l=ni[1],u=ri[0],d=ri[1];if(c<d||u<l)return!1;let f=c-d,p=u-l;return f<p?f:p}calculateLocalInertia(e,t){let n=new V,r=new V;this.computeLocalAABB(r,n);let i=n.x-r.x,a=n.y-r.y,o=n.z-r.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*i*2*i+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*i*2*i)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],r=this.vertices[t[0]];return-n.dot(r)}clipFaceAgainstHull(e,t,n,r,i,a,o){let s=new V,c=new V,l=new V,u=new V,d=new V,f=new V,p=new V,m=new V,h=this,g=[],_=r,v=g,y=-1,b=Number.MAX_VALUE;for(let t=0;t<h.faces.length;t++){s.copy(h.faceNormals[t]),n.vmult(s,s);let r=s.dot(e);r<b&&(b=r,y=t)}if(y<0)return;let x=h.faces[y];x.connectedFaces=[];for(let e=0;e<h.faces.length;e++)for(let t=0;t<h.faces[e].length;t++)x.indexOf(h.faces[e][t])!==-1&&e!==y&&x.connectedFaces.indexOf(e)===-1&&x.connectedFaces.push(e);let S=x.length;for(let e=0;e<S;e++){let r=h.vertices[x[e]],i=h.vertices[x[(e+1)%S]];r.vsub(i,c),l.copy(c),n.vmult(l,l),t.vadd(l,l),u.copy(this.faceNormals[y]),n.vmult(u,u),t.vadd(u,u),l.cross(u,d),d.negate(d),f.copy(r),n.vmult(f,f),t.vadd(f,f);let a=x.connectedFaces[e];p.copy(this.faceNormals[a]);let o=this.getPlaneConstantOfFace(a);m.copy(p),n.vmult(m,m);let s=o-m.dot(t);for(this.clipFaceAgainstPlane(_,v,m,s);_.length;)_.shift();for(;v.length;)_.push(v.shift())}p.copy(this.faceNormals[y]);let C=this.getPlaneConstantOfFace(y);m.copy(p),n.vmult(m,m);let w=C-m.dot(t);for(let e=0;e<_.length;e++){let t=m.dot(_[e])+w;if(t<=i&&(console.log(`clamped: depth=${t} to minDist=${i}`),t=i),t<=a){let n=_[e];if(t<=1e-6){let e={point:n,normal:m,depth:t};o.push(e)}}}}clipFaceAgainstPlane(e,t,n,r){let i,a,o=e.length;if(o<2)return t;let s=e[e.length-1],c=e[0];i=n.dot(s)+r;for(let l=0;l<o;l++){if(c=e[l],a=n.dot(c)+r,i<0){if(a<0){let e=new V;e.copy(c),t.push(e)}else{let e=new V;s.lerp(c,i/(i-a),e),t.push(e)}}else if(a<0){let e=new V;s.lerp(c,i/(i-a),e),t.push(e),t.push(c)}s=c,i=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new V);let n=this.vertices,r=this.worldVertices;for(let i=0;i!==this.vertices.length;i++)t.vmult(n[i],r[i]),e.vadd(r[i],r[i]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let r=0;r<this.vertices.length;r++){let i=n[r];i.x<e.x?e.x=i.x:i.x>t.x&&(t.x=i.x),i.y<e.y?e.y=i.y:i.y>t.y&&(t.y=i.y),i.z<e.z?e.z=i.z:i.z>t.z&&(t.z=i.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new V);let n=this.faceNormals,r=this.worldFaceNormals;for(let i=0;i!==t;i++)e.vmult(n[i],r[i]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let r=t[n].lengthSquared();r>e&&(e=r)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,r){let i=this.vertices,a,o,s,c,l,u,d=new V;for(let n=0;n<i.length;n++){d.copy(i[n]),t.vmult(d,d),e.vadd(d,d);let r=d;(a===void 0||r.x<a)&&(a=r.x),(c===void 0||r.x>c)&&(c=r.x),(o===void 0||r.y<o)&&(o=r.y),(l===void 0||r.y>l)&&(l=r.y),(s===void 0||r.z<s)&&(s=r.z),(u===void 0||r.z>u)&&(u=r.z)}n.set(a,o,s),r.set(c,l,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new V);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,r=this.vertices;if(t){for(let e=0;e<n;e++){let n=r[e];t.vmult(n,n)}for(let e=0;e<this.faceNormals.length;e++){let n=this.faceNormals[e];t.vmult(n,n)}}if(e)for(let t=0;t<n;t++){let n=r[t];n.vadd(e,n)}}pointIsInside(e){let t=this.vertices,n=this.faces,r=this.faceNormals,i=new V;this.getAveragePointLocal(i);for(let a=0;a<this.faces.length;a++){let o=r[a],s=t[n[a][0]],c=new V;e.vsub(s,c);let l=o.dot(c),u=new V;i.vsub(s,u);let d=o.dot(u);if(l<0&&d>0||l>0&&d<0)return!1}return-1}static project(e,t,n,r,i){let a=e.vertices.length,o=ii,s=0,c=0,l=ai,u=e.vertices;l.setZero(),G.vectorToLocalFrame(n,r,t,o),G.pointToLocalFrame(n,r,l,l);let d=l.dot(o);c=s=u[0].dot(o);for(let e=1;e<a;e++){let t=u[e].dot(o);t>s&&(s=t),t<c&&(c=t)}if(c-=d,s-=d,c>s){let e=c;c=s,s=e}i[0]=s,i[1]=c}},ni=[],ri=[];new V;var ii=new V,ai=new V,oi=class e extends W{constructor(e){super({type:W.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,r=V,i=new ti({vertices:[new r(-e,-t,-n),new r(e,-t,-n),new r(e,t,-n),new r(-e,t,-n),new r(-e,-t,n),new r(e,-t,n),new r(e,t,n),new r(-e,t,n)],faces:[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],axes:[new r(0,0,1),new r(0,1,0),new r(1,0,0)]});this.convexPolyhedronRepresentation=i,i.material=this.material}calculateLocalInertia(t,n){return n===void 0&&(n=new V),e.calculateInertia(this.halfExtents,t,n),n}static calculateInertia(e,t,n){let r=e;n.x=1/12*t*(2*r.y*2*r.y+2*r.z*2*r.z),n.y=1/12*t*(2*r.x*2*r.x+2*r.z*2*r.z),n.z=1/12*t*(2*r.y*2*r.y+2*r.x*2*r.x)}getSideNormals(e,t){let n=e,r=this.halfExtents;if(n[0].set(r.x,0,0),n[1].set(0,r.y,0),n[2].set(0,0,r.z),n[3].set(-r.x,0,0),n[4].set(0,-r.y,0),n[5].set(0,0,-r.z),t!==void 0)for(let e=0;e!==n.length;e++)t.vmult(n[e],n[e]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let r=this.halfExtents,i=[[r.x,r.y,r.z],[-r.x,r.y,r.z],[-r.x,-r.y,r.z],[-r.x,-r.y,-r.z],[r.x,-r.y,-r.z],[r.x,r.y,-r.z],[-r.x,r.y,-r.z],[r.x,-r.y,r.z]];for(let r=0;r<i.length;r++)si.set(i[r][0],i[r][1],i[r][2]),t.vmult(si,si),e.vadd(si,si),n(si.x,si.y,si.z)}calculateWorldAABB(e,t,n,r){let i=this.halfExtents;ci[0].set(i.x,i.y,i.z),ci[1].set(-i.x,i.y,i.z),ci[2].set(-i.x,-i.y,i.z),ci[3].set(-i.x,-i.y,-i.z),ci[4].set(i.x,-i.y,-i.z),ci[5].set(i.x,i.y,-i.z),ci[6].set(-i.x,i.y,-i.z),ci[7].set(i.x,-i.y,i.z);let a=ci[0];t.vmult(a,a),e.vadd(a,a),r.copy(a),n.copy(a);for(let i=1;i<8;i++){let a=ci[i];t.vmult(a,a),e.vadd(a,a);let o=a.x,s=a.y,c=a.z;o>r.x&&(r.x=o),s>r.y&&(r.y=s),c>r.z&&(r.z=c),o<n.x&&(n.x=o),s<n.y&&(n.y=s),c<n.z&&(n.z=c)}}},si=new V,ci=[new V,new V,new V,new V,new V,new V,new V,new V],li={DYNAMIC:1,STATIC:2,KINEMATIC:4},ui={AWAKE:0,SLEEPY:1,SLEEPING:2},K=class e extends mr{constructor(t){t===void 0&&(t={}),super(),this.id=e.idCounter++,this.index=-1,this.world=null,this.vlambda=new V,this.collisionFilterGroup=typeof t.collisionFilterGroup==`number`?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask==`number`?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse!=`boolean`||t.collisionResponse,this.position=new V,this.previousPosition=new V,this.interpolatedPosition=new V,this.initPosition=new V,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new V,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new V,this.force=new V;let n=typeof t.mass==`number`?t.mass:0;this.mass=n,this.invMass=n>0?1/n:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping==`number`?t.linearDamping:.01,this.type=n<=0?e.STATIC:e.DYNAMIC,typeof t.type==typeof e.STATIC&&(this.type=t.type),this.allowSleep=t.allowSleep===void 0||t.allowSleep,this.sleepState=e.AWAKE,this.sleepSpeedLimit=t.sleepSpeedLimit===void 0?.1:t.sleepSpeedLimit,this.sleepTimeLimit=t.sleepTimeLimit===void 0?1:t.sleepTimeLimit,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new V,this.quaternion=new U,this.initQuaternion=new U,this.previousQuaternion=new U,this.interpolatedQuaternion=new U,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new V,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new V,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new V,this.invInertia=new V,this.invInertiaWorld=new or,this.invMassSolve=0,this.invInertiaSolve=new V,this.invInertiaWorldSolve=new or,this.fixedRotation=t.fixedRotation!==void 0&&t.fixedRotation,this.angularDamping=t.angularDamping===void 0?.01:t.angularDamping,this.linearFactor=new V(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new V(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new H,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new V,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=e.AWAKE,this.wakeUpAfterNarrowphase=!1,t===e.SLEEPING&&this.dispatchEvent(e.wakeupEvent)}sleep(){this.sleepState=e.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let n=this.sleepState,r=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;n===e.AWAKE&&r<i?(this.sleepState=e.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(e.sleepyEvent)):n===e.SLEEPY&&r>i?this.wakeUp():n===e.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(e.sleepEvent))}}updateSolveMassProperties(){this.sleepState===e.SLEEPING||this.type===e.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new V),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new V),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new V),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new V),this.quaternion.vmult(e,t),t}addShape(e,t,n){let r=new V,i=new U;return t&&r.copy(t),n&&i.copy(n),this.shapes.push(e),this.shapeOffsets.push(r),this.shapeOrientations.push(i),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn(`Shape does not belong to the body`),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,r=0;for(let i=0;i!==n;i++){let n=e[i];n.updateBoundingSphereRadius();let a=t[i].length(),o=n.boundingSphereRadius;a+o>r&&(r=a+o)}this.boundingRadius=r}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,r=e.length,i=di,a=fi,o=this.quaternion,s=this.aabb,c=pi;for(let l=0;l!==r;l++){let r=e[l];o.vmult(t[l],i),i.vadd(this.position,i),o.mult(n[l],a),r.calculateWorldAABB(i,a,c.lowerBound,c.upperBound),l===0?s.copy(c):s.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(t.x!==t.y||t.y!==t.z||e){let e=mi,n=hi;e.setRotationFromQuaternion(this.quaternion),e.transpose(n),e.scale(t,e),e.mmult(n,this.invInertiaWorld)}}applyForce(t,n){if(n===void 0&&(n=new V),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=gi;n.cross(t,r),this.force.vadd(t,this.force),this.torque.vadd(r,this.torque)}applyLocalForce(t,n){if(n===void 0&&(n=new V),this.type!==e.DYNAMIC)return;let r=_i,i=ea;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyForce(r,i)}applyTorque(t){this.type===e.DYNAMIC&&(this.sleepState===e.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,n){if(n===void 0&&(n=new V),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=n,i=ta;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let a=na;r.cross(t,a),this.invInertiaWorld.vmult(a,a),this.angularVelocity.vadd(a,this.angularVelocity)}applyLocalImpulse(t,n){if(n===void 0&&(n=new V),this.type!==e.DYNAMIC)return;let r=ra,i=ia;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyImpulse(r,i)}updateMassProperties(){let e=aa;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),oi.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new V;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(t,n,r){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),this.type!==e.DYNAMIC&&this.type!==e.KINEMATIC||this.sleepState===e.SLEEPING)return;let i=this.velocity,a=this.angularVelocity,o=this.position,s=this.force,c=this.torque,l=this.quaternion,u=this.invMass,d=this.invInertiaWorld,f=this.linearFactor,p=u*t;i.x+=s.x*p*f.x,i.y+=s.y*p*f.y,i.z+=s.z*p*f.z;let m=d.elements,h=this.angularFactor,g=c.x*h.x,_=c.y*h.y,v=c.z*h.z;a.x+=t*(m[0]*g+m[1]*_+m[2]*v),a.y+=t*(m[3]*g+m[4]*_+m[5]*v),a.z+=t*(m[6]*g+m[7]*_+m[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),n&&(r?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};K.idCounter=0,K.COLLIDE_EVENT_NAME=`collide`,K.DYNAMIC=li.DYNAMIC,K.STATIC=li.STATIC,K.KINEMATIC=li.KINEMATIC,K.AWAKE=ui.AWAKE,K.SLEEPY=ui.SLEEPY,K.SLEEPING=ui.SLEEPING,K.wakeupEvent={type:`wakeup`},K.sleepyEvent={type:`sleepy`},K.sleepEvent={type:`sleep`};var di=new V,fi=new U,pi=new H,mi=new or,hi=new or;new or;var gi=new V,_i=new V,ea=new V,ta=new V,na=new V,ra=new V,ia=new V,aa=new V,oa=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw Error(`collisionPairs not implemented for this BroadPhase class!`)}needBroadphaseCollision(e,t){return(e.collisionFilterGroup&t.collisionFilterMask)!==0&&(t.collisionFilterGroup&e.collisionFilterMask)!==0&&((e.type&K.STATIC)===0&&e.sleepState!==K.SLEEPING||(t.type&K.STATIC)===0&&t.sleepState!==K.SLEEPING)}intersectionTest(e,t,n,r){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,r):this.doBoundingSphereBroadphase(e,t,n,r)}doBoundingSphereBroadphase(e,t,n,r){let i=sa;t.position.vsub(e.position,i);let a=(e.boundingRadius+t.boundingRadius)**2;i.lengthSquared()<a&&(n.push(e),r.push(t))}doBoundingBoxBroadphase(e,t,n,r){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),r.push(t))}makePairsUnique(e,t){let n=ca,r=la,i=ua,a=e.length;for(let n=0;n!==a;n++)r[n]=e[n],i[n]=t[n];e.length=0,t.length=0;for(let e=0;e!==a;e++){let t=r[e].id,a=i[e].id,o=t<a?`${t},${a}`:`${a},${t}`;n[o]=e,n.keys.push(o)}for(let a=0;a!==n.keys.length;a++){let a=n.keys.pop(),o=n[a];e.push(r[o]),t.push(i[o]),delete n[a]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new V;e.position.vsub(t.position,n);let r=e.shapes[0],i=t.shapes[0];return(r.boundingSphereRadius+i.boundingSphereRadius)**2>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(`.aabbQuery is not implemented in this Broadphase subclass.`),[]}},sa=new V;new V,new U,new V;var ca={keys:[]},la=[],ua=[];new V,new V,new V;var da=class extends oa{constructor(){super()}collisionPairs(e,t,n){let r=e.bodies,i=r.length,a,o;for(let e=0;e!==i;e++)for(let i=0;i!==e;i++)a=r[e],o=r[i],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let r=0;r<e.bodies.length;r++){let i=e.bodies[r];i.aabbNeedsUpdate&&i.updateAABB(),i.aabb.overlaps(t)&&n.push(i)}return n}},fa=class{constructor(){this.rayFromWorld=new V,this.rayToWorld=new V,this.hitNormalWorld=new V,this.hitPointWorld=new V,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,r,i,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(r),this.shape=i,this.body=a,this.distance=o}},pa,ma,ha,ga,_a,eo,to,no={CLOSEST:1,ANY:2,ALL:4};pa=W.types.SPHERE,ma=W.types.PLANE,ha=W.types.BOX,ga=W.types.CYLINDER,_a=W.types.CONVEXPOLYHEDRON,eo=W.types.HEIGHTFIELD,to=W.types.TRIMESH;var ro=class e{get[pa](){return this._intersectSphere}get[ma](){return this._intersectPlane}get[ha](){return this._intersectBox}get[ga](){return this._intersectConvex}get[_a](){return this._intersectConvex}get[eo](){return this._intersectHeightfield}get[to](){return this._intersectTrimesh}constructor(t,n){t===void 0&&(t=new V),n===void 0&&(n=new V),this.from=t.clone(),this.to=n.clone(),this.direction=new V,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=e.ANY,this.result=new fa,this.hasHit=!1,this.callback=e=>{}}intersectWorld(t,n){return this.mode=n.mode||e.ANY,this.result=n.result||new fa,this.skipBackfaces=!!n.skipBackfaces,this.collisionFilterMask=n.collisionFilterMask===void 0?-1:n.collisionFilterMask,this.collisionFilterGroup=n.collisionFilterGroup===void 0?-1:n.collisionFilterGroup,this.checkCollisionResponse=n.checkCollisionResponse===void 0||n.checkCollisionResponse,n.from&&this.from.copy(n.from),n.to&&this.to.copy(n.to),this.callback=n.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(io),ao.length=0,t.broadphase.aabbQuery(t,io,ao),this.intersectBodies(ao),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let r=co,i=lo;for(let t=0,a=e.shapes.length;t<a;t++){let a=e.shapes[t];if((!n||a.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[t],i),e.quaternion.vmult(e.shapeOffsets[t],r),r.vadd(e.position,r),this.intersectShape(a,i,r,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let t=0,n=e.length;!this.result.shouldStop&&t<n;t++)this.intersectBody(e[t])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,r){if(ms(this.from,this.direction,n)>e.boundingSphereRadius)return;let i=this[e.type];i&&i.call(this,e,t,n,r,e)}_intersectBox(e,t,n,r,i){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,r,i)}_intersectPlane(e,t,n,r,i){let a=this.from,o=this.to,s=this.direction,c=new V(0,0,1);t.vmult(c,c);let l=new V;a.vsub(n,l);let u=l.dot(c);if(o.vsub(n,l),u*l.dot(c)>0||a.distanceTo(o)<u)return;let d=c.dot(s);if(Math.abs(d)<this.precision)return;let f=new V,p=new V,m=new V;a.vsub(n,f);let h=-c.dot(f)/d;s.scale(h,p),a.vadd(p,m),this.reportIntersection(c,m,i,r,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,r=this.to,i=this.from;t.x=Math.min(r.x,i.x),t.y=Math.min(r.y,i.y),t.z=Math.min(r.z,i.z),n.x=Math.max(r.x,i.x),n.y=Math.max(r.y,i.y),n.z=Math.max(r.z,i.z)}_intersectHeightfield(e,t,n,r,i){e.data,e.elementSize;let a=go;a.from.copy(this.from),a.to.copy(this.to),G.pointToLocalFrame(n,t,a.from,a.from),G.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=_o,s,c,l,u;s=c=0,l=u=e.data.length-1;let d=new H;a.getAABB(d),e.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,o,!0),s=Math.max(s,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(d.upperBound.x,d.upperBound.y,o,!0),l=Math.min(l,o[0]+1),u=Math.min(u,o[1]+1);for(let o=s;o<l;o++)for(let s=c;s<u;s++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(o,s,d),d.overlapsRay(a)){if(e.getConvexTrianglePillar(o,s,!1),G.pointToWorldFrame(n,t,e.pillarOffset,ho),this._intersectConvex(e.pillarConvex,t,ho,r,i,mo),this.result.shouldStop)return;e.getConvexTrianglePillar(o,s,!0),G.pointToWorldFrame(n,t,e.pillarOffset,ho),this._intersectConvex(e.pillarConvex,t,ho,r,i,mo)}}}_intersectSphere(e,t,n,r,i){let a=this.from,o=this.to,s=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,l=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-s**2,d=l**2-4*c*u,f=es,p=ts;if(!(d<0)){if(d===0)a.lerp(o,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1);else{let e=(-l-Math.sqrt(d))/(2*c),t=(-l+Math.sqrt(d))/(2*c);if(e>=0&&e<=1&&(a.lerp(o,e,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1)),this.result.shouldStop)return;t>=0&&t<=1&&(a.lerp(o,t,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1))}}}_intersectConvex(t,n,r,i,a,o){let s=ns,c=rs,l=o&&o.faceList||null,u=t.faces,d=t.vertices,f=t.faceNormals,p=this.direction,m=this.from,h=this.to,g=m.distanceTo(h),_=l?l.length:u.length,v=this.result;for(let t=0;!v.shouldStop&&t<_;t++){let o=l?l[t]:t,h=u[o],_=f[o],y=n,b=r;c.copy(d[h[0]]),y.vmult(c,c),c.vadd(b,c),c.vsub(m,c),y.vmult(_,s);let x=p.dot(s);if(Math.abs(x)<this.precision)continue;let S=s.dot(c)/x;if(!(S<0)){p.scale(S,q),q.vadd(m,q),uo.copy(d[h[0]]),y.vmult(uo,uo),b.vadd(uo,uo);for(let t=1;!v.shouldStop&&t<h.length-1;t++){fo.copy(d[h[t]]),po.copy(d[h[t+1]]),y.vmult(fo,fo),y.vmult(po,po),b.vadd(fo,fo),b.vadd(po,po);let n=q.distanceTo(m);!(e.pointInTriangle(q,uo,fo,po)||e.pointInTriangle(q,fo,uo,po))||n>g||this.reportIntersection(s,q,a,i,o)}}}}_intersectTrimesh(t,n,r,i,a,o){let s=is,c=us,l=ds,u=rs,d=as,f=os,p=ss,m=ls,h=cs,g=t.indices;t.vertices;let _=this.from,v=this.to,y=this.direction;l.position.copy(r),l.quaternion.copy(n),G.vectorToLocalFrame(r,n,y,d),G.pointToLocalFrame(r,n,_,f),G.pointToLocalFrame(r,n,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,p.vsub(f,d),d.normalize();let b=f.distanceSquared(p);t.tree.rayQuery(this,l,c);for(let o=0,l=c.length;!this.result.shouldStop&&o!==l;o++){let l=c[o];t.getNormal(l,s),t.getVertex(g[l*3],uo),uo.vsub(f,u);let p=d.dot(s),_=s.dot(u)/p;if(_<0)continue;d.scale(_,q),q.vadd(f,q),t.getVertex(g[l*3+1],fo),t.getVertex(g[l*3+2],po);let v=q.distanceSquared(f);!(e.pointInTriangle(q,fo,uo,po)||e.pointInTriangle(q,uo,fo,po))||v>b||(G.vectorToWorldFrame(n,s,h),G.pointToWorldFrame(r,n,q,m),this.reportIntersection(h,m,a,i,l))}c.length=0}reportIntersection(t,n,r,i,a){let o=this.from,s=this.to,c=o.distanceTo(n),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=a===void 0?-1:a,this.mode){case e.ALL:this.hasHit=!0,l.set(o,s,t,n,r,i,c),l.hasHit=!0,this.callback(l);break;case e.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c));break;case e.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c),l.shouldStop=!0}}static pointInTriangle(e,t,n,r){r.vsub(t,fs),n.vsub(t,oo),e.vsub(t,so);let i=fs.dot(fs),a=fs.dot(oo),o=fs.dot(so),s=oo.dot(oo),c=oo.dot(so),l,u;return(l=s*o-a*c)>=0&&(u=i*c-a*o)>=0&&l+u<i*s-a*a}};ro.CLOSEST=no.CLOSEST,ro.ANY=no.ANY,ro.ALL=no.ALL;var io=new H,ao=[],oo=new V,so=new V,co=new V,lo=new U,q=new V,uo=new V,fo=new V,po=new V;new V,new fa;var mo={faceList:[0]},ho=new V,go=new ro,_o=[],es=new V,ts=new V,ns=new V;new V,new V;var rs=new V,is=new V,as=new V,os=new V,ss=new V,cs=new V,ls=new V;new H;var us=[],ds=new G,fs=new V,ps=new V;function ms(e,t,n){n.vsub(e,fs);let r=fs.dot(t);return t.scale(r,ps),ps.vadd(e,ps),n.distanceTo(ps)}var hs=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},gs=class{constructor(){this.spatial=new V,this.rotational=new V}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},_s=class e{constructor(t,n,r,i){r===void 0&&(r=-1e6),i===void 0&&(i=1e6),this.id=e.idCounter++,this.minForce=r,this.maxForce=i,this.bi=t,this.bj=n,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new gs,this.jacobianElementB=new gs,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let r=t,i=e,a=n;this.a=4/(a*(1+4*r)),this.b=4*r/(1+4*r),this.eps=4/(a*a*i*(1+4*r))}computeB(e,t,n){let r=this.computeGW(),i=this.computeGq(),a=this.computeGiMf();return-i*e-r*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.position,a=r.position;return e.spatial.dot(i)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.velocity,a=r.velocity,o=n.angularVelocity,s=r.angularVelocity;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.vlambda,a=r.vlambda,o=n.wlambda,s=r.wlambda;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.force,a=n.torque,o=r.force,s=r.torque,c=n.invMassSolve,l=r.invMassSolve;return i.scale(c,ec),o.scale(l,tc),n.invInertiaWorldSolve.vmult(a,nc),r.invInertiaWorldSolve.vmult(s,rc),e.multiplyVectors(ec,nc)+t.multiplyVectors(tc,rc)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.invMassSolve,a=r.invMassSolve,o=n.invInertiaWorldSolve,s=r.invInertiaWorldSolve,c=i+a;return o.vmult(e.rotational,ic),c+=ic.dot(e.rotational),s.vmult(t.rotational,ic),c+=ic.dot(t.rotational)}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,r=this.bi,i=this.bj,a=ac;r.vlambda.addScaledVector(r.invMassSolve*e,t.spatial,r.vlambda),i.vlambda.addScaledVector(i.invMassSolve*e,n.spatial,i.vlambda),r.invInertiaWorldSolve.vmult(t.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda),i.invInertiaWorldSolve.vmult(n.rotational,a),i.wlambda.addScaledVector(e,a,i.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};_s.idCounter=0;var ec=new V,tc=new V,nc=new V,rc=new V,ic=new V,ac=new V,oc=class extends _s{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new V,this.rj=new V,this.ni=new V}computeB(e){let t=this.a,n=this.b,r=this.bi,i=this.bj,a=this.ri,o=this.rj,s=sc,c=cc,l=r.velocity,u=r.angularVelocity;r.force,r.torque;let d=i.velocity,f=i.angularVelocity;i.force,i.torque;let p=lc,m=this.jacobianElementA,h=this.jacobianElementB,g=this.ni;a.cross(g,s),o.cross(g,c),g.negate(m.spatial),s.negate(m.rotational),h.spatial.copy(g),h.rotational.copy(c),p.copy(i.position),p.vadd(o,p),p.vsub(r.position,p),p.vsub(a,p);let _=g.dot(p),v=this.restitution+1,y=v*d.dot(g)-v*l.dot(g)+f.dot(c)-u.dot(s),b=this.computeGiMf();return-_*t-y*n-e*b}getImpactVelocityAlongNormal(){let e=uc,t=dc,n=fc,r=pc,i=mc;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,r),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(r,t),e.vsub(t,i),this.ni.dot(i)}},sc=new V,cc=new V,lc=new V,uc=new V,dc=new V,fc=new V,pc=new V,mc=new V;new V,new V,new V,new V,new V,new V,new V,new V,new V,new V;var hc=class extends _s{constructor(e,t,n){super(e,t,-n,n),this.ri=new V,this.rj=new V,this.t=new V}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,r=this.rj,i=gc,a=_c,o=this.t;n.cross(o,i),r.cross(o,a);let s=this.jacobianElementA,c=this.jacobianElementB;o.negate(s.spatial),i.negate(s.rotational),c.spatial.copy(o),c.rotational.copy(a);let l=this.computeGW(),u=this.computeGiMf();return-l*t-e*u}},gc=new V,_c=new V,el=class e{constructor(t,n,r){r=hs.defaults(r,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=e.idCounter++,this.materials=[t,n],this.friction=r.friction,this.restitution=r.restitution,this.contactEquationStiffness=r.contactEquationStiffness,this.contactEquationRelaxation=r.contactEquationRelaxation,this.frictionEquationStiffness=r.frictionEquationStiffness,this.frictionEquationRelaxation=r.frictionEquationRelaxation}};el.idCounter=0;var tl=class e{constructor(t){t===void 0&&(t={});let n=``;typeof t==`string`&&(n=t,t={}),this.name=n,this.id=e.idCounter++,this.friction=t.friction===void 0?-1:t.friction,this.restitution=t.restitution===void 0?-1:t.restitution}};tl.idCounter=0,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new ro,new V,new V,new V,new V(1,0,0),new V(0,1,0),new V(0,0,1),new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new V;var nl=class extends W{constructor(){super({type:W.types.PLANE}),this.worldNormal=new V,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){let t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new V),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,n,r){rl.set(0,0,1),t.vmult(rl,rl);let i=Number.MAX_VALUE;n.set(-i,-i,-i),r.set(i,i,i),rl.x===1?r.x=e.x:rl.x===-1&&(n.x=e.x),rl.y===1?r.y=e.y:rl.y===-1&&(n.y=e.y),rl.z===1?r.z=e.z:rl.z===-1&&(n.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},rl=new V;new V,new V,new V,new V,new V,new V,new V,new V,new V,new V,new H,new V,new H,new V,new V,new V,new V,new V,new V,new V,new H,new V,new G,new H;var il=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},al=class extends il{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,r=this.iterations,i=this.tolerance*this.tolerance,a=this.equations,o=a.length,s=t.bodies,c=s.length,l=e,u,d,f,p,m,h;if(o!==0)for(let e=0;e!==c;e++)s[e].updateSolveMassProperties();let g=sl,_=cl,v=ol;g.length=o,_.length=o,v.length=o;for(let e=0;e!==o;e++){let t=a[e];v[e]=0,_[e]=t.computeB(l),g[e]=1/t.computeC()}if(o!==0){for(let e=0;e!==c;e++){let t=s[e],n=t.vlambda,r=t.wlambda;n.set(0,0,0),r.set(0,0,0)}for(n=0;n!==r;n++){p=0;for(let e=0;e!==o;e++){let t=a[e];u=_[e],d=g[e],h=v[e],m=t.computeGWlambda(),f=d*(u-m-t.eps*h),h+f<t.minForce?f=t.minForce-h:h+f>t.maxForce&&(f=t.maxForce-h),v[e]+=f,p+=f>0?f:-f,t.addToWlambda(f)}if(p*p<i)break}for(let e=0;e!==c;e++){let t=s[e],n=t.velocity,r=t.angularVelocity;t.vlambda.vmul(t.linearFactor,t.vlambda),n.vadd(t.vlambda,n),t.wlambda.vmul(t.angularFactor,t.wlambda),r.vadd(t.wlambda,r)}let e=a.length,t=1/l;for(;e--;)a[e].multiplier=v[e]*t}return n}},ol=[],sl=[],cl=[];K.STATIC;var ll=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw Error(`constructObject() not implemented in this Pool subclass yet!`)}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},ul=class extends ll{constructor(){super(...arguments),this.type=V}constructObject(){return new V}},J={sphereSphere:W.types.SPHERE,spherePlane:W.types.SPHERE|W.types.PLANE,boxBox:W.types.BOX|W.types.BOX,sphereBox:W.types.SPHERE|W.types.BOX,planeBox:W.types.PLANE|W.types.BOX,convexConvex:W.types.CONVEXPOLYHEDRON,sphereConvex:W.types.SPHERE|W.types.CONVEXPOLYHEDRON,planeConvex:W.types.PLANE|W.types.CONVEXPOLYHEDRON,boxConvex:W.types.BOX|W.types.CONVEXPOLYHEDRON,sphereHeightfield:W.types.SPHERE|W.types.HEIGHTFIELD,boxHeightfield:W.types.BOX|W.types.HEIGHTFIELD,convexHeightfield:W.types.CONVEXPOLYHEDRON|W.types.HEIGHTFIELD,sphereParticle:W.types.PARTICLE|W.types.SPHERE,planeParticle:W.types.PLANE|W.types.PARTICLE,boxParticle:W.types.BOX|W.types.PARTICLE,convexParticle:W.types.PARTICLE|W.types.CONVEXPOLYHEDRON,cylinderCylinder:W.types.CYLINDER,sphereCylinder:W.types.SPHERE|W.types.CYLINDER,planeCylinder:W.types.PLANE|W.types.CYLINDER,boxCylinder:W.types.BOX|W.types.CYLINDER,convexCylinder:W.types.CONVEXPOLYHEDRON|W.types.CYLINDER,heightfieldCylinder:W.types.HEIGHTFIELD|W.types.CYLINDER,particleCylinder:W.types.PARTICLE|W.types.CYLINDER,sphereTrimesh:W.types.SPHERE|W.types.TRIMESH,planeTrimesh:W.types.PLANE|W.types.TRIMESH},dl=class{get[J.sphereSphere](){return this.sphereSphere}get[J.spherePlane](){return this.spherePlane}get[J.boxBox](){return this.boxBox}get[J.sphereBox](){return this.sphereBox}get[J.planeBox](){return this.planeBox}get[J.convexConvex](){return this.convexConvex}get[J.sphereConvex](){return this.sphereConvex}get[J.planeConvex](){return this.planeConvex}get[J.boxConvex](){return this.boxConvex}get[J.sphereHeightfield](){return this.sphereHeightfield}get[J.boxHeightfield](){return this.boxHeightfield}get[J.convexHeightfield](){return this.convexHeightfield}get[J.sphereParticle](){return this.sphereParticle}get[J.planeParticle](){return this.planeParticle}get[J.boxParticle](){return this.boxParticle}get[J.convexParticle](){return this.convexParticle}get[J.cylinderCylinder](){return this.convexConvex}get[J.sphereCylinder](){return this.sphereConvex}get[J.planeCylinder](){return this.planeConvex}get[J.boxCylinder](){return this.boxConvex}get[J.convexCylinder](){return this.convexConvex}get[J.heightfieldCylinder](){return this.heightfieldCylinder}get[J.particleCylinder](){return this.particleCylinder}get[J.sphereTrimesh](){return this.sphereTrimesh}get[J.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ul,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,r,i,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new oc(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&r.collisionResponse;let s=this.currentContactMaterial;o.restitution=s.restitution,o.setSpookParams(s.contactEquationStiffness,s.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,l=r.material||t.material;return c&&l&&c.restitution>=0&&l.restitution>=0&&(o.restitution=c.restitution*l.restitution),o.si=i||n,o.sj=a||r,o}createFrictionEquationsFromContact(e,t){let n=e.bi,r=e.bj,i=e.si,a=e.sj,o=this.world,s=this.currentContactMaterial,c=s.friction,l=i.material||n.material,u=a.material||r.material;if(l&&u&&l.friction>=0&&u.friction>=0&&(c=l.friction*u.friction),c>0){let i=c*(o.frictionGravity||o.gravity).length(),a=n.invMass+r.invMass;a>0&&(a=1/a);let l=this.frictionEquationPool,u=l.length?l.pop():new hc(n,r,i*a),d=l.length?l.pop():new hc(n,r,i*a);return u.bi=d.bi=n,u.bj=d.bj=r,u.minForce=d.minForce=-i*a,u.maxForce=d.maxForce=i*a,u.ri.copy(e.ri),u.rj.copy(e.rj),d.ri.copy(e.ri),d.rj.copy(e.rj),e.ni.tangents(u.t,d.t),u.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),d.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),u.enabled=d.enabled=e.enabled,t.push(u,d),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],r=this.frictionResult[this.frictionResult.length-1];fl.setZero(),pl.setZero(),ml.setZero();let i=t.bi;t.bj;for(let n=0;n!==e;n++)(t=this.result[this.result.length-1-n]).bi===i?(fl.vsub(t.ni,fl),pl.vadd(t.rj,pl),ml.vadd(t.ri,ml)):(fl.vadd(t.ni,fl),pl.vadd(t.ri,pl),ml.vadd(t.rj,ml));let a=1/e;pl.scale(a,n.ri),ml.scale(a,n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj),fl.normalize(),fl.tangents(n.t,r.t)}getContacts(e,t,n,r,i,a,o){this.contactPointPool=i,this.frictionEquationPool=o,this.result=r,this.frictionResult=a;let s=_l,c=eu,l=hl,u=gl;for(let r=0,i=e.length;r!==i;r++){let i=e[r],a=t[r],o=null;i.material&&a.material&&(o=n.getContactMaterial(i.material,a.material)||null);let d=i.type&K.KINEMATIC&&a.type&K.STATIC||i.type&K.STATIC&&a.type&K.KINEMATIC||i.type&K.KINEMATIC&&a.type&K.KINEMATIC;for(let e=0;e<i.shapes.length;e++){i.quaternion.mult(i.shapeOrientations[e],s),i.quaternion.vmult(i.shapeOffsets[e],l),l.vadd(i.position,l);let t=i.shapes[e];for(let e=0;e<a.shapes.length;e++){a.quaternion.mult(a.shapeOrientations[e],c),a.quaternion.vmult(a.shapeOffsets[e],u),u.vadd(a.position,u);let r=a.shapes[e];if(!(t.collisionFilterMask&r.collisionFilterGroup&&r.collisionFilterMask&t.collisionFilterGroup)||l.distanceTo(u)>t.boundingSphereRadius+r.boundingSphereRadius)continue;let f=null;t.material&&r.material&&(f=n.getContactMaterial(t.material,r.material)||null),this.currentContactMaterial=f||o||n.defaultContactMaterial;let p=t.type|r.type,m=this[p];m&&(t.type<r.type?m.call(this,t,r,l,u,s,c,i,a,t,r,d):m.call(this,r,t,u,l,c,s,a,i,t,r,d))&&d&&(n.shapeOverlapKeeper.set(t.id,r.id),n.bodyOverlapKeeper.set(i.id,a.id))}}}}sphereSphere(e,t,n,r,i,a,o,s,c,l,u){if(u)return n.distanceSquared(r)<(e.radius+t.radius)**2;let d=this.createContactEquation(o,s,e,t,c,l);r.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(o.position,d.ri),d.rj.vadd(r,d.rj),d.rj.vsub(s.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,r,i,a,o,s,c,l,u){let d=this.createContactEquation(o,s,e,t,c,l);if(d.ni.set(0,0,1),a.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(r,td),d.ni.scale(d.ni.dot(td),nd),td.vsub(nd,d.rj),-td.dot(d.ni)<=e.radius){if(u)return!0;let e=d.ri,t=d.rj;e.vadd(n,e),e.vsub(o.position,e),t.vadd(r,t),t.vsub(s.position,t),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}sphereBox(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool,f=dd;n.vsub(r,sd),t.getSideNormals(f,a);let p=e.radius,m=!1,h=pd,g=md,_=hd,v=null,y=0,b=0,x=0,S=null;for(let e=0,t=f.length;e!==t&&m===!1;e++){let t=cd;t.copy(f[e]);let n=t.length();t.normalize();let r=sd.dot(t);if(r<n+p&&r>0){let i=ld,a=ud;i.copy(f[(e+1)%3]),a.copy(f[(e+2)%3]);let o=i.length(),s=a.length();i.normalize(),a.normalize();let c=sd.dot(i),l=sd.dot(a);if(c<o&&c>-o&&l<s&&l>-s){let e=Math.abs(r-n-p);if((S===null||e<S)&&(S=e,b=c,x=l,v=n,h.copy(t),g.copy(i),_.copy(a),y++,u))return!0}}}if(y){m=!0;let i=this.createContactEquation(o,s,e,t,c,l);h.scale(-p,i.ri),i.ni.copy(h),i.ni.negate(i.ni),h.scale(v,h),g.scale(b,g),h.vadd(g,h),_.scale(x,_),h.vadd(_,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}let C=d.get(),w=fd;for(let i=0;i!==2&&!m;i++)for(let a=0;a!==2&&!m;a++)for(let d=0;d!==2&&!m;d++)if(C.set(0,0,0),i?C.vadd(f[0],C):C.vsub(f[0],C),a?C.vadd(f[1],C):C.vsub(f[1],C),d?C.vadd(f[2],C):C.vsub(f[2],C),r.vadd(C,w),w.vsub(n,w),w.lengthSquared()<p*p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(w),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(p,i.ri),i.rj.copy(C),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}d.release(C),C=null;let T=d.get(),E=d.get(),D=d.get(),O=d.get(),k=d.get(),A=f.length;for(let i=0;i!==A&&!m;i++)for(let a=0;a!==A&&!m;a++)if(i%3!=a%3){f[a].cross(f[i],T),T.normalize(),f[i].vadd(f[a],E),D.copy(n),D.vsub(E,D),D.vsub(r,D);let d=D.dot(T);T.scale(d,O);let h=0;for(;h===i%3||h===a%3;)h++;k.copy(n),k.vsub(O,k),k.vsub(E,k),k.vsub(r,k);let g=Math.abs(d),_=k.length();if(g<f[h].length()&&_<p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);E.vadd(O,i.rj),i.rj.copy(i.rj),k.negate(i.ni),i.ni.normalize(),i.ri.copy(i.rj),i.ri.vadd(r,i.ri),i.ri.vsub(n,i.ri),i.ri.normalize(),i.ri.scale(p,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}d.release(T,E,D,O,k)}planeBox(e,t,n,r,i,a,o,s,c,l,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}convexConvex(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=pf;if(!(n.distanceTo(r)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,i,r,a,p,d,f)){let d=[],f=mf;e.clipAgainstHull(n,i,t,r,a,p,-100,100,d);let m=0;for(let i=0;i!==d.length;i++){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l),h=a.ri,g=a.rj;p.negate(a.ni),d[i].normal.negate(f),f.scale(d[i].depth,f),d[i].point.vadd(f,h),g.copy(d[i].point),h.vsub(n,h),g.vsub(r,g),h.vadd(n,h),h.vsub(o.position,h),g.vadd(r,g),g.vsub(s.position,g),this.result.push(a),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(a,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool;n.vsub(r,gd);let f=t.faceNormals,p=t.faces,m=t.vertices,h=e.radius,g=!1;for(let i=0;i!==m.length;i++){let d=m[i],f=nf;a.vmult(d,f),r.vadd(f,f);let p=tf;if(f.vsub(n,p),p.lengthSquared()<h*h){if(u)return!0;g=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(p),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(h,i.ri),f.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult);return}}for(let i=0,_=p.length;i!==_&&g===!1;i++){let _=f[i],v=p[i],y=rf;a.vmult(_,y);let b=af;a.vmult(m[v[0]],b),b.vadd(r,b);let x=of;y.scale(-h,x),n.vadd(x,x);let S=sf;x.vsub(b,S);let C=S.dot(y),w=cf;if(n.vsub(b,w),C<0&&w.dot(y)>0){let i=[];for(let e=0,t=v.length;e!==t;e++){let t=d.get();a.vmult(m[v[e]],t),r.vadd(t,t),i.push(t)}if(od(i,y,n)){if(u)return!0;g=!0;let a=this.createContactEquation(o,s,e,t,c,l);y.scale(-h,a.ri),y.negate(a.ni);let f=d.get();y.scale(-C,f);let p=d.get();y.scale(-h,p),n.vsub(r,a.rj),a.rj.vadd(p,a.rj),a.rj.vadd(f,a.rj),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),d.release(f),d.release(p),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);return}for(let f=0;f!==v.length;f++){let p=d.get(),g=d.get();a.vmult(m[v[(f+1)%v.length]],p),a.vmult(m[v[(f+2)%v.length]],g),r.vadd(p,p),r.vadd(g,g);let _=_d;g.vsub(p,_);let y=ef;_.unit(y);let b=d.get(),x=d.get();n.vsub(p,x);let S=x.dot(y);y.scale(S,b),b.vadd(p,b);let C=d.get();if(b.vsub(n,C),S>0&&S*S<_.lengthSquared()&&C.lengthSquared()<h*h){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l);b.vsub(r,a.rj),b.vsub(n,a.ni),a.ni.normalize(),a.ni.scale(h,a.ri),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);d.release(p),d.release(g),d.release(b),d.release(C),d.release(x);return}d.release(p),d.release(g),d.release(b),d.release(C),d.release(x)}for(let e=0,t=i.length;e!==t;e++)d.release(i[e])}}}planeConvex(e,t,n,r,i,a,o,s,c,l,u){let d=lf,f=uf;f.set(0,0,1),i.vmult(f,f);let p=0,m=df;for(let i=0;i!==t.vertices.length;i++)if(d.copy(t.vertices[i]),a.vmult(d,d),r.vadd(d,d),d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l),a=ff;f.scale(f.dot(m),a),d.vsub(a,a),a.vsub(n,i.ri),i.ni.copy(f),d.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(i,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}sphereHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=e.radius,p=t.elementSize,m=up,h=lp;G.pointToLocalFrame(r,a,n,h);let g=Math.floor((h.x-f)/p)-1,_=Math.ceil((h.x+f)/p)+1,v=Math.floor((h.y-f)/p)-1,y=Math.ceil((h.y+f)/p)+1;if(_<0||y<0||g>d.length||v>d[0].length)return;g<0&&(g=0),_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),y>=d[0].length&&(y=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];t.getRectMinMax(g,v,_,y,b);let x=b[0],S=b[1];if(h.z-f>S||h.z+f<x)return;let C=this.result;for(let c=g;c<_;c++)for(let l=v;l<y;l++){let d=C.length,f=!1;if(t.getConvexTrianglePillar(c,l,!1),G.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f||(t.getConvexTrianglePillar(c,l,!0),G.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f))return!0;if(C.length-d>2)return}}boxHeightfield(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=t.elementSize,p=e.boundingSphereRadius,m=sp,h=cp,g=op;G.pointToLocalFrame(r,a,n,g);let _=Math.floor((g.x-p)/f)-1,v=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(v<0||b<0||_>d.length||y>d[0].length)return;_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),b<0&&(b=0),_>=d.length&&(_=d.length-1),v>=d.length&&(v=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let x=[];t.getRectMinMax(_,y,v,b,x);let S=x[0],C=x[1];if(!(g.z-p>C||g.z+p<S))for(let c=_;c<v;c++)for(let l=y;l<b;l++){let d=!1;if(t.getConvexTrianglePillar(c,l,!1),G.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d||(t.getConvexTrianglePillar(c,l,!0),G.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d))return!0}}sphereParticle(e,t,n,r,i,a,o,s,c,l,u){let d=ep;if(d.set(0,0,1),r.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);d.normalize(),n.rj.copy(d),n.rj.scale(e.radius,n.rj),n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}planeParticle(e,t,n,r,i,a,o,s,c,l,u){let d=hf;d.set(0,0,1),o.quaternion.vmult(d,d);let f=gf;if(r.vsub(o.position,f),d.dot(f)<=0){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0);let i=_f;d.scale(d.dot(r),i),r.vsub(i,i),n.rj.copy(i),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}boxParticle(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexParticle(e,t,n,r,i,a,o,s,c,l,u){let d=-1,f=rp,p=ap,m=null,h=np;if(h.copy(r),h.vsub(n,h),i.conjugate(tp),tp.vmult(h,h),e.pointIsInside(h)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,i),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(i);for(let t=0,n=e.faces.length;t!==n;t++){let n=[e.worldVertices[e.faces[t][0]]],i=e.worldFaceNormals[t];r.vsub(n[0],ip);let a=-i.dot(ip);if(m===null||Math.abs(a)<Math.abs(m)){if(u)return!0;m=a,d=t,f.copy(i)}}if(d!==-1){let i=this.createContactEquation(s,o,t,e,c,l);f.scale(m,p),p.vadd(r,p),p.vsub(n,p),i.rj.copy(p),f.negate(i.ni),i.ri.set(0,0,0);let a=i.ri,u=i.rj;a.vadd(r,a),a.vsub(s.position,a),u.vadd(n,u),u.vsub(o.position,u),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}else console.warn(`Point found inside convex, but did not find penetrating face!`)}}heightfieldCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexHeightfield(t,e,r,n,a,i,s,o,c,l,u)}particleCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexParticle(t,e,r,n,a,i,s,o,c,l,u)}sphereTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=cu,f=lu,p=uu,m=du,h=fu,g=pu,_=_u,v=su,y=au,b=ed;G.pointToLocalFrame(r,a,n,h);let x=e.radius;_.lowerBound.set(h.x-x,h.y-x,h.z-x),_.upperBound.set(h.x+x,h.y+x,h.z+x),t.getTrianglesInAABB(_,b);let S=ou,C=e.radius*e.radius;for(let i=0;i<b.length;i++)for(let d=0;d<3;d++)if(t.getVertex(t.indices[b[i]*3+d],S),S.vsub(h,y),y.lengthSquared()<=C){if(v.copy(S),G.pointToWorldFrame(r,a,v,S),S.vsub(n,y),u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ni.copy(y),i.ni.normalize(),i.ri.copy(i.ni),i.ri.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.copy(S),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}for(let i=0;i<b.length;i++)for(let _=0;_<3;_++){t.getVertex(t.indices[b[i]*3+_],d),t.getVertex(t.indices[b[i]*3+(_+1)%3],f),f.vsub(d,p),h.vsub(f,g);let v=g.dot(p);h.vsub(d,g);let y=g.dot(p);if(y>0&&v<0&&(h.vsub(d,g),m.copy(p),m.normalize(),y=g.dot(m),m.scale(y,g),g.vadd(d,g),g.distanceTo(h)<e.radius)){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),G.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),G.vectorToWorldFrame(a,i.ni,i.ni),G.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}let w=mu,T=hu,E=gu,D=iu;for(let i=0,d=b.length;i!==d;i++){t.getTriangleVertices(b[i],w,T,E),t.getNormal(b[i],D),h.vsub(w,g);let d=g.dot(D);if(D.scale(d,g),h.vsub(g,g),d=g.distanceTo(h),ro.pointInTriangle(g,w,T,E)&&d<e.radius){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),G.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),G.vectorToWorldFrame(a,i.ni,i.ni),G.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}b.length=0}planeTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=new V,f=tu;f.set(0,0,1),i.vmult(f,f);for(let i=0;i<t.vertices.length/3;i++){t.getVertex(i,d);let p=new V;p.copy(d),G.pointToWorldFrame(r,a,p,d);let m=nu;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let n=this.createContactEquation(o,s,e,t,c,l);n.ni.copy(f);let r=ru;f.scale(m.dot(f),r),d.vsub(r,r),n.ri.copy(r),n.ri.vsub(o.position,n.ri),n.rj.copy(d),n.rj.vsub(s.position,n.rj),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}}},fl=new V,pl=new V,ml=new V,hl=new V,gl=new V,_l=new U,eu=new U,tu=new V,nu=new V,ru=new V,iu=new V,au=new V;new V;var ou=new V,su=new V,cu=new V,lu=new V,uu=new V,du=new V,fu=new V,pu=new V,mu=new V,hu=new V,gu=new V,_u=new H,ed=[],td=new V,nd=new V,rd=new V,id=new V,ad=new V;function od(e,t,n){let r=null,i=e.length;for(let a=0;a!==i;a++){let o=e[a],s=rd;e[(a+1)%i].vsub(o,s);let c=id;s.cross(t,c);let l=ad;n.vsub(o,l);let u=c.dot(l);if(r===null||u>0&&r===!0||u<=0&&r===!1)r===null&&(r=u>0);else return!1}return!0}var sd=new V,cd=new V,ld=new V,ud=new V,dd=[new V,new V,new V,new V,new V,new V],fd=new V,pd=new V,md=new V,hd=new V,gd=new V,_d=new V,ef=new V,tf=new V,nf=new V,rf=new V,af=new V,of=new V,sf=new V,cf=new V;new V,new V;var lf=new V,uf=new V,df=new V,ff=new V,pf=new V,mf=new V,hf=new V,gf=new V,_f=new V,ep=new V,tp=new U,np=new V;new V;var rp=new V,ip=new V,ap=new V,op=new V,sp=new V,cp=[0],lp=new V,up=new V,dp=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),r=this.current,i=0;for(;n>r[i];)i++;if(n!==r[i]){for(let e=r.length-1;e>=i;e--)r[e+1]=r[e];r[i]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,r=this.previous,i=n.length,a=r.length,o=0;for(let t=0;t<i;t++){let i=n[t];for(;i>r[o];)o++;i===r[o]||fp(e,i)}o=0;for(let e=0;e<a;e++){let i=r[e];for(;i>n[o];)o++;n[o]===i||fp(t,i)}}};function fp(e,t){e.push((t&0xffff0000)>>16,t&65535)}var pp=(e,t)=>e<t?`${e}-${t}`:`${t}-${e}`,mp=class{constructor(){this.data={keys:[]}}get(e,t){let n=pp(e,t);return this.data[n]}set(e,t,n){let r=pp(e,t);this.get(e,t)||this.data.keys.push(r),this.data[r]=n}delete(e,t){let n=pp(e,t),r=this.data.keys.indexOf(n);r!==-1&&this.data.keys.splice(r,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},hp=class extends mr{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip===void 0?0:e.quatNormalizeSkip,this.quatNormalizeFast=e.quatNormalizeFast!==void 0&&e.quatNormalizeFast,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new V,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new V,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase===void 0?new da:e.broadphase,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver===void 0?new al:e.solver,this.constraints=[],this.narrowphase=new dl(this),this.collisionMatrix=new pr,this.collisionMatrixPrevious=new pr,this.bodyOverlapKeeper=new dp,this.shapeOverlapKeeper=new dp,this.contactmaterials=[],this.contactMaterialTable=new mp,this.defaultMaterial=new tl(`default`),this.defaultContactMaterial=new el(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:`addBody`,body:null},this.removeBodyEvent={type:`removeBody`,body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof fa?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,r){return n===void 0&&(n={}),n.mode=ro.ALL,n.from=e,n.to=t,n.callback=r,gp.intersectWorld(this,n)}raycastAny(e,t,n,r){return n===void 0&&(n={}),n.mode=ro.ANY,n.from=e,n.to=t,n.result=r,gp.intersectWorld(this,n)}raycastClosest(e,t,n,r){return n===void 0&&(n={}),n.mode=ro.CLOSEST,n.from=e,n.to=t,n.result=r,gp.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof K&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,r=n.indexOf(e);if(r!==-1){n.splice(r,1);for(let e=0;e!==n.length;e++)n[e].index=e;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let r=t[n].shapes;for(let t=0;t<r.length;t++){let n=r[t];if(n.id===e)return n}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Y.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let r=n-this.lastCallTime;this.step(e,r,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let r=Y.now(),i=0;for(;this.accumulator>=e&&i<n&&(this.internalStep(e),this.accumulator-=e,i++,!(Y.now()-r>e*1e3)););this.accumulator%=e;let a=this.accumulator/e;for(let e=0;e!==this.bodies.length;e++){let t=this.bodies[e];t.previousPosition.lerp(t.position,a,t.interpolatedPosition),t.previousQuaternion.slerp(t.quaternion,a,t.interpolatedQuaternion),t.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=im,r=am,i=this.bodies.length,a=this.bodies,o=this.solver,s=this.gravity,c=this.doProfiling,l=this.profile,u=K.DYNAMIC,d=-1/0,f=this.constraints,p=rm;s.length();let m=s.x,h=s.y,g=s.z,_=0;for(c&&(d=Y.now()),_=0;_!==i;_++){let e=a[_];if(e.type===u){let t=e.force,n=e.mass;t.x+=n*m,t.y+=n*h,t.z+=n*g}}for(let e=0,t=this.subsystems.length;e!==t;e++)this.subsystems[e].update();c&&(d=Y.now()),n.length=0,r.length=0,this.broadphase.collisionPairs(this,n,r),c&&(l.broadphase=Y.now()-d);let v=f.length;for(_=0;_!==v;_++){let e=f[_];if(!e.collideConnected)for(let t=n.length-1;t>=0;--t)(e.bodyA===n[t]&&e.bodyB===r[t]||e.bodyB===n[t]&&e.bodyA===r[t])&&(n.splice(t,1),r.splice(t,1))}this.collisionMatrixTick(),c&&(d=Y.now());let y=nm,b=t.length;for(_=0;_!==b;_++)y.push(t[_]);t.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)p.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,r,this,t,y,this.frictionEquations,p),c&&(l.narrowphase=Y.now()-d),c&&(d=Y.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let S=t.length;for(let e=0;e!==S;e++){let n=t[e],r=n.bi,i=n.bj,a=n.si,s=n.sj,c;c=r.material&&i.material&&this.getContactMaterial(r.material,i.material)||this.defaultContactMaterial,c.friction,r.material&&i.material&&(r.material.friction>=0&&i.material.friction>=0&&r.material.friction*i.material.friction,r.material.restitution>=0&&i.material.restitution>=0&&(n.restitution=r.material.restitution*i.material.restitution)),o.addEquation(n),r.allowSleep&&r.type===K.DYNAMIC&&r.sleepState===K.SLEEPING&&i.sleepState===K.AWAKE&&i.type!==K.STATIC&&i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()>=i.sleepSpeedLimit**2*2&&(r.wakeUpAfterNarrowphase=!0),i.allowSleep&&i.type===K.DYNAMIC&&i.sleepState===K.SLEEPING&&r.sleepState===K.AWAKE&&r.type!==K.STATIC&&r.velocity.lengthSquared()+r.angularVelocity.lengthSquared()>=r.sleepSpeedLimit**2*2&&(i.wakeUpAfterNarrowphase=!0),this.collisionMatrix.set(r,i,!0),this.collisionMatrixPrevious.get(r,i)||(tm.body=i,tm.contact=n,r.dispatchEvent(tm),tm.body=r,i.dispatchEvent(tm)),this.bodyOverlapKeeper.set(r.id,i.id),this.shapeOverlapKeeper.set(a.id,s.id)}for(this.emitContactEvents(),c&&(l.makeContactConstraints=Y.now()-d,d=Y.now()),_=0;_!==i;_++){let e=a[_];e.wakeUpAfterNarrowphase&&=(e.wakeUp(),!1)}for(v=f.length,_=0;_!==v;_++){let e=f[_];e.update();for(let t=0,n=e.equations.length;t!==n;t++){let n=e.equations[t];o.addEquation(n)}}o.solve(e,this),c&&(l.solve=Y.now()-d),o.removeAllEquations();let C=Math.pow;for(_=0;_!==i;_++){let t=a[_];if(t.type&u){let n=C(1-t.linearDamping,e),r=t.velocity;r.scale(n,r);let i=t.angularVelocity;if(i){let n=C(1-t.angularDamping,e);i.scale(n,i)}}}this.dispatchEvent(em),c&&(d=Y.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,T=this.quatNormalizeFast;for(_=0;_!==i;_++)a[_].integrate(e,w,T);this.clearForces(),this.broadphase.dirty=!0,c&&(l.integrate=Y.now()-d),this.stepnumber+=1,this.dispatchEvent(_p);let E=!0;if(this.allowSleep)for(E=!1,_=0;_!==i;_++){let e=a[_];e.sleepTick(this.time),e.sleepState!==K.SLEEPING&&(E=!0)}this.hasActiveBodies=E}emitContactEvents(){let e=this.hasAnyEventListener(`beginContact`),t=this.hasAnyEventListener(`endContact`);if((e||t)&&this.bodyOverlapKeeper.getDiff(om,sm),e){for(let e=0,t=om.length;e<t;e+=2)cm.bodyA=this.getBodyById(om[e]),cm.bodyB=this.getBodyById(om[e+1]),this.dispatchEvent(cm);cm.bodyA=cm.bodyB=null}if(t){for(let e=0,t=sm.length;e<t;e+=2)lm.bodyA=this.getBodyById(sm[e]),lm.bodyB=this.getBodyById(sm[e+1]),this.dispatchEvent(lm);lm.bodyA=lm.bodyB=null}om.length=sm.length=0;let n=this.hasAnyEventListener(`beginShapeContact`),r=this.hasAnyEventListener(`endShapeContact`);if((n||r)&&this.shapeOverlapKeeper.getDiff(om,sm),n){for(let e=0,t=om.length;e<t;e+=2){let t=this.getShapeById(om[e]),n=this.getShapeById(om[e+1]);um.shapeA=t,um.shapeB=n,t&&(um.bodyA=t.body),n&&(um.bodyB=n.body),this.dispatchEvent(um)}um.bodyA=um.bodyB=um.shapeA=um.shapeB=null}if(r){for(let e=0,t=sm.length;e<t;e+=2){let t=this.getShapeById(sm[e]),n=this.getShapeById(sm[e+1]);dm.shapeA=t,dm.shapeB=n,t&&(dm.bodyA=t.body),n&&(dm.bodyB=n.body),this.dispatchEvent(dm)}dm.bodyA=dm.bodyB=dm.shapeA=dm.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let t=e[n];t.force,t.torque,t.force.set(0,0,0),t.torque.set(0,0,0)}}};new H;var gp=new ro,Y=globalThis.performance||{};if(!Y.now){let e=Date.now();Y.timing&&Y.timing.navigationStart&&(e=Y.timing.navigationStart),Y.now=()=>Date.now()-e}new V;var _p={type:`postStep`},em={type:`preStep`},tm={type:K.COLLIDE_EVENT_NAME,body:null,contact:null},nm=[],rm=[],im=[],am=[],om=[],sm=[],cm={type:`beginContact`,bodyA:null,bodyB:null},lm={type:`endContact`,bodyA:null,bodyB:null},um={type:`beginShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},dm={type:`endShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},fm=1/120,pm=6,mm=25,hm=300,gm=4,_m=1.6,eh=.9,th=1.5,nh=.05,rh=1,ih=2,ah=4,oh=.53,sh=.5-oh/4,ch=[[.5,.8975],[.5-oh*Math.sin(Math.PI/3),sh-oh/2],[.5+oh*Math.sin(Math.PI/3),sh-oh/2]],lh=[[.05,.05],[.95,.05],[.95,.95],[.05,.95]],uh=new Map,dh=e=>`${e.x.toFixed(3)},${e.y.toFixed(3)},${e.z.toFixed(3)}`,fh=e=>{let t=new ce(e,0),n=t.getAttribute(`position`),r=[];for(let e=0;e<n.count;e+=3){let t=new O().fromBufferAttribute(n,e),i=new O().fromBufferAttribute(n,e+1),a=new O().fromBufferAttribute(n,e+2),o=new O().subVectors(i,t).cross(new O().subVectors(a,t)),s=t.clone().add(i).add(a);o.dot(s)<0&&([i,a]=[a,i]),r.push([t,i,a])}return t.dispose(),r},ph=e=>{let t=e/2,n=(e,n,r)=>new O(e*t,n*t,r*t);return[[n(-1,-1,1),n(1,-1,1),n(1,1,1),n(-1,1,1)],[n(1,-1,-1),n(-1,-1,-1),n(-1,1,-1),n(1,1,-1)],[n(1,-1,1),n(1,-1,-1),n(1,1,-1),n(1,1,1)],[n(-1,-1,-1),n(-1,-1,1),n(-1,1,1),n(-1,1,-1)],[n(-1,1,1),n(1,1,1),n(1,1,-1),n(-1,1,-1)],[n(-1,-1,-1),n(1,-1,-1),n(1,-1,1),n(-1,-1,1)]]},mh=e=>e.reduce((e,t)=>e.add(t),new O).divideScalar(e.length),hh=e=>new O().subVectors(e[1],e[0]).cross(new O().subVectors(e[e.length-1],e[0])).normalize(),gh=e=>e.length===3?e[0].clone().sub(mh(e)).normalize():e[3].clone().sub(e[0]).normalize(),_h=e=>{let t=e.map(hh),n=e.map(e=>e.map(dh)),r=[],i=new Set;t.forEach((e,n)=>{if(i.has(n))return;let a=-1,o=2;t.forEach((t,r)=>{r!==n&&!i.has(r)&&e.dot(t)<o&&(o=e.dot(t),a=r)}),i.add(n),i.add(a),r.push([n,a])});let a=(e,t)=>n[e].filter(e=>n[t].includes(e)).length===2,o=pe.getSeededRNG(`forgesteel-d10`),s=[];for(let t=0;t<5e3;++t){let t=fe.shuffle([0,1,2,3,4,5,6,7,8,9],o);s=Array(e.length),r.forEach(([e,n],r)=>{let i=t[r]%5+1,a=pe.randomBoolean(o);s[e]=a?i:11-i,s[n]=a?11-i:i});let n=!0;for(let t=0;n&&t<e.length;++t)for(let r=t+1;n&&r<e.length;++r)s[t]===s[r]&&a(t,r)&&(n=!1);if(n)break}return s},eg=(e,t,n,r,i)=>{let a=Math.ceil(Math.sqrt(n.length)),o=Math.ceil(n.length/a),s=[],c=[],l=n.map((e,t)=>{let n=t%a,i=Math.floor(t/a),l=e.length===3?`triangle`:`square`,u=l===`triangle`?ch:lh;return(l===`triangle`?[[0,1,2]]:[[0,1,2],[0,2,3]]).forEach(t=>t.forEach(t=>{let[r,l]=u[t];s.push(e[t].x,e[t].y,e[t].z),c.push((n+r)/a,1-(i+1-l)/o)})),{value:r[t],shape:l,polygon:e,centroid:mh(e),normal:hh(e),up:gh(e),cell:{col:n,row:i}}}),u=new F;u.setAttribute(`position`,new A(s,3)),u.setAttribute(`uv`,new A(c,2)),u.computeVertexNormals();let d=[],f=new Map;return{type:e,sides:t,faces:l,vertices:d,faceIndices:n.map(e=>e.map(e=>{let t=dh(e);return f.has(t)||(f.set(t,d.length),d.push(e)),f.get(t)})),radius:Math.max(...d.map(e=>e.length())),inradius:l[0].centroid.length(),geometry:u,atlas:{cols:a,rows:o},underline69:i}},tg=(e,t,r)=>{let i=(e,t)=>{let n=e.polygon[t].clone().sub(e.centroid).normalize(),r=e.normal.clone().cross(n);return new M().makeBasis(n,r,e.normal)},a=i(r,0).multiply(i(e,t).transpose());return new n().setFromRotationMatrix(a)},ng=(e,t=!1)=>{let n=new hp({gravity:new V(0,-45,0)}),r=new tl(`table`),i=new tl(`wall`),a=new tl(`dice`);n.addContactMaterial(new el(a,r,{friction:.3,restitution:.5})),n.addContactMaterial(new el(a,i,{friction:.1,restitution:.8})),n.addContactMaterial(new el(a,a,{friction:.2,restitution:.6}));let o=(e,t,r,i,a)=>{let o=new K({mass:0,shape:new nl,material:e,position:r,collisionFilterGroup:t});o.quaternion.setFromEuler(i,a,0),n.addBody(o)};o(r,ih,new V(0,0,0),-Math.PI/2,0),o(i,ih,new V(0,gm,0),Math.PI/2,0);let s=t?ah:ih;return o(i,s,new V(e.minX,0,0),0,Math.PI/2),o(i,s,new V(e.maxX,0,0),0,-Math.PI/2),o(i,s,new V(0,0,e.minZ),0,0),o(i,ah,new V(0,0,e.maxZ),0,Math.PI),{world:n,diceMaterial:a}},rg=(e,t,n)=>new K({mass:n,material:t,shape:new ti({vertices:e.vertices.map(e=>new V(e.x,e.y,e.z)),faces:e.faceIndices}),collisionFilterGroup:rh,collisionFilterMask:3}),ig=e=>new n(e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w),ag=(e,t)=>{let n=e.up.clone().applyQuaternion(t);return Math.abs(Math.atan2(n.x,-n.z))},og=(e,t,n)=>{let r=e.position,i=ig(e),a=X.getTopFace(t,i).normal.clone().applyQuaternion(i).y>.995,o=r.y<t.inradius+.05,s=r.x>n.minX&&r.x<n.maxX&&r.z>n.minZ&&r.z<n.maxZ;return a&&o&&s},sg=(e,t,r)=>{let i=X.getTopFace(e,t),a=new n,o=1/0;return e.faces.filter(e=>e.value===r).forEach(e=>e.polygon.forEach((n,r)=>{let s=tg(e,r,i),c=ag(e,t.clone().multiply(s));c<o&&(o=c,a=s)})),a},cg=(e,t,n)=>Math.max(n.minX-e,e-n.maxX,n.minZ-t,t-n.maxZ,0),lg=(e,t,n,r,i=!1)=>{let a=t.map(({body:e})=>cg(e.position.x,e.position.z,n)),o=Math.ceil(pm/fm),s=t.map(()=>new Float32Array(o*3)),c=t.map(()=>new Float32Array(o*4)),l=t.map(()=>0),u=e=>t.forEach(({body:t},n)=>{s[n].set([t.position.x,t.position.y,t.position.z],e*3),c[n].set([t.quaternion.x,t.quaternion.y,t.quaternion.z,t.quaternion.w],e*4)}),d=[],f=1,p=(e,n)=>{let r=t.findIndex(e=>e.body===n.body);if(r!==-1&&r<e||n.body.material?.name===`wall`&&n.body.position.y>0)return;let i=Math.abs(n.contact.getImpactVelocityAlongNormal());if(i<th)return;let a=n.body.material?.name===`table`?`table`:n.body.material?.name===`wall`?`wall`:`die`,o=n.contact.bi.position.vadd(n.contact.ri),s={time:f*fm,die:e,against:a,x:o.x,y:Math.max(o.y,0),z:o.z,speed:i},c=d.findIndex(t=>t.die===e&&t.against===a&&s.time-t.time<nh);c===-1?d.push(s):d[c].speed=Math.max(d[c].speed,i)};for(t.forEach(({body:e},t)=>e.addEventListener(`collide`,e=>p(t,e))),u(0);f<o;){let o=Math.min(.9,.1+Math.max(0,f*fm-r)*.6);t.forEach(({body:e})=>{e.linearDamping=o,e.angularDamping=o}),e.step(fm),u(f),f+=1;let p=!1;if(t.forEach(({body:e,definition:t},r)=>{let o=e.position;if((e.collisionFilterMask&ah)===0){let r=t.radius;(i?o.x>n.minX+r&&o.x<n.maxX-r&&o.z>n.minZ+r&&o.z<n.maxZ-r:o.z<n.maxZ-r/2)&&(e.collisionFilterMask|=ah)}((i?cg(o.x,o.z,n)>a[r]+4:o.z>n.maxZ+5)||o.y<-1)&&(p=!0);let s=e.velocity.length()<.05&&e.angularVelocity.length()<.1;l[r]=s?l[r]+fm:0}),p)return null;if(l.every(e=>e>=.2))return{positions:s.map(e=>e.slice(0,f*3)),quaternions:c.map(e=>e.slice(0,f*4)),bounces:d,frameCount:f}}return null},ug=(e,t,n,r)=>{let i=(e,t)=>e+n()*(t-e),{world:a,diceMaterial:o}=ng(t,!!r),s=(t.minZ+t.maxZ)/2,c=t.maxZ-t.minZ,l=r?(e=>{let n=(t.minX+t.maxX)/2,r=t.maxX-t.minX,a=(e,t,n)=>Math.min(Math.max(e,t),n);return{x:a(n+(n-e.x)*.4+i(-.2,.2)*r,t.minX+1.5,t.maxX-1.5),z:a(s+(s-e.z)*.4+i(-.2,.2)*c,t.minZ+1.5,t.maxZ-1.5)}})(r):null,u=(t.minX+t.maxX)/2,d=t.maxX-t.minX,f=e.map((n,s)=>{let c=X.getDefinition(n.type),f=rg(c,o,1),p=Math.floor(s/3),m=Math.min(3,e.length-p*3),h=(s%3+.5)/m-.5,g=u+h*Math.min(d*.55,3.5)+i(-.2,.2),_=t.maxZ-t.minZ,v=Math.min(Math.max(((r?Math.max(_,d):_)-3)/10,0),1.3),y=i(10,14)+v*i(20,26),b=3+v*Math.min(d,12)*.9,x=20+v*25;if(r&&l){let e=Math.max(Math.hypot(l.x-r.x,l.z-r.z),.01),t={x:(l.x-r.x)/e,z:(l.z-r.z)/e},n={x:-t.z,z:t.x},a=h*m*1.5,o=p*1.9,s=Math.max(y,e*i(1.8,2.3)),c=i(-.18,.18);f.position.set(r.x+n.x*a-t.x*o,i(1.2,2.2),r.z+n.z*a-t.z*o),f.velocity.set((t.x+n.x*c)*s,i(0,2)+v*i(2,5),(t.z+n.z*c)*s)}else f.position.set(g,i(1.2,2.2),t.maxZ+1.8+p*1.9+i(0,.4)),f.velocity.set(i(-b,b)-(g-u)*.4,i(0,2)+v*i(2,5),-y);return f.angularVelocity.set(i(-x,x),i(-x,x),i(-x,x)),f.quaternion.setFromEuler(i(0,Math.PI*2),i(0,Math.PI*2),i(0,Math.PI*2)),a.addBody(f),{body:f,definition:c}}),p=lg(a,f,t,_m,!!r);return!p||!f.every(({body:e,definition:n})=>og(e,n,t))?null:{tracks:f.map(({body:t,definition:n},r)=>({result:e[r],definition:n,relabel:sg(n,ig(t),e[r].value),positions:p.positions[r],quaternions:p.quaternions[r]})),bounces:p.bounces,frameCount:p.frameCount,duration:p.frameCount*fm}},dg=(e,t,n,r)=>{let i=(e,t)=>e+r()*(t-e),{world:a,diceMaterial:o}=ng(n),s=e.tracks.map(t=>X.getPose(e,t,e.duration)),c=e.tracks.map((e,n)=>{let{position:r,quaternion:i}=s[n],c=rg(e.definition,o,+(n===t));return c.position.set(r.x,r.y,r.z),c.quaternion.set(i.x,i.y,i.z,i.w),a.addBody(c),c})[t],l=e.tracks[t].definition;c.collisionFilterMask|=ah,c.velocity.set(i(-2,2),i(9,12),i(-2,2)),c.angularVelocity.set(i(-20,20),i(-20,20),i(-20,20));let u=lg(a,[{body:c,definition:l}],n,eh);return!u||!og(c,l,n)?null:{poses:s,positions:u.positions[0],quaternions:u.quaternions[0],bounces:u.bounces.map(e=>({...e,die:t})),frameCount:u.frameCount,final:ig(c)}},X=class e{static triangleOutline=ch;static squareOutline=lh;static getLabelCentre=e=>e===`triangle`?[.5,sh]:[.5,.5];static getDefinition=e=>{let t=uh.get(e);if(!t){switch(e){case me.D3:t=eg(e,3,ph(1),[1,1,2,2,3,3],!1);break;case me.D6:t=eg(e,6,ph(1),[1,6,2,5,3,4],!1);break;case me.D10:{let n=fh(.8);t=eg(e,10,n,_h(n),!0)}}uh.set(e,t)}return t};static simulate=(t,n,r=Math.random,i)=>{if(t.forEach(t=>{if(!e.getDefinition(t.type).faces.some(e=>e.value===t.value))throw Error(`A ${t.type} cannot show ${t.value}`)}),t.length===0)return{tracks:[],bounces:[],frameCount:0,duration:0};for(let e=0;e<mm;++e){let e=ug(t,n,r,i);if(e)return e}throw Error(`Could not settle the dice`)};static reroll=(t,r,i,a,o=Math.random)=>{let s=t.tracks[r];if(!s.definition.faces.some(e=>e.value===i))throw Error(`A ${s.definition.type} cannot show ${i}`);let c=null,l=null;for(let n=0;!c&&n<hm;++n){let u=dg(t,r,a,o);if(u){let t=e.getTopFace(s.definition,u.final),r=ag(t,u.final)<=Math.PI/2;t.value===i&&(r||n>=hm/2)&&(c=u),l||=u}}let u=c||l;if(!u)throw Error(`Could not reroll the die`);let d=c?new n:sg(s.definition,u.final,i),{frameCount:f,poses:p}=u;return{tracks:t.tracks.map((e,t)=>{if(t===r)return{result:{type:e.result.type,value:i},definition:e.definition,relabel:d,positions:u.positions,quaternions:u.quaternions};let a=new Float32Array(f*3),o=new Float32Array(f*4);for(let e=0;e<f;++e)p[t].position.toArray(a,e*3),p[t].quaternion.toArray(o,e*4);return{result:e.result,definition:e.definition,relabel:new n,positions:a,quaternions:o}}),bounces:u.bounces,frameCount:f,duration:f*fm}};static getPose=(e,t,r)=>{let i=Math.min(Math.max(r/fm,0),e.frameCount-1),a=Math.floor(i),o=Math.min(a+1,e.frameCount-1),s=i-a,c=new O().fromArray(t.positions,a*3).lerp(new O().fromArray(t.positions,o*3),s),l=new n().fromArray(t.quaternions,a*4).slerp(new n().fromArray(t.quaternions,o*4),s).multiply(t.relabel),u=Math.min(...t.definition.vertices.map(e=>e.clone().applyQuaternion(l).y));return c.y=Math.max(c.y,-u),{position:c,quaternion:l}};static getTopFace=(e,t)=>fe.max(e.faces,e=>e.normal.clone().applyQuaternion(t).y)},Z=(e,t,n)=>Math.min(Math.max((e-t)/(n-t),0),1),fg=e=>1-(1-e)**3,pg=e=>e**3,mg=(e,t)=>{let n=e.add(new se);return n.position.copy(t.mesh.position),t.mesh.position.set(0,0,0),n.add(t.mesh),n},hg=e=>{let t=new O(...e.across.map(e=>-Math.log(e))),n=new O(...e.along.map(e=>-Math.log(e))).sub(t);return{across:t,grain:n,mean:t.clone().addScaledVector(n,.5)}},gg=1.77,_g={edge:.065,corner:.125,broadEdges:!0,round:.55,keel:[{lean:53,out:.47},{lean:50,out:.39},{lean:47.5,out:.31},{lean:45.6,out:.23},{lean:12,out:.14}],keelCorners:1.27,paired:.8},e_={edge:.016,corner:.035,broadEdges:!1,round:.25,keel:[{lean:29,out:.251},{lean:15,out:.16}],keelCorners:1.25,paired:0},t_={face:.07,edge:.1},n_=new O(0,1,0),r_=new O(1,0,0),i_=(e,t,n)=>{let r=[];return e.forEach((i,a)=>{let o=e[(a+1)%e.length],s=i.dot(t)-n,c=o.dot(t)-n;s<=0&&r.push(i),(s<0&&c>0||s>0&&c<0)&&r.push(i.clone().lerp(o,s/(s-c)))}),r},a_=e=>e.shape===`triangle`?X.triangleOutline:X.squareOutline,o_=t=>{let n=t.faces[0].shape===`square`?_g:e_,{cols:r,rows:i}=t.atlas,a=(e,[t,n])=>[(e.cell.col+t)/r,1-(e.cell.row+1-n)/i],o=[];t.faces.forEach((e,t)=>{let n=a_(e),r=e.polygon.length-1,i=e.polygon[0],s=e.polygon[1].clone().sub(i),c=e.polygon[r].clone().sub(i),l=s.dot(s),u=s.dot(c),d=c.dot(c),f=l*d-u*u;o.push({normal:e.normal,distance:e.normal.dot(e.centroid),swell:t_.face,narrow:!1,piece:t,place:t=>{let o=t.clone().sub(i),p=o.dot(s),m=o.dot(c),h=(p*d-m*u)/f,g=(m*l-p*u)/f;return a(e,[n[0][0]+h*(n[1][0]-n[0][0])+g*(n[r][0]-n[0][0]),n[0][1]+h*(n[1][1]-n[0][1])+g*(n[r][1]-n[0][1])])}})});let s=new Set;t.faceIndices.forEach((e,r)=>e.forEach((i,c)=>{let l=e[(c+1)%e.length],u=`${Math.min(i,l)} ${Math.max(i,l)}`;if(s.has(u))return;s.add(u);let d=t.faces[r],f=a_(d),p=t.vertices[i],m=t.vertices[l].clone().sub(p),h=p.clone().addScaledVector(m,.5),g=h.clone().normalize(),_=f[c],v=f[(c+1)%f.length];o.push({normal:g,distance:h.length()-n.edge,swell:t_.edge,round:{across:new O().crossVectors(g,m).normalize(),swell:n.round},narrow:!0,piece:r,place:e=>{let t=Math.min(Math.max(e.clone().sub(p).dot(m)/m.lengthSq(),.1),.9);return a(d,[_[0]+t*(v[0]-_[0]),_[1]+t*(v[1]-_[1])])}})})),t.vertices.forEach((e,r)=>{let i=t.faceIndices.findIndex(e=>e.includes(r)),s=t.faces[i],c=a(s,a_(s)[t.faceIndices[i].indexOf(r)]);o.push({normal:e.clone().normalize(),distance:e.length()-n.corner,swell:n.round,narrow:!0,corner:!0,piece:i,place:()=>c})});let c=[],l=[],u=[],d=[],f=[],p=[];o.forEach((e,t)=>{let r=new O().crossVectors(e.normal,Math.abs(e.normal.y)<.9?n_:r_).normalize(),i=new O().crossVectors(e.normal,r),a=e.normal.clone().multiplyScalar(e.distance),s=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>a.clone().addScaledVector(r,e*10).addScaledVector(i,t*10));if(o.forEach((e,n)=>{n!==t&&(s=i_(s,e.normal,e.distance))}),(s=s.filter((e,t)=>e.distanceTo(s[(t+1)%s.length])>1e-4)).length<3)return;let m=s.reduce((e,t)=>e.add(t),new O).divideScalar(s.length),h=Math.max(...s.map(e=>e.distanceTo(m))),g=s.map(e=>e.clone().sub(m));new O().crossVectors(g[0],g[1]).dot(e.normal)<0&&(s.reverse(),g.reverse()),p.push({normal:e.normal,distance:e.distance,centre:m,corners:s,across:r,along:i,outline:g.flatMap(e=>[e.dot(r),e.dot(i)]),corner:!!e.corner,lets:!e.narrow||n.broadEdges});let _=e.round,v=_?Math.max(...s.map(e=>Math.abs(e.clone().sub(m).dot(_.across)))):1;for(let t=1;t<s.length-1;++t)[s[0],s[t],s[t+1]].forEach(t=>{c.push(t.x,t.y,t.z),l.push(e.normal.x,e.normal.y,e.normal.z),u.push(...e.place(t));let n=t.clone().sub(m);if(_){let t=n.dot(_.across);n.addScaledVector(_.across,-t).multiplyScalar(e.swell/h).addScaledVector(_.across,t*_.swell/v)}else n.multiplyScalar(e.swell/h);d.push(n.x,n.y,n.z,+!!e.narrow),f.push(e.piece)})});let h=new F;h.setAttribute(`position`,new A(c,3)),h.setAttribute(`normal`,new A(l,3)),h.setAttribute(`uv`,new A(u,2)),h.setAttribute(`gemPosition`,new A(c,3)),h.setAttribute(`gemSwell`,new A(d,4)),h.setAttribute(`piece`,new A(f,1));let g=t.faceIndices,_=e=>{let n=t.faces[e];return t.faces.filter((t,n)=>n!==e&&g[n].filter(t=>g[e].includes(t)).length===2).map(e=>e.normal.clone().addScaledVector(n.normal,-e.normal.dot(n.normal)).normalize())},v=t.faces.findIndex(e=>e.normal.dot(t.faces[0].normal)<-.99),y=t.faces[v],b=_(v),x=[],S=Math.PI/b.length,C=0;n.keel.forEach((e,t)=>{let r=e.lean*Math.PI/180;if(t>0){let r=n.keel[t-1];C+=(r.out-e.out)*Math.tan(r.lean*Math.PI/180)}let i=e.out+C/Math.tan(r);[{angle:0,reach:i},{angle:S,reach:i*n.keelCorners}].forEach(e=>b.forEach(t=>{let n=t.clone().applyAxisAngle(y.normal,e.angle),i=y.normal.clone().multiplyScalar(Math.cos(r)).addScaledVector(n,Math.sin(r));x.push(i.x,i.y,i.z,i.dot(y.centroid.clone().addScaledVector(n,e.reach)))}))});let w=e=>{let n=t.faces[e].normal,r=_(e)[0],i=new O().crossVectors(n,r);return new m().set(n.x,r.x,i.x,n.y,r.y,i.y,n.z,r.z,i.z)},T=w(0),E=t.faces.flatMap((e,t)=>T.clone().multiply(w(t).transpose()).elements);return{geometry:h,sides:p,planes:new Float32Array(o.flatMap(e=>[e.normal.x,e.normal.y,e.normal.z,e.distance])),faces:t.faces.length,keel:new Float32Array(x),under:v,paired:n.paired,turns:new Float32Array(E),cells:new e(r,i),reach:t.radius,within:t.inradius}},s_=[{bearing:225,height:66.5,size:[.34,.33],color:[3,2.9,2.7]},{bearing:20,height:12,size:[.3,.12],color:[.55,.6,.65]},{bearing:150,height:10,size:[.2,.14],color:[.65,.65,.65]},{bearing:280,height:11,size:[.25,.1],color:[.65,.62,.55]}],c_=[{bearing:100,height:7,size:[.022,.03],color:[70,70,70]},{bearing:196,height:5,size:[.02,.03],color:[70,68,64]},{bearing:300,height:8,size:[.028,.022],color:[64,68,70]},{bearing:28,height:6,size:[.022,.026],color:[70,70,70]},{bearing:150,height:9,size:[.018,.03],color:[70,70,70]},{bearing:248,height:4,size:[.026,.022],color:[70,70,70]},{bearing:345,height:10,size:[.018,.028],color:[70,70,70]},{bearing:65,height:5,size:[.02,.026],color:[70,70,70]},{bearing:272,height:9,size:[.018,.026],color:[70,70,70]},{bearing:70,height:58,size:[.03,.03],color:[80,80,80]},{bearing:160,height:42,size:[.026,.032],color:[80,77,72]},{bearing:300,height:50,size:[.032,.026],color:[72,77,80]},{bearing:200,height:30,size:[.026,.03],color:[80,80,80]},{bearing:350,height:32,size:[.026,.03],color:[80,80,80]},{bearing:120,height:66,size:[.03,.026],color:[80,80,80]},{bearing:260,height:38,size:[.026,.03],color:[80,80,80]},{bearing:20,height:47,size:[.026,.03],color:[80,80,80]},{bearing:225,height:50,size:[.03,.026],color:[80,80,80]}],l_=[{bearing:230,height:55,size:[.55,.3],color:[2.2,2.1,1.9]},{bearing:50,height:25,size:[.8,.14],color:[1,1.1,1.3]},{bearing:140,height:68,size:[.22,.16],color:[1.8,1.8,1.8]},{bearing:320,height:40,size:[.3,.12],color:[1.1,1.1,1.1]},{bearing:230,height:87,size:[.1,.1],color:[3,3,3]}],u_=e=>`vec${e.length}( ${e.map(e=>e.toFixed(4)).join(`, `)} )`,d_=e=>{let t=e.bearing*Math.PI/180,n=e.height*Math.PI/180;return new O(Math.cos(n)*Math.cos(t),Math.sin(n),-Math.cos(n)*Math.sin(t))},f_=e=>e.map(e=>{let t=d_(e),n=new O().crossVectors(n_,t).normalize(),r=new O().crossVectors(t,n);return`light += ${u_(e.color)} * gemBox( dir, ${u_(t.toArray())}, ${u_(n.toArray())}, ${u_(r.toArray())}, ${u_(e.size)}, edge );`}).join(`
	`),p_=`
attribute vec3 gemPosition;
attribute vec4 gemSwell;
uniform vec4 gemPlanes[ GEM_PLANES ];
uniform mat3 gemTurns[ GEM_FACES ];
varying vec3 vGemPosition;
varying vec3 vGemNormal;
varying vec3 vGemSoft;
varying vec3 vGemRay;
varying float vGemNarrow;
flat varying mat3 vGemTurn;
`,m_=`
vGemNormal = normal;
vGemSoft = normal + gemSwell.xyz * GEM_SOFT;
vGemNarrow = gemSwell.w;
objectNormal = normalize( objectNormal + gemSwell.xyz );
`,h_=`
vGemPosition = gemPosition;
// The line of sight, in the die's own space
vec3 gemLook = isOrthographic ? - vec3( viewMatrix[ 0 ][ 2 ], viewMatrix[ 1 ][ 2 ], viewMatrix[ 2 ][ 2 ] ) : normalize( ( modelMatrix * vec4( position, 1.0 ) ).xyz - cameraPosition );
vGemRay = inverse( mat3( modelMatrix ) ) * gemLook;
// The numbered face that's most towards the eye is the one the stone is looked into through, and the stone comes to a point behind it.
// What's seen in there is worked out with the stone turned to put that face where its first face is, so that the point is always in the one place
vec3 gemEye = - normalize( vGemRay );
float gemMost = - 2.0;
int gemTable = 0;
for ( int i = 0; i < GEM_FACES; i ++ ) {
	float facing = dot( gemPlanes[ i ].xyz, gemEye );
	if ( facing > gemMost ) {
		gemMost = facing;
		gemTable = i;
	}
}
vGemTurn = gemTurns[ gemTable ];
`,g_=`
#define GEM_IOR ${gg.toFixed(2)}
// The way the stone's grain runs, in the die's own space: it's not square to any face
#define GEM_GRAIN vec3( 0.36, 0.48, 0.8 )

uniform mat4 modelMatrix;
uniform vec4 gemPlanes[ GEM_PLANES ];
uniform vec4 gemKeel[ GEM_KEEL ];
uniform vec3 gemDensity;
uniform vec3 gemGrain;
uniform vec3 gemPage;
uniform vec3 gemSun;
uniform vec2 gemCells;
uniform float gemLooks;
uniform float gemFlash;
uniform float gemBroken;
varying vec3 vGemPosition;
varying vec3 vGemNormal;
varying vec3 vGemSoft;
varying vec3 vGemRay;
varying float vGemNarrow;
flat varying mat3 vGemTurn;

// How much of a lamp is seen in a direction, by something that takes in this much to each side of it.
// A lamp that's smaller than that isn't lost: it's as much dimmer as it is smaller
float gemBox( vec3 dir, vec3 at, vec3 across, vec3 along, vec2 size, float edge ) {
	float facing = dot( dir, at );
	vec2 place = vec2( dot( dir, across ), dot( dir, along ) ) / max( facing, 0.001 );
	vec2 inside = clamp( ( min( place + edge, size ) - max( place - edge, - size ) ) / ( 2.0 * edge ), 0.0, 1.0 );
	return inside.x * inside.y * step( 0.0, facing );
}

// The studio's lamps, as they show in a direction: the big ones, and the small bright ones
vec3 gemSoftboxes( vec3 dir, float edge ) {
	vec3 light = vec3( 0.0 );
	${f_(s_)}
	return light;
}

vec3 gemLamps( vec3 dir, float edge ) {
	vec3 light = vec3( 0.0 );
	${f_(c_)}
	return light;
}

// Small lamps all over the room, as the inside of the stone sees them: a facet in there that looks out at one blazes
float gemSparks( vec3 dir ) {
	vec2 place = dir.xz / ( 1.0 + dir.y ) * 4.5;
	vec2 cell = floor( place );
	vec2 chance = fract( sin( vec2( dot( cell, vec2( 127.1, 311.7 ) ), dot( cell, vec2( 269.5, 183.3 ) ) ) ) * 43758.5453 );
	vec2 off = abs( fract( place ) - 0.25 - 0.5 * chance );
	return ( 1.0 - smoothstep( 0.12, 0.14, max( off.x, off.y ) ) ) * step( 0.35, fract( chance.x * 7.0 + chance.y * 3.0 ) );
}

// What the stone's polish reflects: the lamps in a dark room, and the page it lies on.
// Only the cut edges and corners, which are rounded over, show the small lamps: as a hairline or a point of light, never a patch
vec3 gemRoom( vec3 dir, float edge, float small ) {
	vec3 light = gemSoftboxes( dir, edge );
	if ( small > 0.5 ) {
		light = 0.45 * light + gemLamps( dir, edge );
	}
	return mix( gemPage * 0.1, vec3( 0.03 ) + light, smoothstep( - edge, edge, dir.y ) );
}

// What's seen from inside the stone, looking out: small lamps, in a room that's lightest towards the sun, and screens of light that only the inside of the stone sees.
// Looking down, it's the page, lit by what has come through the stone: most on the side away from the sun, where that light gathers
vec3 gemBeyond( vec3 from, vec3 dir, float sparks ) {
	if ( dir.y < 0.0 ) {
		float away = - dot( dir.xz, normalize( gemSun.xz ) );
		// That light lies on the page in bright threads, which are seen broken up by the facets they're seen through
		vec2 place = ( from.xz - dir.xz * from.y / dir.y ) * 9.0;
		float thread = sin( place.x + 1.7 * sin( place.y * 0.8 ) ) * sin( place.y * 1.1 + 1.3 * sin( place.x * 0.7 ) );
		return ( 0.55 + 0.45 * gemPage ) * max( - dir.y * ( 0.55 + 0.9 * away ), 0.04 ) * ( 0.78 + 0.85 * pow( 1.0 - abs( thread ), 4.0 ) );
	}
	float key = max( dot( dir, gemSun ), 0.0 );
	vec3 light = vec3( 0.05 ) + vec3( 0.9, 0.87, 0.82 ) * key * key * key + sparks * gemSparks( dir );
	float edge = 0.012;
	${f_(l_)}
	return light;
}


// How much of the light that meets the stone's surface from inside is turned back in
float gemTurnedBack( float cosIn ) {
	float sinOut = GEM_IOR * GEM_IOR * ( 1.0 - cosIn * cosIn );
	if ( sinOut >= 1.0 ) {
		return 1.0;
	}
	float cosOut = sqrt( 1.0 - sinOut );
	float s = ( GEM_IOR * cosIn - cosOut ) / ( GEM_IOR * cosIn + cosOut );
	float p = ( cosIn - GEM_IOR * cosOut ) / ( cosIn + GEM_IOR * cosOut );
	return 0.5 * ( s * s + p * p );
}

// The light that comes back out of the stone along a line of sight that has just gone into it: the line is followed from facet to facet,
// and wherever some of it gets out, it brings back what's seen out there, coloured by the stone it has crossed
vec3 gemInside( vec3 from, vec3 dir ) {
	vec3 seen = vec3( 0.0 );
	vec3 left = vec3( 1.0 );
	// The line is followed through the stone as it is turned: the way out of it to the room, and the way its grain runs, are turned to match
	from = vGemTurn * from;
	dir = vGemTurn * dir;
	mat3 toWorld = mat3( modelMatrix ) * transpose( vGemTurn );
	vec3 grain = vGemTurn * GEM_GRAIN;
	for ( int bounce = 0; bounce < 3; bounce ++ ) {
		// The stone bulges nowhere, so the facet the line comes to is the nearest of those it's heading out through
		float reach = 100.0;
		vec3 wall = vec3( 0.0, 1.0, 0.0 );
		bool keel = false;
		// The narrow facets are left out: too little is seen in them to be worth following
		for ( int i = 0; i < GEM_FACES; i ++ ) {
			vec4 plane = gemPlanes[ i ];
			float heading = dot( dir, plane.xyz );
			if ( heading > 0.00001 && i != GEM_UNDER ) {
				float far = max( plane.w - dot( from, plane.xyz ), 0.0 ) / heading;
				if ( far < reach ) {
					reach = far;
					wall = plane.xyz;
				}
			}
		}
		for ( int i = 0; i < GEM_KEEL; i ++ ) {
			vec4 plane = gemKeel[ i ];
			float heading = dot( dir, plane.xyz );
			if ( heading > 0.00001 ) {
				float far = max( plane.w - dot( from, plane.xyz ), 0.0 ) / heading;
				if ( far < reach ) {
					reach = far;
					wall = plane.xyz;
					keel = true;
				}
			}
		}
		from += dir * reach;
		// The stone's colour depends on how far the line goes through it, and on how nearly it goes along the stone's grain
		float along = dot( dir, grain );
		left *= exp( - ( gemDensity + gemGrain * along * along ) * reach );
		float back = gemTurnedBack( dot( dir, wall ) );
		#ifdef GEM_PAIRED
			// A facet of the point underneath turns the line across the stone to the facet opposite, which turns it back up and out through the face it came in by.
			// Those facets are a little hollow, so what each one shows shades off across it
			if ( keel && back >= 1.0 ) {
				vec3 axis = gemPlanes[ GEM_UNDER ].xyz;
				float deep = dot( from, axis );
				vec3 first = normalize( wall + axis * ( deep - gemPlanes[ GEM_UNDER ].w ) * GEM_HOLLOW );
				vec3 second = 2.0 * dot( first, axis ) * axis - first;
				dir = reflect( reflect( dir, first ), second );
				float more = 2.0 * length( from - axis * deep ) + deep + gemPlanes[ 0 ].w;
				left *= exp( - ( gemDensity + gemGrain * along * along ) * more * GEM_PAIRED );
				float kept = gemTurnedBack( - dot( dir, axis ) );
				if ( kept < 1.0 ) {
					seen += left * ( 1.0 - kept ) * gemBeyond( vec3( 0.0, 1.0, 0.0 ), normalize( toWorld * refract( dir, axis, GEM_IOR ) ), 4.0 );
				}
				left *= kept;
				break;
			}
		#endif
		if ( back < 1.0 ) {
			vec3 away = refract( dir, - wall, GEM_IOR );
			seen += left * ( 1.0 - back ) * gemBeyond( toWorld * from + vec3( 0.0, modelMatrix[ 3 ].y, 0.0 ), normalize( toWorld * away ), 45.0 );
		}
		left *= back;
		// Once next to nothing is left, there's nothing more to see
		if ( max( left.r, max( left.g, left.b ) ) < 0.03 ) {
			break;
		}
		dir = reflect( dir, wall );
	}
	// Whatever is still inside after that comes out somewhere in the end
	return seen + left * 0.22;
}

// What's seen in a thin piece of the stone: the page behind it, and the room turned back from its far side, both coloured by the little stone there is
vec3 gemSplinter( vec3 line, vec3 facet ) {
	// Its cut edges are seen through more of it
	vec3 thin = exp( - ( gemDensity + 0.5 * gemGrain ) * ( 0.55 + 1.6 * vGemNarrow ) / max( abs( dot( line, facet ) ), 0.4 ) );
	vec3 back = normalize( mat3( modelMatrix ) * reflect( line, facet ) );
	return thin * ( ( 0.3 + 0.7 * gemPage ) * 0.8 + thin * 0.6 * gemBeyond( vec3( 0.0, 1.0, 0.0 ), back, 10.0 ) );
}
`,__=`
// A whole stone has nothing to show from behind
if ( ! gl_FrontFacing && gemBroken <= 0.0 ) {
	discard;
}
`,e1=`
// Where there's paint (the numbers, and the edges when they're picked out) it's all that's seen; the bare stone has no colour at its surface
#ifdef USE_ROUGHNESSMAP
	// A face that's seen nearly edge on shows none: its number would be a bright dash
	float gemFlat = smoothstep( 0.15, 0.3, abs( dot( normalize( vGemRay ), normalize( vGemNormal ) ) ) );
	float gemPaint = texelRoughness.r * gemFlat;
	// The numbers are cut into the stone and the cuts filled with paint. The side of a cut that's nearest the sun shades the paint next to it:
	// that's wherever there's paint here, and none a little way towards the sun
	vec2 gemToSun = mat2( dFdx( vRoughnessMapUv ), dFdy( vRoughnessMapUv ) ) * normalize( ( viewMatrix * vec4( gemSun, 0.0 ) ).xy ) * gemCells;
	float gemFar = length( gemToSun );
	vec2 gemStep = gemFar > 0.0 ? gemToSun * 0.02 / ( gemFar * gemCells ) : vec2( 0.0 );
	float gemShade = saturate( texelRoughness.r - texture2D( roughnessMap, vRoughnessMapUv + gemStep ).r );
	// And the stone close round them is a little darker, as if the cuts shaded that too
	float gemNear = texture2D( roughnessMap, vRoughnessMapUv, 3.0 ).r * gemFlat;
	float gemSeat = smoothstep( 0.1, 0.5, texture2D( roughnessMap, vRoughnessMapUv, 2.0 ).r ) * gemFlat;
	diffuseColor.rgb *= gemPaint * ( 1.0 - 0.5 * gemShade );
#else
	float gemPaint = 0.0;
	float gemNear = 0.0;
	float gemSeat = 0.0;
	diffuseColor.rgb = vec3( 0.0 );
#endif
vec3 gemInk = diffuseColor.rgb;
`,t1=`
{
	vec3 gemFacet = normalize( vGemNormal ) * ( gl_FrontFacing ? 1.0 : - 1.0 );
	vec3 gemLine = normalize( vGemRay );
	vec3 gemLight = vec3( 0.0 );
	if ( gemBroken < 1.0 && gl_FrontFacing ) {
		vec3 gemInto = refract( gemLine, normalize( vGemSoft ), 1.0 / GEM_IOR );
		// Where the pixels are big, it's looked into at more than one place within each, so that what's seen in there doesn't come out jagged
		vec3 gemRight = dFdx( vGemPosition );
		vec3 gemDown = dFdy( vGemPosition );
		for ( float look = 0.0; look < gemLooks; look ++ ) {
			float turn = 6.2832 * ( look + 0.3 ) / gemLooks;
			gemLight += gemInside( vGemPosition + ( gemRight * cos( turn ) + gemDown * sin( turn ) ) * 0.35 * step( 1.5, gemLooks ), gemInto ) / gemLooks;
		}
	}
	// A piece that has broken off is a thin splinter: the page shows through it, and it flashes as it turns
	if ( gemBroken > 0.0 ) {
		gemLight = mix( gemLight, gemSplinter( gemLine, gemFacet ), gl_FrontFacing ? gemBroken : 1.0 );
	}
	// Nothing blazes right beside a number, where it could be taken for part of it
	gemLight = mix( gemLight, min( gemLight, vec3( 0.7 ) ), smoothstep( 0.0, 0.1, gemNear ) );
	// Light that's brighter than the screen can show keeps the stone's colour: only the very brightest of it goes to white
	float gemMost = max( gemLight.r, max( gemLight.g, gemLight.b ) );
	gemLight = gemLight / pow( max( gemMost, 1.0 ), 0.7 ) + vec3( 0.9 * smoothstep( 6.0, 30.0, gemMost ) );
	// A stone that's marking a result blazes: its brightest facets go white hot for a moment, and the rest of it stays as it is
	gemLight += vec3( 2.5 * gemFlash * smoothstep( 0.45, 1.0, gemMost ) );
	totalEmissiveRadiance += gemLight * diffuse * ( 1.0 - gemPaint ) * ( 1.0 - 0.4 * gemSeat );
}
`,n1=`
// The stone's own surface is the polish: nothing but that reflects, except where there's paint
material.specularColor *= gemPaint;
material.specularColorBlended *= gemPaint;
material.specularF90 *= gemPaint;
material.clearcoatF0 = vec3( pow2( ( GEM_IOR - 1.0 ) / ( GEM_IOR + 1.0 ) ) );
material.clearcoat *= 1.0 - gemPaint;
`,r1=`
{
	// The polish reflects the studio sharply
	vec3 gemMirror = transformDirectionByInverseViewMatrix( reflect( - geometryViewDir, geometryClearcoatNormal ), viewMatrix );
	float gemFacing = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
	// The lamps' edges come out as sharp as the picture is
	float gemEdge = clamp( length( fwidth( gemMirror ) ) * 0.5, 0.0005, 0.7 );
	// There's none of it round the numbers, so that a number is never lost in a lamp's reflection, nor a reflection taken for part of a number
	clearcoatSpecularIndirect = gemRoom( gemMirror, gemEdge, step( 0.5, vGemNarrow ) ) * diffuse * F_Schlick( material.clearcoatF0, material.clearcoatF90, gemFacing ) * ( 1.0 - smoothstep( 0.0, 0.12, gemNear ) ) * ( 1.0 + 2.0 * gemFlash );
	// The lamps are all the light there is for it to reflect
	clearcoatSpecularDirect = vec3( 0.0 );
	// Paint shines no brighter than a paler tint of itself, however bright the thing it reflects: gold leaf stays gold
	vec3 gemShine = mix( vec3( 1000.0 ), gemInk * 1.2 + 0.1, step( 0.001, gemPaint ) );
	reflectedLight.directSpecular = min( reflectedLight.directSpecular, gemShine );
	reflectedLight.indirectSpecular = min( reflectedLight.indirectSpecular, gemShine );
}
`,i1=(e,t,n)=>(e.includes(t)||console.error(`Gem dice: the shader has no "${t}"`),e.replace(t,`${t}
${n}`)),a1=class extends f{gem=null;flash={value:0};broken={value:0};constructor(e,t,n,r,i=!1){super(),e&&t&&n&&r&&(this.gem={cut:e,uniforms:{gemPlanes:{value:e.planes},gemKeel:{value:e.keel},gemTurns:{value:e.turns},gemDensity:{value:hg(t).across},gemGrain:{value:hg(t).grain},gemPage:{value:n},gemSun:{value:r},gemCells:{value:e.cells},gemLooks:{value:i?4:1}}},this.setDefines(),this.side=2,this.shadowSide=1,this.forceSinglePass=!0)}setDefines=()=>{this.gem&&(this.defines={...this.defines,GEM_PLANES:this.gem.cut.planes.length/4,GEM_FACES:this.gem.cut.faces,GEM_KEEL:this.gem.cut.keel.length/4,GEM_UNDER:this.gem.cut.under,...this.gem.cut.paired?{GEM_PAIRED:this.gem.cut.paired.toFixed(3),GEM_HOLLOW:`0.45`}:{},GEM_SOFT:`0.6`})};setFlash=e=>{this.flash.value=e};setBroken=e=>{this.broken.value=Math.min(Math.max(e,0),1)};copy(e){return super.copy(e),this.gem=e.gem,this.flash={value:e.flash.value},this.broken={value:e.broken.value},this.setDefines(),this}onBeforeCompile(e){if(!this.gem)return;Object.assign(e.uniforms,this.gem.uniforms,{gemFlash:this.flash,gemBroken:this.broken});let t=e.vertexShader;t=i1(t,`#include <common>`,p_),t=i1(t,`#include <beginnormal_vertex>`,m_),t=i1(t,`#include <begin_vertex>`,h_),e.vertexShader=t;let n=e.fragmentShader;n=i1(n,`#include <clipping_planes_fragment>`,__),n=i1(n,`#include <common>`,g_),n=i1(n,`#include <metalnessmap_fragment>`,e1),n=i1(n,`#include <emissivemap_fragment>`,t1),n=i1(n,`#include <lights_physical_fragment>`,n1),n=i1(n,`#include <lights_fragment_end>`,r1),e.fragmentShader=n}customProgramCacheKey(){return`gem`}},o1=`
uniform mat4 gemDie;
uniform vec3 gemSun;
uniform float gemReach;
uniform float gemWithin;
varying vec3 vGemFrom;
varying vec3 vGemWay;
varying float vGemHeight;

void main() {
	vec3 middle = gemDie[ 3 ].xyz;
	float size = length( gemDie[ 0 ].xyz );
	// The die's shadow lies away from the sun: this is as much of the table as it could cover
	vec2 away = - normalize( gemSun.xz );
	vec2 fall = middle.xz + away * middle.y * length( gemSun.xz ) / gemSun.y;
	vec2 spot = fall + ( vec2( - away.y, away.x ) * position.x + away * position.y / gemSun.y ) * 2.0 * gemReach * size;
	vec3 place = vec3( spot.x, 0.015, spot.y );
	// The line from there towards the sun, in the die's own space
	mat3 toDie = transpose( mat3( gemDie ) ) / size;
	vGemFrom = toDie * ( place - middle ) / size;
	vGemWay = toDie * gemSun;
	vGemHeight = middle.y / ( gemWithin * size );
	gl_Position = projectionMatrix * viewMatrix * vec4( place, 1.0 );
}
`,s1=`
uniform vec4 gemPlanes[ GEM_PLANES ];
uniform vec3 gemDensity;
uniform float gemFade;
uniform float gemDark;
varying vec3 vGemFrom;
varying vec3 vGemWay;
varying float vGemHeight;

void main() {
	// How far the line from this point on the table to the sun goes through the stone, if it does
	vec3 sun = normalize( vGemWay );
	float near = - 100.0;
	float far = 100.0;
	for ( int i = 0; i < GEM_PLANES; i ++ ) {
		vec4 plane = gemPlanes[ i ];
		float heading = dot( sun, plane.xyz );
		float gap = plane.w - dot( vGemFrom, plane.xyz );
		if ( heading < 0.0 ) {
			near = max( near, gap / heading );
		} else {
			far = min( far, gap / max( heading, 0.00001 ) );
		}
	}
	float through = far - max( near, 0.0 );
	if ( through <= 0.0 ) {
		discard;
	}
	// The shadow is the stone's colour: lightest where the least stone is in the way, which is round its rim
	vec3 left = exp( - gemDensity * through * 1.5 );
	float most = max( left.r, max( left.g, left.b ) );
	// It's strongest close by the stone. On a dark page there's no shadow to colour, only a glow that hugs the stone
	float close = exp( - max( near, 0.0 ) * mix( 1.6, 4.5, gemDark ) );
	float amount = gemFade * smoothstep( 0.0, 0.3, through ) * ( 0.14 + 0.36 * most * most * most ) * mix( 0.3 + 0.7 * close, close, gemDark );
	// A die up in the air throws a fainter light
	amount *= 1.0 - 0.7 * smoothstep( 1.2, 3.5, vGemHeight );
	gl_FragColor = vec4( linearToOutputTexel( vec4( pow( left / most, vec3( 1.5 ) ), 1.0 ) ).rgb * amount, amount );
}
`,c1=`
attribute vec4 tint;
varying vec4 vGemTint;

void main() {
	vGemTint = tint;
	gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 );
}
`,l1=`
uniform float gemFade;
uniform float gemDark;
varying vec4 vGemTint;

void main() {
	// A patch of light is the colour of the stone it came through, and the more of it there is, the more it covers the page
	float most = max( vGemTint.r, max( vGemTint.g, vGemTint.b ) );
	float amount = gemFade * vGemTint.a * min( most * mix( 2.0, 1.4, gemDark ), mix( 0.9, 0.7, gemDark ) );
	gl_FragColor = vec4( linearToOutputTexel( vec4( pow( vGemTint.rgb / max( most, 0.0001 ), vec3( 1.4 ) ), 1.0 ) ).rgb * amount, amount );
}
`,u1=`
uniform mat4 gemDie;
uniform float gemFade;
varying vec2 vGemPlace;
varying float vGemGlint;

void main() {
	// A corner glints when the eye sees one of the small lamps in it
	vec3 facing = normalize( mat3( gemDie ) * normal );
	vec3 eye = vec3( viewMatrix[ 0 ][ 2 ], viewMatrix[ 1 ][ 2 ], viewMatrix[ 2 ][ 2 ] );
	vec3 mirror = reflect( - eye, facing );
	float nearest = 0.0;
	${c_.map(e=>`nearest = max( nearest, dot( mirror, ${u_(d_(e).toArray())} ) );`).join(`
	`)}
	vGemGlint = gemFade * smoothstep( 0.975, 0.998, nearest ) * smoothstep( 0.2, 0.45, dot( facing, eye ) );
	vGemPlace = uv * 2.0 - 1.0;
	vec4 place = viewMatrix * gemDie * vec4( position, 1.0 );
	place.xy += vGemPlace * 0.4 * length( gemDie[ 0 ].xyz ) * step( 0.001, vGemGlint );
	gl_Position = projectionMatrix * place;
}
`,d1=`
uniform vec3 gemTint;
varying vec2 vGemPlace;
varying float vGemGlint;

void main() {
	// A point of light with four thin rays
	vec2 off = abs( vGemPlace );
	float fade = 1.0 - smoothstep( 0.6, 1.0, max( off.x, off.y ) );
	float point = exp( - dot( off, off ) * 260.0 );
	float rays = exp( - min( off.x, off.y ) * 90.0 ) * exp( - max( off.x, off.y ) * 5.5 );
	float amount = clamp( ( point + 0.75 * rays ) * fade * vGemGlint, 0.0, 1.0 );
	// The rays take a little of the stone's colour, which is what shows of them on a white page
	gl_FragColor = vec4( linearToOutputTexel( vec4( mix( gemTint, vec3( 1.0 ), min( point * 2.0 + 0.35, 1.0 ) ), 1.0 ) ).rgb * amount, amount );
}
`,f1=(e,t)=>{let n=(1-e*e)/(t*t);if(n>=1)return 1;let r=Math.sqrt(1-n),i=(e-t*r)/(e+t*r),a=(t*e-r)/(t*e+r);return .5*(i*i+a*a)},p1=2400,m1=class extends h{die;cut;density;sun;shade;patches;glints;fade={value:1};places=new Float32Array(p1*3);tints=new Float32Array(p1*4);constructor(e,n,r,i,a){super(),this.die=e,this.cut=n,this.sun=i;let o=hg(r).mean;this.density=o;let s={value:+!!a};this.shade=new t(new d(1,1),new P({defines:{GEM_PLANES:n.planes.length/4},uniforms:{gemDie:{value:e.matrixWorld},gemPlanes:{value:n.planes},gemDensity:{value:o},gemSun:{value:i},gemReach:{value:n.reach},gemWithin:{value:n.within},gemFade:this.fade,gemDark:s},vertexShader:o1,fragmentShader:s1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));let c=new F;c.setAttribute(`position`,new ie(this.places,3).setUsage(N)),c.setAttribute(`tint`,new ie(this.tints,4).setUsage(N)),c.setDrawRange(0,0),this.patches=new t(c,new P({uniforms:{gemFade:this.fade,gemDark:s},vertexShader:c1,fragmentShader:l1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1})),this.patches.renderOrder=1;let l=n.sides.filter(e=>e.corner),u=new F;u.setAttribute(`position`,new A(l.flatMap(e=>[0,1,2,0,2,3].flatMap(()=>e.centre.toArray())),3)),u.setAttribute(`normal`,new A(l.flatMap(e=>[0,1,2,0,2,3].flatMap(()=>e.normal.toArray())),3)),u.setAttribute(`uv`,new A(l.flatMap(()=>[0,0,1,0,1,1,0,0,1,1,0,1]),2));let f=new O(...r.across).lerp(new O(1,1,1),.45);this.glints=new t(u,new P({uniforms:{gemDie:{value:e.matrixWorld},gemFade:{value:1},gemTint:{value:f}},vertexShader:u1,fragmentShader:d1,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1})),this.glints.renderOrder=2,[this.shade,this.patches,this.glints].forEach(e=>{e.frustumCulled=!1,this.add(e)})}setStrength=e=>{this.fade.value=Math.min(Math.max(e,0),1)};dispose=()=>{[this.shade,this.patches,this.glints].forEach(e=>{e.geometry.dispose(),e.material.dispose()})};updateMatrixWorld(e){this.die.updateWorldMatrix(!0,!1),this.trace();let t=this.die.material;this.glints.material.uniforms.gemFade.value=this.die.parent?this.fade.value*this.fade.value*t.opacity:0,super.updateMatrixWorld(e)}trace=()=>{let e=this.die.matrixWorld,t=e.elements,n=Math.hypot(t[0],t[1],t[2]),r=new O((t[0]*this.sun.x+t[1]*this.sun.y+t[2]*this.sun.z)/n,(t[4]*this.sun.x+t[5]*this.sun.y+t[6]*this.sun.z)/n,(t[8]*this.sun.x+t[9]*this.sun.y+t[10]*this.sun.z)/n),i=new O(t[1],t[5],t[9]).divideScalar(n),a=(.03-t[13])/n,o=t[13]/(this.cut.within*n),s=1-Math.min(Math.max((o-1.15)/1.2,0),1),c=Math.abs(Math.hypot(t[4],t[5],t[6])/n-1)+Math.abs(Math.hypot(t[8],t[9],t[10])/n-1)<.02;this.shade.visible=c;let l=this.patches.geometry;if(s<=0||!c||this.fade.value<=0){l.setDrawRange(0,0);return}let u=.42*this.cut.within*n/Math.hypot(this.sun.x,this.sun.z),d=-this.sun.x*u,f=-this.sun.z*u,{sides:p}=this.cut,m=new O,h=new O,g=new O,_=0;for(let t of p){let n=t.normal.dot(r);if(n<.1||!t.lets)continue;let o=1/gg;m.copy(r).multiplyScalar(-.5649717514124294).addScaledVector(t.normal,o*n-Math.sqrt(1-o*o*(1-n*n)));let c=1-f1(n,gg);for(let o of p){let l=o.normal.dot(m);if(o===t||l<.1)continue;let u=1-gg*gg*(1-l*l);if(u<=0)continue;h.copy(m).multiplyScalar(gg).addScaledVector(o.normal,Math.sqrt(u)-gg*l).lerp(m,.6).normalize();let p=-i.dot(h);if(p<.3)continue;let v=[];for(let e of t.corners){let t=(o.distance-o.normal.dot(e))/l;g.copy(e).addScaledVector(m,t).sub(o.centre),v.push(g.dot(o.across),g.dot(o.along))}for(let e=0;e<o.outline.length&&v.length>=6;e+=2){let t=o.outline[e],n=o.outline[e+1],r=o.outline[(e+2)%o.outline.length]-t,i=o.outline[(e+3)%o.outline.length]-n,a=[];for(let e=0;e<v.length;e+=2){let o=(e+2)%v.length,s=r*(v[e+1]-n)-i*(v[e]-t),c=r*(v[o+1]-n)-i*(v[o]-t);if(s>=0&&a.push(v[e],v[e+1]),s>0!=c>0){let t=s/(s-c);a.push(v[e]+t*(v[o]-v[e]),v[e+1]+t*(v[o+1]-v[e+1]))}}v=a}if(v.length<6)continue;let y=0,b=0,x=0,S=0;for(let e=0;e<v.length;e+=2){let t=(e+2)%v.length;y+=v[e]*v[t+1]-v[t]*v[e+1],b+=Math.hypot(v[t]-v[e],v[t+1]-v[e+1]),x+=v[e],S+=v[e+1]}if(Math.abs(y)<.004||Math.abs(y)*2*Math.PI<.5*b*b||_+v.length*1.5>p1||(x/=v.length/2,S/=v.length/2,g.copy(o.centre).addScaledVector(o.across,x).addScaledVector(o.along,S),g.addScaledVector(h,Math.max((a-i.dot(g))/-p,0)),g.addScaledVector(i,-i.dot(g)).length()>1.25*this.cut.reach))continue;let C=l*n*p/(-t.normal.dot(m)*o.normal.dot(h)*i.dot(r)),w=Math.max((o.distance-o.normal.dot(t.centre))/l,.1),T=Math.min(C,2.5)*c*(1-f1(l,1/gg))*s,E=T*Math.exp(-this.density.x*w),D=T*Math.exp(-this.density.y*w),O=T*Math.exp(-this.density.z*w),k=(t,n,r)=>{g.copy(o.centre).addScaledVector(o.across,t).addScaledVector(o.along,n),g.addScaledVector(h,Math.max((a-i.dot(g))/-p,0)).applyMatrix4(e),this.places.set([g.x+d,g.y,g.z+f],_*3),this.tints.set([E,D,O,r],_*4),_+=1};for(let e=0;e<v.length;e+=2){let t=(e+2)%v.length;k(x,S,1),k(v[e],v[e+1],.06),k(v[t],v[t+1],.06)}}}l.setDrawRange(0,_),l.getAttribute(`position`).needsUpdate=!0,l.getAttribute(`tint`).needsUpdate=!0}},h1=[{lean:.4,sway:.25,pace:1.9},{lean:.95,sway:.3,pace:-1.3},{lean:1.45,sway:.3,pace:.8}],g1=`
uniform vec3 sparkleLights[ ${h1.length} ];
`,_1=`
{
	vec3 sparkleEye = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
	float sparkle = 0.0;
	for ( int n = 0; n < ${h1.length}; ++n ) {
		sparkle += pow( max( dot( normal, normalize( sparkleLights[ n ] + sparkleEye ) ), 0.0 ), ${800 .toFixed(1)} );
	}
	totalEmissiveRadiance += mix( diffuseColor.rgb, vec3( 1.0 ), 0.65 ) * sparkle * smoothstep( 0.5, 0.8, metalnessFactor ) * ${2.2.toFixed(2)} * diffuseColor.a;
}
`,e0=(e,t,n)=>(e.includes(t)||console.error(`Glitter dice: the shader has no "${t}"`),e.replace(t,`${t}
${n}`)),t0=class{uniform={value:h1.map(()=>new O(0,0,1))};update=e=>{h1.forEach((t,n)=>{let r=t.lean+t.sway*Math.sin(e*.7*(n+1.3)+n*2.1),i=e*t.pace+n*2.4;this.uniform.value[n].set(Math.sin(r)*Math.cos(i),Math.sin(r)*Math.sin(i),Math.cos(r))})}},n0=class extends f{lights;constructor(e){super(),this.lights=e||null}copy(e){return super.copy(e),this.lights=e.lights,this}onBeforeCompile(e){this.lights&&(e.uniforms.sparkleLights=this.lights.uniform,e.fragmentShader=e0(e0(e.fragmentShader,`#include <common>`,g1),`#include <emissivemap_fragment>`,_1))}customProgramCacheKey(){return`glitter`}},r0={level:.6,pitch:170,length:.06},i0={plastic:{notes:[780,1340,2250],ring:.04,tone:.5,click:1900,length:.016,dry:!0,muffle:[1800,5200],thud:{level:.4,pitch:210,length:.045}},metal:{notes:[690,1580,2740],ring:.24,tone:.32,click:2300,length:.016,thud:{level:.75,pitch:130,length:.08}},stone:{notes:[430,690,1120],ring:.05,tone:.7,click:900,length:.035,dry:!0,muffle:[1e3,3e3],thud:{level:.5,pitch:135,length:.07}},marble:{notes:[560,910,1480],ring:.055,tone:.65,click:1300,length:.022,dry:!0,muffle:[1400,3900],thud:{level:.5,pitch:145,length:.065}},gem:{notes:[3150,5200],ring:.09,tone:.3,click:4800,length:.014,thud:r0},glass:{notes:[2650,4480,7100],ring:.14,tone:.32,click:5200,length:.012,thud:r0},pearl:{notes:[980,1610,2480],ring:.055,tone:.6,click:1500,length:.012,dry:!0,muffle:[1600,4200],thud:{level:.5,pitch:180,length:.055}},glitter:{notes:[640,1120,3600],ring:.045,tone:.5,click:2600,length:.022,dry:!0,muffle:[2200,6200],thud:{level:.5,pitch:165,length:.055}},iridescent:{notes:[840,1870,3050],ring:.16,tone:.3,click:2500,length:.014,thud:{level:.6,pitch:150,length:.07}},velvet:{notes:[310,520,860],ring:.03,tone:.35,click:650,length:.03,dry:!0,muffle:[600,1700],thud:{level:.6,pitch:150,length:.065}},liquid:{notes:[520,930,1700],ring:.035,tone:.5,click:1500,length:.02,dry:!0,muffle:[1300,4200],thud:{level:.6,pitch:155,length:.065}}},a0=.5,o0=class{context=null;noise=null;output=null;play=(e,t,n)=>{this.stop();try{let r=this.context||new AudioContext;this.context=r;let i=r.createGain();i.gain.value=a0,i.connect(r.destination),this.output=i;let a=performance.now(),o=()=>{if(this.output!==i)return;let o=r.currentTime-(performance.now()-a)/1e3-(r.outputLatency||0);e.forEach(e=>{let a=o+e.time;a>r.currentTime-.03&&this.knock(r,i,e,i0[t],Math.max(a,r.currentTime),n(e))})};r.state===`running`?o():r.resume().then(o).catch(()=>void 0)}catch(e){console.error(e)}};stop=()=>{if(this.context&&this.output){let e=this.output;e.gain.setTargetAtTime(0,this.context.currentTime,.015),window.setTimeout(()=>e.disconnect(),150)}this.output=null};dispose=()=>{this.stop(),this.context?.close(),this.context=null};getNoise=e=>{if(!this.noise){this.noise=e.createBuffer(1,Math.ceil(e.sampleRate*.2),e.sampleRate);let t=this.noise.getChannelData(0);t.forEach((e,n)=>t[n]=Math.random()*2-1)}return this.noise};knock=(e,t,n,r,i,a)=>{let o=tr(n),s=(.06+.94*o**1.4)*(n.against===`wall`?.35:1),c=.92+Math.random()*.16,l=e.createStereoPanner();if(l.pan.value=Math.min(Math.max(a,-1),1)*.6,r.muffle){let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=r.muffle[0]+(r.muffle[1]-r.muffle[0])*o,l.connect(n),n.connect(t)}else l.connect(t);let u=(t,n)=>{let r=e.createGain();return r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(t*s,i+.001),r.gain.exponentialRampToValueAtTime(1e-4,i+.001+n),r.connect(l),r},d=(t,n,r)=>{let a=e.createOscillator();return a.frequency.setValueAtTime(t,i),a.connect(u(n,r)),a.start(i),a.stop(i+r+.01),a},f=(t,n,r,a)=>{let o=e.createBufferSource();o.buffer=this.getNoise(e);let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=t,s.Q.value=n,o.connect(s),s.connect(u(r,a)),o.start(i,Math.random()*.1),o.stop(i+a+.01)};if(f(r.click*c,.9,1,r.length),r.notes.forEach((t,n)=>{let i=r.tone/(n+1),a=r.ring/(1+n*.5);r.dry?f(t*c,7,i*Math.sqrt(e.sampleRate/2/(t*c/7)),a):d(t*c,i,a)}),n.against===`table`){let e=r.thud;d(e.pitch*c,e.level,e.length).frequency.exponentialRampToValueAtTime(e.pitch*.53,i+e.length)}window.setTimeout(()=>l.disconnect(),(i-e.currentTime+r.ring+.3)*1e3)}},s0={plastic:{roughness:.6,gloss:1,sun:1.2,sharp:260,mirror:0,thickness:.08,rim:.12,dome:.3,lobed:1,ragged:.09,wet:.8},metal:{roughness:.6,gloss:1,sun:2.5,sharp:500,mirror:1,thickness:.1,rim:.11,dome:.45,lobed:.45,ragged:.03,wet:1},stone:{roughness:.8,gloss:.5,sun:.35,sharp:60,mirror:0,thickness:.11,rim:.14,dome:.36,lobed:.8,ragged:.09,wet:.8},marble:{roughness:.7,gloss:.8,sun:.8,sharp:140,mirror:0,thickness:.11,rim:.14,dome:.36,lobed:.8,ragged:.06,wet:.88},gem:{roughness:.6,gloss:1.2,sun:2,sharp:500,mirror:0,thickness:.08,rim:.12,dome:.3,lobed:1,ragged:.08,wet:1,clear:{pale:.85,deep:2,vivid:1.4,thin:.75,edge:.5,gathers:1,faced:!1}},glass:{roughness:.6,gloss:1.2,sun:2,sharp:500,mirror:0,thickness:.08,rim:.12,dome:.3,lobed:1,ragged:.08,wet:1,clear:{pale:.7,deep:1.1,vivid:1,thin:.7,edge:.8,gathers:.5,faced:!0}},pearl:{roughness:.6,gloss:1,sun:1.6,sharp:200,mirror:.15,thickness:.1,rim:.13,dome:.36,lobed:.8,ragged:.05,wet:.95,film:.22},glitter:{roughness:.6,gloss:1.1,sun:1.8,sharp:400,mirror:0,thickness:.09,rim:.12,dome:.32,lobed:.9,ragged:.07,wet:.95},iridescent:{roughness:.6,gloss:1,sun:2.2,sharp:500,mirror:1,thickness:.07,rim:.1,dome:.34,lobed:.9,ragged:.03,wet:1,film:.75},velvet:{roughness:.9,gloss:.35,sun:.25,sharp:40,mirror:0,thickness:.1,rim:.14,dome:.34,lobed:.9,ragged:.1,wet:.75},liquid:{roughness:.6,gloss:1.2,sun:2,sharp:500,mirror:0,thickness:.08,rim:.12,dome:.32,lobed:1,ragged:.07,wet:1,film:.6}},c0=1.6,l0=.03,u0=.62,d0=6,Q=3,f0={vertexShader:`
		varying vec2 vUv;
		void main() {
			vUv = position.xz + 0.5;
			gl_Position = vec4( position.xz * 2.0, 0.0, 1.0 );
		}
	`,fragmentShader:`
		uniform sampler2D map;
		varying vec2 vUv;
		void main() {
			gl_FragColor = texture2D( map, vUv );
		}
	`},p0={vertexShader:`
		varying vec2 vUv;
		varying float vHeight;
		void main() {
			vec4 world = modelMatrix * vec4( position, 1.0 );
			vUv = uv;
			vHeight = world.y;
			gl_Position = projectionMatrix * viewMatrix * world;
		}
	`,fragmentShader:`
		uniform sampler2D map;
		uniform float drawn;
		uniform vec3 face;
		uniform vec3 ink;
		varying vec2 vUv;
		varying float vHeight;
		void main() {
			// Ink is whatever is nearer the ink's colour than the face's
			vec3 axis = ink - face;
			float inked = dot( texture2D( map, vUv ).rgb - face, axis ) / max( dot( axis, axis ), 0.0001 );
			gl_FragColor = vec4( clamp( inked, 0.0, 1.0 ) * drawn, vHeight / ${c0.toFixed(1)}, 0.0, 1.0 );
		}
	`},m0=`
	varying vec2 vTable;
`,h0=`
	vTable = ( modelMatrix * vec4( position, 1.0 ) ).xz;
`,g0=`
	// The die's two pictures (as it was seen, and what it's made up of), and where a point of the table is in them
	uniform sampler2D tSeen;
	uniform sampler2D tForm;
	uniform mat3 uPlace;
	uniform sampler2D tNoise;
	// Where the die stood; from there, the middle of its top face, and how far inside the face's edges that is; and how much of the table one pixel covers
	uniform vec2 uCentre;
	uniform vec3 uImage;
	uniform float uPixel;
	// How much nearer the screen a unit of height is, and how high this die's liquid is taken to lie
	uniform vec2 uDepth;
	// The lobes of the pool: where each is, and its size
	uniform vec3 uBlobs[ ${d0} ];
	// Each run: a drop with a rounded head, drawn out behind into a tail, and the trail it leaves. The first is the middle of the pool itself.
	// Where it is across the table, where its trail starts, where its head is, and the head's size;
	// how long its tail is, how hollow the tail's sides are, how wide its trail is, and how much it swells;
	// how long it has been running, how fast it gathers speed, how long it's fed from above, and where its head was when it let go;
	// how far it wanders to either side, how often, and starting where, and how long its trail takes to thin away to nothing;
	// and where in the pool what's in it came from, how big it was there, and whether it has let go
	uniform vec4 uRunA[ ${Q} ];
	uniform vec4 uRunB[ ${Q} ];
	uniform vec4 uRunC[ ${Q} ];
	uniform vec4 uRunD[ ${Q} ];
	uniform vec4 uRunE[ ${Q} ];
	// The edges of the die's top face: the way straight out from each, and how far out it is
	uniform vec3 uRaft[ 4 ];
	// The melt: how far outside the top face it has yet to reach, how unevenly it closes in, how rounded the face's corners are, and how blurred the die's outline is
	uniform vec4 uMelt;
	// The lump that's left of the die: how high it stands, how wide its slopes are, how far down the screen it has sunk, and how far its outline has drawn in
	uniform vec4 uLump;
	// How the die gives as it softens: how far its lower side has sagged down the screen, how far out of true it's bent, and how far its outline is from its middle
	uniform vec3 uSlump;
	// The die's picture: how soft it has gone, how wide the band is in which it gives way to liquid, how much of it the liquid still carries, and how small a copy of it is all one colour
	uniform vec4 uSoft;
	// What's carried out with the melt: how much it's drawn out, how far it goes before it fades, how much it's stirred, and a time for the stirring to change with
	uniform vec4 uFlow;
	// The liquid: how thick it lies, how wide its rounded edge is, how much it swells, and how much of it there is yet (it comes from nothing)
	uniform vec4 uFilm;
	// How rounded the liquid is where its parts meet, and how ragged its edge
	uniform vec2 uShape;
	// How far the ink has run down through the melt
	uniform float uThreads;
	uniform vec3 uFace;
	uniform vec3 uInk;
	// Markings in the stuff itself, which go with it: whether they're flecks (1) or veins (2), and their colours
	uniform float uMarks;
	uniform vec3 uMarkA;
	uniform vec3 uMarkB;
	uniform float uSheen;
	// What glows, and whether all of the die does (1) or only its ink (0)
	uniform vec4 uGlow;
	// A clear liquid: whether it is one, how dark its edge is, how bright the light it gathers, and how much of the page shows through where it's thin
	uniform vec4 uClear;
	// How pale it is where it's thin, how deep its colour where it's thick, whether that colour is held to the colour of the die's faces, and how much stronger it is than the die looked
	uniform vec4 uBody;
	// What shines on the liquid: how strongly it reflects the room, and the sun; how small the sun's highlight is; and whether it's a mirror
	uniform vec4 uGloss;
	// The way to the sun, and how bright the page is
	uniform vec3 uSunWay;
	uniform float uPage;
	// The way to the sun along the table; how dark the liquid's shadow is, how far from it the shadow falls, and how bright the light is that a clear liquid casts there
	uniform vec2 uSun;
	uniform vec3 uShade;
	// How much of its height the die still has, and how far from where it stood there may be something of it to draw
	uniform float uStand;
	uniform float uReach;
	varying vec2 vTable;

	// Two parts of the liquid as one, rounded where they meet. Of each: how far inside its outline a point is, and how wide it is there. The last of the result is how much of it is the first part
	vec3 meltJoin( vec2 a, vec2 b, float k ) {
		float h = clamp( 0.5 + ( ( 0.5 * ( a.x - b.x ) ) / k ), 0.0, 1.0 );
		return vec3( mix( b, a, h ) + vec2( k * h * ( 1.0 - h ), 0.0 ), h );
	}

	// Smooth random values, a different pair in each half of the result
	vec4 meltNoise( vec2 at ) {
		vec2 cell = floor( at );
		vec2 part = fract( at );
		part = part * part * ( 3.0 - ( 2.0 * part ) );
		return textureLod( tNoise, ( cell + part + 0.5 ) / 256.0, 0.0 );
	}

	// One run at a point of the table: how far inside its outline the point is, how wide it is there, and how much it swells; and where in the pool the liquid at that point was
	vec3 meltRun( int i, vec2 q, out vec2 from ) {
		vec4 a = uRunA[ i ];
		vec4 b = uRunB[ i ];
		vec4 c = uRunC[ i ];
		vec4 w = uRunD[ i ];
		vec4 e = uRunE[ i ];
		// It doesn't run quite straight
		float below = q.y - a.y;
		float x = q.x - a.x - ( w.x * sin( ( below * w.y ) + w.z ) * clamp( below * 2.0, 0.0, 1.0 ) );
		float ahead = q.y - a.z;
		float behind = max( - ahead, 0.0 ) / b.x;
		// What it leaves behind it is a film that thins, unevenly, so that it breaks up into beads, which creep down and dwindle away
		float age = min( c.x - sqrt( ( 2.0 * max( q.y - c.w, 0.0 ) ) / c.y ), c.x - c.z );
		float aged = max( age - 0.1, 0.0 ) / w.w;
		vec4 uneven = meltNoise( vec2( ( q.y + uCentre.y - ( 0.5 * aged * aged ) ) * 3.3, 7.3 + ( 13.1 * float( i ) ) + uCentre.x ) );
		float film = 1.0 - ( 2.6 * smoothstep( 0.0, 1.0, aged ) * ( 1.6 - ( 1.2 * uneven.r ) ) );
		film *= clamp( below / 0.5, 0.0, 1.0 );
		float trail = b.z * ( 0.6 + ( 0.8 * uneven.g ) ) * sqrt( clamp( film, 0.0, 1.0 ) );
		// The drop itself: round in front, and drawn out behind
		float taper = pow( max( 1.0 - ( behind * behind ), 0.0 ), b.y );
		float wide = max( trail + ( ( a.w - trail ) * taper ), 0.0001 );
		// (where there's nothing of it a point is well outside it: above the end of its tail, before it has let go, as far as the point is from that end)
		float gone = clamp( 1.0 - ( wide / 0.02 ), 0.0, 1.0 );
		float across = ahead > 0.0 ? length( vec2( x, ahead ) ) : mix( length( vec2( x, max( behind - 1.0, 0.0 ) * b.x * gone ) ), abs( x ) + ( 0.15 * gone ), clamp( b.z / 0.01, 0.0, 1.0 ) );
		vec2 over = vec2( x, ahead > 0.0 ? ahead : behind * a.w ) / a.w;
		float crown = max( 1.0 - ( dot( over, over ) / 2.2 ), 0.0 );
		// What's in it is what was in the pool, drawn out with it
		from = mix( q, e.xy + vec2( ( x * e.z ) / max( wide, 0.5 * a.w ), ahead > 0.0 ? ( ahead * e.z ) / a.w : - min( behind, 4.0 ) * e.z ), e.w );
		return vec3( ( ahead > 0.0 ? a.w : wide ) - across, ahead > 0.0 ? a.w : wide, b.w * a.w * crown * crown );
	}

	// The liquid at a point of the table: how far inside its outline the point is (less than nothing outside it), how wide it is there, and how much it swells; and where in the pool the liquid at that point was
	vec3 meltPool( vec2 q, out vec2 from ) {
		vec3 pool = meltRun( 0, q, from );
		for ( int i = 0; i < ${d0}; i ++ ) {
			pool.xy = meltJoin( pool.xy, vec2( uBlobs[ i ].z - length( q - uBlobs[ i ].xy ), max( uBlobs[ i ].z, 0.0001 ) ), clamp( uBlobs[ i ].z * 1.5, 0.001, uShape.x ) ).xy;
		}
		// Its edge is never quite regular
		pool.x += uShape.y * min( pool.y * 2.0, 1.0 ) * ( meltNoise( ( from + uCentre ) * 1.9 ).g - 0.5 );
		for ( int i = 1; i < ${Q}; i ++ ) {
			if ( uRunA[ i ].w > 0.0 ) {
				vec2 its;
				vec3 run = meltRun( i, q, its );
				vec3 joined = meltJoin( pool.xy, run.xy, 0.2 );
				pool = vec3( joined.xy, pool.z + run.z );
				from = mix( its, from, joined.z );
			}
		}
		return pool;
	}

	// How far outside the die's top face a point is (less than nothing inside it), and which way is straight out from it. Its corners are rounded off
	vec3 meltRaft( vec2 q ) {
		float d = dot( uRaft[ 0 ].xy, q ) - uRaft[ 0 ].z;
		vec2 away = uRaft[ 0 ].xy;
		for ( int i = 1; i < 4; i ++ ) {
			float e = dot( uRaft[ i ].xy, q ) - uRaft[ i ].z;
			float h = max( uMelt.z - abs( d - e ), 0.0 ) / uMelt.z;
			away = mix( uRaft[ i ].xy, away, d > e ? 1.0 - ( h * 0.5 ) : h * 0.5 );
			d = max( d, e ) + ( h * h * uMelt.z * 0.25 );
		}
		return vec3( d, away );
	}

	// How high the liquid's surface is at a point, given where the point is in the pool: a rounded edge (anything narrow is rounded right across, and lower), a swell, and a mound round what's left of the die
	float meltHeight( vec3 pool, vec2 q ) {
		float t = clamp( pool.x / min( uFilm.y, pool.y ), 0.0, 1.0 );
		float edge = sqrt( 1.0 - ( ( 1.0 - t ) * ( 1.0 - t ) ) );
		float thick = uFilm.x * pow( min( pool.y / uFilm.y, 1.0 ), 0.7 );
		float beyond = clamp( ( length( q - uImage.xy - vec2( 0.0, uLump.z ) ) - max( uImage.z + uMelt.x, 0.0 ) ) / uLump.y, 0.0, 1.0 );
		float mound = 1.0 - ( beyond * beyond );
		return ( edge * ( thick + ( uFilm.z * pool.z ) ) ) + ( uLump.x * mound * mound );
	}
`,_0=`
	vec2 meltAt = vTable - uCentre;
	vec2 meltFrom;
	vec3 meltIn = meltPool( meltAt, meltFrom );

	// Away from the liquid, its shadow and the die there's nothing to draw
	if ( ( meltIn.x < - 0.14 ) && ( dot( meltAt, meltAt ) > uReach * uReach ) ) discard;

	// The die gives as it softens: its lower side sags down the screen, and nothing on it stays straight
	vec2 meltBent = ( meltNoise( ( meltFrom * 1.3 ) + uCentre ).rg - 0.5 ) * 2.0;
	vec2 meltOnDie = meltFrom - vec2( 0.0, uLump.z + ( uSlump.x * smoothstep( - uSlump.z, uSlump.z, meltFrom.y ) ) ) - ( uSlump.y * meltBent );

	// What's still solid: the die's top face, and whatever of the rest the melt hasn't reached. The melt closes in unevenly
	vec4 meltRandom = meltNoise( ( meltFrom * 3.0 ) + uFlow.w );
	vec3 meltFace = meltRaft( meltOnDie );
	float meltOut = meltFace.x + ( uMelt.y * ( meltRandom.r - 0.5 ) );
	float meltSolid = 1.0 - smoothstep( uMelt.x - uSoft.y, uMelt.x + 0.035, meltOut );

	// What was drawn on the die is carried out with the melt: drawn out from the solid part, pulled down the screen in threads, stirred, and at last drawn off with the pool
	float meltBeyond = max( meltOut - uMelt.x, 0.0 );
	float meltDrawn = meltBeyond / uFlow.x;
	vec2 meltShape = meltOnDie - ( ( meltFace.yz / max( length( meltFace.yz ), 0.001 ) ) * ( meltBeyond - meltDrawn ) );
	float meltLoose = min( meltBeyond * 5.0, 1.0 );
	vec2 meltSwirl = meltNoise( ( meltShape * 2.3 ) + vec2( uFlow.w, 5.1 ) ).rg - 0.5;
	vec2 meltStirred = ( meltNoise( ( meltShape * 1.1 ) + ( 1.3 * meltSwirl ) + vec2( 3.7, uFlow.w * 1.3 ) ).ba - 0.5 ) + ( 0.4 * meltSwirl );
	float meltThread = meltNoise( vec2( ( meltFrom.x + uCentre.x ) * 5.0, ( meltFrom.y * 0.7 ) + uCentre.y ) ).a;
	vec2 meltSource = meltShape + ( meltLoose * uFlow.z * ( 1.0 + ( 2.0 * meltBeyond ) ) * meltStirred ) - vec2( 0.0, uThreads * meltLoose * meltThread );

	// Beyond the edges of the die's pictures there's nothing
	vec2 meltUv = ( uPlace * vec3( meltSource + uCentre, 1.0 ) ).xy;
	vec2 meltMargin = min( meltUv, 1.0 - meltUv );
	float meltPictured = step( 0.0, min( meltMargin.x, meltMargin.y ) );
	vec4 meltForm = texture2D( tForm, meltUv ) * meltPictured;
	// The picture softens as the die does, and most where it's giving way: it's smeared down the screen, the way the die is going
	float meltGiving = uSoft.x + ( 0.3 * ( 1.0 - meltSolid ) );
	vec2 meltDrag = uPlace[ 1 ].xy * 0.018 * meltGiving;
	float meltCoarse = clamp( log2( max( ( 0.018 * meltGiving ) / uPixel, 0.0001 ) ) + 0.7, 0.0, 2.0 );
	vec4 meltSeen = vec4( 0.0 );
	for ( int i = - 4; i <= 4; i ++ ) {
		meltSeen += ( 5.0 - abs( float( i ) ) ) * textureLod( tSeen, meltUv + ( meltDrag * float( i ) ), meltCoarse );
	}
	meltSeen *= meltPictured / 25.0;
	float meltCover = meltForm.a;

	// The outline of the lump that the die has become, its corners rounded off
	vec2 meltDieUv = ( uPlace * vec3( meltOnDie + uCentre, 1.0 ) ).xy;
	vec2 meltDieMargin = min( meltDieUv, 1.0 - meltDieUv );
	float meltEdge = ( ( ( textureLod( tForm, meltDieUv, uMelt.w ).a * step( 0.0, min( meltDieMargin.x, meltDieMargin.y ) ) ) - 0.5 ) * 2.0 * uPixel * exp2( uMelt.w ) ) - uLump.w;
	float meltLump = clamp( ( meltEdge / uPixel ) + 0.5, 0.0, 1.0 );
	float meltFilm = clamp( ( meltIn.x / uPixel ) + 0.5, 0.0, 1.0 );
	float meltThere = max( meltFilm, meltLump ) * uFilm.w;

	// Of what was drawn on it the melt keeps the ink, which stays sharp, and thins and breaks up as it's carried further from where it was
	float meltSpread = 0.0;
	for ( int i = - 2; i <= 2; i ++ ) {
		meltSpread += ( 3.0 - abs( float( i ) ) ) * textureLod( tForm, meltUv + ( uPlace[ 1 ].xy * 0.004 * uMelt.w * float( i ) ), min( uMelt.w * 0.4, 1.3 ) ).r;
	}
	meltSpread *= meltPictured / 9.0;
	float meltWorn = 0.3 + ( 0.3 * ( 1.0 - exp( - meltBeyond / uFlow.y ) ) );
	float meltInk = smoothstep( meltWorn, meltWorn + 0.25, mix( meltForm.r, meltSpread, meltLoose ) );
	vec3 meltStuff = uFace;
	if ( uMarks > 1.5 ) {
		vec2 meltVein = meltNoise( ( meltFrom + uCentre ) * 1.7 ).rg;
		meltVein.x = meltNoise( ( ( meltFrom + uCentre ) * 2.6 ) + ( 1.5 * meltVein ) ).b;
		meltStuff = mix( meltStuff, mix( uMarkA, uMarkB, meltVein.y ), 0.45 * ( 1.0 - smoothstep( 0.0, 0.03, abs( meltVein.x - 0.5 ) ) ) );
	} else if ( uMarks > 0.5 ) {
		vec4 meltFleck = meltNoise( ( meltFrom + uCentre ) * 27.0 );
		meltStuff = mix( meltStuff, mix( uMarkA, uMarkB, step( 0.5, meltFleck.g ) ), 0.65 * smoothstep( 0.78, 0.9, meltFleck.r ) );
	}
	if ( uSheen > 0.0 ) {
		// The film lies in bands of colour, which are stirred as the liquid spreads and follow its edge
		vec2 meltOily = meltNoise( ( meltFrom + uCentre ) * 0.9 ).rg;
		float meltBand = ( 2.2 * meltNoise( ( ( meltFrom + uCentre ) * 0.7 ) + ( 0.5 * meltOily ) ).b ) + ( 1.4 * clamp( meltIn.x, 0.0, 0.6 ) );
		vec3 meltHues = 0.5 + ( 0.5 * cos( 6.2832 * ( meltBand + vec3( 0.0, 0.33, 0.67 ) ) ) );
		meltStuff = mix( meltStuff, ( meltStuff * 0.4 ) + ( 0.55 * meltHues * sqrt( meltStuff ) ), uSheen );
	}
	diffuseColor.rgb = mix( meltStuff, uInk, meltInk );
`,ev=`
	// The slope of the liquid's surface, from its height a little way off in each direction
	float meltHigh = meltHeight( meltIn, meltAt );
	vec2 meltElsewhere;
	vec2 meltSlope = vec2( meltHeight( meltPool( meltAt + vec2( uPixel, 0.0 ), meltElsewhere ), meltAt + vec2( uPixel, 0.0 ) ) - meltHigh, meltHeight( meltPool( meltAt + vec2( 0.0, uPixel ), meltElsewhere ), meltAt + vec2( 0.0, uPixel ) ) - meltHigh ) / uPixel;
	normal = normalize( ( viewMatrix * vec4( normalize( vec3( - meltSlope.x, 1.0, - meltSlope.y ) ), 0.0 ) ).xyz );
`,tv=`
	// Ink that glowed on the die glows in the melt
	totalEmissiveRadiance = uGlow.rgb * mix( uGlow.a, 1.0, meltInk );
`,nv=`
	{
		// What shines on the liquid: the room, which is bright overhead and dark low down, with one tall window in it; the page it lies on, in its very edge; and the sun
		vec3 meltUp = normalize( vec3( - meltSlope.x, 1.0, - meltSlope.y ) );
		vec3 meltEye = vec3( 0.0, 0.9945, 0.1045 );
		vec3 meltBack = reflect( - meltEye, meltUp );
		float meltRoom = 0.04 + ( 0.96 * pow( clamp( meltBack.y, 0.0, 1.0 ), mix( 1.6, 0.7, uGloss.w ) ) );
		meltRoom = mix( meltRoom, uPage, smoothstep( - 0.15, - 0.5, meltBack.y ) );
		vec3 meltWindow = normalize( vec3( - 0.45, 0.8, - 0.4 ) );
		vec3 meltSide = normalize( cross( meltWindow, vec3( 0.0, 1.0, 0.0 ) ) );
		vec2 meltPane = abs( vec2( dot( meltBack, meltSide ), dot( meltBack, cross( meltSide, meltWindow ) ) ) );
		float meltGlass = ( 1.0 - smoothstep( 0.12, 0.17, meltPane.x ) ) * ( 1.0 - smoothstep( 0.26, 0.32, meltPane.y ) ) * step( 0.0, dot( meltBack, meltWindow ) );
		float meltSunlit = uGloss.y * pow( max( dot( meltUp, normalize( uSunWay + meltEye ) ), 0.0 ), uGloss.z );
		float meltGlance = 0.04 + ( 0.96 * pow( 1.0 - clamp( dot( meltUp, meltEye ), 0.0, 1.0 ), 5.0 ) );
		vec3 meltShine = vec3( ( uGloss.x * meltGlance * ( meltRoom + ( 5.0 * meltGlass ) ) ) + meltSunlit );
		// A mirror shows nothing else
		vec3 meltLit = mix( outgoingLight + meltShine, ( diffuseColor.rgb * ( meltRoom + ( 0.6 * meltGlass ) ) ) + meltSunlit, uGloss.w * ( 1.0 - meltInk ) );

		gl_FragColor = vec4( linearToOutputTexel( vec4( meltLit, 1.0 ) ).rgb, 1.0 );
		vec3 meltCast = vec3( 0.0 );
		if ( uClear.x > 0.0 ) {
			// A clear liquid has the colour the die was seen to have, and is as clear as the die was
			vec4 whole = textureLod( tSeen, vec2( 0.5 ), uSoft.w );
			vec3 body = whole.rgb / max( whole.a, 0.001 );
			// (the die's bright edges and numbers aren't part of that colour: it's no brighter than the die's faces)
			vec3 own = linearToOutputTexel( vec4( uFace, 1.0 ) ).rgb;
			body *= mix( 1.0, min( ( own.r + own.g + own.b ) / max( body.r + body.g + body.b, 0.001 ), 1.0 ), uBody.z );
			body = clamp( mix( vec3( dot( body, vec3( 0.3333 ) ) ), body, uBody.w ), 0.0, 1.0 );
			float dense = clamp( whole.a / max( textureLod( tForm, vec2( 0.5 ), uSoft.w ).a, 0.001 ), 0.0, 1.0 );
			// Its colour is pale where it's thin and deep where it's thick
			float thick = clamp( meltHigh / 0.13, 0.0, 1.0 );
			vec3 colour = pow( body, vec3( mix( uBody.x, uBody.y, thick ) ) );
			// It carries the lights and darks that could be seen in the die, drawn out
			float glints = dot( meltSeen.rgb, vec3( 1.0 ) ) / max( meltSeen.a * dot( whole.rgb / max( whole.a, 0.001 ), vec3( 1.0 ) ), 0.001 );
			colour *= mix( 1.0, clamp( glints, 0.6, 1.8 ), meltSeen.a * ( 0.4 + ( 0.4 * uSoft.z ) ) );
			// Its edge is a dark line on the side towards the sun; and the light that goes through it gathers inside its edge on the side away from the sun
			float sunward = dot( meltSlope / max( length( meltSlope ), 0.001 ), uSun );
			float line = ( 1.0 - smoothstep( 0.0, 0.05, meltIn.x ) ) * ( 0.65 - ( 0.35 * sunward ) );
			float gathered = clamp( sunward, 0.0, 1.0 ) * smoothstep( 0.015, 0.07, meltIn.x ) * ( 1.0 - smoothstep( 0.08, 0.3, meltIn.x ) );
			colour *= 1.0 - ( uClear.y * line );
			colour = mix( colour, min( ( pow( body, vec3( 0.3 ) ) * 1.1 ) + 0.06, 1.0 ), gathered * uClear.z );
			float opaque = dense * mix( uClear.w, 1.0, max( thick, gathered ) );
			opaque = max( opaque, ( 0.5 + ( 0.5 * dense ) ) * line );
			colour = mix( colour, linearToOutputTexel( vec4( uInk, 1.0 ) ).rgb, meltInk );
			opaque = max( opaque, meltInk );
			// What shines on it shines all the same
			vec3 shine = linearToOutputTexel( vec4( meltShine, 1.0 ) ).rgb;
			gl_FragColor = vec4( ( colour * opaque ) + shine, opaque + ( ( 1.0 - opaque ) * clamp( dot( shine, vec3( 0.4 ) ), 0.0, 1.0 ) ) );
			meltCast = pow( body, vec3( 0.6 ) ) * uShade.z;
		}

		// The liquid's shadow on the page: it falls away from the sun, close under its edge. A clear liquid's is coloured by it
		float shadow = 0.0;
		if ( meltThere < 1.0 ) {
			float under = meltPool( meltAt + ( uSun * uShade.y ), meltElsewhere ).x;
			shadow = uShade.x * smoothstep( - 0.02 - ( 0.5 * uShade.y ), 0.02 + ( 0.5 * uShade.y ), under );
		}
		gl_FragColor *= meltThere;
		gl_FragColor += vec4( meltCast, 1.0 ) * shadow * ( 1.0 - gl_FragColor.a );

		// What's still solid is the die as it was
		gl_FragColor = ( meltSeen * meltSolid ) + ( gl_FragColor * ( 1.0 - ( meltSeen.a * meltSolid ) ) );

		if ( gl_FragColor.a < 0.003 ) discard;

		// A die that still stands is in front of another die's liquid; where their liquids meet, one lies over the other
		gl_FragDepth = gl_FragCoord.z - ( uDepth.x * ( uDepth.y + ( step( 0.5, meltCover * meltSolid ) * meltForm.g * ${c0.toFixed(1)} * uStand ) ) );
	}
`,rv=n=>{let{renderer:r,scene:i,camera:o}=n,s=r.getDrawingBufferSize(new e),c=n.keep(new F);c.setAttribute(`position`,new A([-.5,0,-.5,-.5,0,.5,.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0,-.5],3)),c.setAttribute(`normal`,new A([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));let l=n.keep(new P({...p0,uniforms:{map:{value:null},drawn:{value:0},face:{value:null},ink:{value:null}}})),u=n.keep(new P({...f0,uniforms:{map:{value:null}},blending:0,depthTest:!1,depthWrite:!1,side:2})),d=new t(c,u);d.frustumCulled=!1;let f=n.keep(new j({colorWrite:!1,depthWrite:!1})),h=i.children.filter(e=>e.visible&&!(`isLight`in e)),g=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1,h.forEach(e=>e.visible=!1);let _=n.dice.map(t=>{t.mesh.updateMatrixWorld();let c=t.geometry.getAttribute(`position`),f=new ee,p=new O;for(let n=0;n<c.count;++n)p.fromBufferAttribute(c,n).applyMatrix4(t.mesh.matrixWorld).project(o),f.expandByPoint(new e((p.x+1)*s.x/2,(p.y+1)*s.y/2));let h=Math.min(Math.max(Math.floor(f.min.x)-3,0),s.x-1),g=Math.min(Math.max(Math.floor(f.min.y)-3,0),s.y-1),_=Math.max(Math.min(Math.ceil(f.max.x)+3,s.x)-h,1),v=Math.max(Math.min(Math.ceil(f.max.y)+3,s.y)-g,1);t.mesh.visible=!0,r.setRenderTarget(null),r.render(i,o);let b=new T(_,v);b.magFilter=y,b.minFilter=y,r.copyFramebufferToTexture(b,new e(h,g));let x=n.keep(new re(_,v,{depthBuffer:!1,generateMipmaps:!0,minFilter:a,magFilter:y}));u.uniforms.map.value=b,r.setRenderTarget(x),r.render(d,o),b.dispose();let S=o.clone();S.setViewOffset(s.x,s.y,h,s.y-g-v,_,v);let C=n.keep(new re(_,v,{samples:4,generateMipmaps:!0,minFilter:a,magFilter:y}));l.uniforms.map.value=t.material.map,l.uniforms.drawn.value=+!!t.material.map,l.uniforms.face.value=t.face,l.uniforms.ink.value=t.ink;let w=t.mesh.material;t.mesh.material=l,r.setRenderTarget(C),r.render(i,S),r.setRenderTarget(null),t.mesh.material=w,t.mesh.visible=!1;let E=(t,n)=>(p.set(t,l0,n).project(o),new e(((p.x+1)*s.x/2-h)/_,((p.y+1)*s.y/2-g)/v)),D=E(0,0),k=E(1,0).sub(D),A=E(0,1).sub(D),j=new m().set(k.x,A.x,D.x,k.y,A.y,D.y,0,0,1);return{seen:x.texture,form:C.texture,place:j,pixel:1/(k.length()*_),whole:Math.max(Math.floor(Math.log2(Math.min(_,v)))-1,0)}});h.forEach(e=>e.visible=!0),r.shadowMap.autoUpdate=g;let v=new O(0,0,0).project(o),b=new O(0,1,0).project(o),x=(v.z-b.z)/2,S=Math.abs(b.y-v.y)/Math.abs(new O(0,0,1).project(o).y-v.y),C=new e(n.sunDirection.x,n.sunDirection.z).normalize(),w=n.view.maxZ,E=.26,D=(e,t,n)=>e+(t-e)*n,k=e=>e*e*(3-2*e),M=n.dice.map((e,t)=>t).sort((e,t)=>n.dice[e].mesh.position.z-n.dice[t].mesh.position.z),te=n.dice.map(()=>Math.random()),N=n.dice.map((r,i)=>{let a=_[i],o=M.indexOf(i),s=s0[r.look],l=r.mesh.position.clone(),u=te.filter(e=>e<te[i]).length*Math.min(.07,.16/Math.max(n.dice.length-1,1)),d=r.definition.vertices.map(e=>e.clone().applyQuaternion(r.mesh.quaternion).multiplyScalar(r.scale)),m=Math.max(...d.map(e=>Math.hypot(e.x,e.z))),h=Math.min(...Array.from({length:24},(e,t)=>Math.max(...d.map(e=>e.x*Math.cos(t*Math.PI/12)+e.z*Math.sin(t*Math.PI/12))))),g=Math.max(...d.map(e=>e.y))+l.y,v=X.getTopFace(r.definition,r.mesh.quaternion).polygon.map(t=>{let n=t.clone().applyQuaternion(r.mesh.quaternion).multiplyScalar(r.scale);return new e(n.x,n.z-S*(n.y+l.y))}),y=v.reduce((e,t)=>e.add(t),new e).divideScalar(v.length);(v[1].x-v[0].x)*(y.y-v[0].y)-(v[1].y-v[0].y)*(y.x-v[0].x)<0&&v.reverse();let b=v.map((t,n)=>{let r=v[(n+1)%v.length],i=new e(r.y-t.y,t.x-r.x).normalize();return new O(i.x,i.y,i.dot(t))});for(;b.length<4;)b.push(new O(0,0,10));let T=e=>Math.max(...b.map(t=>t.x*e.x+t.y*e.y-t.z)),E=-T(y),D=Math.max(...d.map(t=>T(new e(t.x,t.z-S*(t.y+l.y)))),.02),k=n.add(new se);k.position.set(l.x,0,l.z),r.mesh.position.set(0,l.y,0),r.mesh.material=f,k.add(r.mesh);let A=m*1.1,ee=Array.from({length:d0},(e,t)=>{let n=t>=4,r=n?-Math.PI/2+(t-d0+1.5)*1.5+(Math.random()-.5)*.8:Math.PI/2+((t+Math.random())/4-.5)*3.6,i=Math.sin(r),a=A*(n?.4+Math.random()*.1:.2+Math.random()*.24),o=A*s.lobed*(n?.03+Math.random()*.05:.03+.3*Math.random()**2+.1*Math.max(i,0));return{angle:r,low:i,out:A*.8+o-a,size:a,from:Math.random()*.1,takes:.35+Math.random()*.25,lags:.1+Math.random()*.2}}),j=e=>Math.max(46,2*Math.max(w-e,.5)/.5**2),N=()=>new O(.03+Math.random()*.05,1.2+Math.random()*1.2,Math.random()*Math.PI*2),ne=.38+u+Math.random()*.04,re=j(l.z+m*.5),ie=e=>Math.cos(ee[e].angle)*(ee[e].out+ee[e].size),ae=ee.map((e,t)=>t).filter(e=>ee[e].low>.2&&Math.abs(ie(e))>A*.45).filter((e,t)=>Math.random()<(t===0?.55:.3)).slice(0,2),P=[{lobe:-1,gathers:ne-.24,lets:ne,creep:.12,pull:re,trail:.085+Math.random()*.03,wander:N()},...ae.map(e=>{let t=ne-.12+Math.random()*.14;return{lobe:e,gathers:t-.16,lets:t,creep:.1+Math.random()*.1,pull:j(l.z+m)*(.75+Math.random()*.2),trail:.04+Math.random()*.02,wander:N()}})],oe=r.style.pattern?.colors??[],F=[0,oe.length-1].map(e=>new R((oe[e]??`#000000`).replace(/rgba\(([^,]+),([^,]+),([^,]+),[^)]+\)/,`rgb($1,$2,$3)`))),I=r.material.emissive.clone().multiplyScalar(r.material.emissiveIntensity),ce={tSeen:{value:a.seen},tForm:{value:a.form},tNoise:{value:n.getNoise()},uPlace:{value:a.place},uCentre:{value:new e(l.x,l.z)},uImage:{value:new O(y.x,y.y,E)},uPixel:{value:a.pixel},uDepth:{value:new e(x,.004*o)},uBlobs:{value:Array.from({length:d0},()=>new O(0,0,-1))},uRunA:{value:Array.from({length:Q},()=>new L(0,0,0,-1))},uRunB:{value:Array.from({length:Q},()=>new L(1,.5,0,0))},uRunC:{value:Array.from({length:Q},()=>new L(0,1,0,1))},uRunD:{value:Array.from({length:Q},()=>new L(0,0,0,1))},uRunE:{value:Array.from({length:Q},()=>new L(0,0,1,0))},uRaft:{value:b},uMelt:{value:new L(10,0,.1,0)},uLump:{value:new L(0,1,0,0)},uSlump:{value:new O(0,0,m)},uSoft:{value:new L(0,.12,1,a.whole)},uFlow:{value:new L(1,1,0,0)},uFilm:{value:new L(s.thickness,s.rim,s.dome,0)},uShape:{value:new e(s.lobed<1?.35:.2,s.ragged)},uThreads:{value:0},uFace:{value:r.face.clone().multiplyScalar(s.wet)},uInk:{value:r.ink},uMarks:{value:r.style.pattern?r.style.pattern.type===`veins`?2:1:0},uMarkA:{value:F[0].multiplyScalar(s.wet)},uMarkB:{value:F[1].multiplyScalar(s.wet)},uSheen:{value:s.film??0},uGlow:{value:new L(I.r,I.g,I.b,+!r.material.emissiveMap)},uClear:{value:s.clear?new L(1,s.clear.edge,s.clear.gathers,s.clear.thin):new L},uBody:{value:new L(s.clear?.pale??1,s.clear?.deep??1,+!!s.clear?.faced,s.clear?.vivid??1)},uGloss:{value:new L(s.gloss,s.sun,s.sharp,s.mirror)},uSunWay:{value:n.sunDirection.clone().normalize()},uPage:{value:n.onDark?.03:.9},uSun:{value:C},uShade:{value:new O(0,.045,n.onDark?.8:.7)},uStand:{value:1},uReach:{value:0}},le=n.keep(new p({transparent:!0,premultipliedAlpha:!0,roughness:s.roughness,metalness:0}));le.onBeforeCompile=e=>{Object.assign(e.uniforms,ce),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${m0}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${h0}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${g0}`).replace(`#include <map_fragment>`,_0).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = metalness * ( 1.0 - meltInk );`).replace(`#include <normal_fragment_maps>`,ev).replace(`#include <clearcoat_normal_fragment_begin>`,`#include <clearcoat_normal_fragment_begin>
#ifdef USE_CLEARCOAT
	clearcoatNormal = normal;
#endif`).replace(`#include <emissivemap_fragment>`,tv).replace(`#include <dithering_fragment>`,nv)};let ue=n.add(new t(c,le));return ue.renderOrder=1+o,{group:k,sheet:ue,uniforms:ce,liquid:s,at:l,reach:m,within:h,top:g,pool:A,lobes:ee,runs:P,faceDepth:E,beyond:D,fine:1/(a.pixel*n.pixelsPerUnit),rate:.9+Math.random()*.25}}),ne=(e,t)=>Math.sqrt(2*Math.max(w+.5-t,.5)/e)+.1+E*.5,ie=Math.min(Math.max(...N.flatMap(e=>e.runs.map(t=>t.lets+ne(t.pull,e.at.z))),.9),1.6);return{duration:ie,update:t=>{let r=t*ie,i=Math.min(r/.04,1),a=(e,t)=>e*(1-t**1.5)-.4*Z(t,.85,1);N.forEach(n=>{let o=n.uniforms,s=n.runs[0],c=r*n.rate,l=Math.min(r,s.lets),u=1-(1-Z(l*n.rate,0,.5))**2.2,d=Z(l,.08,s.lets)**2,f=.1*u+.16*d,p=n.lobes.map(e=>{let t=fg(Z(l*n.rate,e.from,e.from+e.takes)),r=D(n.within*.42,e.out,t);return{x:Math.cos(e.angle)*r,z:e.low*r+f*(.55+.45*e.low),size:D(n.within*.4,e.size,t)*(1+.15*Math.max(e.low,0)*d)}}),m=D(n.within*.88,n.pool*.8,u),h=o.uRunA.value,g=o.uRunB.value,_=o.uRunC.value,v=o.uRunD.value,y=o.uRunE.value,b=new ee,x=(t,n,r)=>{b.expandByPoint(new e(t-r,n-r)),b.expandByPoint(new e(t+r,n+r))},C=n.runs.map((e,t)=>{let n=e.lobe<0?{x:0,z:f*.6,size:m}:p[e.lobe],i=Z(r,e.gathers,e.lets)**2,a=Math.max(r-e.lets,0),o=n.x,s=n.z+e.creep*i,c=.5*e.pull*a*a,l=n.size*(1+(e.lobe<0?0:.2*i)),u=2.6*l,d=u*(1-Math.exp(-.9*c/u)),b=1-.4*k(Z(a,0,.3))-.15*Z(a,.3,.6),S=(Math.sqrt(1.44*d*d+30.7*l*l*b)-1.2*d)/5.54,C=s+c,w=s+(e.lobe<0?-.35:.5)*n.size,T=Z(a,0,.06);h[t].set(o,w,C,S),g[t].set(S+d,.5+.7*(1-Math.exp(-1.5*c/u)),e.trail*T,e.lobe<0?1:.8*T),_[t].set(a,e.pull,.2,s),v[t].set(e.wander.x,e.wander.y,e.wander.z,E),y[t].set(o,s,n.size,k(Z(a,0,.1)));let D=a>.56?s+.5*e.pull*(a-E-.1)**2:w;return x(o,C,S+e.wander.x+.1),x(o,Math.min(D,C-d-S),S+e.wander.x+.1),{x:o,z:C,from:s,since:a,fallen:c}});for(let e=n.runs.length;e<Q;++e)h[e].w=-1;let T=o.uBlobs.value,O=C[0],A=O.since;n.lobes.forEach((e,t)=>{if(n.runs.some(e=>e.lobe===t)){T[t].set(0,0,-1);return}let r=p[t].x,i=p[t].z-O.from,o=Math.min(Math.max(-i/m,0),1),s=k(Z(A,0,i>0?.1:.14-.05*o));T[t].set(O.x+r*(1-s),O.z+i*(1-.6*s)-(i>0?0:O.fallen*e.lags),a(p[t].size,s))});let j=1-(1-Z(c,0,.56))**1.6,M=n.beyond+.08-(n.beyond+n.faceDepth+.33)*j;o.uMelt.value.set(M,.1+.12*Z(c,0,.3),.1+.5*Z(c,0,.4),Math.max(Math.log2((1+5*Z(c,0,.15))*n.fine),0));let te=Z(c,0,.6),N=fg(Z(c,0,.55));o.uLump.value.set(.5*(1-te)*i,.25+.8*fg(te),S*n.top*N,.7*Z(c,0,.5)),o.uSlump.value.set(f,.07*(1-(1-Z(c,0,.4))**2),n.reach),o.uSoft.value.set(1.1*Z(c,.05,.45),.12+.2*Z(c,0,.4),1-Z(c,.15,.6),o.uSoft.value.w),o.uFlow.value.set(1.25+.75*Z(c,.05,.6),.5,.22*Z(c,.02,.6),r*.3),o.uFilm.value.set(n.liquid.thickness,n.liquid.rim,n.liquid.dome*(1-.15*Z(r,.2,.7)),i),o.uThreads.value=.7*Z(c,.1,.7),o.uShape.value.y=n.liquid.ragged*(1-k(Z(A,0,.1))),o.uShade.value.set(.34*Z(r,0,.12),.04+.22*(1-N),o.uShade.value.z),o.uStand.value=1-N,n.group.scale.set(1+.1*te,Math.max(1-N,.02),1+.1*te),T.forEach(e=>{e.z>-.1&&x(e.x,e.y,e.z+.1)});let ne=c<u0;o.uReach.value=ne?n.reach+.5:0,ne&&x(0,0,n.reach+.5),b.expandByScalar(.15),b.max.y=Math.min(b.max.y,w-n.at.z+.2),b.min.y=Math.min(b.min.y,b.max.y-.01),n.sheet.position.set(n.at.x+(b.min.x+b.max.x)/2,l0,n.at.z+(b.min.y+b.max.y)/2),n.sheet.scale.set(Math.max(b.max.x-b.min.x,.01),1,Math.max(b.max.y-b.min.y,.01)),n.sheet.visible=t<1}),n.setShadow(1-Z(r,0,.14))}}},iv=1,av=.22,ov=.15,sv=.5,cv=.72,lv=9,uv=.18,dv=.05,fv=.2,pv=1.3,mv=.7,hv=3,gv=144,_v=15,ey=.26,ty=.34,ny=Math.PI*2,ry=new O(0,1,0),iy=new R(1,1,1),ay=e=>e*e*(3-2*e),oy=e=>{let t=Z(e,0,av)-1,n=1+2.2*t**3+1.2*t**2;return Math.max(n*(1-Z(e,sv,cv)**3),0)},sy=e=>lv*e+5*Z(e,sv,cv)**2,cy=e=>ay(Z(e,sv,cv)),ly=e=>{let t=e.reduce((e,t)=>e+t.x,0)/e.length,n=e.reduce((e,t)=>e+t.z,0)/e.length,r=e=>Math.hypot(e.x-t,e.z-n)+e.radius;for(let i=1;i<400;++i){let a=e.reduce((e,t)=>r(t)>r(e)?t:e);t+=(a.x-t)/(i+1),n+=(a.z-n)/(i+1)}return{x:t,z:n,radius:Math.max(...e.map(r))}},uy=e=>{let t=new O,n=Math.max(...e.definition.vertices.map(n=>(t.copy(n).applyQuaternion(e.mesh.quaternion),Math.hypot(t.x,t.z))));return{x:e.mesh.position.x,z:e.mesh.position.z,radius:n*e.scale}},dy=e=>{let t=e.map(e=>[{die:e,footprint:uy(e)}]),n=t.map(e=>ly(e.map(e=>e.footprint)));for(;;){let e=null;for(let r=0;r<t.length;++r)for(let i=r+1;i<t.length;++i){let t=n[r].radius+n[i].radius+2*dv+fv-Math.hypot(n[r].x-n[i].x,n[r].z-n[i].z);t>0&&(!e||t>e.over)&&(e={a:r,b:i,over:t})}if(!e)break;let{a:r,b:i}=e;t=[...t.filter((e,t)=>t!==r&&t!==i),[...t[r],...t[i]]],n=t.map(e=>ly(e.map(e=>e.footprint)))}let r=n.map(e=>({...e,radius:e.radius+uv}));for(let e=0;e<4;++e)for(let e=0;e<r.length;++e)for(let t=e+1;t<r.length;++t){let i=r[e].radius+r[t].radius+fv-Math.hypot(r[e].x-r[t].x,r[e].z-r[t].z),a=[r[e].radius-n[e].radius-dv,r[t].radius-n[t].radius-dv];if(i>0&&a[0]+a[1]>0){let n=Math.min(i,a[0]+a[1])/(a[0]+a[1]);r[e].radius-=n*a[0],r[t].radius-=n*a[1]}}return t.map((e,t)=>({ring:r[t],members:e}))},fy=`
	const float TURN = 6.2831853;
	const float EYE = ${hv.toFixed(1)};

	// What fire looks like as it gets hotter: dull red, orange, yellow, and white at its hottest
	vec3 fire(float heat) {
		return vec3(
			clamp(heat * 2.5, 0.0, 1.0),
			pow(clamp((heat * 1.25) - 0.12, 0.0, 1.0), 1.7),
			pow(clamp((heat * 1.5) - 0.75, 0.0, 1.0), 2.5)
		);
	}
`,py=`
	uniform vec4 uJets;

	// How hard the ring burns at each place on it. It burns hardest in a few places, which go round with it:
	// each is a head of flame, with a tail of flame behind it
	float flare(float angle) {
		vec4 from = mod(angle - uJets + (TURN * 0.5), TURN) - (TURN * 0.5);
		vec4 head = exp(-(from * from) / 0.02);
		vec4 tail = exp(min(from, 0.0) / 0.75) * step(from, vec4(0.0)) * 0.7;
		return dot(max(head, tail), vec4(1.0, 0.85, 0.7, 0.55));
	}
`,my=`
	uniform float uRadius;
	uniform float uReach;
	uniform float uBurn;
	uniform float uSnap;
	varying vec2 vAt;

	void main() {
		// The square is big enough for the ring and the light it throws round itself. Before the fire is lit it takes up no room at all
		vec3 at = position * ((uBurn + uSnap > 0.0) ? uRadius + uReach : 0.0);
		// Where this is on the table, from the middle of the square: x to the right, y towards the viewer
		vAt = vec2(at.x, -at.y);
		gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
	}
`,hy=`
	uniform sampler2D uNoise;
	uniform float uTime;
	uniform float uRadius;
	uniform float uReach;
	uniform float uOpen;
	uniform float uSpin;
	uniform float uBurn;
	uniform float uFlash;
	uniform float uSnap;
	uniform float uSeed;
	uniform float uPixel;
	uniform float uAround;
	uniform float uDark;
	uniform vec2 uMiddle;
	uniform vec2 uPoint;
	varying vec2 vAt;

	${fy}
	${py}

	// The noise, four different patterns at once, at a grain that goes this many times round the ring and then comes back to where it started.
	// It's eased from each value to the next, so that no grid shows in it, and spread back out so that it still runs from dark to light
	vec4 grain(vec2 p, float cells) {
		vec2 cell = floor(p);
		vec2 f = fract(p);
		f = f * f * (3.0 - (2.0 * f));
		float level = log2(256.0 / cells);
		return clamp(((textureLod(uNoise, (cell + f + 0.5) / cells, level) - 0.5) * exp2(level) * 0.9) + 0.5, 0.0, 1.0);
	}

	// How far the wall of the shaft stands out at each place on it: big lumps, and small ones on them
	float relief(vec2 p) {
		return (grain(p * vec2(0.5, 0.6), uAround * 0.5).r * 0.5) + (grain(p + 5.0, uAround).b * 0.32) + (grain(vec2((p.x * 4.0) + (p.y * 2.3), (p.y * 3.1) + 3.0), uAround * 4.0).g * 0.18);
	}

	void main() {
		float radius = uRadius * uOpen;
		vec2 fromMiddle = vAt - uMiddle;
		float r = length(fromMiddle);
		// Where round the ring this is, on a ring that's spinning: as an angle, and in turns
		float angle = atan(fromMiddle.y, fromMiddle.x) - uSpin;
		float place = (angle / TURN) + uSeed;

		// The ring isn't a true circle: it bulges and dips in two or three places, which go round with it and come and go
		float wander = (0.55 * sin((angle * 2.0) + (uTime * 2.3) + (uSeed * 40.0))) + (0.45 * sin((angle * 3.0) - (uTime * 3.1) + (uSeed * 90.0)));
		float edge = r - (radius * (1.0 + (0.045 * wander)));

		// How hard it's burning here: it flickers, and it's never the same all the way round
		vec4 flicker = grain(vec2((place * 16.0) + (uTime * 1.1), uTime * 6.0), 16.0);
		float heat = (0.3 + (1.7 * flare(angle))) * (0.65 + (0.7 * flicker.r));

		// Tongues of flame stand out from the ring, taller where it burns harder, and are left behind as it turns.
		// On the inside they're short: the shaft draws them down
		float tall = 0.035 + (0.12 * heat);
		float through = (edge > 0.0) ? edge / tall : -edge / (tall * 0.4);
		vec2 lick = vec2((place * uAround) + (edge * 3.0) + (uTime * 2.0), (edge * 7.0) - (uTime * 4.5));
		float curl = (grain(lick, uAround).r * 0.62) + (grain((lick * 2.0) + 40.0, uAround * 2.0).g * 0.38);
		float tongue = smoothstep(0.0, 0.45, (curl * 1.5) - through);
		float flame = tongue * heat * (1.0 - (0.7 * clamp(through / 1.5, 0.0, 1.0)));

		// Along the ring itself runs a thin line that's white-hot: not a whole line, but arcs and beads of it
		float thin = max(0.008 + (0.007 * heat), uPixel * 1.25);
		vec4 bead = grain(vec2((place * uAround * 4.0) - (uTime * 9.0), uTime * 3.0), uAround * 4.0);
		float arcs = smoothstep(0.42, 0.7, (bead.b * 0.55) + (flicker.g * 0.4) + (0.12 * heat));
		float line = exp(-(edge * edge) / (thin * thin)) * arcs * (0.3 + (0.55 * heat));

		float hot = ((flame * 0.45) + line) * uBurn;
		// While the ring is small, its fire fills it; and as it snaps shut, there's a flash where it closed
		hot += min(uFlash * 3.0, 1.0) * (1.0 - smoothstep(0.1, 0.5, radius)) * exp(-(r * r) / ((radius * radius) + 0.004)) * (0.35 + (0.5 * curl)) * uBurn;
		hot += uSnap * ((2.0 * exp(-(r * r) / 0.003)) + (0.4 * exp(-(r * r) / 0.03)));

		// The fire lights the page around it: most beside where it burns hardest
		float past = max(edge, 0.0);
		vec4 beside = mod(angle - uJets + (TURN * 0.5), TURN) - (TURN * 0.5);
		float warm = (0.45 + (0.9 * dot(exp(-(beside * beside) / 0.9), vec4(0.4, 0.34, 0.28, 0.22)))) * (0.8 + (0.4 * flicker.b)) * min(uBurn, 1.6);
		float glow = ((0.3 * exp(-past / 0.09)) + (0.2 / (1.0 + ((past * past) / 0.16)))) * warm;
		// As it opens, light bursts out from under the dice; as it shuts, from where it closed
		glow += uFlash * 0.5 * exp(-past / 0.3);
		glow += uSnap * 0.5 * exp(-(r * r) / 0.2);
		vec4 light = vec4(vec3(1.0, 0.34, 0.04) * glow, glow);
		// A light page can't be made any brighter. There the fire browns it instead, close by
		float scorch = (((0.22 * exp(-past / 0.05)) + (0.04 * exp(-past / 0.25))) * min(uBurn, 1.2)) + (uSnap * 0.4 * exp(-(r * r) / 0.03));
		light = mix(vec4(vec3(0.3, 0.1, 0.02) * scorch, scorch), light, uDark);
		// There's none left by the edge of the square
		light *= 1.0 - smoothstep(0.7, 1.0, (length(vAt) - uRadius) / uReach);

		// Inside the ring is a shaft. It's seen from above and a little to the near side, so it leans towards the viewer as it goes down:
		// the wall at each depth is a smaller circle, nearer the point that everything down there makes for
		vec2 point = uPoint - uMiddle;
		vec2 fromPoint = fromMiddle - point;
		float a = (radius * radius) - dot(point, point);
		float b = dot(fromPoint, point);
		// How big things look at this depth: 1 at the top of the shaft, and nothing at all at the point
		float q = clamp((b + sqrt(max((b * b) + (a * dot(fromPoint, fromPoint)), 0.0))) / max(a, 0.00001), 0.0, 1.0);
		vec2 onWall = fromPoint + (point * q);
		float around = (atan(onWall.y, onWall.x) / TURN) + uSeed;
		float depth = ((1.0 / max(q, 0.04)) - 1.0) * EYE;
		float down = log2(1.0 + depth);

		// The wall of the shaft is rough and broken. It turns slowly, and is drawn down
		vec2 wall = vec2((around * uAround) - (down * 1.2) - (uTime * 0.7), (down * 3.0) - (uTime * 1.0) + (0.7 * sin((around * TURN * 3.0) + (uSeed * 50.0))) + (0.4 * sin((around * TURN * 7.0) + (uSeed * 20.0))));
		float here = relief(wall);
		// The light comes down it from the fire, all but along it. Whatever juts out catches the light on top, and throws a long shadow down the wall below
		float ledge = clamp(0.25 + ((relief(wall + vec2(0.0, 0.12)) - here) * 6.0), 0.0, 1.6);
		for (int i = 1; i <= 3; i ++) {
			float above = float(i) * 0.2;
			ledge *= 1.0 - (0.8 * smoothstep(0.0, 0.06, relief(wall - vec2(0.0, above)) - here - (above * 0.3)));
		}
		vec4 strand = grain(vec2(wall.x * 2.0, (wall.y * 0.25) + 7.0), uAround * 2.0);
		vec4 grit = grain(wall * vec2(8.0, 6.0), uAround * 8.0);
		float rock = (0.15 + (2.2 * strand.r * strand.r * strand.g)) * ledge;
		// The fire lights the wall just under it, most under the heads of flame, and that light is soon lost; a duller light gets further down
		vec4 under = mod(atan(onWall.y, onWall.x) - uSpin - uJets + (TURN * 0.5), TURN) - (TURN * 0.5);
		float lamp = (0.1 + (1.6 * dot(exp(-(under * under) / 0.3), vec4(1.0, 0.85, 0.7, 0.55)))) * (0.7 + (0.6 * flicker.b)) * uBurn;
		float lit = rock * ((lamp * 1.1 * exp(-depth / 0.35)) + ((0.05 + (0.12 * lamp)) / (1.0 + ((depth * depth) / 0.6))));
		// Specks in it catch the light
		lit += smoothstep(0.86, 0.97, grit.b) * strand.b * lamp * 0.5 / (1.0 + (depth * depth));
		// The page has an edge where it's cut, which the fire above it leaves dark
		lit *= 1.0 - (0.85 * smoothstep(-0.05, -0.015, edge));
		vec3 shaft = fire(lit);

		// The shaft inside the ring and the lit page outside it, and the fire over both
		float inside = (1.0 - smoothstep(-uPixel, uPixel, edge)) * min(radius / uPixel, 1.0);
		vec4 below = mix(light, vec4(shaft, 1.0), inside);
		float cover = clamp(hot * 2.4, 0.0, 1.0);
		vec4 whole = vec4(fire(max(hot, 0.4)) * cover, cover) + (below * (1.0 - cover));

		gl_FragColor = vec4(whole.rgb / max(whole.a, 0.0001), whole.a);
		#include <colorspace_fragment>
	}
`,gy=`
	// Where and when it's struck, and how long it lasts
	attribute vec4 aBorn;
	// How it's flung across the page (which way and how fast), how quickly it slows, and how thick it is.
	// One that falls into the shaft has instead how far from the middle it starts, where round the shaft, and how fast it goes round
	attribute vec4 aFlung;
	// How hot it is, where it is in its flickering, and how much its path bends. One that falls into the shaft has instead of that how far the shaft leans, and then how fast it sinks
	attribute vec4 aKind;
	uniform float uTime;
	uniform float uPixel;
	uniform vec2 uSlant;
	varying vec2 vOn;
	varying float vLong;
	varying float vHeat;
	varying float vFade;

	const float EYE = ${hv.toFixed(1)};

	// Where a spark is at a given age: where it's seen on the table, how far under the table it is, and how big it looks there
	vec4 placeAt(float age) {
		if (aKind.w == 0.0) {
			// It slows down as it goes, and its path bends a little
			float gone = (1.0 - exp(-aFlung.z * age)) / aFlung.z;
			float bend = aKind.z * gone * 0.5;
			vec2 way = aFlung.xy * gone;
			return vec4(aBorn.xy + vec2((way.x * cos(bend)) - (way.y * sin(bend)), (way.x * sin(bend)) + (way.y * cos(bend))), 0.0, 1.0);
		}
		// It winds round the shaft as it drops, drawn in towards the middle, and shrinks towards the point that everything down there makes for
		float depth = (aKind.w * age) + (12.0 * age * age);
		float size = EYE / (EYE + depth);
		float angle = aFlung.y + (aFlung.z * age);
		float away = aFlung.x * (1.0 - (0.6 * age / aBorn.w));
		return vec4(aBorn.xy + vec2(0.0, aKind.z * (1.0 - size)) + (away * size * vec2(cos(angle), sin(angle))), depth, size);
	}

	void main() {
		float age = uTime - aBorn.z;
		float spent = age / aBorn.w;
		if ((spent <= 0.0) || (spent >= 1.0)) {
			// It isn't alight: it's put where it can't be seen
			gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
			return;
		}

		// It's drawn as a streak, from where it was a moment ago to where it is
		vec4 head = placeAt(age);
		vec2 going = head.xy - placeAt(max(age - ((aKind.w == 0.0) ? 0.028 : 0.014), 0.0)).xy;
		float streak = length(going);
		vec2 along = (streak > 0.00001) ? going / streak : vec2(1.0, 0.0);
		vec2 across = vec2(-along.y, along.x);
		// It's never too thin to draw: one that would be is fainter instead
		float wanted = aFlung.w * (1.0 - (0.4 * spent)) * head.w;
		float thick = max(wanted, uPixel * 0.8);
		vec2 corner = head.xy + (along * (((position.x - 1.0) * streak) + (((position.x * 2.0) - 1.0) * thick))) + (across * position.y * thick);

		vOn = position.xy;
		vLong = streak / thick;
		// It cools as it goes, and flickers
		vHeat = aKind.x * (1.0 - spent) * (0.8 + (0.2 * sin((age * 60.0) + aKind.y))) * sqrt(head.w);
		vFade = (1.0 - smoothstep(0.6, 1.0, spent)) * (wanted / thick);
		// One that's down the shaft is put that far under the table, so that it passes in front of whatever is deeper, and behind whatever isn't
		float height = 0.06 - head.z;
		gl_Position = projectionMatrix * modelViewMatrix * vec4(corner.x + (height * uSlant.x), height, corner.y + (height * uSlant.y), 1.0);
	}
`,_y=`
	uniform float uDark;
	varying vec2 vOn;
	varying float vLong;
	varying float vHeat;
	varying float vFade;

	${fy}

	void main() {
		// How far this is from the line down the middle of the streak, whose head is at 0 and whose tail is behind it
		float along = (vOn.x * (vLong + 2.0)) - (vLong + 1.0);
		float off = length(vec2(along - clamp(along, -vLong, 0.0), vOn.y));
		// It's brightest at its head
		float tail = clamp(1.0 + (along / max(vLong, 0.001)), 0.0, 1.0);
		float core = exp(-off * off * 4.5) * mix(0.2, 1.0, tail * tail);

		// It's much the same heat all the way along, and fainter towards its tail and its edges.
		// On a light page it can't be seen once it's cooler than red, nor while it's hotter than yellow
		float heat = clamp(vHeat * mix(0.6, 1.0, core), mix(0.3, 0.2, uDark), mix(0.62, 2.0, uDark));
		gl_FragColor = vec4(fire(heat), clamp(core * 1.8, 0.0, 1.0) * vFade);
		#include <colorspace_fragment>
	}
`,e2=`
	uniform vec3 uCentre;
	uniform float uSize;
	varying vec3 vPlace;
	varying vec3 vNormal;
	varying vec2 vUv;

	void main() {
		vUv = uv;
		vNormal = normalize(mat3(modelMatrix) * normal);
		// Where this is on the die as it really is, from the middle of the ring: the die is only drawn smaller, and nearer the far end of the shaft, as distance makes it look
		vPlace = uCentre + ((mat3(modelMatrix) * position) / uSize);
		gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.0));
	}
`,t2=`
	uniform sampler2D map;
	uniform vec3 uEye;
	uniform float uRadius;
	uniform float uSpin;
	uniform float uBurn;
	uniform float uLost;
	uniform float uDeep;
	uniform float uShown;
	// How much of the light that falls on it the die scatters, how much it mirrors when it's seen face on, how blurred what it mirrors is, and how much its mirror takes its own colour
	uniform vec4 uSurface;
	// The colour of what it's cut from, if it's a gemstone
	uniform vec3 uTint;
	varying vec3 vPlace;
	varying vec3 vNormal;
	varying vec2 vUv;

	${fy}
	${py}

	// The flames stand this high above the page
	const float HIGH = 0.3;

	// The light that falls here from one place on the ring
	float from(float angle, vec3 normal) {
		vec3 to = vec3(cos(angle + uSpin) * uRadius, HIGH, sin(angle + uSpin) * uRadius) - vPlace;
		float far = dot(to, to) + 0.08;
		// It gets a little way round the corner, as light from something as wide as a flame does
		float facing = max((dot(normal, to) * inversesqrt(far)) + 0.15, 0.0) / 1.15;
		return facing * facing * facing / far;
	}

	void main() {
		vec3 normal = normalize(vNormal);
		vec4 paint = texture2D(map, vUv);
		paint.rgb *= uTint;

		// The light that falls on it from the fire: a little from all the way round the ring, and most from the heads of flame
		float lit = 0.0;
		for (int i = 0; i < 6; i ++) {
			lit += 0.07 * from(float(i) * TURN / 6.0, normal);
		}
		// One head burns a good deal harder than the others, so the light has a side it comes from, which goes round
		lit += dot(vec4(from(uJets.x, normal), from(uJets.y, normal), from(uJets.z, normal), from(uJets.w, normal)), vec4(1.7, 0.6, 0.35, 0.25));
		lit *= uRadius * uBurn * 0.5;

		// The ring itself, mirrored in it: the line of sight bounces off the die, and where that meets the page is either in the fire or not
		vec3 mirrored = reflect(-uEye, normal);
		float reach = (HIGH - vPlace.y) / ((abs(mirrored.y) > 0.0001) ? mirrored.y : 0.0001);
		float glint = 0.0;
		if (reach > 0.0) {
			vec2 met = vPlace.xz + (mirrored.xz * reach);
			float off = length(met) - uRadius;
			float blur = 0.06 + (uSurface.z * reach);
			glint = exp(-(off * off) / (blur * blur)) * (0.3 + (1.7 * flare(atan(met.y, met.x) - uSpin))) * (0.06 / blur) * uBurn;
		}
		// Seen edge on, anything is a mirror
		float mirror = uSurface.y + ((1.0 - uSurface.y) * pow(1.0 - max(dot(normal, uEye), 0.0), 5.0));

		// Where the fire's light is strong it's yellow, and where it's weak a dull orange
		vec3 glow = 1.0 - exp(-lit * mix(vec3(3.0, 0.8, 0.08), vec3(2.0, 0.22, 0.01), uDeep));
		vec3 shine = mix(vec3(1.0), paint.rgb, uSurface.w) * mirror;
		vec3 colour = (paint.rgb * uSurface.x * paint.a * glow) + (shine * ((glow * min(0.15 / mirror, 1.5)) + (glint * 9.0 * vec3(1.0, 0.6, 0.22))));
		// Down the shaft, the light it was thrown in is lost: this much of it. What's drawn here goes over the die as it was drawn, darkening that and adding the fire's light
		gl_FragColor = vec4(colour * uShown, uLost);
		#include <colorspace_fragment>
	}
`,n2=i=>{let a=1/(i.pixelsPerUnit*i.renderer.getPixelRatio()),o=i.camera.getWorldDirection(new O),s=new e(o.x/o.y,o.z/o.y),c=o.clone().negate(),l=i.keep(new d(2,2)),u=[],f=[],p=[],m=dy(i.dice).map(({ring:n,members:r})=>{let o=n.radius,s=Math.min(ey*n.radius,ty),c=Math.random()*ny,d=[0,1,2,3].map(e=>c+(e+Math.random()*.6)*ny/4),m=i.keep(new P({uniforms:{uNoise:{value:i.getNoise()},uTime:{value:0},uRadius:{value:n.radius},uReach:{value:i.onDark?pv:mv},uOpen:{value:0},uSpin:{value:0},uBurn:{value:0},uFlash:{value:0},uSnap:{value:0},uSeed:{value:Math.random()},uPixel:{value:a},uAround:{value:2**Math.round(Math.log2(31*n.radius))},uDark:{value:+!!i.onDark},uMiddle:{value:new e},uPoint:{value:new e(0,s)},uJets:{value:new L(...d)}},vertexShader:my,fragmentShader:hy,transparent:!0,depthWrite:!1})),h=i.add(new t(l,m));h.rotation.x=-Math.PI/2,h.position.set(n.x,.03,n.z),h.renderOrder=1;let g=(e,t,r)=>{let a=d[Math.floor(Math.random()*d.length)]-Math.random()**2*.6+(Math.random()-.5)*.2,o=(Math.random()<.65?a:Math.random()*ny)+sy(e),c=n.radius*oy(e),l=n.z+s*cy(e),m=n.radius*(oy(e+.01)-oy(e-.01))/.02,h=!r&&Math.random()<(i.onDark?.06:.025),g=(h?6+Math.random()*4:r?1+Math.random()*3.5:1.5+Math.random()**2*7)*t,_=Math.random()**2*(r?1.5:3)*t+Math.min(Math.max(m,0),8)*(.1+Math.random()*.35),v=Math.min((h?.4+Math.random()*.25:r?.07+Math.random()*.13:.14+Math.random()*.3)*(i.onDark?1:.65),iv-e-.02);u.push(n.x+Math.cos(o)*c,l+Math.sin(o)*c,e,v),f.push(-Math.sin(o)*g+Math.cos(o)*_,Math.cos(o)*g+Math.sin(o)*_,(h?2.5+Math.random():4+Math.random()*6)*(i.onDark?1:1.6),r?.009+Math.random()*.006:Math.random()<.08?.034:.013+Math.random()*.012),p.push((r?.7:.9)+Math.random()*.6,Math.random()*ny,(Math.random()-.3)*1.2*Math.hypot(g,_),0)};for(let e=0;e<90*o;++e)g(Math.random()**1.6*av*.8,1,e%3==0);for(let e=0;e<520*o;++e)g(av*.5+Math.random()*(sv-av*.5),1,e%5<3);for(let e=0;e<200*o;++e)g(sv+(.15+.75*Math.random()**.6)*.21999999999999997,1.3,e%3==0);for(let e=0;e<36*o;++e){let e=.22+Math.random()*.25,t=av*.6+Math.random()*(sv-e-av*.6);u.push(n.x,n.z,t,e),f.push(n.radius*(.8+Math.random()*.17),Math.random()*ny,7+Math.random()*6,.012+Math.random()*.014),p.push(.8+Math.random()*.5,Math.random()*ny,s,1.5+Math.random()*3)}return{ring:n,members:r,lean:s,jets:d,mesh:h,uniforms:m.uniforms}}),h=i.keep(new r);h.setAttribute(`position`,new A([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),h.setIndex([0,1,2,0,2,3]),h.setAttribute(`aBorn`,new v(new Float32Array(u),4)),h.setAttribute(`aFlung`,new v(new Float32Array(f),4)),h.setAttribute(`aKind`,new v(new Float32Array(p),4)),h.instanceCount=u.length/4;let g=i.keep(new P({uniforms:{uTime:{value:0},uPixel:{value:a},uSlant:{value:s},uDark:{value:+!!i.onDark}},vertexShader:gy,fragmentShader:_y,side:2,transparent:!0,depthWrite:!1})),_=i.add(new t(h,g));_.frustumCulled=!1,_.renderOrder=4;let y=m.flatMap(e=>e.members.map(({die:n})=>{let r=n.mesh.position.clone(),a=Math.hypot(r.x-e.ring.x,r.z-e.ring.z),o=Math.random()*ny,s=a>.1?new O(e.ring.x-r.x,0,e.ring.z-r.z).normalize():new O(Math.cos(o),0,Math.sin(o)),l=new O().crossVectors(ry,s).add(new O(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(.7)).normalize();n.mesh.renderOrder=2;let u=n.style.surface||n.material,d=n.style.surface?.seeThrough??!1,f=u.clearcoat>.3?u.clearcoatRoughness:u.roughness,p=i.keep(new P({uniforms:{map:{value:n.material.map},uEye:{value:c},uCentre:{value:new O},uSize:{value:1},uRadius:{value:0},uSpin:{value:0},uBurn:{value:0},uLost:{value:0},uDeep:{value:0},uShown:{value:1},uSurface:{value:new L(u.metalness>.5?.6:n.style.gem?.9:d?.5:1,u.metalness>.5?.8:n.style.gem?.25:.04+.05*u.clearcoat,.02+.5*f,u.metalness)},uTint:{value:n.style.gem?n.face.clone().lerp(iy,.1):iy},uJets:{value:e.uniforms.uJets.value}},vertexShader:e2,fragmentShader:t2,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),m=i.add(new t(n.geometry,p),n.mesh);return m.renderOrder=3,{die:n,gate:e,from:r,turned:n.mesh.quaternion.clone(),axis:l,tumble:5+Math.random()*5,falls:ov+.05*(a/e.ring.radius)+Math.random()*.03,light:m,uniforms:p.uniforms}})),b=new n;return{duration:iv,update:e=>{let t=e*iv,n=oy(t),r=sy(t),a=cy(t),o=t>=cv?0:Z(t,0,.03)*(1+1.2*Math.exp(-t/.07)+.8*Z(t,sv,cv)**2),c=Z(t,0,.02)*(1-Z(t,0,.16))**2,l=Z(t,.705,cv)*(1-Z(t,cv,.78))**2;m.forEach(e=>{e.uniforms.uTime.value=t,e.uniforms.uOpen.value=n,e.uniforms.uSpin.value=r,e.uniforms.uBurn.value=o,e.uniforms.uFlash.value=c,e.uniforms.uSnap.value=l,e.uniforms.uMiddle.value.set(0,e.lean*a),e.mesh.visible=t<.78}),g.uniforms.uTime.value=t,y.forEach(e=>{let{die:i,gate:a}=e,c=Math.max(t-e.falls,0),l=Math.min(.5*gv*c*c,_v),u=hv/(hv+l),d=e.from.x-a.ring.x,f=e.from.z-a.ring.z,p=e.from.y-l;i.mesh.scale.setScalar(i.scale*u),i.mesh.position.set(a.ring.x+d*u+(p-e.from.y*u)*s.x,p,a.ring.z+f*u+a.lean*(1-u)+(p-e.from.y*u)*s.y),i.mesh.quaternion.copy(e.turned).premultiply(b.setFromAxisAngle(e.axis,e.tumble*(c-.12*(1-Math.exp(-c/.12))))),e.uniforms.uCentre.value.set(d,p,f),e.uniforms.uSize.value=u,e.uniforms.uRadius.value=a.ring.radius*n,e.uniforms.uSpin.value=r,e.uniforms.uBurn.value=o,e.uniforms.uLost.value=ay(Z(l,.3,2.2)),e.uniforms.uDeep.value=Z(l,1,3.5),e.uniforms.uShown.value=1-ay(Z(l,3,6.5)),i.mesh.visible=l<6.5}),i.setShadow(1-Z(t,0,.05))}}},r2=.9,i2=.01,a2=1.08,o2=44,s2=22,c2=2.5,l2=5,u2=1.5,d2=.4,f2=.25,p2=`
	uniform sampler2D uNoise;

	// The noise, smoothed so that no grid shows in it
	vec4 grain(vec2 p) {
		vec2 cell = floor(p);
		vec2 f = fract(p);
		f = f * f * (3.0 - (2.0 * f));
		return textureLod(uNoise, (cell + f + 0.5) / 256.0, 0.0);
	}
`,m2=`
	uniform float uTime;
	uniform vec4 uRect;

	// Where the die was, and how big its puff is
	attribute vec4 aHeart;
	// Which way from there it goes, how far it gets, when it starts, and how soon the air stops it
	attribute vec4 aPlace;
	// Its size, whether it's a billow (0) or a thin veil of smoke (1), how far it turns, and how much smoke is in it
	attribute vec4 aShape;
	attribute vec4 aSeed;

	varying vec2 vLocal;
	varying vec4 vBillow;
	varying vec4 vSeed;
	varying vec4 vRoll;
	varying vec3 vPuff;

	void main() {
		float all = max(uTime, 0.0);
		float time = max(uTime - aPlace.z, 0.0);
		// The first billows are thrown out by the burst; the rest well up through the middle after them
		float first = step(aPlace.z, 0.0005);
		// It's thrown outward and the air stops it hard; after that it only swells and creeps
		float burst = 1.0 - exp(-time / aPlace.w);
		float creep = 1.0 - exp(-time / 0.6);
		float along = (mix(burst, 0.32 + (0.68 * burst), first) * 0.72) + (0.42 * creep);
		// Each billow wanders a little as it goes
		float angle = aPlace.x + ((aSeed.z - 0.5) * 1.4 * creep);
		vec3 way = vec3(cos(angle), 0.0, sin(angle));
		vec3 middle = aHeart.xyz + (way * aHeart.w * aPlace.y * along);
		float swell = 0.5 + (0.32 * burst) + (0.5 * creep);
		float size = aShape.x * aHeart.w * swell;

		// It comes up quickly, and it's torn away at the end of its life: some billows last longer than others
		float come = mix(smoothstep(0.0, 0.07, uTime - aPlace.z), 1.0, first);
		float life = mix(0.6, 1.15, aSeed.w) * mix(1.0, 0.62, aShape.y);
		float spent = smoothstep(0.3 * life, life, time);

		vLocal = position.xy;
		// Each billow turns as it goes, quickly at first, and its lumps roll outward over it
		float turn = (aSeed.x * 6.283) + (aShape.z * (1.0 - exp(-time / 0.3)));
		vec2 outward = normalize((viewMatrix * vec4(way, 0.0)).xy);
		float c = cos(turn);
		float s = sin(turn);
		vRoll = vec4(c, s, mat2(c, -s, s, c) * outward * ((0.5 * (1.0 - exp(-time / 0.22))) + (0.35 * time)));

		// The whole puff grows as its billows do
		float puff = aHeart.w * (0.5 + (0.42 * (1.0 - exp(-all / 0.07))) + (0.4 * (1.0 - exp(-all / 0.6))));

		vec4 heart = viewMatrix * vec4(aHeart.xyz, 1.0);
		vec4 view = viewMatrix * vec4(middle, 1.0);
		// Nothing shows before it starts
		view.xy += position.xy * size * step(0.0, uTime) * step(0.001, come * (1.0 - spent));
		// Where this is in the whole puff
		vPuff = vec3((view.xy - heart.xy) / puff, puff);
		gl_Position = projectionMatrix * view;
		gl_Position.xy = (gl_Position.xy - uRect.xy) * uRect.zw;

		// The same smoke in a bigger billow is thinner, and it drifts away into the air
		float amount = aShape.w * come * (1.0 - spent) * exp(-pow(all / 0.78, 2.0)) / (swell * swell * 1.4);
		vBillow = vec4(size, aShape.y, clamp(max(all / 0.85, spent), 0.0, 1.0), amount);
		vSeed = aSeed;
	}
`,h2=`
	${p2}

	varying vec2 vLocal;
	varying vec4 vBillow;
	varying vec4 vSeed;
	varying vec4 vRoll;
	varying vec3 vPuff;

	// The highest of four lumpy surfaces: rounded lumps, with creases where one gives way to the next
	float lumps(vec4 noise) {
		return clamp((max(max(noise.r, noise.g), max(noise.b, noise.a)) - 0.45) / 0.45, 0.0, 1.0);
	}

	void main() {
		if (dot(vLocal, vLocal) >= 1.0) {
			discard;
		}

		float age = vBillow.z;
		float veil = vBillow.y;
		vec2 at = mat2(vRoll.x, -vRoll.y, vRoll.y, vRoll.x) * vLocal;
		vec4 low = grain((at * 0.8) + (vSeed.xy * 256.0));
		vec2 q = at + ((low.rg - 0.5) * 0.5);
		// Billows on billows on billows, which roll outward: the small ones faster than the big ones they ride on
		vec2 r = q - vRoll.zw;
		vec4 big = grain((r * 2.3) + (vSeed.zw * 256.0));
		vec4 mid = grain(((r - (vRoll.zw * 0.4) + ((big.ba - 0.5) * 0.12)) * 5.3) + (vSeed.yx * 256.0));
		vec4 small = grain(((r - (vRoll.zw * 0.7)) * 11.0) + (vSeed.wz * 256.0));
		float detail = (0.52 * lumps(big)) + (0.36 * lumps(mid)) + (0.12 * lumps(small));

		// Its edge is eaten away, further and further as it ages
		float worn = mix(0.42, 1.25, pow(age, 1.5)) + (0.3 * veil);
		float inside = 1.0 - (dot(q, q) * 1.3) - (worn * (1.0 - detail));
		if (inside <= 0.0) {
			discard;
		}

		// Its edge is a front in some places and a haze in others, and all haze once it's old
		float soft = mix(mix(0.16, 0.5, low.b), 0.9, max(age, veil));
		float thick = vBillow.w * pow(smoothstep(0.0, soft, inside), 1.0 + (1.5 * age)) * (0.55 + (0.9 * detail));
		// The whole puff is a mound, and each billow is a swelling on it, with lumps of its own.
		// All the billows of a puff agree about the mound, so where two of them meet there's a crease and not a cliff
		float mound = vPuff.z * 0.5 * max(1.0 - (0.75 * dot(vPuff.xy, vPuff.xy)), 0.0);
		float height = mound + (vBillow.x * pow(inside, 0.75) * (0.4 + (0.6 * detail)) * (1.0 - (0.7 * veil)));

		// What's kept: the height of the top of the smoke, and how much of it there is
		gl_FragColor = vec4(height * ${d2.toFixed(3)}, 0.0, 0.0, thick * ${f2.toFixed(3)});
	}
`,g2=`
	uniform vec4 uRect;

	varying vec2 vUv;

	void main() {
		vUv = uv;
		gl_Position = vec4(uRect.xy + (position.xy * uRect.zw), 0.0, 1.0);
	}
`,_2=`
	${p2}

	uniform sampler2D uField;
	uniform vec2 uTexel;
	uniform vec2 uSpan;
	uniform float uUnit;
	uniform vec3 uLight;
	uniform vec3 uLit;
	uniform vec3 uShade;
	uniform vec4 uShadow;
	uniform vec2 uShadowShift;
	uniform float uFade;
	uniform vec4 uTear;
	uniform vec4 uDice[${l2}];
	uniform vec3 uFlash;
	uniform vec3 uFlashColor;
	uniform float uAge;
	uniform vec3 uTint[${l2}];
	uniform float uStain;

	varying vec2 vUv;

	// A blur that's so many pixels of the page wide is found this much further down the picture's smaller copies
	uniform float uFine;

	float thickAt(vec2 uv, float blur) {
		return textureLod(uField, uv, blur + uFine).a / ${f2.toFixed(3)};
	}

	// The shape of the smoke that the light falls on. Where there's hardly any smoke, it has no top to speak of
	float reliefAt(vec2 uv, float blur) {
		vec4 field = textureLod(uField, uv, blur + uFine);
		return (field.r / ${d2.toFixed(3)}) * (1.0 - exp(-2.0 * field.a / ${f2.toFixed(3)}));
	}

	vec2 slopeAt(vec2 uv, float blur) {
		vec2 reach = uTexel * exp2(blur + uFine);
		return vec2(
			reliefAt(uv + vec2(reach.x, 0.0), blur) - reliefAt(uv - vec2(reach.x, 0.0), blur),
			reliefAt(uv + vec2(0.0, reach.y), blur) - reliefAt(uv - vec2(0.0, reach.y), blur)
		) * uTexel.x / (2.0 * reach.x * uUnit);
	}

	void main() {
		vec2 at = vUv * uSpan;

		// The pop: a burst of light where each die was
		float glow = 0.0;
		float wash = 0.0;
		if (uFlash.y > 0.003) {
			for (int n = 0; n < ${l2}; ++n) {
				vec2 away = (at - uDice[n].xy) / (uDice[n].z * uFlash.x);
				float far = dot(away, away);
				float near = max(1.0 - far, 0.0);
				glow += uDice[n].w * near * near * (1.0 + (2.0 * near));
				// It lights the smoke round it from inside, less and less the further out
				wash += uDice[n].w * exp(-0.9 * far);
			}
			glow = min(glow * uFlash.y, 1.0);
			wash = min(wash * uFlash.y, 1.0);
		}

		// The air pulls the smoke about: a few slow eddies of different sizes, which carry it further the longer they have
		vec4 wide = grain((at * 0.42) + uTear.zw);
		vec4 close = grain((at * 1.25) + 61.0 - (uTear.zw * 1.6));
		vec2 uv = vUv + ((((wide.rg - 0.5) * uTear.x) + ((close.rg - 0.5) * uTear.y)) / uSpan);

		// As it thins it loses its edges
		float thick = thickAt(uv, max((uTear.x * 4.5) - 0.9, 0.0) - uFine);

		// Its shadow on the page is soft, and lies just beyond it, away from the sun
		float above = 0.5 * (thickAt(uv + uShadowShift, 2.5) + thickAt(uv + (uShadowShift * 1.6), 3.5));

		if (thick + above + glow <= 0.0005) {
			discard;
		}

		// Which way the top of the smoke faces: every lump of it, and the billow that lump is on
		// (once the smoke is thin and torn, only its broad shape is lit: every shred of it would show as a streak)
		float crisp = 1.0 - smoothstep(0.2, 0.55, uAge);
		crisp *= smoothstep(0.25, 1.2, thick);
		vec2 slope = (0.55 * crisp * slopeAt(uv, 0.5)) + (1.1 * mix(0.35, 1.0, crisp) * slopeAt(uv, 2.0)) + (1.2 * slopeAt(uv, 3.7));
		vec3 normal = normalize(vec3(-slope, 1.0));
		// Smoke is lit softly, well round onto its far side
		float facing = clamp((dot(normal, uLight) + 0.45) / 1.45, 0.0, 1.0);

		// And it shades itself: the more smoke there is between here and the sun, the less light gets here
		vec2 sunward = normalize(uLight.xy) * uTexel / uUnit;
		float between = (0.3 * thickAt(uv + (sunward * 0.07), 1.0)) + (0.3 * thickAt(uv + (sunward * 0.18), 2.0)) + (0.25 * thickAt(uv + (sunward * 0.36), 3.0)) + (0.15 * thickAt(uv + (sunward * 0.6), 4.0));
		float reached = exp(-0.8 * between);

		// Thin smoke has no sides to light: the light goes through it
		float body = 1.0 - exp(-1.2 * thick);
		// The dips between billows are darker
		float dip = clamp((reliefAt(uv, 3.0) - reliefAt(uv, 0.5)) * 6.0, 0.0, 1.0);
		float tone = mix(0.7, (0.12 + (0.88 * facing)) * (0.3 + (0.7 * reached)) * (1.0 - (0.35 * dip)) * 1.3, body);

		float alpha = (1.0 - exp(-thick)) * uFade;
		vec3 color = mix(uShade, uLit, clamp(tone, 0.0, 1.0));

		// For a moment the smoke has something of the die's colour in it
		if (uStain > 0.003) {
			vec4 stain = vec4(0.0);
			for (int n = 0; n < ${l2}; ++n) {
				vec2 away = (at - uDice[n].xy) / (uDice[n].z * 3.0);
				float near = max(1.0 - dot(away, away), 0.0);
				stain += vec4(uTint[n], 1.0) * uDice[n].w * near * near;
			}
			color *= mix(vec3(1.0), stain.rgb / max(stain.a, 0.0001), min(stain.a * 4.0, 1.0) * uStain);
		}
		// The light is white at its heart and warmer at its edge. The smoke bursts out over it, lit from inside
		vec3 flash = mix(uFlashColor, vec3(1.0), glow * glow);
		color = mix(color, flash, 0.85 * wash);
		float halo = glow * uFlash.z;
		float lit = alpha + (halo * (1.0 - alpha));
		color = ((color * alpha) + (flash * halo * (1.0 - alpha))) / max(lit, 0.0001);
		alpha = lit;

		// Its shadow on the page, which it hides where it's over it
		float shadow = uShadow.a * (1.0 - exp(-0.5 * above));
		float total = alpha + (shadow * (1.0 - alpha));
		color = ((color * alpha) + (uShadow.rgb * shadow * (1.0 - alpha))) / max(total, 0.0001);

		// A little grain, so that its soft edges don't show as bands
		total += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;

		gl_FragColor = vec4(color, clamp(total, 0.0, 1.0));
		#include <colorspace_fragment>
	}
`,e4=n=>{let{renderer:i,camera:o}=n,s=n.dice.map(e=>{e.mesh.updateMatrixWorld();let t=e.geometry.getAttribute(`position`),n=new O,r=0;for(let i=0;i<t.count;++i)n.fromBufferAttribute(t,i).applyMatrix4(e.mesh.matrixWorld),r=Math.max(r,Math.hypot(n.x-e.mesh.position.x,n.z-e.mesh.position.z));return{die:e,middle:e.mesh.position.clone(),reach:r}}),c=i.getSize(new e),l=new e(c2*n.pixelsPerUnit*2/c.x,c2*n.pixelsPerUnit*2/c.y),f=new e(1,1),p=new e(-1,-1),m=s.map(e=>e.middle.clone().project(o));m.forEach(e=>{f.set(Math.min(f.x,e.x-l.x),Math.min(f.y,e.y-l.y)),p.set(Math.max(p.x,e.x+l.x),Math.max(p.y,e.y+l.y))}),f.max(new e(-1,-1)),p.min(new e(1,1));let h=f.clone().add(p).multiplyScalar(.5),_=p.clone().sub(f).multiplyScalar(.5).max(new e(.001,.001)),b=new e(_.x*c.x,_.y*c.y),S=b.clone().divideScalar(n.pixelsPerUnit),C=Math.min(u2,2047/Math.max(b.x,b.y)),w=i.extensions.has(`EXT_color_buffer_float`)||i.extensions.has(`EXT_color_buffer_half_float`),T=n.keep(new re(Math.max(Math.ceil(b.x*C),4),Math.max(Math.ceil(b.y*C),4),{type:w?le:g,format:x,depthBuffer:!1,generateMipmaps:!0,minFilter:a,magFilter:y,wrapS:te,wrapT:te})),E=[],D=[],k=[],ee=[],j=(e,t)=>e+Math.random()*(t-e);s.forEach(e=>{let t=e.reach*a2,n=j(0,Math.PI*2),r=j(0,Math.PI*2),i=j(0,Math.PI*2);for(let a=0;a<o2;++a){let o=n+a*2.39996+j(-.9,.9),s=1+.22*Math.cos(o-r)+.14*Math.sin(3*o+i);if(E.push(e.middle.x,e.middle.y,e.middle.z,t),ee.push(Math.random(),Math.random(),Math.random(),a<4?1:Math.random()),a<s2){let e=a===0?0:Math.sqrt((a+j(.1,.9))/s2);D.push(o,s*e,0,j(.045,.085)),k.push(a%4==0?j(.5,.6):j(.28,.42),0,j(-1.8,1.8),j(1.3,2.4)*(a<3?1.7:1))}else a<34?(D.push(o,s*j(.3,.85),j(.03,.3),j(.1,.2)),k.push(j(.3,.46),0,j(-1.8,1.8),j(1.3,2.2))):(D.push(o,s*j(1,1.35),0,j(.06,.11)),k.push(j(.34,.5),1,j(-1.8,1.8),j(.7,1.3)))}});let M=n.keep(new r);M.setAttribute(`position`,new A([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),M.setIndex([0,1,2,0,2,3]),M.setAttribute(`aHeart`,new v(new Float32Array(E),4)),M.setAttribute(`aPlace`,new v(new Float32Array(D),4)),M.setAttribute(`aShape`,new v(new Float32Array(k),4)),M.setAttribute(`aSeed`,new v(new Float32Array(ee),4)),M.instanceCount=E.length/4;let N=n.keep(new P({uniforms:{uNoise:{value:n.getNoise()},uTime:{value:-1},uRect:{value:new L(h.x,h.y,1/_.x,1/_.y)}},vertexShader:m2,fragmentShader:h2,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendEquation:104,blendSrc:201,blendDst:201,blendEquationAlpha:100,blendSrcAlpha:201,blendDstAlpha:201})),ne=new t(M,N);ne.frustumCulled=!1;let ie=new u;ie.add(ne);let ae=n.sunDirection.clone().transformDirection(o.matrixWorldInverse),oe=new O(ae.x*1.8,ae.y*1.8,ae.z).normalize(),F=e=>{let t=Math.max(e.r,e.g,e.b,1e-4);return new O(e.r,e.g,e.b).multiplyScalar(.4/t).addScalar(.6)},I=n.keep(new P({uniforms:{uField:{value:T.texture},uRect:{value:new L(h.x,h.y,_.x,_.y)},uTexel:{value:new e(1/T.width,1/T.height)},uSpan:{value:S},uUnit:{value:1/(n.pixelsPerUnit*C)},uFine:{value:Math.log2(C)},uLight:{value:oe},uLit:{value:n.onDark?new O(.64,.64,.63):new O(.7,.71,.72)},uShade:{value:n.onDark?new O(.15,.16,.18):new O(.2,.21,.24)},uShadow:{value:n.onDark?new L(0,0,0,0):new L(.02,.03,.05,0)},uShadowShift:{value:new e},uFade:{value:1},uTear:{value:new L},uNoise:{value:n.getNoise()},uDice:{value:Array.from({length:l2},(e,t)=>t<s.length?new L((m[t].x-f.x)*c.x/(2*n.pixelsPerUnit),(m[t].y-f.y)*c.y/(2*n.pixelsPerUnit),s[t].reach,1):new L(0,0,1,0))},uFlash:{value:new O(1,0,n.onDark?.5:.35)},uFlashColor:{value:n.onDark?new O(1,.9,.66):new O(1,1,1)},uAge:{value:0},uTint:{value:Array.from({length:l2},(e,t)=>t<s.length?F(s[t].die.face):new O(1,1,1))},uStain:{value:0}},vertexShader:g2,fragmentShader:_2,transparent:!0,depthTest:!1,depthWrite:!1})),R=n.add(new t(n.keep(new d(2,2)),I));return R.frustumCulled=!1,R.renderOrder=10,{duration:r2,update:e=>{let t=e*r2;if(s.forEach(e=>e.die.mesh.visible=t<i2),n.setShadow(+(t<i2)),R.visible=e<1,!R.visible)return;let r=e>0;N.uniforms.uTime.value=r?t:-1,I.uniforms.uFade.value=1-Z(e,.8,1),I.uniforms.uTear.value.set(t,.4*t,.3*t,.2*t),I.uniforms.uFlash.value.setX(1+t*10).setY(r?1.8*Math.exp(-t/.022):0),I.uniforms.uAge.value=t/r2,I.uniforms.uStain.value=r?Math.exp(-t/.12):0,I.uniforms.uShadow.value.w=(n.onDark?.24:.2)*(1-Z(t,.25,.6)),I.uniforms.uShadowShift.value.set(ae.x,ae.y).multiplyScalar((.2+.2*t)/ae.z).divide(S);let a=i.getRenderTarget();i.setRenderTarget(T),i.render(ie,o),i.setRenderTarget(a)}}},$=256,t4=`"PT Sans", "Trebuchet MS", system-ui, sans-serif`,n4=new O(0,0,.2),r4=i.degToRad(6),i4=new O(0,Math.cos(r4),Math.sin(r4)),a4=20,o4=62,s4=1.3,c4=.05,l4=new O(0,1,0),u4=()=>new O(Math.random()-.5,Math.random()-.5,Math.random()-.5),d4=e=>{let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=e.getAttribute(`uv`),i=e.getAttribute(`piece`),a=new Map;for(let e=0;e<t.count;e+=3){let t=i?i.getX(e).toString():[n.getX(e),n.getY(e),n.getZ(e)].map(e=>e.toFixed(2)).join(` `);a.set(t,[...a.get(t)||[],e,e+1,e+2])}return[...a.values()].map(i=>{let a=new O;i.forEach(e=>a.add(new O().fromBufferAttribute(t,e))),a.divideScalar(i.length);let o=new F;return o.setAttribute(`position`,new A(i.flatMap(e=>[t.getX(e)-a.x,t.getY(e)-a.y,t.getZ(e)-a.z]),3)),o.setAttribute(`normal`,new A(i.flatMap(e=>[n.getX(e),n.getY(e),n.getZ(e)]),3)),o.setAttribute(`uv`,new A(i.flatMap(e=>[r.getX(e),r.getY(e)]),2)),Object.entries(e.attributes).forEach(([e,t])=>{o.hasAttribute(e)||o.setAttribute(e,new A(i.flatMap(e=>Array.from({length:t.itemSize},(n,r)=>t.getComponent(e,r))),t.itemSize))}),{geometry:o,centre:a,normal:new O().fromBufferAttribute(n,i[0])}})},f4={roughness:.25,metalness:.9},p4=`rgb(250, 250, 251)`,m4=`rgb(30, 32, 36)`,h4=e=>{let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}},g4=(e,t,n,r)=>{let i=h4(1977),a=Math.round(t*n/115);for(let o=0;o<a;++o){let a=i()*t,o=i()*n,s=4.5+i()*4.5,c=i()*Math.PI;e.fillStyle=r([i(),i(),i()]),e.beginPath();for(let t=0;t<6;++t){let n=c+t*Math.PI/3;e.lineTo(a+Math.cos(n)*s,o+Math.sin(n)*s)}e.fill()}},_4=(e,t,n,r,i)=>{let a=h4(1977),o=Math.round(t*n/3200);for(let i=0;i<o;++i){let i=[a(),a(),a()],o=a()*t,s=a()*n,c=$*(.14+a()*.3),l=e.createRadialGradient(0,0,0,0,0,c);l.addColorStop(0,r(i,1)),l.addColorStop(.5,r(i,.6)),l.addColorStop(1,r(i,0)),e.save(),e.translate(o,s),e.rotate(a()*Math.PI),e.scale(1,.3+a()*.4),e.fillStyle=l,e.fillRect(-c,-c,c*2,c*2),e.restore()}let s=Math.round(t*n/14);for(let r=0;r<s;++r)e.fillStyle=i([a(),a(),a()]),e.globalAlpha=.15+a()*.3,e.fillRect(a()*t,a()*n,1+a(),1+a());e.globalAlpha=1},e3=(e,t)=>{let n=document.createElement(`canvas`);n.width=e/4,n.height=t/4;let r=n.getContext(`2d`),i=r.createImageData(n.width,n.height);for(let e=0;e<n.height;++e)for(let t=0;t<n.width;++t){let r=4/$*t,a=4/$*e,o=r+.35*Math.sin(a*4.1+1.3)+.16*Math.sin(r*7.3+a*5.2),s=a+.35*Math.sin(r*3.7+.4)+.16*Math.sin(a*8.1-r*4.4),c=.5+.3*Math.sin(o*4.6+s*2.2)+.2*Math.sin(s*6.4-o*3.1+2);i.data.set([c*255,c*255,c*255,255],(e*n.width+t)*4)}return r.putImageData(i,0,0),n},t3=(e,t,n,r)=>{if(r.type===`flakes`){g4(e,t,n,([e])=>r.colors[Math.floor(e*r.colors.length)]);return}let i=h4(1977);if(r.type===`nap`){let i=(e,t)=>pt(e).getStyle().replace(`rgb(`,`rgba(`).replace(`)`,`, ${t})`);_4(e,t,n,([e],t)=>i(r.colors[Math.floor(e*r.colors.length)],t*.7),([e])=>r.colors[Math.floor(e*r.colors.length)])}else if(r.type===`flecks`){let a=Math.round(t*n/300);for(let o=0;o<a;++o)e.fillStyle=r.colors[Math.floor(i()*r.colors.length)],e.globalAlpha=.35+i()*.5,e.beginPath(),e.ellipse(i()*t,i()*n,1.5+i()*5,1.5+i()*3.5,i()*Math.PI,0,Math.PI*2),e.fill()}else{let a=Math.round((t+n)/24);for(let o=0;o<a;++o){e.strokeStyle=r.colors[Math.floor(i()*r.colors.length)],e.lineWidth=2+9*i()**2,e.globalAlpha=.5+i()*.5;let a=i()*t,o=i()*n,s=i()*Math.PI*2;e.beginPath(),e.moveTo(a,o);for(let t=0;t<14;++t)s+=(i()-.5)*.9,a+=Math.cos(s)*26,o+=Math.sin(s)*26,e.lineTo(a,o);e.stroke()}}e.globalAlpha=1},n3=8,r3=(e,t,n)=>{let{cols:r,rows:i}=e.atlas,a=document.createElement(`canvas`);a.width=r*$,a.height=i*$;let o=a.getContext(`2d`);if(!o)throw Error(`Could not draw dice texture`);return o.fillStyle=t.face,o.fillRect(0,0,a.width,a.height),n?n(o,a.width,a.height):t.pattern&&t3(o,a.width,a.height,t.pattern),e.faces.forEach(n=>{let{col:r,row:i}=n.cell,a=([e,t])=>[(r+e)*$,(i+1-t)*$],s=n.shape===`triangle`?X.triangleOutline:X.squareOutline;o.beginPath(),s.forEach((e,t)=>{let[n,r]=a(e);t===0?o.moveTo(n,r):o.lineTo(n,r)}),o.closePath(),o.lineJoin=`round`,o.lineWidth=$*.05,o.strokeStyle=t.rim,o.stroke();let c=n.value.toString(),l=$*(n.shape===`triangle`?c.length>1?.33:.42:.56),u=e.underline69&&(n.value===6||n.value===9),[d,f]=a(X.getLabelCentre(n.shape));o.fillStyle=t.ink,o.font=`700 ${l}px ${t4}`,o.textAlign=`center`,o.textBaseline=`alphabetic`;let p=o.measureText(c),m=f+(p.actualBoundingBoxAscent-p.actualBoundingBoxDescent)/2;if(u&&(m-=l*.06),t.halo&&(o.lineWidth=$*.07,o.strokeStyle=t.halo,o.strokeText(c,d,m)),o.fillText(c,d,m),u){let e=p.width*.9;o.fillRect(d-e/2,m+l*.1,e,l*.08)}}),a},i3=.84,a3=class{container;renderer;scene;camera;floor;sun;resizeObserver;geometries=new Map;cuts=new Map;materials=new Map;warmed=new Set;environment=null;raycaster=new c;simulation=null;dice=[];animate=!0;area=null;thrownFrom=!1;startTime=0;frameID=0;calmFrameID=0;glitter=new t0;lastSparkle=0;lastFrame=0;settled=!1;accent;pointer=null;hovered=-1;flourishing=null;flourishFrameID=0;glowLevel=0;rings=[];ringGeometry=null;leaving=null;leaveFrameID=0;shards=new Map;softDot=null;noise=null;shadow=.32;look=`plastic`;colors=``;spentLights=[];effects;sound=new o0;hasEffects=!1;hasSound=!1;onDark=!1;onSettled=null;onReroll=null;onLand=null;constructor(e){this.container=e,this.renderer=new oe({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,e.appendChild(this.renderer.domElement),this.scene=new u,this.camera=new o(-1,1,1,-1,1,40),this.scene.add(new E(0xffffff,9474208,1.8));let n=new ae(0xffffff,2.4);n.position.set(-3,9,4),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),n.shadow.camera.near=1,n.shadow.camera.far=80,n.shadow.radius=4,n.shadow.bias=-5e-4,this.scene.add(n),this.scene.add(n.target),this.sun=n,this.floor=new t(new d(400,400),new l({opacity:.32,depthWrite:!1})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.effects=new ar(this.scene,o4*this.renderer.getPixelRatio()),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e),this.resize(),this.accent=getComputedStyle(e).getPropertyValue(`--fs-accent`).trim()||`rgb(22, 119, 255)`,window.addEventListener(`pointermove`,this.onPointerMove),window.addEventListener(`click`,this.onClick,!0)}roll=(e,n,r)=>{cancelAnimationFrame(this.frameID),this.endCalm(),this.endLeave(),this.endFlourish(),this.removeDice();let i=`${r.color} ${r.markings||``}`;i!==this.colors&&(this.disposeMaterials(),this.colors=i),this.hovered!==-1&&(document.body.style.cursor=``),this.hovered=-1,this.stopEffects(),this.simulation=null,this.settled=!1,this.resize(),this.area=r.area||null;let a=r.from?this.toTable(this.toView(r.from.x,r.from.y),s4):null;this.thrownFrom=a!==null;let o=X.simulate(e,this.getTrayBounds(),Math.random,a?{x:a.x,z:a.z}:void 0);this.simulation=o;let s=document.documentElement.getAttribute(`data-theme`)===`dark`;this.onDark=s;let c=r.look||`plastic`;this.look=c,this.shadow=c===`glass`?.2:c===`gem`?.27:c===`liquid`?.25:.32,this.floor.material.opacity=this.shadow;let l=_t(c,r.color,s,r.markings);this.dice=o.tracks.map(e=>{let n=l.core?new sn:void 0,r=n?new Map:void 0,i=new t(this.getGeometry(e.definition,l),this.getDieMaterial({track:e,liquid:n,own:r},l));i.castShadow=!0,this.scene.add(i);let a=l.gem?new m1(i,this.getCut(e.definition),l.gem,this.getSunDirection(),s):void 0;return a&&this.scene.add(a),{track:e,mesh:i,style:l,plain:l,light:a,liquid:n,own:r}}),r.ready&&this.makeReady(r.ready),this.animate=n,this.hasEffects=!!r.effects,this.hasSound=!!r.sound,this.play()};picture=(e,r,i,a,o)=>{this.onDark=a,this.look=e;let s=X.getDefinition(me.D10),c=_t(e,r,a,i),l=fe.max(s.faces,e=>e.value),u=new n().setFromUnitVectors(l.normal,l4),d=l.up.clone().applyQuaternion(u);u.premultiply(new n().setFromAxisAngle(l4,Math.PI-Math.atan2(d.x,d.z))),this.renderer.setSize(o,o,!1),this.setView(i3,i3,new O(0,s.inradius,0)),this.floor.visible=!1;let f=this.getMaterial(s,c),p=null;if(f instanceof pn){let e=new sn;e.flow.value=12,e.rest(u),(p=f.clone()).setLiquid(e),f=p}let m=new t(this.getGeometry(s,c),f);m.position.set(0,s.inradius,0),m.quaternion.copy(u),this.scene.add(m);try{return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL(`image/png`)}finally{this.scene.remove(m),p?.dispose(),this.disposeMaterials()}};makeReady=e=>{let n=new se;if(this.dice.forEach(r=>{e.forEach(e=>{let i=en(r.plain,e),a=this.getMaterialKey(r.track.definition,i);if(this.warmed.has(a))return;this.warmed.add(a);let o=this.getMaterial(r.track.definition,i);[o.map,o.emissiveMap,o.roughnessMap,o.metalnessMap,o.normalMap,o.iridescenceMap,o.iridescenceThicknessMap,o.sheenColorMap].forEach(e=>{e&&this.renderer.initTexture(e)}),n.add(new t(r.mesh.geometry,o))})}),n.children.length>0)try{this.renderer.compile(n,this.camera,this.scene)}catch(e){console.error(e)}};reroll=e=>{let t=this.simulation;if(!t||!this.canReroll()||e<0||e>=t.tracks.length)return!1;let n=pe.die(t.tracks[e].definition.sides),r;try{r=X.reroll(t,e,n,this.getTrayBounds())}catch(e){return console.error(e),!1}return this.endFlourish(),this.simulation=r,this.dice.forEach((e,t)=>e.track=r.tracks[t]),this.setHovered(-1),document.body.style.cursor=``,this.onReroll?.(),this.play(),!0};clear=()=>{cancelAnimationFrame(this.frameID),this.endCalm(),this.frameID=0,this.stopEffects(),this.endLeave(),this.endFlourish(),this.removeDice(),this.simulation=null,this.settled=!1,this.hovered!==-1&&(document.body.style.cursor=``),this.hovered=-1,this.render()};isRolling=()=>this.simulation!==null&&!this.settled;leave=(e,t)=>{if(t===`off`||!this.settled||this.dice.length===0){this.clear();return}this.endLeave(),this.setHovered(-1),document.body.style.cursor=``;let n=this.flourishing===`high`,r=this.dice.map(e=>{let t=e.mesh.material.clone();return t.transparent=!0,n&&this.setGlowOf(t,e.style,0),e.mesh.material=t,{mesh:e.mesh,material:t,definition:e.track.definition,geometry:e.mesh.geometry,scale:e.mesh.scale.x,face:pt(e.style.face),ink:pt(e.style.ink),look:this.look,style:e.style}}),i=this.dice.flatMap(e=>e.light?[e.light]:[]);cancelAnimationFrame(this.frameID),this.endCalm(),this.frameID=0,this.dice=[],this.endFlourish(),this.simulation=null,this.settled=!1,this.hovered!==-1&&(document.body.style.cursor=``),this.hovered=-1;let a=[...r.map(e=>e.mesh),...i],o=[...r.map(e=>e.material),...i.map(e=>({dispose:()=>this.spentLights.push(e)}))];this.leaving={remove:()=>{a.forEach(e=>e.removeFromParent()),o.forEach(e=>e.dispose()),this.floor.material.opacity=this.shadow}};let s=this.startExit(t===`full`?e:`fade`,r,i,a,o),c=null,l=0,u=(e,t=!1)=>{!t&&c===null&&(c=e,l=e);let n=c===null?0:Math.min(Math.max(e-c,0)/(s.duration*1e3),1),r=c===null?0:Math.min(Math.max(e-l,0)/1e3,.05);l=e,s.update(n,r),this.render(),n<1?this.leaveFrameID=requestAnimationFrame(u):(this.leaveFrameID=0,this.endLeave(),this.render())};u(performance.now(),!0)};startExit=(e,r,i,a,o)=>{let s=(e,t=this.scene)=>(t.add(e),t===this.scene&&a.push(e),e),c=e=>(o.push(e),e),l=!1,u=e=>i.forEach(t=>t.setStrength(e)),d=e=>r.forEach(t=>{t.material instanceof a1&&t.material.setBroken(e)}),f=e=>{this.floor.material.opacity=this.shadow*Math.min(Math.max(e,0),1),l||u(e)},p=this.toTable({x:-1,y:1},0),m=this.toTable({x:1,y:-1},0),h={dice:r,scene:this.scene,camera:this.camera,renderer:this.renderer,sunDirection:this.getSunDirection(),onDark:document.documentElement.getAttribute(`data-theme`)===`dark`,view:{minX:p.x,maxX:m.x,minZ:p.z,maxZ:m.z},pixelsPerUnit:o4,add:s,keep:c,setShadow:f,getSoftDot:this.getSoftDot,getNoise:this.getNoise,getEnvironment:this.getEnvironment},g=e=>{let t=this.shards.get(e.geometry);t||(t=d4(e.geometry),this.shards.set(e.geometry,t)),e.material.side=2,e.material instanceof pn&&e.material.setShown(0),e.material.shadowSide=2,l=!0;let n=s(new se);return n.position.copy(e.mesh.position),n.quaternion.copy(e.mesh.quaternion),n.scale.copy(e.mesh.scale),e.mesh.removeFromParent(),{group:n,shards:t,toLocal:e.mesh.quaternion.clone().invert()}};switch(e){case`fade`:return{duration:.3,update:e=>{r.forEach(t=>t.material.opacity=1-e),f(1-e)}};case`shrink`:return{duration:.45,update:(e,t)=>{r.forEach(n=>{n.mesh.scale.setScalar(n.scale*Math.max(1-pg(e),.001)*(1+.12*Math.sin(Math.PI*Z(e,0,.35)))),n.mesh.rotateOnWorldAxis(l4,t*(3+22*e))}),f(1-e)}};case`shatter`:{let e=new n,i=r.flatMap(e=>{let{group:n,shards:r,toLocal:i}=g(e),a=new O(0,-9,0).applyQuaternion(i);return r.map(r=>{let o=s(new t(r.geometry,e.material),n);o.position.copy(r.centre),o.castShadow=!0;let c=Math.random()*Math.PI*2,l=new O(Math.cos(c),0,Math.sin(c)).multiplyScalar(1.2+Math.random()*2.2).applyQuaternion(i);return{mesh:o,down:a,velocity:r.normal.clone().multiplyScalar(3.2+Math.random()*2.4).add(l),axis:u4().normalize(),spin:5+Math.random()*9}})});return{duration:.75,update:(t,n)=>{i.forEach(t=>{t.velocity.addScaledVector(t.down,n),t.mesh.position.addScaledVector(t.velocity,n),t.mesh.quaternion.premultiply(e.setFromAxisAngle(t.axis,t.spin*n))}),r.forEach(e=>e.material.opacity=Math.min(1,(1-t)/.55)),f((1-t)/.55),u(1-Z(t,0,.1)),d(Z(t,0,.12))}}}case`crack`:{let e=r.flatMap(e=>{let{group:n,shards:r,toLocal:i}=g(e),a=Math.random()*Math.PI*2,o=new O(Math.cos(a),0,Math.sin(a)),c=o.clone().applyQuaternion(i),l=new O().crossVectors(o,l4).applyQuaternion(i).normalize();return[1,-1].map(i=>{let a=s(new se,n);return r.filter(e=>e.centre.dot(c)>=0==(i===1)).forEach(n=>{let r=s(new t(n.geometry,e.material),a);r.position.copy(n.centre),r.castShadow=!0}),{half:a,away:c.clone().multiplyScalar(i),hinge:l,side:i,tip:.5+Math.random()*.5}})});return{duration:1,update:t=>{let n=fg(Z(t,.08,.5));e.forEach(e=>{e.half.position.copy(e.away).multiplyScalar(.05*Z(t,0,.08)+.55*n),e.half.quaternion.setFromAxisAngle(e.hinge,-e.side*e.tip*n)}),r.forEach(e=>e.material.opacity=1-Z(t,.6,1)),f(1-Z(t,.5,1)),u(1-Z(t,0,.1)),d(.01+.3*Z(t,.02,.1))}}}case`smoke`:return e4(h);case`melt`:return rv(h);case`teleport`:{let e=this.getSoftDot(),t=r.map(t=>{t.material.emissiveMap=null,t.material.emissive.set(`#bfe4ff`),t.material.needsUpdate=!0;let n=c(new w({map:e,color:`#dff2ff`,transparent:!0,opacity:0,depthWrite:!1})),r=s(new C(n));return r.position.copy(t.mesh.position).setY(2),{group:mg(h,t),die:t,flash:r,material:n}});return{duration:.55,update:e=>{let n=pg(Z(e,0,.55)),r=Z(e,.55,.75);t.forEach(t=>{t.group.scale.set(Math.max(1-.95*n,.02),1,(1+2.4*n)*Math.max(1-r,.001)),t.die.material.emissiveIntensity=2.5*n,t.die.material.opacity=1-r;let i=Z(e,.45,1);t.flash.scale.setScalar(.6+4*fg(i)),t.material.opacity=.95*Math.sin(Math.PI*i)}),f(1-Z(e,0,.5))}}}case`portal`:return n2(h);case`mist`:{let e=r.map(e=>{e.mesh.updateMatrixWorld();let t=e.geometry.getAttribute(`position`),n=new Float32Array(1260),r=new Float32Array(1260),i=Array.from({length:420},(i,a)=>{let o=Math.floor(Math.random()*(t.count/3))*3,[s,c,l]=[0,1,2].map(e=>new O().fromBufferAttribute(t,o+e)),u=Math.random(),d=Math.random();u+d>1&&(u=1-u,d=1-d);let f=s.addScaledVector(c.sub(s.clone()),u).addScaledVector(l.sub(s.clone().addScaledVector(c,-u)),d).applyMatrix4(e.mesh.matrixWorld);return f.toArray(n,a*3),(Math.random()<.22?e.ink:e.face).toArray(r,a*3),{velocity:new O(1.5+Math.random()*4.5,(Math.random()-.5)*.6,-.3-Math.random()*1.8),delay:.35*Math.min(Math.max((f.x-e.mesh.position.x+.8)/1.6,0),1)*Math.random()}}),a=c(new F);a.setAttribute(`position`,new A(n,3)),a.setAttribute(`color`,new A(r,3));let o=c(new ue({size:3.2,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1}));return s(new _(a,o)),{die:e,geometry:a,material:o,specks:i}});return{duration:1.2,update:(t,n)=>{e.forEach(e=>{e.die.material.opacity=1-Z(t,0,.12);let r=e.geometry.getAttribute(`position`);e.specks.forEach((e,i)=>{if(t>e.delay){let a=.4+1.6*Z(t,e.delay,1);r.setXYZ(i,r.getX(i)+e.velocity.x*a*n,r.getY(i)+e.velocity.y*n,r.getZ(i)+e.velocity.z*a*n)}}),r.needsUpdate=!0,e.material.opacity=1-Z(t,.35,1)**1.5}),f(1-Z(t,0,.15))}}}}};getSoftDot=()=>{if(!this.softDot){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(255, 255, 255, 1)`),e.addColorStop(.45,`rgba(255, 255, 255, 0.55)`),e.addColorStop(1,`rgba(255, 255, 255, 0)`),t.fillStyle=e,t.fillRect(0,0,128,128)}this.softDot=new D(e)}return this.softDot};getNoise=()=>{if(!this.noise){let e=new Uint8Array(262144),t=h4(2718);for(let n=0;n<e.length;++n)e[n]=Math.floor(t()*256);this.noise=new k(e,256,256),this.noise.wrapS=b,this.noise.wrapT=b,this.noise.magFilter=y,this.noise.minFilter=a,this.noise.generateMipmaps=!0,this.noise.needsUpdate=!0}return this.noise};flourish=(e,n)=>{if(this.endFlourish(),!e||!this.settled||this.dice.length===0||e===`high`&&n===`off`)return;this.flourishing=e,this.dice.forEach(t=>{t.style=en(t.plain,e),t.mesh.material=this.getDieMaterial(t,t.style)});let r=e===`crit`,i=r?1.6:.4,a=r?.45:0;if(n===`off`){this.setGlow(a),this.render();return}let o=n===`full`;r&&o&&(this.ringGeometry||=new S(.92,1.12,64),this.rings=this.dice.map(e=>{let n=new t(this.ringGeometry,new j({color:ct,transparent:!0,opacity:0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.position.set(e.mesh.position.x,.03,e.mesh.position.z),this.scene.add(n),n}));let s=r?.9:.6,c=o?r?.14:.07:0,l=null,u=(e,t=!1)=>{!t&&l===null&&(l=e);let n=l===null?0:Math.max(e-l,0)/1e3,o=Math.min(n/s,1);this.setGlow(Math.min(n/.08,1)*(a+(i-a)*(1-o)**2));let d=1+c*Math.sin(Math.PI*Math.min(n/.36,1));this.dice.forEach(e=>e.mesh.scale.setScalar(d)),this.rings.forEach(e=>{e.scale.setScalar(1+2.2*(1-(1-o)**3)),e.material.opacity=.75*(1-o)}),this.render(),o<1?this.flourishFrameID=requestAnimationFrame(u):(this.flourishFrameID=0,this.removeRings(),r||this.endFlourish(),this.render())};u(performance.now(),!0)};getValuesInTheAir=()=>this.simulation!==null&&!this.settled?this.simulation.tracks.map(e=>e.result.value):null;finish=()=>{this.simulation&&!this.settled&&(this.startTime=-1/0,this.stopEffects())};hasDieAt=(e,t)=>this.dice.length>0&&this.getDieAt(e,t)!==-1;dispose=()=>{cancelAnimationFrame(this.frameID),this.endCalm(),this.onSettled=null,this.onReroll=null,this.onLand=null,this.effects.dispose(),this.sound.dispose(),this.endLeave(),this.endFlourish(),this.ringGeometry?.dispose(),this.shards.forEach(e=>e.forEach(e=>e.geometry.dispose())),this.softDot?.dispose(),this.noise?.dispose(),this.spentLights.forEach(e=>e.dispose()),this.spentLights=[],this.resizeObserver.disconnect(),window.removeEventListener(`pointermove`,this.onPointerMove),window.removeEventListener(`click`,this.onClick,!0),this.dice.forEach(e=>e.light?.dispose()),this.geometries.forEach(e=>e.dispose()),this.cuts.forEach(e=>e.geometry.dispose()),this.environment?.dispose(),this.disposeMaterials(),this.floor.geometry.dispose(),this.floor.material.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()};play=()=>{let e=this.simulation;if(!e)return;cancelAnimationFrame(this.frameID),this.endCalm(),this.settled=!1;let t=performance.now();this.startTime=this.animate?t:-1/0,this.stopEffects(),this.animate&&this.hasEffects&&this.effects.start(e,this.dice.map(e=>e.plain),this.look,this.onDark),this.animate&&this.hasSound&&this.sound.play(e.bounces,this.look,e=>new O(e.x,e.y,e.z).project(this.camera).x),this.frame(t)};frame=e=>{let t=this.simulation;if(!t)return;let n=(e-this.startTime)/1e3,r=(e-this.lastFrame)/1e3;if(this.lastFrame=e,this.dice.forEach(e=>{let i=X.getPose(t,e.track,n);e.mesh.position.copy(i.position),e.mesh.quaternion.copy(i.quaternion),this.animate?e.liquid?.update(i.quaternion,r):e.liquid?.rest(i.quaternion),e.mesh.scale.setScalar(this.thrownFrom&&this.animate?Math.min(1,.25+Math.max(n,0)*5):1)}),this.effects.update(n).forEach(e=>{if(e.against===`table`&&tr(e)>=.2){let t=this.renderer.domElement.getBoundingClientRect(),n=new O(e.x,e.y,e.z).project(this.camera);this.onLand?.(t.left+(n.x+1)/2*t.width,t.top+(1-n.y)/2*t.height,tr(e))}}),this.render(),n<t.duration)this.frameID=requestAnimationFrame(this.frame);else if(this.frameID=0,this.settled=!0,this.onSettled?.(t.tracks.map(e=>e.result.value)),this.updateHover(),this.animate&&(this.sparkles()||this.dice.some(e=>e.liquid))){let t=e+n3*1e3;this.calmFrameID=requestAnimationFrame(e=>this.calm(e,t))}};sparkles=()=>this.dice.some(e=>e.style.pattern?.type===`flakes`);calm=(e,t)=>{let n=(e-this.lastFrame)/1e3;this.lastFrame=e;let r=this.dice.map(e=>!!e.liquid?.update(e.mesh.quaternion,n)).some(e=>e)&&e<t,i=this.sparkles();(r||i&&this.flourishFrameID===0&&e-this.lastSparkle>30)&&(this.lastSparkle=e,this.render()),this.calmFrameID=r||i?requestAnimationFrame(e=>this.calm(e,t)):0};endCalm=()=>{cancelAnimationFrame(this.calmFrameID),this.calmFrameID=0};stopEffects=()=>{this.effects.clear(),this.sound.stop()};setGlow=e=>{this.glowLevel=e,this.dice.forEach(t=>this.setGlowOf(t.mesh.material,t.style,t.style.glow?e:0))};setGlowOf=(e,t,n)=>{e instanceof a1&&t.glow?.from===`die`?(e.setFlash(n),e.emissiveIntensity=0):e.emissiveIntensity=n};removeDice=()=>{this.dice.forEach(e=>{this.scene.remove(e.mesh),e.own?.forEach(e=>e.dispose()),e.light&&(this.scene.remove(e.light),this.spentLights.push(e.light))}),this.dice=[]};endLeave=()=>{cancelAnimationFrame(this.leaveFrameID),this.leaveFrameID=0,this.leaving?.remove(),this.leaving=null};removeRings=()=>{this.rings.forEach(e=>{this.scene.remove(e),e.material.dispose()}),this.rings=[]};endFlourish=()=>{cancelAnimationFrame(this.flourishFrameID),this.flourishFrameID=0,this.removeRings(),this.flourishing&&(this.flourishing=null,this.glowLevel=0,this.dice.forEach((e,t)=>{e.style=e.plain;let n=t===this.hovered?tn(e.style,this.accent):e.style;e.mesh.material=this.getDieMaterial(e,n),e.mesh.scale.setScalar(1)}))};canReroll=()=>this.settled&&this.onReroll!==null;getDieAt=(t,n)=>{let r=this.renderer.domElement.getBoundingClientRect(),i=new e((t-r.left)/r.width*2-1,1-(n-r.top)/r.height*2);this.raycaster.setFromCamera(i,this.camera);let[a]=this.raycaster.intersectObjects(this.dice.map(e=>e.mesh),!1);return a?this.dice.findIndex(e=>e.mesh===a.object):-1};setHovered=e=>{if(e===this.hovered)return!1;let t=(e,t)=>{let n=this.dice[e];if(n){let e=t?tn(n.style,this.accent):n.style,r=this.getDieMaterial(n,e);this.setGlowOf(r,e,e.glow?this.glowLevel:0),n.mesh.material=r}};return t(this.hovered,!1),t(e,!0),this.hovered=e,!0};updateHover=()=>{let e=this.pointer&&this.canReroll()?this.getDieAt(this.pointer.x,this.pointer.y):-1;(e!==-1||this.hovered!==-1)&&(document.body.style.cursor=e===-1?``:`pointer`),this.setHovered(e)&&this.render()};onPointerMove=e=>{this.pointer={x:e.clientX,y:e.clientY},this.dice.length>0&&this.updateHover()};onClick=e=>{if(!this.simulation||!this.canReroll())return;let t=this.getDieAt(e.clientX,e.clientY);t!==-1&&(e.stopPropagation(),e.preventDefault(),this.reroll(t))};render=()=>{this.glitter.update(performance.now()/1e3%3600),this.renderer.render(this.scene,this.camera),this.spentLights.length>0&&this.dice.length>0&&(this.spentLights.forEach(e=>e.dispose()),this.spentLights=[])};resize=()=>{let e=this.container.clientWidth,t=this.container.clientHeight;e!==0&&t!==0&&(this.renderer.setSize(e,t,!1),this.fitCamera(),this.render())};fitCamera=()=>{let e=this.container.clientWidth||460,t=this.container.clientHeight||200;this.setView(e/124,t/124,n4)};setView=(e,t,n)=>{this.camera.left=-e,this.camera.right=e,this.camera.top=t,this.camera.bottom=-t;let r=Math.hypot(e,t)+3;this.sun.position.set(-10,30,13.3),this.sun.shadow.camera.left=-r,this.sun.shadow.camera.right=r,this.sun.shadow.camera.top=r,this.sun.shadow.camera.bottom=-r,this.sun.shadow.camera.updateProjectionMatrix(),this.camera.position.copy(n).addScaledVector(i4,a4),this.camera.up.set(0,0,-1),this.camera.lookAt(n),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()};toView=(e,t)=>{let n=this.renderer.domElement.getBoundingClientRect();return{x:(e-n.left)/n.width*2-1,y:1-(t-n.top)/n.height*2}};toTable=(e,t)=>{let n=new O(e.x,e.y,-1).unproject(this.camera),r=new O(e.x,e.y,1).unproject(this.camera).sub(n).normalize();return n.addScaledVector(r,(t-n.y)/r.y)};getTrayBounds=()=>{let e=this.area?this.toView(this.area.left,this.area.top):{x:-1,y:1},t=this.area?this.toView(this.area.left+this.area.width,this.area.top+this.area.height):{x:1,y:-1},n=(e,t,n)=>this.toTable({x:e,y:t},n),r=[0,s4],i=r.flatMap(r=>[n(e.x,t.y,r).x,n(e.x,e.y,r).x]),a=r.flatMap(r=>[n(t.x,t.y,r).x,n(t.x,e.y,r).x]),o=r.map(t=>n(0,e.y,t).z),s=r.map(e=>n(0,t.y,e).z);return{minX:Math.max(...i)+c4,maxX:Math.min(...a)-c4,minZ:Math.max(...o)+c4,maxZ:Math.min(...s)-c4}};getSunDirection=()=>this.sun.position.clone().sub(this.sun.target.position).normalize();getCut=e=>{let t=this.cuts.get(e.type);return t||(t=o_(e),this.cuts.set(e.type,t)),t};getGeometry=(e,t)=>{if(t.gem)return this.getCut(e).geometry;let n=this.geometries.get(e.type);return n||(n=e.geometry.clone(),this.geometries.set(e.type,n)),n};getEnvironment=()=>{if(!this.environment){let e=new ne(this.renderer),t=new I;this.environment=e.fromScene(t,.04).texture,t.dispose(),e.dispose()}return this.environment};getMaterialKey=(e,t)=>`${e.type}-${t.name}${t.gem&&this.onDark?`-on-dark`:``}`;disposeMaterials=()=>{this.materials.forEach(e=>{e.map?.dispose(),e.emissiveMap?.dispose(),e.roughnessMap?.dispose(),e.normalMap?.dispose(),e.iridescenceMap?.dispose(),e.iridescenceThicknessMap?.dispose(),e.sheenColorMap?.dispose(),e.dispose()}),this.materials.clear(),this.warmed.clear()};getDieMaterial=(e,t)=>{let n=this.getMaterial(e.track.definition,t);if(!(n instanceof pn)||!e.liquid||!e.own)return n;let r=this.getMaterialKey(e.track.definition,t),i=e.own.get(r);return i||((i=n.clone()).setLiquid(e.liquid),e.own.set(r,i)),i};getMaterial=(e,t)=>{let n=this.getMaterialKey(e,t),r=this.materials.get(n);if(!r){let i=new D(r3(e,t));i.colorSpace=s,i.anisotropy=this.renderer.capabilities.getMaxAnisotropy();let a=t.surface||he;if((r=t.gem?new a1(this.getCut(e),t.gem,new R(this.onDark?m4:p4),this.getSunDirection(),this.renderer.getPixelRatio()<1.5):t.core?new pn(t.core,e.inradius,this.getSunDirection()):t.pattern?.type===`flakes`?new n0(this.glitter):new f).setValues({map:i,roughness:a.roughness,metalness:a.metalness,clearcoat:a.clearcoat,clearcoatRoughness:a.clearcoatRoughness}),a.inkRoughness!==void 0||a.inkMetalness!==void 0){let n=(e,t,n=!1)=>`rgb(${n?255:0}, ${Math.round(e*255)}, ${Math.round(t*255)})`,o=n(a.inkRoughness??a.roughness,a.inkMetalness??a.metalness,!!t.gem),s=t.pattern?.type===`flakes`,c=new D(r3(e,{name:`parts`,face:n(a.roughness,a.metalness),ink:o,halo:t.halo?o:void 0,rim:t.rim===`transparent`?t.rim:o},s?(e,t,r)=>g4(e,t,r,([,,e])=>n(f4.roughness+e*.2,f4.metalness)):void 0));c.anisotropy=i.anisotropy,r.roughnessMap=c,r.metalnessMap=c,r.roughness=1,r.metalness=1}if(t.pattern?.type===`flakes`){let t=`rgb(128, 128, 255)`,n=new D(r3(e,{name:`tilts`,face:t,ink:t,halo:t,rim:t},(e,t,n)=>{g4(e,t,n,([,e,t])=>{let n=e*Math.PI*2,r=Math.sin(t*.5);return`rgb(${[Math.cos(n)*r,Math.sin(n)*r,Math.sqrt(1-r**2)].map(e=>Math.round(e*127.5+127.5)).join(`, `)})`})}));n.anisotropy=i.anisotropy,r.normalMap=n}if(t.pattern?.type===`nap`){let n=`rgb(128, 128, 255)`,a=([,e,t],n,r=1)=>{let i=e*Math.PI*2,a=Math.sin((.4+t*.6)*n);return`rgba(${[Math.cos(i)*a,Math.sin(i)*a,Math.sqrt(1-a**2)].map(e=>Math.round(e*127.5+127.5)).join(`, `)}, ${r})`},o=new D(r3(e,{name:`leans`,face:n,ink:n,halo:t.halo?n:void 0,rim:`transparent`},(e,t,n)=>{_4(e,t,n,(e,t)=>a(e,.6,t),e=>a(e,.5))}));o.anisotropy=i.anisotropy,r.normalMap=o}if(a.film){let n=new D(r3(e,{name:`film`,face:`#ffffff`,ink:`#000000`,halo:t.halo?`#000000`:void 0,rim:`rgba(0, 0, 0, 0.5)`}));n.anisotropy=i.anisotropy;let{cols:o,rows:s}=e.atlas;r.iridescence=a.film.strength,r.iridescenceIOR=1.6,r.iridescenceMap=n,[r.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum]=a.film.thickness,r.iridescenceThicknessMap=new D(e3(o*$,s*$))}if(a.sheen){let n=new D(r3(e,{name:`pile`,face:`#ffffff`,ink:`#000000`,halo:t.halo?`#000000`:void 0,rim:`transparent`}));n.colorSpace=s,n.anisotropy=i.anisotropy,r.sheen=a.sheen.strength,r.sheenRoughness=a.sheen.roughness,r.sheenColor.set(a.sheen.color),r.sheenColorMap=n}if(a.reflection&&(r.envMap=this.getEnvironment(),r.envMapIntensity=a.reflection),a.seeThrough&&(r.transparent=!0),t.glow&&(r.emissive.set(t.glow.color),r.emissiveIntensity=0,t.glow.from===`ink`)){let t=new D(r3(e,{name:`lit`,face:`#000000`,ink:`#ffffff`,rim:`rgba(255, 255, 255, 0.6)`}));t.colorSpace=s,t.anisotropy=i.anisotropy,r.emissiveMap=t}this.materials.set(n,r)}return r}};export{a3 as DiceScene};