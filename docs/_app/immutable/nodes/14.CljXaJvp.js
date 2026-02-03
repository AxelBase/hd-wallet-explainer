import{a as x,f as B,c as U}from"../chunks/BZgEHS3V.js";import"../chunks/C0hCjZjC.js";import{o as le}from"../chunks/DPOSLjeY.js";import{aL as oe,x as _,aM as ie,h as ne,j as ve,ak as ce,aN as fe,a1 as de,a4 as be,a8 as m,l as a,a5 as s,a6 as l,I as S,a7 as n,ab as K,a3 as L,a2 as ue}from"../chunks/mv1XvoPU.js";import{e as me,s as Q}from"../chunks/CLdzA3Sc.js";import{i as O}from"../chunks/B-HSAjfn.js";import{e as pe,i as ge}from"../chunks/Cn2I799y.js";import{t as y,f as T,a as he,s as ke,d as xe}from"../chunks/ECIsHTRa.js";import{r as _e,s as p}from"../chunks/C3p8-3oD.js";import{i as ye}from"../chunks/DISte8lS.js";import{b as R}from"../chunks/tJ419JvI.js";import{b as we}from"../chunks/D2JZnlqI.js";function Me(e,t,v=t){var o=new WeakSet;oe(e,"input",async i=>{var r=i?e.defaultValue:e.value;if(r=W(e)?Y(r):r,v(r),_!==null&&o.add(_),await ie(),r!==(r=t())){var g=e.selectionStart,c=e.selectionEnd,w=e.value.length;if(e.value=r??"",c!==null){var b=e.value.length;g===c&&c===w&&b>w?(e.selectionStart=b,e.selectionEnd=b):(e.selectionStart=g,e.selectionEnd=Math.min(c,b))}}}),(ne&&e.defaultValue!==e.value||ve(t)==null&&e.value)&&(v(W(e)?Y(e.value):e.value),_!==null&&o.add(_)),ce(()=>{var i=t();if(e===document.activeElement){var r=fe??_;if(o.has(r))return}W(e)&&i===Y(e.value)||e.type==="date"&&!i&&!e.value||i!==e.value&&(e.value=i??"")})}function W(e){var t=e.type;return t==="number"||t==="range"}function Y(e){return e===""?null:+e}function $e(e){return function(...t){var v=t[0];return v.preventDefault(),e?.apply(this,t)}}const ze=!0,Ae=Object.freeze(Object.defineProperty({__proto__:null,prerender:ze},Symbol.toStringTag,{value:"Module"}));function Se(e){return--e*e*e*e*e+1}var je=U('<path fill="none" stroke="url(#lineGrad)" stroke-width="3" marker-end="url(#arrowhead)" class="svelte-15rkbft"></path>'),Ee=U('<!><g><rect x="-120" y="-35" width="240" height="70" rx="35" class="svelte-15rkbft"></rect><text y="-8" text-anchor="middle" class="node-label svelte-15rkbft"> </text><text y="15" text-anchor="middle" class="node-value svelte-15rkbft"> </text></g>',1),Ge=B('<div class="glass-card mb-5 svelte-15rkbft"><svg width="100%" class="visualization-svg svelte-15rkbft"><defs class="svelte-15rkbft"><linearGradient id="lineGrad" x1="0%" y1="0%" x2="0%" y2="100%" class="svelte-15rkbft"><stop offset="0%" stop-color="var(--color-accent)" stop-opacity="0.2" class="svelte-15rkbft"></stop><stop offset="100%" stop-color="var(--color-accent)" stop-opacity="1" class="svelte-15rkbft"></stop></linearGradient><marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" class="svelte-15rkbft"><polygon points="0 0, 10 3.5, 0 7" fill="var(--color-accent)" class="svelte-15rkbft"></polygon></marker></defs><!></svg></div>'),Ve=B(`<div class="content-wrapper svelte-15rkbft"><div class="text-center mb-5 svelte-15rkbft"><h1 class="display-4 fw-bold text-gradient svelte-15rkbft">Path Visualizer</h1> <p class="subtitle svelte-15rkbft">Mapping the hierarchical flow of deterministic keys.</p></div> <div class="glass-card mb-5 svelte-15rkbft"><form class="svelte-15rkbft"><div class="input-group input-group-lg premium-input-group svelte-15rkbft"><span class="input-group-text border-0 bg-transparent ps-4 svelte-15rkbft"><i class="bi bi-cpu-fill pulse-icon svelte-15rkbft"></i></span> <input type="text" class="form-control premium-input svelte-15rkbft" placeholder="m/44'/60'/0'/0/0"/> <button class="btn btn-accent px-5 svelte-15rkbft" type="submit">Visualize <i class="bi bi-diagram-3-fill ms-2 svelte-15rkbft"></i></button></div></form></div> <!> <div class="mt-5 d-flex justify-content-center gap-4 flex-wrap svelte-15rkbft"><a class="btn glass-btn d-inline-flex align-items-center px-5 py-3 svelte-15rkbft"><i class="bi bi-house-door-fill me-2 fs-5 svelte-15rkbft"></i> Back to Home</a> <a class="btn glass-btn d-inline-flex align-items-center px-5 py-3 svelte-15rkbft"><i class="bi bi-lightbulb-fill me-2 fs-5 svelte-15rkbft"></i> Learn How It Works</a></div> <style class="svelte-15rkbft">.glass-btn {
    background: var(--glass-bg);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--glass-border);
    border-radius: 50px;
    color: var(--color-text-main);
    font-weight: 600;
    transition: all 0.28s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: var(--glass-shadow);
    min-width: 220px;
    text-align: center;
  }

  .glass-btn:hover,
  .glass-btn:focus {
    transform: translateY(-3px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
    background: rgba(var(--glass-bg), 0.85);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .glass-btn:active {
    transform: translateY(0);
    box-shadow: var(--glass-shadow);
  }

  @media (max-width: 576px) {
    .glass-btn {
      min-width: 100%;
      margin-bottom: 1rem;
    }
  }</style></div>`),De=B('<div class="visualizer-container svelte-15rkbft"><!></div>');function Ce(e,t){de(t,!1);let v=S("m/44'/60'/0'/0/0"),o=S([]),i=S(""),r=S(!1);le(()=>{m(r,!0),g()});function g(){const f=we(a(v).trim());f.error?(m(i,f.error),f.suggestion,m(o,[])):(m(i,""),m(o,f))}ye();var c=De(),w=s(c);{var b=f=>{var M=Ve(),I=s(M),$=n(I,2),j=s($),P=s(j),q=n(s(P),2);_e(q),K(2),l(P),l(j),l($);var N=n($,2);{var Z=h=>{var E=Ge(),z=s(E),ae=n(s(z));pe(ae,1,()=>a(o),ge,(G,d,u)=>{var C=Ee(),F=ue(C);{var te=D=>{var H=je();p(H,"d",`M 500,${(u-1)*140+90} L 500,${u*140+15}`),y(1,H,()=>xe,()=>({duration:900,delay:u*180,easing:Se})),x(D,H)};O(F,D=>{u>0&&D(te)})}var k=n(F);p(k,"transform",`translate(500, ${u*140+55})`);var V=n(s(k)),re=s(V,!0);l(V);var J=n(V),se=s(J,!0);l(J),l(k),L(()=>{ke(k,0,`node-group ${a(d).hardened?"hardened":"standard"}`,"svelte-15rkbft"),Q(re,a(d).level),Q(se,a(d).value!==null?a(d).value+(a(d).hardened?"'":""):"master")}),y(1,k,()=>T,()=>({y:30,opacity:0,delay:u*150})),x(G,C)}),l(z),l(E),L((G,d)=>{p(z,"height",G),p(z,"viewBox",`0 0 1000 ${d??""}`)},[()=>Math.max(500,a(o).length*140+50),()=>Math.max(500,a(o).length*140+50)]),x(h,E)};O(N,h=>{!a(i)&&a(o).length>0&&h(Z)})}var X=n(N,2),A=s(X),ee=n(A,2);l(X),K(2),l(M),L(()=>{p(A,"href",`${R??""}/`),p(ee,"href",`${R??""}/explainer`)}),y(1,I,()=>T,()=>({y:-30,duration:1e3,delay:200})),Me(q,()=>a(v),h=>m(v,h)),me("submit",j,$e(g)),y(1,$,()=>T,()=>({y:20,duration:1e3,delay:400})),y(1,M,()=>he,()=>({duration:800})),x(f,M)};O(w,f=>{a(r)&&f(b)})}l(c),x(e,c),be()}export{Ce as component,Ae as universal};
