import{a as n,f as d}from"../chunks/BZgEHS3V.js";import"../chunks/C0hCjZjC.js";import{o as ia}from"../chunks/DPOSLjeY.js";import{a1 as la,a3 as D,a4 as oa,a7 as r,a5 as e,a8 as na,l as t,a6 as a,ab as va,I as ca}from"../chunks/mv1XvoPU.js";import{s as v}from"../chunks/CLdzA3Sc.js";import{i as $}from"../chunks/B-HSAjfn.js";import{e as da,i as pa}from"../chunks/Cn2I799y.js";import{t as P,f as X,s as ba}from"../chunks/ECIsHTRa.js";import{s as c}from"../chunks/C3p8-3oD.js";import{i as fa}from"../chunks/DISte8lS.js";import{b as L}from"../chunks/ClUrpV4s.js";import{g as ga}from"../chunks/D2JZnlqI.js";const ma=!0,Ea=Object.freeze(Object.defineProperty({__proto__:null,prerender:ma},Symbol.toStringTag,{value:"Module"}));var ua=d('<div class="text-center mb-5"><span class="badge rounded-pill bg-primary bg-opacity-10 text-primary px-3 py-2 mb-3 fw-bold border border-primary border-opacity-25"><i class="bi bi-book-half me-2"></i> TECHNICAL DOCUMENTATION</span> <h1 class="display-4 fw-bold brand-text tracking-tight svelte-ucyv0b">Logic <span class="text-accent-gradient svelte-ucyv0b">Architecture</span></h1> <p class="subtitle mx-auto svelte-ucyv0b" style="max-width: 600px;">A deep dive into the BIP-44 hierarchical deterministic (HD) derivation layers.</p> <div class="header-line mx-auto svelte-ucyv0b"></div></div>'),xa=d('<i class="bi bi-shield-lock-fill ms-2 text-primary opacity-50 fs-6"></i>'),ya=d('<div class="glass-card h-100 shadow-sm svelte-ucyv0b"><div class="card-top-accent svelte-ucyv0b"></div> <div class="d-flex flex-column flex-sm-row align-items-start gap-4 p-4"><div class="component-visual mx-auto mx-sm-0"><svg width="85" height="85" viewBox="0 0 80 80"><defs><linearGradient x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:var(--color-accent); stop-opacity:1"></stop><stop offset="100%" style="stop-color:#8b5cf6; stop-opacity:1"></stop></linearGradient><filter><feGaussianBlur stdDeviation="2" result="coloredBlur"></feGaussianBlur><feMerge><feMergeNode in="coloredBlur"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge></filter></defs><rect width="80" height="80" rx="22" class="svg-rect-anim svelte-ucyv0b"></rect><text x="50%" y="55%" text-anchor="middle" fill="white" font-weight="900" font-size="10" style="letter-spacing: 0.5px;"> </text></svg></div> <div class="flex-grow-1"><h3 class="h5 fw-bold brand-text mb-2 d-flex align-items-center svelte-ucyv0b"> <!></h3> <p class="desc-text mb-4 opacity-75 svelte-ucyv0b"> </p> <div class="info-pill-container d-flex flex-wrap gap-2"><div class="info-pill svelte-ucyv0b"><span class="label svelte-ucyv0b">Example</span> <code class="value svelte-ucyv0b"> </code></div> <div><span class="label svelte-ucyv0b">Security</span> <span class="value svelte-ucyv0b"> </span></div></div></div></div></div>'),ha=d('<div class="col-12 col-lg-6"><!></div>'),_a=d(`<div class="explainer-page svelte-ucyv0b"><div class="container py-5"><!> <div class="row g-4"></div> <div class="mt-5 d-flex flex-column flex-sm-row justify-content-center align-items-center gap-4"><a class="btn glass-nav-btn d-inline-flex align-items-center justify-content-center px-5 py-3 gap-2"><i class="bi bi-arrow-left fs-5"></i> <span>Back to Home</span></a> <a class="btn glass-nav-btn glass-nav-primary d-inline-flex align-items-center justify-content-center px-5 py-3 gap-2 shadow-lg"><span class="fw-semibold">Open Visualizer</span> <i class="bi bi-diagram-3-fill fs-5"></i></a></div> <style>.glass-nav-btn {
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--glass-border);
    border-radius: 9999px;
    color: var(--color-text-main);
    font-size: 1.05rem;
    font-weight: 500;
    transition: all 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: var(--glass-shadow);
    min-width: 220px;
    overflow: hidden;
    position: relative;
  }

  .glass-nav-btn:hover,
  .glass-nav-btn:focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.14);
    background: linear-gradient(135deg, var(--glass-bg), rgba(var(--color-accent), 0.08));
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .glass-nav-btn:active {
    transform: translateY(-1px);
    box-shadow: var(--glass-shadow);
  }

  /* Primary CTA variant */
  .glass-nav-primary {
    background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
    border: none;
    color: white;
    font-weight: 600;
    box-shadow: 0 8px 32px rgba(var(--color-accent), 0.35);
  }

  .glass-nav-primary:hover,
  .glass-nav-primary:focus-visible {
    transform: translateY(-5px) scale(1.03);
    box-shadow: 0 20px 60px rgba(var(--color-accent), 0.45);
    background: linear-gradient(135deg, var(--color-accent-hover), var(--color-accent));
  }

  .glass-nav-primary:active {
    transform: translateY(-1px) scale(0.98);
  }

  /* Responsive stacking & sizing */
  @media (max-width: 576px) {
    .glass-nav-btn {
      width: 100%;
      min-width: unset;
      margin-bottom: 1rem;
    }
  }

  /* Icon adjustment */
  .glass-nav-btn i {
    transition: transform 0.28s ease;
  }

  .glass-nav-btn:hover i {
    transform: translateX(3px);
  }

  .glass-nav-primary i {
    transform: translateX(0);
  }

  .glass-nav-primary:hover i {
    transform: translateX(5px);
  }</style></div></div>`);function Ha(U,R){la(R,!1);const V=ga();let b=ca(!1);ia(()=>{na(b,!0)}),fa();var f=_a(),z=e(f),B=e(z);{var q=l=>{var s=ua();P(1,s,()=>X,()=>({y:-20,duration:1e3})),n(l,s)};$(B,l=>{t(b)&&l(q)})}var g=r(B,2);da(g,5,()=>V,pa,(l,s,i)=>{var m=ha(),J=e(m);{var K=u=>{var p=ya(),G=r(e(p),2),x=e(G),T=e(x),y=e(T),A=e(y);c(A,"id",`grad-${i}`);var Q=r(A);c(Q,"id",`glow-${i}`),a(y);var C=r(y);c(C,"fill",`url(#grad-${i})`);var E=r(C),W=e(E,!0);a(E),a(T),a(x);var H=r(x,2),h=e(H),I=e(h),Z=r(I);{var aa=o=>{var M=xa();n(o,M)};$(Z,o=>{(t(s).level.includes("'")||i<3)&&o(aa)})}a(h);var _=r(h,2),ea=e(_,!0);a(_);var O=r(_,2),w=e(O),S=r(e(w),2),ra=e(S,!0);a(S),a(w);var k=r(w,2),Y=r(e(k),2),sa=e(Y,!0);a(Y),a(k),a(O),a(H),a(G),a(p),D((o,M,ta)=>{v(W,o),v(I,`${t(s).level??""} `),v(ea,t(s).desc),v(ra,t(s).level==="purpose"?"44'":t(s).level==="coin_type"?"60' (ETH)":"0"),ba(k,1,`info-pill ${M??""}`,"svelte-ucyv0b"),v(sa,ta)},[()=>t(s).level.toUpperCase(),()=>t(s).level.includes("'")||i<3?"hardened":"",()=>t(s).level.includes("'")||i<3?"Hardened":"Standard"]),P(1,p,()=>X,()=>({x:i%2===0?-30:30,duration:800,delay:i*150})),n(u,p)};$(J,u=>{t(b)&&u(K)})}a(m),n(l,m)}),a(g);var N=r(g,2),j=e(N),F=r(j,2);a(N),va(2),a(z),a(f),D(()=>{c(j,"href",`${L??""}/`),c(F,"href",`${L??""}/visualizer`)}),n(U,f),oa()}export{Ha as component,Ea as universal};
