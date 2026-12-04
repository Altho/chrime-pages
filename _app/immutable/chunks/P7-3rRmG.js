import{$ as e,E as t,F as n,K as r,L as i,S as a,St as o,_t as s,at as c,gt as l,o as u,pt as d,st as f,x as p,z as m}from"./CJI1bpUP.js";import"./CdeMFXyP.js";var h=[{path:`/images/jumbotron/1.webp`,label:`Photo 1`},{path:`/images/jumbotron/2.webp`,label:`Photo 2`},{path:`/images/jumbotron/3.webp`,label:`Photo 3`}],g=`/images/jumbotron/2.webp`,_=[`dots`,`lines`,`diagonal`,`grid`,`none`],v={dots:`Points`,lines:`Lignes`,diagonal:`Diagonales`,grid:`Grille`,none:`Aucun`},y=[`grain`,`vignette`,`sepia`],b={grain:`Grain`,vignette:`Vignette`,sepia:`Sépia`},x=`dots`,S={x:50,y:0},C=[`desktop`,`mobile`],w={desktop:`Ordinateur`,mobile:`Mobile`},T={desktop:{position:`jumbotron_position`,zoom:`jumbotron_zoom`},mobile:{position:`jumbotron_mobile_position`,zoom:`jumbotron_mobile_zoom`}},E=()=>({...S,zoom:100}),D=/^\/images\/jumbotron\/[a-z0-9-]+\.webp$/,O=e=>D.test(e),k=e=>_.includes(e);function A(e,t,n,r){let i=(e??``).trim();if(!/^\d+$/.test(i))return r;let a=Number(i);return a<t||a>n?r:a}var j=e=>A(e,1,20,16),M=e=>A(e,10,100,55),N=e=>A(e,100,200,100);function P(e){let t=(e??``).trim().match(/^(\d{1,3}) (\d{1,3})$/);if(!t)return{...S};let n=Number(t[1]),r=Number(t[2]);return n>100||r>100?{...S}:{x:n,y:r}}var F=e=>`${Math.round(e.x)} ${Math.round(e.y)}`;function I(e){let t=(e??``).split(`,`).map(e=>e.trim());return y.filter(e=>t.includes(e))}function L(e){let t=(e.jumbotron_image??``).trim(),n=(e.jumbotron_mobile_image??``).trim(),r=(e.jumbotron_overlay??``).trim();return{image:O(t)?t:g,mobileImage:O(n)?n:``,overlay:k(r)?r:x,density:j(e.jumbotron_overlay_density),intensity:M(e.jumbotron_overlay_intensity),desktop:R(e,`desktop`),mobile:R(e,`mobile`),effects:I(e.jumbotron_effects)}}function R(e,t){let n=T[t];return{...P(e[n.position]),zoom:N(e[n.zoom])}}var z=e=>24-e,B=e=>Math.round(e*100)/100,V=e=>`calc(${B(e)}px / var(--home-zoom, 1))`;function H(e,t){if(e===`none`)return null;let n=z(t),r=V(n*.06),i=V(n*.4),a=V(n),o=`${a} ${a}`;switch(e){case`dots`:return{image:`radial-gradient(circle at center, black ${r}, transparent ${i})`,size:o};case`lines`:return{image:`linear-gradient(to bottom, black ${r}, transparent ${i})`,size:o};case`grid`:return{image:[`linear-gradient(to bottom, black ${r}, transparent ${i})`,`linear-gradient(to right, black ${r}, transparent ${i})`].join(`, `),size:o};case`diagonal`:return{image:`repeating-linear-gradient(45deg, black 0px, black ${r}, transparent ${i}, transparent ${a})`,size:`auto`}}}var U=e=>Math.min(100,Math.max(0,e));function W(e,t,n,r,i=100){let a=Math.max(n.width/r.width,n.height/r.height)*(i/100),o=r.width*a-n.width,s=r.height*a-n.height;return{x:o>1?U(e.x-t.x/o*100):e.x,y:s>1?U(e.y-t.y/s*100):e.y}}var G=m(`<div class="pattern svelte-i7308y"><div class="ink svelte-i7308y"></div></div>`),K=m(`<div class="sepia svelte-i7308y"></div>`),q=m(`<div class="grain svelte-i7308y"></div>`),J=m(`<div class="vignette svelte-i7308y"></div>`),Y=m(`<div aria-hidden="true"><div class="canvas svelte-i7308y"><!></div> <!> <!> <!></div>`),X={hash:`svelte-i7308y`,code:`.backdrop.svelte-i7308y {--home-image: var(--image-desktop);--home-position: var(--position-desktop);--home-zoom: var(--zoom-desktop);position:absolute;inset:0;z-index:0;overflow:hidden;background-color:var(--color-bg-1);pointer-events:none;}.backdrop.mobile.svelte-i7308y {--home-image: var(--image-mobile);--home-position: var(--position-mobile);--home-zoom: var(--zoom-mobile);}
	@media (orientation: portrait) {.backdrop.auto.svelte-i7308y {--home-image: var(--image-mobile);--home-position: var(--position-mobile);--home-zoom: var(--zoom-mobile);}
	}.backdrop.svelte-i7308y > div:where(.svelte-i7308y),
	.canvas.svelte-i7308y > div:where(.svelte-i7308y),
	.ink.svelte-i7308y {position:absolute;inset:0;}.canvas.svelte-i7308y {background-image:var(--home-image);background-size:cover;background-position:var(--home-position);background-repeat:no-repeat;transform:scale(var(--home-zoom));transform-origin:var(--home-position);}.pattern.svelte-i7308y {overflow:hidden;background:white;-webkit-mask-image:var(--home-image);mask-image:var(--home-image);-webkit-mask-size:cover;mask-size:cover;-webkit-mask-position:var(--home-position);mask-position:var(--home-position);-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-mode:luminance;mask-mode:luminance;filter:contrast(30);mix-blend-mode:multiply;}.ink.svelte-i7308y {background-image:var(--overlay-image);background-size:var(--overlay-size);background-repeat:repeat;}.sepia.svelte-i7308y {background:#8a5a2b;mix-blend-mode:color;opacity:0.8;}.backdrop.svelte-i7308y > .grain:where(.svelte-i7308y) {inset:-50%;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:180px 180px;mix-blend-mode:overlay;opacity:0.4;
		animation: svelte-i7308y-grain 0.9s steps(1) infinite;}
	@keyframes svelte-i7308y-grain {
		0% {
			transform: translate(0, 0);
		}
		20% {
			transform: translate(-7%, 4%);
		}
		40% {
			transform: translate(5%, -6%);
		}
		60% {
			transform: translate(-3%, -9%);
		}
		80% {
			transform: translate(8%, 6%);
		}
	}.vignette.svelte-i7308y {background:radial-gradient(
			ellipse at 50% 45%,
			transparent 40%,
			rgba(0, 0, 0, 0.35) 75%,
			rgba(0, 0, 0, 0.75) 100%
		);}.backdrop.svelte-i7308y::before {content:'';position:absolute;inset:0;z-index:1;background:linear-gradient(
				to top,
				var(--color-bg-0) 0%,
				color-mix(in srgb, var(--color-bg-0) 85%, transparent) 30%,
				transparent 65%
			),
			linear-gradient(
				to right,
				color-mix(in srgb, var(--color-bg-0) 60%, transparent),
				transparent 60%
			);}
	@media (prefers-reduced-motion: reduce) {.backdrop.svelte-i7308y > .grain:where(.svelte-i7308y) {
			animation: none;}
	}`};function Z(m,h){s(h,!0),t(m,X);let g=u(h,`mobileImage`,3,``),_=u(h,`device`,3,`auto`),v=d(()=>H(h.settings.overlay,h.settings.density)),y=e=>h.settings.effects.includes(e),b=e=>`${e.x}% ${e.y}%`,x=e=>String(e.zoom/100);var S=Y();let C;var w=c(S),T=c(w),E=t=>{var n=G();let a;var s=c(n);let l;o(n),e(()=>{a=p(n,``,a,{opacity:h.settings.intensity/100}),l=p(s,``,l,{"--overlay-image":r(v).image,"--overlay-size":r(v).size})}),i(t,n)};n(T,e=>{r(v)&&e(E)}),o(w);var D=f(w,2),O=e=>{i(e,K())},k=d(()=>y(`sepia`));n(D,e=>{r(k)&&e(O)});var A=f(D,2),j=e=>{i(e,q())},M=d(()=>y(`grain`));n(A,e=>{r(M)&&e(j)});var N=f(A,2),P=e=>{i(e,J())},F=d(()=>y(`vignette`));n(N,e=>{r(F)&&e(P)}),o(S),e(e=>{a(S,1,`backdrop ${_()??``}`,`svelte-i7308y`),C=p(S,``,C,e)},[()=>({"--image-desktop":`url(${h.image??``})`,"--image-mobile":`url(${(g()||h.image)??``})`,"--position-desktop":b(h.settings.desktop),"--zoom-desktop":x(h.settings.desktop),"--position-mobile":b(h.settings.mobile),"--zoom-mobile":x(h.settings.mobile)})]),i(m,S),l()}export{y as a,v as c,E as d,W as f,L as h,w as i,_ as l,H as m,S as n,b as o,F as p,C as r,h as s,Z as t,U as u};