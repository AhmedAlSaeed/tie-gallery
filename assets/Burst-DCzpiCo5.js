import{c as e,l as t,o as n,p as r,s as i,v as a}from"./web.dev-DTVXqCu_.js";import{n as o,r as s}from"./relax-walk-CPn-gNXD.js";import{t as c}from"./form-reader-B5ygPAu-.js";import{t as l}from"./vendor-CcIwxIkb.js";import{t as u}from"./fields-CcI8wdgW.js";import{N as d,g as f,n as p,u as m}from"./solid.dev-CymN4vHB.js";import{a as h,n as g,o as _,s as v}from"./schemas-DGTN0LoH.js";import{t as y}from"./rules-json-DR652jJh.js";var b=[`Ace`,`Spark`,`Comet`,`Pebble`].map(e=>({value:e,label:e})),[x,S]=o({handlers:{searchPlayers:(e,{setProp:t})=>t(`options`,b.filter(({value:t})=>t.toLowerCase().includes(e.toLowerCase())))},fields:u,wrap:`frame`,vendors:[l]}),C=`.gp-burst{color:#17202b;--primary:#6820b0;--background:white;--foreground:#17202b;--border:#bac0ca;--input:#87909e;--primary-foreground:white;--muted-foreground:#475569;background:#ffe0a1;border-radius:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));align-items:start;gap:24px;padding:clamp(14px,4%,42px);display:grid}.gp-burst header{overflow-wrap:anywhere;gap:14px;display:grid}.gp-burst h2{letter-spacing:-.05em;color:#6820b0;margin:0;font:900 clamp(2rem,5vw,4rem)/1 monospace}.gp-burst form{background:#fff;border-radius:16px;gap:16px;min-width:0;padding:18px;display:grid}.gp-burst fieldset,.gp-burst [data-tie-row]{flex-wrap:wrap;min-width:0}.gp-burst header button{color:#fff;background:#6820b0;border-radius:10px;margin:2px;padding:10px}.gp-burst output{font-size:1.15rem;font-weight:700}.gp-burst :focus-visible{outline-offset:3px;outline:3px solid #6820b0}.gp-burst header{background:#fff78a;border-radius:36px;padding:20px;box-shadow:5px 6px #6820b0}.gp-burst [role=radiogroup]{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;display:grid}.gp-burst [role=radiogroup]>div{background:#c7f1ff;border:3px solid #0000;border-radius:16px;min-height:76px;padding:12px;font-size:1.45rem;font-weight:900;position:relative}.gp-burst [role=radiogroup]>div:nth-child(2){background:#ffb5df}.gp-burst [role=radiogroup]>div:nth-child(3){background:#c5f899}.gp-burst [role=radiogroup]>div:nth-child(4){background:#ffcf99}.gp-burst [role=radiogroup]>div:has(:checked){border-color:var(--primary);box-shadow:0 4px var(--primary)}.gp-burst [role=radiogroup] label{font:inherit}.gp-burst [role=radiogroup] label:after{content:"";cursor:pointer;position:absolute;inset:0}.gp-burst progress{accent-color:#6820b0;width:100%}.gp-burst button:disabled{opacity:.55}`,w=`
{
  "format": 2,
  "obligations": ["derives.score", "derives.streak"],
  "scopes": {
    "": {
      "modes": {
        "phase": ["ready", "play", "review"]
      },
      "allowedIn": {},
      "rules": [
        {
          "effect": "hidden",
          "id": "states[0]",
          "target": "answers",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "hidden",
          "id": "states[1]",
          "target": "score",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "hidden",
          "id": "states[2]",
          "target": "streak",
          "when": {
            "kind": "all",
            "of": []
          }
        },
        {
          "effect": "disabled",
          "id": "states[3]",
          "target": "player",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": ["play"]
          }
        },
        {
          "effect": "hidden",
          "id": "states[4]",
          "target": "answer",
          "when": {
            "kind": "mode",
            "dimension": "phase",
            "values": ["ready", "review"]
          }
        }
      ],
      "fields": {
        "player": {
          "on": {
            "search": "searchPlayers"
          }
        }
      },
      "executable": [
        {
          "id": "derives.score",
          "kind": "derive"
        },
        {
          "id": "derives.streak",
          "kind": "derive"
        }
      ]
    }
  }
}
`,T=a(`<section class=gp-burst aria-labelledby=burst-title><style></style><header><small>Beat the clock with a mental maths streak.</small><h2 id=burst-title>Zap dash</h2><strong> · <!> s</strong><h2 aria-live=polite></h2><output><!> pts · streak ×<!></output><button type=button>`),E=a(`<progress aria-label="Seconds remaining"max=15>`),D=a(`<span>Question <!> of <!>`),O=a(`<p> = <!> · You chose <!>`),k=[{q:`3 × 4`,a:`12`},{q:`48 ÷ 8`,a:`6`},{q:`2⁴`,a:`16`},{q:`64 ÷ 8`,a:`8`}],A=x.schema(_({player:v(),answer:v(),answers:g(_({pick:v()})),score:h(),streak:h()})).modes({phase:[`ready`,`play`,`review`]}).fields(()=>[{key:`player`,type:`combobox`,props:{label:`Player`,options:b},disabledIn:[`play`]},{key:`answer`,type:`radio`,hiddenIn:[`ready`,`review`],props:{label:`Pick a number`,options:[`6`,`8`,`12`,`16`].map(e=>({value:e,label:e}))}},{key:`answers`,type:`list`,hidden:!0,fields:[{key:`pick`,type:`text`}]},{key:`score`,type:`number`,hidden:!0},{key:`streak`,type:`number`,hidden:!0}]).defaults({player:`Ace`,answer:``,answers:[],score:0,streak:0}).states(({value:{answers:e},computed:t})=>{let n=()=>{let t=0,n=0;return e()?.forEach((e,r)=>{t=e.pick===k[r]?.a?t+1:0,n+=t*100}),{score:n,streak:t}};return{score:{value:t(()=>n().score)},streak:{value:t(()=>n().streak)}}}).build(),j=y(A,JSON.parse(w));function M(){let[n,a]=f(`ready`),[o,l]=f(0),u=s(j,{mode:()=>({phase:n()})}),h=c(u).value,g=()=>h.answers()?.length??0,_=0,v,y=()=>window.clearInterval(v);d(y);function b(){y(),a(`review`)}function x(){if(n()!==`play`){u.load({player:h.player()??`Ace`,answer:``,answers:[]}),a(`play`),l(15),_=Date.now()+15e3,v=window.setInterval(()=>{let e=Math.max(0,Math.ceil((_-Date.now())/1e3));l(e),e||b()},200);return}if(Date.now()>=_){l(0),b();return}let e=h.answer();if(!e)return;let t=g()+1===k.length;u.list(`answers`).append({pick:e}),u.set(`answer`,``),t&&b()}var w=T(),A=w.firstChild,M=A.nextSibling,N=M.firstChild.nextSibling.nextSibling,P=N.firstChild,F=P.nextSibling,I=N.nextSibling,L=I.nextSibling,R=L.firstChild,z=R.nextSibling,B=z.nextSibling,V=L.nextSibling;return e(A,C),e(N,()=>h.player(),P),e(N,o,F),e(M,(()=>{var a=t(()=>n()===`play`);return()=>a()?[(()=>{var e=E();return i(()=>o(),t=>{r(e,`value`,t)}),e})(),(()=>{var t=D(),n=t.firstChild.nextSibling,r=n.nextSibling.nextSibling;return e(t,()=>g()+1,n),e(t,()=>k.length,r),t})()]:void 0})(),I),e(I,(()=>{var e=t(()=>n()===`review`);return()=>e()?o()===0?`Time up!`:`Finish!`:t(()=>n()===`ready`)()?`15 seconds`:k[g()]?.q})()),e(L,()=>n()===`review`?`Final score · `:``,R),e(L,()=>h.score(),z),e(L,()=>h.streak(),B),e(M,(()=>{var r=t(()=>n()===`review`);return()=>r()?m(p,{each:k,children:(t,n)=>(()=>{var r=O(),i=r.firstChild,a=i.nextSibling,o=a.nextSibling.nextSibling;return e(r,()=>t.q,i),e(r,()=>t.a,a),e(r,()=>h.answers()?.[n()]?.pick??`—`,o),r})()}):void 0})(),V),V._$$click=x,e(V,(()=>{var e=t(()=>n()===`play`);return()=>e()?`Lock answer`:n()===`review`?`Play again`:`Start round`})()),e(w,m(S,{form:u,idPrefix:`burst`}),null),i(()=>n()===`play`&&!h.answer(),e=>{r(V,`disabled`,e)}),w}n([`click`]);export{M as default};