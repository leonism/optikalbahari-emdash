import{a as e,n as t,t as n}from"./react-dom.DNVsitMh.js";import{B as r,C as i,E as a,F as o,G as s,H as c,I as l,K as u,L as d,P as f,R as p,S as m,U as h,V as g,W as _,_ as v,b as y,l as b,v as x,x as S,z as C}from"./api-path.BpsnMGBj.js";var w=e(t(),1),T=`input:not([inert]):not([inert] *),select:not([inert]):not([inert] *),textarea:not([inert]):not([inert] *),a[href]:not([inert]):not([inert] *),area[href]:not([inert]):not([inert] *),button:not([inert]):not([inert] *),[tabindex]:not(slot):not([inert]):not([inert] *),audio[controls]:not([inert]):not([inert] *),video[controls]:not([inert]):not([inert] *),[contenteditable=""]:not([inert]):not([inert] *),[contenteditable="true" i]:not([inert]):not([inert] *),[contenteditable="plaintext-only" i]:not([inert]):not([inert] *),details>summary:first-of-type:not([inert]):not([inert] *),details:not([inert]):not([inert] *)`,E=typeof Element>`u`,D=E?function(){}:Element.prototype.matches||Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector,O=!E&&Element.prototype.getRootNode?function(e){return e==null||e.getRootNode==null?void 0:e.getRootNode()}:function(e){return e?.ownerDocument},k=function(e,t){return t===void 0&&(t=!0),!!(e!=null&&e.hasAttribute!=null&&e.hasAttribute(`inert`))||t&&e&&(typeof e.closest==`function`?e.closest(`[inert]`):k(e.parentNode))},A=function(e){if(e.tagName!==`DIALOG`||!e.open)return!1;try{return D.call(e,`:modal`)}catch{return!1}},j=function(e){for(var t=e;t;){if(k(t,!1))return!0;if(A(t))return!1;var n=t.assignedSlot||t.parentNode;t=n?.nodeType===11&&n.host?n.host:n}return!1},M=function(e){var t,n=e==null||e.getAttribute==null||(t=e.getAttribute(`contenteditable`))==null?void 0:t.toLowerCase();return n===``||n===`true`||n===`plaintext-only`},N=function(e,t,n){if(k(e))return[];var r=Array.prototype.slice.apply(e.querySelectorAll(T));return t&&D.call(e,T)&&r.unshift(e),r=r.filter(n)},P=function(e,t,n){for(var r=[],i=Array.from(e);i.length;){var a=i.shift();if(!k(a,!1)){if(a.tagName===`SLOT`){var o=a.assignedElements(),s=P(o.length?o:a.children,!0,n);n.flatten?r.push.apply(r,s):r.push({scopeParent:a,candidates:s})}else{D.call(a,T)&&n.filter(a)&&(t||!e.includes(a))&&r.push(a);var c=a.shadowRoot||typeof n.getShadowRoot==`function`&&n.getShadowRoot(a),l=!k(c,!1)&&(!n.shadowRootFilter||n.shadowRootFilter(a));if(c&&l){var u=P(c===!0?a.children:c.children,!0,n);n.flatten?r.push.apply(r,u):r.push({scopeParent:a,candidates:u})}else i.unshift.apply(i,a.children)}}}return r},F=function(e){return!isNaN(parseInt(e.getAttribute(`tabindex`),10))},I=function(e){if(!e)throw Error(`No node provided`);return e.tabIndex<0&&(/^(AUDIO|VIDEO|DETAILS)$/.test(e.tagName)||M(e))&&!F(e)?0:e.tabIndex},L=function(e,t){var n=I(e);return n<0&&t&&!F(e)?0:n},ee=function(e,t){return e.tabIndex===t.tabIndex?e.documentOrder-t.documentOrder:e.tabIndex-t.tabIndex},R=function(e){return e.tagName===`INPUT`},te=function(e){return R(e)&&e.type===`hidden`},z=function(e){return e.tagName===`DETAILS`&&Array.prototype.slice.apply(e.children).some(function(e){return e.tagName===`SUMMARY`})},B=function(e,t){for(var n=0;n<e.length;n++)if(e[n].checked&&e[n].form===t)return e[n]},V=function(e){if(!e.name)return!0;var t=e.form||O(e),n=function(e){return t.querySelectorAll(`input[type="radio"][name="`+e+`"]`)},r;if(typeof window<`u`&&window.CSS!==void 0&&typeof window.CSS.escape==`function`)r=n(window.CSS.escape(e.name));else try{r=n(e.name)}catch(e){return console.error(`Looks like you have a radio button with a name attribute containing invalid CSS selector characters and need the CSS.escape polyfill: %s`,e.message),!1}var i=B(r,e.form);return!i||i===e},H=function(e){return R(e)&&e.type===`radio`},ne=function(e){return H(e)&&!V(e)},re=function(e){var t=e.getBoundingClientRect(),n=t.width,r=t.height;return n===0&&r===0},ie=function(e,t){var n=t.displayCheck,r=t.getShadowRoot;if(n===`full-native`&&`checkVisibility`in e)return!e.checkVisibility({checkOpacity:!1,opacityProperty:!1,contentVisibilityAuto:!0,visibilityProperty:!0,checkVisibilityCSS:!0});var i=getComputedStyle(e).visibility;if(i===`hidden`||i===`collapse`)return!0;var a=D.call(e,`details>summary:first-of-type`)?e.parentElement:e;if(D.call(a,`details:not([open]) *`))return!0;if(!n||n===`full`||n===`full-native`||n===`legacy-full`){if(typeof r==`function`){for(var o=e;e;){var s=e.parentElement,c=O(e);if(s&&!s.shadowRoot&&r(s)===!0)return re(e);e=e.assignedSlot?e.assignedSlot:!s&&c!==e.ownerDocument?c.host:s}e=o}if(e.isConnected)return!e.getClientRects().length;if(n!==`legacy-full`)return!0}else if(n===`non-zero-area`)return re(e);return!1},ae=function(e){if(/^(INPUT|BUTTON|SELECT|TEXTAREA)$/.test(e.tagName))for(var t=e.parentElement;t;){if(t.tagName===`FIELDSET`&&t.disabled){for(var n=0;n<t.children.length;n++){var r=t.children.item(n);if(r.tagName===`LEGEND`)return D.call(t,`fieldset[disabled] *`)?!0:!r.contains(e)}return!0}t=t.parentElement}return!1},oe=function(e,t){return!(t.disabled||te(t)||ie(t,e)||z(t)||ae(t))},se=function(e,t){return!(ne(t)||I(t)<0||!oe(e,t))},ce=function(e){var t=parseInt(e.getAttribute(`tabindex`),10);return!!(isNaN(t)||t>=0)},le=function(e){var t=[],n=[];return e.forEach(function(e,r){var i=!!e.scopeParent,a=i?e.scopeParent:e,o=L(a,i),s=i?le(e.candidates):a;o===0?i?t.push.apply(t,s):t.push(a):n.push({documentOrder:r,tabIndex:o,item:e,isScope:i,content:s})}),n.sort(ee).reduce(function(e,t){return t.isScope?e.push.apply(e,t.content):e.push(t.content),e},[]).concat(t)},ue=function(e,t){return t||={},le(t.getShadowRoot?P([e],t.includeContainer,{filter:se.bind(null,t),flatten:!1,getShadowRoot:t.getShadowRoot,shadowRootFilter:ce}):N(e,t.includeContainer,se.bind(null,t)))},de=function(e,t){return(t||={}).getShadowRoot?P([e],t.includeContainer,{filter:oe.bind(null,t),flatten:!0,getShadowRoot:t.getShadowRoot}):N(e,t.includeContainer,oe.bind(null,t))},et=function(e,t){if(t||={},!e)throw Error(`No node provided`);return D.call(e,T)===!1||j(e)?!1:se(t,e)};function tt(){let e=navigator.userAgentData;return e!=null&&e.platform?e.platform:navigator.platform}function nt(){let e=navigator.userAgentData;return e&&Array.isArray(e.brands)?e.brands.map(e=>{let{brand:t,version:n}=e;return t+`/`+n}).join(` `):navigator.userAgent}function rt(){return/apple/i.test(navigator.vendor)}function it(){let e=/android/i;return e.test(tt())||e.test(nt())}function at(){return nt().includes(`jsdom/`)}var ot=`data-floating-ui-focusable`,st=`input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])`,ct=`ArrowLeft`,lt=`ArrowRight`,ut=`ArrowUp`,dt=`ArrowDown`;function U(e){let t=e.activeElement;for(;((n=t)==null||(n=n.shadowRoot)==null?void 0:n.activeElement)!=null;){var n;t=t.shadowRoot.activeElement}return t}function W(e,t){if(!e||!t)return!1;let n=t.getRootNode==null?void 0:t.getRootNode();if(e.contains(t))return!0;if(n&&_(n)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function G(e){return`composedPath`in e?e.composedPath()[0]:e.target}function en(e,t){if(t==null)return!1;if(`composedPath`in e)return e.composedPath().includes(t);let n=e;return n.target!=null&&t.contains(n.target)}function K(e){return e?.ownerDocument||document}function tn(e){return g(e)&&e.matches(st)}function nn(e){return e?e.getAttribute(`role`)===`combobox`&&tn(e):!1}function rn(e){if(!e||at())return!0;try{return e.matches(`:focus-visible`)}catch{return!0}}function an(e){return e?e.hasAttribute(ot)?e:e.querySelector(`[`+ot+`]`)||e:null}function on(e,t,n){return n===void 0&&(n=!0),e.filter(e=>e.parentId===t&&(!n||e.context?.open)).flatMap(t=>[t,...on(e,t.id,n)])}function sn(e,t){let n,r=-1;function i(t,a){a>r&&(n=t,r=a),on(e,t).forEach(e=>{i(e.id,a+1)})}return i(t,0),e.find(e=>e.id===n)}function cn(e,t){let n=[],r=e.find(e=>e.id===t)?.parentId;for(;r;){let t=e.find(e=>e.id===r);r=t?.parentId,t&&(n=n.concat(t))}return n}function q(e){e.preventDefault(),e.stopPropagation()}function ln(e){return e.mozInputSource===0&&e.isTrusted?!0:it()&&e.pointerType?e.type===`click`&&e.buttons===1:e.detail===0&&!e.pointerType}function un(e){return at()?!1:!it()&&e.width===0&&e.height===0||it()&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType===`mouse`||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType===`touch`}function dn(e,t){let n=[`mouse`,`pen`];return t||n.push(``,void 0),n.includes(e)}var J=typeof document<`u`?w.useLayoutEffect:function(){};function Y(e){let t=w.useRef(e);return J(()=>{t.current=e}),t}var er={...w}.useInsertionEffect||(e=>e());function X(e){let t=w.useRef(()=>{});return er(()=>{t.current=e}),w.useCallback(function(){var e=[...arguments];return t.current==null?void 0:t.current(...e)},[])}function tr(e,t,n){return Math.floor(e/t)!==n}function nr(e,t){return t<0||t>=e.current.length}function rr(e,t){return Z(e,{disabledIndices:t})}function ir(e,t){return Z(e,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function Z(e,t){let{startingIndex:n=-1,decrement:r=!1,disabledIndices:i,amount:a=1}=t===void 0?{}:t,o=n;do o+=r?-a:a;while(o>=0&&o<=e.current.length-1&&cr(e,o,i));return o}function ar(e,t){let{event:n,orientation:r,loop:i,rtl:a,cols:o,disabledIndices:s,minIndex:c,maxIndex:l,prevIndex:u,stopEvent:d=!1}=t,p=u;if(n.key===ut){if(d&&q(n),u===-1)p=l;else if(p=Z(e,{startingIndex:p,amount:o,decrement:!0,disabledIndices:s}),i&&(u-o<c||p<0)){let e=u%o,t=l%o,n=l-(t-e);p=t===e?l:t>e?n:n-o}nr(e,p)&&(p=u)}if(n.key===dt&&(d&&q(n),u===-1?p=c:(p=Z(e,{startingIndex:u,amount:o,disabledIndices:s}),i&&u+o>l&&(p=Z(e,{startingIndex:u%o-o,amount:o,disabledIndices:s}))),nr(e,p)&&(p=u)),r===`both`){let t=f(u/o);n.key===(a?ct:lt)&&(d&&q(n),u%o===o-1?i&&(p=Z(e,{startingIndex:u-u%o-1,disabledIndices:s})):(p=Z(e,{startingIndex:u,disabledIndices:s}),i&&tr(p,o,t)&&(p=Z(e,{startingIndex:u-u%o-1,disabledIndices:s}))),tr(p,o,t)&&(p=u)),n.key===(a?lt:ct)&&(d&&q(n),u%o===0?i&&(p=Z(e,{startingIndex:u+(o-u%o),decrement:!0,disabledIndices:s})):(p=Z(e,{startingIndex:u,decrement:!0,disabledIndices:s}),i&&tr(p,o,t)&&(p=Z(e,{startingIndex:u+(o-u%o),decrement:!0,disabledIndices:s}))),tr(p,o,t)&&(p=u));let r=f(l/o)===t;nr(e,p)&&(p=i&&r?n.key===(a?lt:ct)?l:Z(e,{startingIndex:u-u%o-1,disabledIndices:s}):u)}return p}function or(e,t,n){let r=[],i=0;return e.forEach((e,a)=>{let{width:o,height:s}=e,c=!1;for(n&&(i=0);!c;){let e=[];for(let n=0;n<o;n++)for(let r=0;r<s;r++)e.push(i+n+r*t);i%t+o<=t&&e.every(e=>r[e]==null)?(e.forEach(e=>{r[e]=a}),c=!0):i++}}),[...r]}function sr(e,t,n,r,i){if(e===-1)return-1;let a=n.indexOf(e),o=t[e];switch(i){case`tl`:return a;case`tr`:return o?a+o.width-1:a;case`bl`:return o?a+(o.height-1)*r:a;case`br`:return n.lastIndexOf(e)}}function cr(e,t,n){if(typeof n==`function`)return n(t);if(n)return n.includes(t);let r=e.current[t];return r==null||r.hasAttribute(`disabled`)||r.getAttribute(`aria-disabled`)===`true`}var lr=()=>({getShadowRoot:!0,displayCheck:typeof ResizeObserver==`function`&&ResizeObserver.toString().includes(`[native code]`)?`full`:`none`});function ur(e,t){let n=ue(e,lr()),r=n.length;if(r===0)return;let i=U(K(e)),a=n.indexOf(i);return n[a===-1?t===1?0:r-1:a+t]}function dr(e){return ur(K(e).body,1)||e}function ei(e){return ur(K(e).body,-1)||e}function ti(e,t){let n=t||e.currentTarget,r=e.relatedTarget;return!r||!W(n,r)}function ni(e){ue(e,lr()).forEach(e=>{e.dataset.tabindex=e.getAttribute(`tabindex`)||``,e.setAttribute(`tabindex`,`-1`)})}function ri(e){e.querySelectorAll(`[data-tabindex]`).forEach(e=>{let t=e.dataset.tabindex;delete e.dataset.tabindex,t?e.setAttribute(`tabindex`,t):e.removeAttribute(`tabindex`)})}var Q=u(),ii=e(n(),1);function ai(e){let t=w.useRef(void 0),n=w.useCallback(t=>{let n=e.map(e=>{if(e!=null){if(typeof e==`function`){let n=e,r=n(t);return typeof r==`function`?r:()=>{n(null)}}return e.current=t,()=>{e.current=null}}});return()=>{n.forEach(e=>e?.())}},e);return w.useMemo(()=>e.every(e=>e==null)?null:e=>{t.current&&=(t.current(),void 0),e!=null&&(t.current=n(e))},e)}var oi=`data-floating-ui-focusable`,si=`active`,ci=`selected`,li=`ArrowLeft`,ui=`ArrowRight`,di=`ArrowUp`,ea=`ArrowDown`,ta=[li,ui],na=[di,ea];[...ta,...na];var ra={...w},ia=!1,aa=0,oa=()=>`floating-ui-`+Math.random().toString(36).slice(2,6)+aa++,sa=ra.useId||function(){let[e,t]=w.useState(()=>ia?oa():void 0);return J(()=>{e??t(oa())},[]),w.useEffect(()=>{ia=!0},[]),e};function ca(){let e=new Map;return{emit(t,n){var r;(r=e.get(t))==null||r.forEach(e=>e(n))},on(t,n){e.has(t)||e.set(t,new Set),e.get(t).add(n)},off(t,n){var r;(r=e.get(t))==null||r.delete(n)}}}var la=w.createContext(null),ua=w.createContext(null),da=()=>w.useContext(la)?.id||null,eo=()=>w.useContext(ua);function to(e){return`data-floating-ui-`+e}function $(e){e.current!==-1&&(clearTimeout(e.current),e.current=-1)}var no=to(`safe-polygon`);function ro(e,t,n){if(n&&!dn(n))return 0;if(typeof e==`number`)return e;if(typeof e==`function`){let n=e();return typeof n==`number`?n:n?.[t]}return e?.[t]}function io(e){return typeof e==`function`?e():e}function ao(e,t){t===void 0&&(t={});let{open:n,onOpenChange:i,dataRef:a,events:o,elements:s}=e,{enabled:c=!0,delay:l=0,handleClose:u=null,mouseOnly:d=!1,restMs:f=0,move:p=!0}=t,m=eo(),h=da(),g=Y(u),_=Y(l),v=Y(n),y=Y(f),b=w.useRef(),x=w.useRef(-1),S=w.useRef(),C=w.useRef(-1),T=w.useRef(!0),E=w.useRef(!1),D=w.useRef(()=>{}),O=w.useRef(!1),k=X(()=>{let e=a.current.openEvent?.type;return e?.includes(`mouse`)&&e!==`mousedown`});w.useEffect(()=>{if(!c)return;function e(e){let{open:t}=e;t||($(x),$(C),T.current=!0,O.current=!1)}return o.on(`openchange`,e),()=>{o.off(`openchange`,e)}},[c,o]),w.useEffect(()=>{if(!c||!g.current||!n)return;function e(e){k()&&i(!1,e,`hover`)}let t=K(s.floating).documentElement;return t.addEventListener(`mouseleave`,e),()=>{t.removeEventListener(`mouseleave`,e)}},[s.floating,n,i,c,g,k]);let A=w.useCallback(function(e,t,n){t===void 0&&(t=!0),n===void 0&&(n=`hover`);let r=ro(_.current,`close`,b.current);r&&!S.current?($(x),x.current=window.setTimeout(()=>i(!1,e,n),r)):t&&($(x),i(!1,e,n))},[_,i]),j=X(()=>{D.current(),S.current=void 0}),M=X(()=>{if(E.current){let e=K(s.floating).body;e.style.pointerEvents=``,e.removeAttribute(no),E.current=!1}}),N=X(()=>a.current.openEvent?[`click`,`mousedown`].includes(a.current.openEvent.type):!1);w.useEffect(()=>{if(!c)return;function e(e){if($(x),T.current=!1,d&&!dn(b.current)||io(y.current)>0&&!ro(_.current,`open`))return;let t=ro(_.current,`open`,b.current);t?x.current=window.setTimeout(()=>{v.current||i(!0,e,`hover`)},t):n||i(!0,e,`hover`)}function t(e){if(N()){M();return}D.current();let t=K(s.floating);if($(C),O.current=!1,g.current&&a.current.floatingContext){n||$(x),S.current=g.current({...a.current.floatingContext,tree:m,x:e.clientX,y:e.clientY,onClose(){M(),j(),N()||A(e,!0,`safe-polygon`)}});let r=S.current;t.addEventListener(`mousemove`,r),D.current=()=>{t.removeEventListener(`mousemove`,r)}}else b.current===`touch`&&W(s.floating,e.relatedTarget)||A(e)}function o(e){N()||a.current.floatingContext&&(g.current==null||g.current({...a.current.floatingContext,tree:m,x:e.clientX,y:e.clientY,onClose(){M(),j(),N()||A(e)}})(e))}function l(){$(x)}function u(e){N()||A(e,!1)}if(r(s.domReference)){let r=s.domReference,i=s.floating;return n&&r.addEventListener(`mouseleave`,o),p&&r.addEventListener(`mousemove`,e,{once:!0}),r.addEventListener(`mouseenter`,e),r.addEventListener(`mouseleave`,t),i&&(i.addEventListener(`mouseleave`,o),i.addEventListener(`mouseenter`,l),i.addEventListener(`mouseleave`,u)),()=>{n&&r.removeEventListener(`mouseleave`,o),p&&r.removeEventListener(`mousemove`,e),r.removeEventListener(`mouseenter`,e),r.removeEventListener(`mouseleave`,t),i&&(i.removeEventListener(`mouseleave`,o),i.removeEventListener(`mouseenter`,l),i.removeEventListener(`mouseleave`,u))}}},[s,c,e,d,p,A,j,M,i,n,v,m,_,g,a,N,y]),J(()=>{var e;if(c&&n&&(e=g.current)!=null&&(e=e.__options)!=null&&e.blockPointerEvents&&k()){E.current=!0;let e=s.floating;if(r(s.domReference)&&e){var t;let n=K(s.floating).body;n.setAttribute(no,``);let r=s.domReference,i=m==null||(t=m.nodesRef.current.find(e=>e.id===h))==null||(t=t.context)==null?void 0:t.elements.floating;return i&&(i.style.pointerEvents=``),n.style.pointerEvents=`none`,r.style.pointerEvents=`auto`,e.style.pointerEvents=`auto`,()=>{n.style.pointerEvents=``,r.style.pointerEvents=``,e.style.pointerEvents=``}}}},[c,n,h,s,m,g,k]),J(()=>{n||(b.current=void 0,O.current=!1,j(),M())},[n,j,M]),w.useEffect(()=>()=>{j(),$(x),$(C),M()},[c,s.domReference,j,M]);let P=w.useMemo(()=>{function e(e){b.current=e.pointerType}return{onPointerDown:e,onPointerEnter:e,onMouseMove(e){let{nativeEvent:t}=e;function r(){!T.current&&!v.current&&i(!0,t,`hover`)}d&&!dn(b.current)||n||io(y.current)===0||O.current&&e.movementX**2+e.movementY**2<2||($(C),b.current===`touch`?r():(O.current=!0,C.current=window.setTimeout(r,io(y.current))))}}},[d,i,n,v,y]);return w.useMemo(()=>c?{reference:P}:{},[c,P])}var oo=w.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeoutIdRef:{current:-1},currentIdRef:{current:null},currentContextRef:{current:null}});function so(e){let{children:t,delay:n,timeoutMs:r=0}=e,i=w.useRef(n),a=w.useRef(n),o=w.useRef(null),s=w.useRef(null),c=w.useRef(-1);return Q.jsx(oo.Provider,{value:w.useMemo(()=>({hasProvider:!0,delayRef:i,initialDelayRef:a,currentIdRef:o,timeoutMs:r,currentContextRef:s,timeoutIdRef:c}),[r]),children:t})}function co(e,t){t===void 0&&(t={});let{open:n,onOpenChange:r,floatingId:i}=e,{enabled:a=!0}=t,{currentIdRef:o,delayRef:s,timeoutMs:c,initialDelayRef:l,currentContextRef:u,hasProvider:d,timeoutIdRef:f}=w.useContext(oo),[p,m]=w.useState(!1);return J(()=>{function e(){var e;m(!1),(e=u.current)==null||e.setIsInstantPhase(!1),o.current=null,u.current=null,s.current=l.current}if(a&&o.current&&!n&&o.current===i){if(m(!1),c)return f.current=window.setTimeout(e,c),()=>{clearTimeout(f.current)};e()}},[a,n,i,o,s,c,l,u,f]),J(()=>{if(!a||!n)return;let e=u.current,t=o.current;u.current={onOpenChange:r,setIsInstantPhase:m},o.current=i,s.current={open:0,close:ro(l.current,`close`)},t!==null&&t!==i?($(f),m(!0),e?.setIsInstantPhase(!0),e?.onOpenChange(!1)):(m(!1),e?.setIsInstantPhase(!1))},[a,n,i,r,o,s,c,l,u,f]),J(()=>()=>{u.current=null},[u]),w.useMemo(()=>({hasProvider:d,delayRef:s,isInstantPhase:p}),[d,s,p])}var lo=0;function uo(e,t){t===void 0&&(t={});let{preventScroll:n=!1,cancelPrevious:r=!0,sync:i=!1}=t;r&&cancelAnimationFrame(lo);let a=()=>e?.focus({preventScroll:n});i?a():lo=requestAnimationFrame(a)}var es={inert:new WeakMap,"aria-hidden":new WeakMap,none:new WeakMap};function ts(e){return e===`inert`?es.inert:e===`aria-hidden`?es[`aria-hidden`]:es.none}var ns=new WeakSet,rs={},is=0,as=()=>typeof HTMLElement<`u`&&`inert`in HTMLElement.prototype;function os(e){return e?_(e)?e.host:os(e.parentNode):null}var ss=(e,t)=>t.map(t=>{if(e.contains(t))return t;let n=os(t);return e.contains(n)?n:null}).filter(e=>e!=null);function cs(e,t,n,r){let i=`data-floating-ui-inert`,a=r?`inert`:n?`aria-hidden`:null,o=ss(t,e),s=new Set,c=new Set(o),u=[];rs[i]||(rs[i]=new WeakMap);let d=rs[i];o.forEach(f),p(t),s.clear();function f(e){e&&!s.has(e)&&(s.add(e),e.parentNode&&f(e.parentNode))}function p(e){e&&!c.has(e)&&[].forEach.call(e.children,e=>{if(l(e)!==`script`){if(s.has(e))p(e);else{let t=a?e.getAttribute(a):null,n=t!==null&&t!==`false`,r=ts(a),o=(r.get(e)||0)+1,s=(d.get(e)||0)+1;r.set(e,o),d.set(e,s),u.push(e),o===1&&n&&ns.add(e),s===1&&e.setAttribute(i,``),!n&&a&&e.setAttribute(a,a===`inert`?``:`true`)}}})}return is++,()=>{u.forEach(e=>{let t=ts(a),n=(t.get(e)||0)-1,r=(d.get(e)||0)-1;t.set(e,n),d.set(e,r),n||(!ns.has(e)&&a&&e.removeAttribute(a),ns.delete(e)),r||e.removeAttribute(i)}),--is||(es.inert=new WeakMap,es[`aria-hidden`]=new WeakMap,es.none=new WeakMap,ns=new WeakSet,rs={})}}function ls(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!1);let r=function(e){return e?.ownerDocument||document}(e[0]).body;return cs(e.concat(Array.from(r.querySelectorAll(`[aria-live],[role="status"],output`))),r,t,n)}var us={border:0,clip:`rect(0 0 0 0)`,height:`1px`,margin:`-1px`,overflow:`hidden`,padding:0,position:`fixed`,whiteSpace:`nowrap`,width:`1px`,top:0,left:0},ds=w.forwardRef(function(e,t){let[n,r]=w.useState();J(()=>{rt()&&r(`button`)},[]);let i={ref:t,tabIndex:0,role:n,"aria-hidden":!n||void 0,[to(`focus-guard`)]:``,style:us};return Q.jsx(`span`,{...e,...i})}),ec={clipPath:`inset(50%)`,position:`fixed`,top:0,left:0},tc=w.createContext(null),nc=to(`portal`);function rc(e){e===void 0&&(e={});let{id:t,root:n}=e,r=sa(),i=ac(),[a,o]=w.useState(null),s=w.useRef(null);return J(()=>()=>{a?.remove(),queueMicrotask(()=>{s.current=null})},[a]),J(()=>{if(!r||s.current)return;let e=t?document.getElementById(t):null;if(!e)return;let n=document.createElement(`div`);n.id=r,n.setAttribute(nc,``),e.appendChild(n),s.current=n,o(n)},[t,r]),J(()=>{if(n===null||!r||s.current)return;let e=n||i?.portalNode;e&&!h(e)&&(e=e.current),e||=document.body;let a=null;t&&(a=document.createElement(`div`),a.id=t,e.appendChild(a));let c=document.createElement(`div`);c.id=r,c.setAttribute(nc,``),(e=a||e).appendChild(c),s.current=c,o(c)},[t,n,r,i]),a}function ic(e){let{children:t,id:n,root:r,preserveTabOrder:i=!0}=e,a=rc({id:n,root:r}),[o,s]=w.useState(null),c=w.useRef(null),l=w.useRef(null),u=w.useRef(null),d=w.useRef(null),f=o?.modal,p=o?.open,m=!!o&&!o.modal&&o.open&&i&&!!(r||a);return w.useEffect(()=>{if(!a||!i||f)return;function e(e){a&&ti(e)&&(e.type===`focusin`?ri:ni)(a)}return a.addEventListener(`focusin`,e,!0),a.addEventListener(`focusout`,e,!0),()=>{a.removeEventListener(`focusin`,e,!0),a.removeEventListener(`focusout`,e,!0)}},[a,i,f]),w.useEffect(()=>{a&&(p||ri(a))},[p,a]),Q.jsxs(tc.Provider,{value:w.useMemo(()=>({preserveTabOrder:i,beforeOutsideRef:c,afterOutsideRef:l,beforeInsideRef:u,afterInsideRef:d,portalNode:a,setFocusManagerState:s}),[i,a]),children:[m&&a&&Q.jsx(ds,{"data-type":`outside`,ref:c,onFocus:e=>{if(ti(e,a)){var t;(t=u.current)==null||t.focus()}else ei(o?o.domReference:null)?.focus()}}),m&&a&&Q.jsx(`span`,{"aria-owns":a.id,style:ec}),a&&ii.createPortal(t,a),m&&a&&Q.jsx(ds,{"data-type":`outside`,ref:l,onFocus:e=>{if(ti(e,a)){var t;(t=d.current)==null||t.focus()}else dr(o?o.domReference:null)?.focus(),o!=null&&o.closeOnFocusOut&&o?.onOpenChange(!1,e.nativeEvent,`focus-out`)}})]})}var ac=()=>w.useContext(tc);function oc(e){return w.useMemo(()=>t=>{e.forEach(e=>{e&&(e.current=t)})},e)}var sc=20,cc=[];function lc(){cc=cc.filter(e=>e.deref()?.isConnected)}function uc(){return lc(),cc[cc.length-1]?.deref()}function dc(e,t){var n;if(!t.current.includes(`floating`)&&!((n=e.getAttribute(`role`))!=null&&n.includes(`dialog`)))return;let r=lr(),i=de(e,r).filter(e=>{let t=e.getAttribute(`data-tabindex`)||``;return et(e,r)||e.hasAttribute(`data-tabindex`)&&!t.startsWith(`-`)}),a=e.getAttribute(`tabindex`);t.current.includes(`floating`)||i.length===0?a!==`0`&&e.setAttribute(`tabindex`,`0`):(a!==`-1`||e.hasAttribute(`data-tabindex`)&&e.getAttribute(`data-tabindex`)!==`-1`)&&(e.setAttribute(`tabindex`,`-1`),e.setAttribute(`data-tabindex`,`-1`))}var el=w.forwardRef(function(e,t){return Q.jsx(`button`,{...e,type:`button`,ref:t,tabIndex:-1,style:us})});function tl(e){let{context:t,children:n,disabled:r=!1,order:i=[`content`],guards:a=!0,initialFocus:o=0,returnFocus:s=!0,restoreFocus:c=!1,modal:u=!0,visuallyHiddenDismiss:d=!1,closeOnFocusOut:f=!0,outsideElementsInert:p=!1,getInsideElements:m=()=>[]}=e,{open:h,onOpenChange:_,events:v,dataRef:y,elements:{domReference:b,floating:x}}=t,S=X(()=>y.current.floatingContext?.nodeId),C=X(m),T=typeof o==`number`&&o<0,E=nn(b)&&T,D=as(),O=!D||a,k=!O||D&&p,A=Y(i),j=Y(o),M=Y(s),N=eo(),P=ac(),F=w.useRef(null),I=w.useRef(null),L=w.useRef(!1),ee=w.useRef(!1),R=w.useRef(-1),te=w.useRef(-1),z=P!=null,B=an(x),V=X(function(e){return e===void 0&&(e=B),e?ue(e,lr()):[]}),H=X(e=>{let t=V(e);return A.current.map(e=>b&&e===`reference`?b:B&&e===`floating`?B:t).filter(Boolean).flat()});w.useEffect(()=>{if(r||!u)return;function e(e){if(e.key===`Tab`){W(B,U(K(B)))&&V().length===0&&!E&&q(e);let t=H(),n=G(e);A.current[0]===`reference`&&n===b&&(q(e),e.shiftKey?uo(t[t.length-1]):uo(t[1])),A.current[1]===`floating`&&n===B&&e.shiftKey&&(q(e),uo(t[0]))}}let t=K(B);return t.addEventListener(`keydown`,e),()=>{t.removeEventListener(`keydown`,e)}},[r,b,B,u,A,E,V,H]),w.useEffect(()=>{if(r||!x)return;function e(e){let t=G(e),n=V().indexOf(t);n!==-1&&(R.current=n)}return x.addEventListener(`focusin`,e),()=>{x.removeEventListener(`focusin`,e)}},[r,x,V]),w.useEffect(()=>{if(r||!f)return;function e(){ee.current=!0,setTimeout(()=>{ee.current=!1})}function t(e){let t=e.relatedTarget,n=e.currentTarget,r=G(e);queueMicrotask(()=>{let i=S(),a=!(W(b,t)||W(x,t)||W(t,x)||W(P?.portalNode,t)||t!=null&&t.hasAttribute(to(`focus-guard`))||N&&(on(N.nodesRef.current,i).find(e=>W(e.context?.elements.floating,t)||W(e.context?.elements.domReference,t))||cn(N.nodesRef.current,i).find(e=>[e.context?.elements.floating,an(e.context?.elements.floating)].includes(t)||e.context?.elements.domReference===t)));if(n===b&&B&&dc(B,A),c&&n!==b&&!(r!=null&&r.isConnected)&&U(K(B))===K(B).body){g(B)&&B.focus();let e=R.current,t=V(),n=t[e]||t[t.length-1]||B;g(n)&&n.focus()}y.current.insideReactTree?y.current.insideReactTree=!1:(E||!u)&&t&&a&&!ee.current&&t!==uc()&&(L.current=!0,_(!1,e,`focus-out`))})}let n=!(N||!P);function i(){$(te),y.current.insideReactTree=!0,te.current=window.setTimeout(()=>{y.current.insideReactTree=!1})}if(x&&g(b))return b.addEventListener(`focusout`,t),b.addEventListener(`pointerdown`,e),x.addEventListener(`focusout`,t),n&&x.addEventListener(`focusout`,i,!0),()=>{b.removeEventListener(`focusout`,t),b.removeEventListener(`pointerdown`,e),x.removeEventListener(`focusout`,t),n&&x.removeEventListener(`focusout`,i,!0)}},[r,b,x,B,u,N,P,_,f,c,V,E,S,A,y]);let ne=w.useRef(null),re=w.useRef(null),ie=oc([ne,P?.beforeInsideRef]),ae=oc([re,P?.afterInsideRef]);w.useEffect(()=>{var e,t;if(r||!x)return;let n=Array.from((P==null||(e=P.portalNode)==null?void 0:e.querySelectorAll(`[`+to(`portal`)+`]`))||[]),i=(t=(N?cn(N.nodesRef.current,S()):[]).find(e=>nn(e.context?.elements.domReference||null)))==null||(t=t.context)==null?void 0:t.elements.domReference,a=[x,i,...n,...C(),F.current,I.current,ne.current,re.current,P?.beforeOutsideRef.current,P?.afterOutsideRef.current,A.current.includes(`reference`)||E?b:null].filter(e=>e!=null),o=u||E?ls(a,!k,k):ls(a);return()=>{o()}},[r,b,x,u,A,P,E,O,k,N,S,C]),J(()=>{if(r||!g(B))return;let e=U(K(B));queueMicrotask(()=>{let t=H(B),n=j.current,r=(typeof n==`number`?t[n]:n.current)||B,i=W(B,e);!T&&!i&&h&&uo(r,{preventScroll:r===B})})},[r,h,B,T,H,j]),J(()=>{if(r||!B)return;let e=K(B);(function(e){lc(),e&&l(e)!==`body`&&(cc.push(new WeakRef(e)),cc.length>sc&&(cc=cc.slice(-20)))})(U(e));function t(e){let{reason:t,event:n,nested:r}=e;if([`hover`,`safe-polygon`].includes(t)&&n.type===`mouseleave`&&(L.current=!0),t===`outside-press`){if(r)L.current=!1;else if(ln(n)||un(n))L.current=!1;else{let e=!1;document.createElement(`div`).focus({get preventScroll(){return e=!0,!1}}),e?L.current=!1:L.current=!0}}}v.on(`openchange`,t);let n=e.createElement(`span`);n.setAttribute(`tabindex`,`-1`),n.setAttribute(`aria-hidden`,`true`),Object.assign(n.style,us),z&&b&&b.insertAdjacentElement(`afterend`,n);function i(){if(typeof M.current==`boolean`){let e=b||uc();return e&&e.isConnected?e:n}return M.current.current||n}return()=>{v.off(`openchange`,t);let r=U(e),a=W(x,r)||N&&on(N.nodesRef.current,S(),!1).some(e=>W(e.context?.elements.floating,r)),o=i();queueMicrotask(()=>{let t=function(e){let t=lr();return et(e,t)?e:ue(e,t)[0]||e}(o);M.current&&!L.current&&g(t)&&(t===r||r===e.body||a)&&t.focus({preventScroll:!0}),n.remove()})}},[r,x,B,M,y,v,N,z,b,S]),w.useEffect(()=>(queueMicrotask(()=>{L.current=!1}),()=>{queueMicrotask(lc)}),[r]),J(()=>{if(!r&&P)return P.setFocusManagerState({modal:u,closeOnFocusOut:f,open:h,onOpenChange:_,domReference:b}),()=>{P.setFocusManagerState(null)}},[r,P,u,h,_,f,b]),J(()=>{r||B&&dc(B,A)},[r,B,A]);function oe(e){return r||!d||!u?null:Q.jsx(el,{ref:e===`start`?F:I,onClick:e=>_(!1,e.nativeEvent),children:typeof d==`string`?d:`Dismiss`})}let se=!r&&O&&(!u||!E)&&(z||u);return Q.jsxs(Q.Fragment,{children:[se&&Q.jsx(ds,{"data-type":`inside`,ref:ie,onFocus:e=>{if(u){let e=H();uo(i[0]===`reference`?e[0]:e[e.length-1])}else if(P!=null&&P.preserveTabOrder&&P.portalNode){if(L.current=!1,ti(e,P.portalNode))dr(b)?.focus();else{var t;(t=P.beforeOutsideRef.current)==null||t.focus()}}}}),!E&&oe(`start`),n,oe(`end`),se&&Q.jsx(ds,{"data-type":`inside`,ref:ae,onFocus:e=>{if(u)uo(H()[0]);else if(P!=null&&P.preserveTabOrder&&P.portalNode){if(f&&(L.current=!0),ti(e,P.portalNode))ei(b)?.focus();else{var t;(t=P.afterOutsideRef.current)==null||t.focus()}}}})]})}function nl(e){return g(e.target)&&e.target.tagName===`BUTTON`}function rl(e){return tn(e)}function il(e,t){t===void 0&&(t={});let{open:n,onOpenChange:r,dataRef:i,elements:{domReference:a}}=e,{enabled:o=!0,event:s=`click`,toggle:c=!0,ignoreMouse:l=!1,keyboardHandlers:u=!0,stickIfOpen:d=!0}=t,f=w.useRef(),p=w.useRef(!1),m=w.useMemo(()=>({onPointerDown(e){f.current=e.pointerType},onMouseDown(e){let t=f.current;e.button===0&&s!==`click`&&(dn(t,!0)&&l||(n&&c&&(!(i.current.openEvent&&d)||i.current.openEvent.type===`mousedown`)?r(!1,e.nativeEvent,`click`):(e.preventDefault(),r(!0,e.nativeEvent,`click`))))},onClick(e){let t=f.current;s===`mousedown`&&f.current?f.current=void 0:dn(t,!0)&&l||(n&&c&&(!(i.current.openEvent&&d)||i.current.openEvent.type===`click`)?r(!1,e.nativeEvent,`click`):r(!0,e.nativeEvent,`click`))},onKeyDown(e){f.current=void 0,e.defaultPrevented||!u||nl(e)||(e.key===` `&&!rl(a)&&(e.preventDefault(),p.current=!0),function(e){return g(e.target)&&e.target.tagName===`A`}(e)||e.key===`Enter`&&r(!(n&&c),e.nativeEvent,`click`))},onKeyUp(e){e.defaultPrevented||!u||nl(e)||rl(a)||e.key===` `&&p.current&&(p.current=!1,r(!(n&&c),e.nativeEvent,`click`))}}),[i,a,s,l,u,r,n,d,c]);return w.useMemo(()=>o?{reference:m}:{},[o,m])}var al={pointerdown:`onPointerDown`,mousedown:`onMouseDown`,click:`onClick`},ol={pointerdown:`onPointerDownCapture`,mousedown:`onMouseDownCapture`,click:`onClickCapture`},sl=e=>({escapeKey:typeof e==`boolean`?e:e?.escapeKey??!1,outsidePress:typeof e==`boolean`?e:e?.outsidePress??!0});function cl(e,t){t===void 0&&(t={});let{open:n,onOpenChange:i,elements:a,dataRef:l}=e,{enabled:u=!0,escapeKey:f=!0,outsidePress:m=!0,outsidePressEvent:h=`pointerdown`,referencePress:_=!1,referencePressEvent:v=`pointerdown`,ancestorScroll:y=!1,bubbles:b,capture:x}=t,S=eo(),C=X(typeof m==`function`?m:()=>!1),T=typeof m==`function`?C:m,E=w.useRef(!1),{escapeKey:D,outsidePress:O}=sl(b),{escapeKey:k,outsidePress:A}=sl(x),j=w.useRef(!1),M=X(e=>{if(!n||!u||!f||e.key!==`Escape`||j.current)return;let t=l.current.floatingContext?.nodeId,r=S?on(S.nodesRef.current,t):[];if(!D&&(e.stopPropagation(),r.length>0)){let e=!0;if(r.forEach(t=>{var n;(n=t.context)!=null&&n.open&&!t.context.dataRef.current.__escapeKeyBubbles&&(e=!1)}),!e)return}i(!1,function(e){return`nativeEvent`in e}(e)?e.nativeEvent:e,`escape-key`)}),N=X(e=>{var t;let n=()=>{var t;M(e),(t=G(e))==null||t.removeEventListener(`keydown`,n)};(t=G(e))==null||t.addEventListener(`keydown`,n)}),P=X(e=>{let t=l.current.insideReactTree;l.current.insideReactTree=!1;let n=E.current;if(E.current=!1,h===`click`&&n||t||typeof T==`function`&&!T(e))return;let s=G(e),u=`[`+to(`inert`)+`]`,d=K(a.floating).querySelectorAll(u),f=r(s)?s:null;for(;f&&!c(f);){let e=p(f);if(c(e)||!r(e))break;f=e}if(d.length&&r(s)&&!function(e){return e.matches(`html,body`)}(s)&&!W(s,a.floating)&&Array.from(d).every(e=>!W(f,e)))return;if(g(s)&&L){let t=c(s),n=o(s),r=/auto|scroll/,i=t||r.test(n.overflowX),a=t||r.test(n.overflowY),l=i&&s.clientWidth>0&&s.scrollWidth>s.clientWidth,u=a&&s.clientHeight>0&&s.scrollHeight>s.clientHeight,d=n.direction===`rtl`,f=u&&(d?e.offsetX<=s.offsetWidth-s.clientWidth:e.offsetX>s.clientWidth),p=l&&e.offsetY>s.clientHeight;if(f||p)return}let m=l.current.floatingContext?.nodeId,_=S&&on(S.nodesRef.current,m).some(t=>en(e,t.context?.elements.floating));if(en(e,a.floating)||en(e,a.domReference)||_)return;let v=S?on(S.nodesRef.current,m):[];if(v.length>0){let e=!0;if(v.forEach(t=>{var n;(n=t.context)!=null&&n.open&&!t.context.dataRef.current.__outsidePressBubbles&&(e=!1)}),!e)return}i(!1,e,`outside-press`)}),F=X(e=>{var t;let n=()=>{var t;P(e),(t=G(e))==null||t.removeEventListener(h,n)};(t=G(e))==null||t.addEventListener(h,n)});w.useEffect(()=>{if(!n||!u)return;l.current.__escapeKeyBubbles=D,l.current.__outsidePressBubbles=O;let e=-1;function t(e){i(!1,e,`ancestor-scroll`)}function o(){window.clearTimeout(e),j.current=!0}function c(){e=window.setTimeout(()=>{j.current=!1},s()?5:0)}let p=K(a.floating);f&&(p.addEventListener(`keydown`,k?N:M,k),p.addEventListener(`compositionstart`,o),p.addEventListener(`compositionend`,c)),T&&p.addEventListener(h,A?F:P,A);let m=[];return y&&(r(a.domReference)&&(m=d(a.domReference)),r(a.floating)&&(m=m.concat(d(a.floating))),!r(a.reference)&&a.reference&&a.reference.contextElement&&(m=m.concat(d(a.reference.contextElement)))),(m=m.filter(e=>e!==p.defaultView?.visualViewport)).forEach(e=>{e.addEventListener(`scroll`,t)}),()=>{f&&(p.removeEventListener(`keydown`,k?N:M,k),p.removeEventListener(`compositionstart`,o),p.removeEventListener(`compositionend`,c)),T&&p.removeEventListener(h,A?F:P,A),m.forEach(e=>{e.removeEventListener(`scroll`,t)}),window.clearTimeout(e)}},[l,a,f,T,h,n,i,y,u,D,O,M,k,N,P,A,F]),w.useEffect(()=>{l.current.insideReactTree=!1},[l,T,h]);let I=w.useMemo(()=>({onKeyDown:M,..._&&{[al[v]]:e=>{i(!1,e.nativeEvent,`reference-press`)},...v!==`click`&&{onClick(e){i(!1,e.nativeEvent,`reference-press`)}}}}),[M,i,_,v]),L=w.useMemo(()=>{function e(e){e.button===0&&(E.current=!0)}return{onKeyDown:M,onMouseDown:e,onMouseUp:e,[ol[h]]:()=>{l.current.insideReactTree=!0}}},[M,h,l]);return w.useMemo(()=>u?{reference:I,floating:L}:{},[u,I,L])}function ll(e){let{open:t=!1,onOpenChange:n,elements:r}=e,i=sa(),a=w.useRef({}),[o]=w.useState(()=>ca()),s=da()!=null,[c,l]=w.useState(r.reference),u=X((e,t,r)=>{a.current.openEvent=e?t:void 0,o.emit(`openchange`,{open:e,event:t,reason:r,nested:s}),n?.(e,t,r)}),d=w.useMemo(()=>({setPositionReference:l}),[]),f=w.useMemo(()=>({reference:c||r.reference||null,floating:r.floating||null,domReference:r.reference}),[c,r.reference,r.floating]);return w.useMemo(()=>({dataRef:a,open:t,onOpenChange:u,elements:f,events:o,floatingId:i,refs:d}),[t,u,f,o,i,d])}function ul(e){let{elements:t,...n}=e===void 0?{}:e,{nodeId:a}=n,o=ll({...n,elements:{reference:t?.reference??null,floating:t?.floating??null}}),s=n.rootContext||o,c=s.elements,[l,u]=w.useState(null),[d,f]=w.useState(null),p=c?.domReference||l,m=w.useRef(null),h=eo();J(()=>{p&&(m.current=p)},[p]);let g=i({...n,elements:{...c,...d&&{reference:d}}}),_=w.useCallback(e=>{let t=r(e)?{getBoundingClientRect:()=>e.getBoundingClientRect(),getClientRects:()=>e.getClientRects(),contextElement:e}:e;f(t),g.refs.setReference(t)},[g.refs]),v=w.useCallback(e=>{(r(e)||e===null)&&(m.current=e,u(e)),(r(g.refs.reference.current)||g.refs.reference.current===null||e!==null&&!r(e))&&g.refs.setReference(e)},[g.refs]),y=w.useMemo(()=>({...g.refs,setReference:v,setPositionReference:_,domReference:m}),[g.refs,v,_]),b=w.useMemo(()=>({...g.elements,domReference:p}),[g.elements,p]),x=w.useMemo(()=>({...g,...s,refs:y,elements:b,nodeId:a}),[g,y,b,a,s]);return J(()=>{s.dataRef.current.floatingContext=x;let e=h?.nodesRef.current.find(e=>e.id===a);e&&(e.context=x)}),w.useMemo(()=>({...g,context:x,refs:y,elements:b}),[g,y,b,x])}function dl(){return tt().toLowerCase().startsWith(`mac`)&&!navigator.maxTouchPoints&&rt()}function eu(e,t){t===void 0&&(t={});let{open:n,onOpenChange:i,events:a,dataRef:o,elements:s}=e,{enabled:c=!0,visibleOnly:l=!0}=t,u=w.useRef(!1),d=w.useRef(-1),f=w.useRef(!0);w.useEffect(()=>{if(!c)return;let e=C(s.domReference);function t(){!n&&g(s.domReference)&&s.domReference===U(K(s.domReference))&&(u.current=!0)}function r(){f.current=!0}function i(){f.current=!1}return e.addEventListener(`blur`,t),dl()&&(e.addEventListener(`keydown`,r,!0),e.addEventListener(`pointerdown`,i,!0)),()=>{e.removeEventListener(`blur`,t),dl()&&(e.removeEventListener(`keydown`,r,!0),e.removeEventListener(`pointerdown`,i,!0))}},[s.domReference,n,c]),w.useEffect(()=>{if(!c)return;function e(e){let{reason:t}=e;(t===`reference-press`||t===`escape-key`)&&(u.current=!0)}return a.on(`openchange`,e),()=>{a.off(`openchange`,e)}},[a,c]),w.useEffect(()=>()=>{$(d)},[]);let p=w.useMemo(()=>({onMouseLeave(){u.current=!1},onFocus(e){if(u.current)return;let t=G(e.nativeEvent);if(l&&r(t)){if(dl()&&!e.relatedTarget){if(!f.current&&!tn(t))return}else if(!rn(t))return}i(!0,e.nativeEvent,`focus`)},onBlur(e){u.current=!1;let t=e.relatedTarget,n=e.nativeEvent,a=r(t)&&t.hasAttribute(to(`focus-guard`))&&t.getAttribute(`data-type`)===`outside`;d.current=window.setTimeout(()=>{let e=U(s.domReference?s.domReference.ownerDocument:document);!t&&e===s.domReference||W(o.current.floatingContext?.refs.floating.current,e)||W(s.domReference,e)||a||i(!1,n,`focus`)})}}),[o,s.domReference,i,l]);return w.useMemo(()=>c?{reference:p}:{},[c,p])}function tu(e,t,n){let r=new Map,i=n===`item`,a=e;if(i&&e){let{[si]:t,[ci]:n,...r}=e;a=r}return{...n===`floating`&&{tabIndex:-1,[oi]:``},...a,...t.map(t=>{let r=t?t[n]:null;return typeof r==`function`?e?r(e):null:r}).concat(e).reduce((e,t)=>(t&&Object.entries(t).forEach(t=>{let[n,a]=t;if(!(i&&[si,ci].includes(n))){if(n.indexOf(`on`)===0){if(r.has(n)||r.set(n,[]),typeof a==`function`){var o;(o=r.get(n))==null||o.push(a),e[n]=function(){var e=[...arguments];return r.get(n)?.map(t=>t(...e)).find(e=>e!==void 0)}}}else e[n]=a}}),e),{})}}function nu(e){e===void 0&&(e=[]);let t=e.map(e=>e?.reference),n=e.map(e=>e?.floating),r=e.map(e=>e?.item),i=w.useCallback(t=>tu(t,e,`reference`),t),a=w.useCallback(t=>tu(t,e,`floating`),n),o=w.useCallback(t=>tu(t,e,`item`),r);return w.useMemo(()=>({getReferenceProps:i,getFloatingProps:a,getItemProps:o}),[i,a,o])}var ru=`Escape`;function iu(e,t,n){switch(e){case`vertical`:return t;case`horizontal`:return n;default:return t||n}}function au(e,t){return iu(t,e===di||e===ea,e===li||e===ui)}function ou(e,t,n){return iu(t,e===ea,n?e===li:e===ui)||e===`Enter`||e===` `||e===``}function su(e,t,n){return iu(t,n?e===li:e===ui,e===ea)}function cu(e,t,n,r){return t===`both`||t===`horizontal`&&r&&r>1?e===ru:iu(t,n?e===ui:e===li,e===di)}function lu(e,t){let{open:n,onOpenChange:r,elements:i,floatingId:a}=e,{listRef:o,activeIndex:s,onNavigate:c=()=>{},enabled:l=!0,selectedIndex:u=null,allowEscape:d=!1,loop:f=!1,nested:p=!1,rtl:m=!1,virtual:h=!1,focusItemOnOpen:_=`auto`,focusItemOnHover:v=!0,openOnArrowKeyDown:y=!0,disabledIndices:b=void 0,orientation:x=`vertical`,parentOrientation:S,cols:C=1,scrollItemIntoView:T=!0,virtualItemRef:E,itemSizes:D,dense:O=!1}=t,k=Y(an(i.floating)),A=da(),j=eo();J(()=>{e.dataRef.current.orientation=x},[e,x]);let M=X(()=>{c(F.current===-1?null:F.current)}),N=nn(i.domReference),P=w.useRef(_),F=w.useRef(u??-1),I=w.useRef(null),L=w.useRef(!0),ee=w.useRef(M),R=w.useRef(!!i.floating),te=w.useRef(n),z=w.useRef(!1),B=w.useRef(!1),V=Y(b),H=Y(n),ne=Y(T),re=Y(u),[ie,ae]=w.useState(),[oe,se]=w.useState(),ce=X(()=>{function e(e){if(h){var t;(t=e.id)!=null&&t.endsWith(`-fui-option`)&&(e.id=a+`-`+Math.random().toString(16).slice(2,10)),ae(e.id),j?.events.emit(`virtualfocus`,e),E&&(E.current=e)}else uo(e,{sync:z.current,preventScroll:!0})}let t=o.current[F.current],n=B.current;t&&e(t),(z.current?e=>e():requestAnimationFrame)(()=>{let r=o.current[F.current]||t;if(!r)return;t||e(r);let i=ne.current;i&&ue&&(n||!L.current)&&(r.scrollIntoView==null||r.scrollIntoView(typeof i==`boolean`?{block:`nearest`,inline:`nearest`}:i))})});J(()=>{l&&(n&&i.floating?P.current&&u!=null&&(B.current=!0,F.current=u,M()):R.current&&(F.current=-1,ee.current()))},[l,n,i.floating,u,M]),J(()=>{if(l&&n&&i.floating){if(s==null){if(z.current=!1,re.current!=null)return;if(R.current&&(F.current=-1,ce()),(!te.current||!R.current)&&P.current&&(I.current!=null||P.current===!0&&I.current==null)){let e=0,t=()=>{o.current[0]==null?(e<2&&(e?requestAnimationFrame:queueMicrotask)(t),e++):(F.current=I.current==null||ou(I.current,x,m)||p?rr(o,V.current):ir(o,V.current),I.current=null,M())};t()}}else nr(o,s)||(F.current=s,ce(),B.current=!1)}},[l,n,i.floating,s,re,p,o,x,m,M,ce,V]),J(()=>{var e;if(!l||i.floating||!j||h||!R.current)return;let t=j.nodesRef.current,n=(e=t.find(e=>e.id===A))==null||(e=e.context)==null?void 0:e.elements.floating,r=U(K(i.floating)),a=t.some(e=>e.context&&W(e.context.elements.floating,r));n&&!a&&L.current&&n.focus({preventScroll:!0})},[l,i.floating,j,A,h]),J(()=>{if(!l||!j||!h||A)return;function e(e){se(e.id),E&&(E.current=e)}return j.events.on(`virtualfocus`,e),()=>{j.events.off(`virtualfocus`,e)}},[l,j,h,A,E]),J(()=>{ee.current=M,te.current=n,R.current=!!i.floating}),J(()=>{n||(I.current=null,P.current=_)},[n,_]);let le=s!=null,ue=w.useMemo(()=>{function e(e){if(!H.current)return;let t=o.current.indexOf(e);t!==-1&&F.current!==t&&(F.current=t,M())}return{onFocus(t){let{currentTarget:n}=t;z.current=!0,e(n)},onClick:e=>{let{currentTarget:t}=e;return t.focus({preventScroll:!0})},onMouseMove(t){let{currentTarget:n}=t;z.current=!0,B.current=!1,v&&e(n)},onPointerLeave(e){let{pointerType:t}=e;if(L.current&&t!==`touch`&&(z.current=!0,v&&(F.current=-1,M(),!h))){var n;(n=k.current)==null||n.focus({preventScroll:!0})}}}},[H,k,v,o,M,h]),de=w.useCallback(()=>{var e;return S??(j==null||(e=j.nodesRef.current.find(e=>e.id===A))==null||(e=e.context)==null||(e=e.dataRef)==null?void 0:e.current.orientation)},[A,j,S]),et=X(e=>{if(L.current=!1,z.current=!0,e.which===229||!H.current&&e.currentTarget===k.current)return;if(p&&cu(e.key,x,m,C)){au(e.key,de())||q(e),r(!1,e.nativeEvent,`list-navigation`),g(i.domReference)&&(h?j?.events.emit(`virtualfocus`,i.domReference):i.domReference.focus());return}let t=F.current,a=rr(o,b),s=ir(o,b);if(N||(e.key===`Home`&&(q(e),F.current=a,M()),e.key===`End`&&(q(e),F.current=s,M())),C>1){let t=D||Array.from({length:o.current.length},()=>({width:1,height:1})),n=or(t,C,O),r=n.findIndex(e=>e!=null&&!cr(o,e,b)),i=n.reduce((e,t,n)=>t!=null&&!cr(o,t,b)?n:e,-1),c=n[ar({current:n.map(e=>e==null?null:o.current[e])},{event:e,orientation:x,loop:f,rtl:m,cols:C,disabledIndices:function(e,t){return t.flatMap((t,n)=>e.includes(t)?[n]:[])}([...(typeof b==`function`?null:b)||o.current.map((e,t)=>cr(o,t,b)?t:void 0),void 0],n),minIndex:r,maxIndex:i,prevIndex:sr(F.current>s?a:F.current,t,n,C,e.key===ea?`bl`:e.key===(m?li:ui)?`tr`:`tl`),stopEvent:!0})];if(c!=null&&(F.current=c,M()),x===`both`)return}if(au(e.key,x)){if(q(e),n&&!h&&U(e.currentTarget.ownerDocument)===e.currentTarget){F.current=ou(e.key,x,m)?a:s,M();return}ou(e.key,x,m)?f?F.current=t>=s?d&&t!==o.current.length?-1:a:Z(o,{startingIndex:t,disabledIndices:b}):F.current=Math.min(s,Z(o,{startingIndex:t,disabledIndices:b})):f?F.current=t<=a?d&&t!==-1?o.current.length:s:Z(o,{startingIndex:t,decrement:!0,disabledIndices:b}):F.current=Math.max(a,Z(o,{startingIndex:t,decrement:!0,disabledIndices:b})),nr(o,F.current)&&(F.current=-1),M()}}),tt=w.useMemo(()=>h&&n&&le&&{"aria-activedescendant":oe||ie},[h,n,le,oe,ie]),nt=w.useMemo(()=>({"aria-orientation":x===`both`?void 0:x,...N?{}:tt,onKeyDown:et,onPointerMove(){L.current=!0}}),[tt,et,x,N]),rt=w.useMemo(()=>{function e(e){_===`auto`&&ln(e.nativeEvent)&&(P.current=!0)}function t(e){P.current=_,_===`auto`&&un(e.nativeEvent)&&(P.current=!0)}return{...tt,onKeyDown(e){L.current=!1;let t=e.key.startsWith(`Arrow`),i=[`Home`,`End`].includes(e.key),a=t||i,s=su(e.key,x,m),c=cu(e.key,x,m,C),l=su(e.key,de(),m),d=au(e.key,x),f=(p?l:d)||e.key===`Enter`||e.key.trim()===``;if(h&&n){let t=j?.nodesRef.current.find(e=>e.parentId==null),n=j&&t?sn(j.nodesRef.current,t.id):null;if(a&&n&&E){let t=new KeyboardEvent(`keydown`,{key:e.key,bubbles:!0});if(s||c){let r=n.context?.elements.domReference===e.currentTarget,i=c&&!r?n.context?.elements.domReference:s?o.current.find(e=>e?.id===ie):null;i&&(q(e),i.dispatchEvent(t),se(void 0))}if((d||i)&&n.context&&n.context.open&&n.parentId&&e.currentTarget!==n.context.elements.domReference){var g;q(e),(g=n.context.elements.domReference)==null||g.dispatchEvent(t);return}}return et(e)}if(n||y||!t){if(f){let t=au(e.key,de());I.current=p&&t?null:e.key}p?l&&(q(e),n?(F.current=rr(o,V.current),M()):r(!0,e.nativeEvent,`list-navigation`)):d&&(u!=null&&(F.current=u),q(e),!n&&y?r(!0,e.nativeEvent,`list-navigation`):et(e),n&&M())}},onFocus(){n&&!h&&(F.current=-1,M())},onPointerDown:t,onPointerEnter:t,onMouseDown:e,onClick:e}},[ie,tt,C,et,V,_,o,p,M,r,n,y,x,de,m,u,j,h,E]);return w.useMemo(()=>l?{reference:rt,floating:nt,item:ue}:{},[l,rt,nt,ue])}var uu=new Map([[`select`,`listbox`],[`combobox`,`listbox`],[`label`,!1]]);function du(e,t){t===void 0&&(t={});let{open:n,elements:r,floatingId:i}=e,{enabled:a=!0,role:o=`dialog`}=t,s=sa(),c=r.domReference?.id||s,l=w.useMemo(()=>an(r.floating)?.id||i,[r.floating,i]),u=uu.get(o)??o,d=da()!=null,f=w.useMemo(()=>u===`tooltip`||o===`label`?{[`aria-`+(o===`label`?`labelledby`:`describedby`)]:n?l:void 0}:{"aria-expanded":n?`true`:`false`,"aria-haspopup":u===`alertdialog`?`dialog`:u,"aria-controls":n?l:void 0,...u===`listbox`&&{role:`combobox`},...u===`menu`&&{id:c},...u===`menu`&&d&&{role:`menuitem`},...o===`select`&&{"aria-autocomplete":`none`},...o===`combobox`&&{"aria-autocomplete":`list`}},[u,l,d,n,c,o]),p=w.useMemo(()=>{let e={id:l,...u&&{role:u}};return u===`tooltip`||o===`label`?e:{...e,...u===`menu`&&{"aria-labelledby":c}}},[u,l,c,o]),m=w.useCallback(e=>{let{active:t,selected:n}=e,r={role:`option`,...t&&{id:l+`-fui-option`}};switch(o){case`select`:case`combobox`:return{...r,"aria-selected":n}}return{}},[l,o]);return w.useMemo(()=>a?{reference:f,floating:p,item:m}:{},[a,f,p,m])}function ed(e,t){let[n,r]=w.useState(e);return e&&!n&&r(!0),w.useEffect(()=>{if(!e&&n){let e=setTimeout(()=>r(!1),t);return()=>clearTimeout(e)}},[e,n,t]),n}function td(e,t){t===void 0&&(t={});let{open:n,elements:{floating:r}}=e,{duration:i=250}=t,a=(typeof i==`number`?i:i.close)||0,[o,s]=w.useState(`unmounted`),c=ed(n,a);return!c&&o===`close`&&s(`unmounted`),J(()=>{if(r){if(n){s(`initial`);let e=requestAnimationFrame(()=>{ii.flushSync(()=>{s(`open`)})});return()=>{cancelAnimationFrame(e)}}s(`close`)}},[n,r]),{isMounted:c,status:o}}function nd(e,t){let{open:n,dataRef:r}=e,{listRef:i,activeIndex:a,onMatch:o,onTypingChange:s,enabled:c=!0,findMatch:l=null,resetMs:u=750,ignoreKeys:d=[],selectedIndex:f=null}=t,p=w.useRef(-1),m=w.useRef(``),h=w.useRef(f??a??-1),g=w.useRef(null),_=X(o),v=X(s),y=Y(l),b=Y(d);J(()=>{n&&($(p),g.current=null,m.current=``)},[n]),J(()=>{n&&m.current===``&&(h.current=f??a??-1)},[n,f,a]);let x=X(e=>{e?r.current.typing||(r.current.typing=e,v(e)):r.current.typing&&(r.current.typing=e,v(e))}),S=X(e=>{function t(e,t,n){let r=y.current?y.current(t,n):t.find(e=>e?.toLocaleLowerCase().indexOf(n.toLocaleLowerCase())===0);return r?e.indexOf(r):-1}let r=i.current;if(m.current.length>0&&m.current[0]!==` `&&(t(r,r,m.current)===-1?x(!1):e.key===` `&&q(e)),r==null||b.current.includes(e.key)||e.key.length!==1||e.ctrlKey||e.metaKey||e.altKey)return;n&&e.key!==` `&&(q(e),x(!0)),r.every(e=>!e||e[0]?.toLocaleLowerCase()!==e[1]?.toLocaleLowerCase())&&m.current===e.key&&(m.current=``,h.current=g.current),m.current+=e.key,$(p),p.current=window.setTimeout(()=>{m.current=``,h.current=g.current,x(!1)},u);let a=h.current,o=t(r,[...r.slice((a||0)+1),...r.slice(0,(a||0)+1)],m.current);o===-1?e.key!==` `&&(m.current=``,x(!1)):(_(o),g.current=o)}),C=w.useMemo(()=>({onKeyDown:S}),[S]),T=w.useMemo(()=>({onKeyDown:S,onKeyUp(e){e.key===` `&&x(!1)}}),[S,x]);return w.useMemo(()=>c?{reference:C,floating:T}:{},[c,C,T])}var rd={line:`color-mix(in oklab, currentColor 55%, transparent)`,wash:`color-mix(in oklab, currentColor 8%, transparent)`,activeWash:`color-mix(in oklab, currentColor 15%, transparent)`,radius:`2px`},id=`data-emdash-bubble-popup`,ad=w.createContext(null),od=w.createContext(!0);function sd(){let[e]=w.useState(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.className=`emdash-inline-ui`,e});return w.useLayoutEffect(()=>{if(e)return document.body.append(e),()=>e.remove()},[e]),e}function cd(e,t){e.isConnected||(t.append(e),queueMicrotask(()=>{e.style.visibility===`hidden`&&e.remove()}))}function ld(e){return{name:`transformOrigin`,fn:({x:t,y:n,placement:r,rects:i,elements:a})=>{let o=a.reference.getBoundingClientRect(),s=e?.()??o,c=r.startsWith(`top`)?s.top:s.bottom;return{data:{x:i.reference.x+s.left+s.width/2-o.left-t,y:i.reference.y+c-o.top-n}}}}}function ud(e){return e?{transformOrigin:`${e.x}px ${e.y}px`}:{}}function dd(e,t){w.useLayoutEffect(()=>{e&&t()},[e,t])}var ef={open:400,close:0};function tf({children:e}){return Q.jsx(so,{delay:ef,timeoutMs:400,children:e})}function nf(e){let t=w.useContext(ad),n=w.useContext(od),[r,i]=w.useState(!1),o=r&&n;w.useEffect(()=>{n||i(!1)},[n]);let s=w.useRef(null),{refs:c,floatingStyles:l,context:u,placement:d,middlewareData:f,isPositioned:p,update:m}=ul({open:o,onOpenChange:i,placement:`top`,strategy:`fixed`,transform:!1,middleware:[y(10),x({padding:8}),S({padding:8}),v({element:s}),ld()],whileElementsMounted:a});dd(o,m);let{delayRef:h,isInstantPhase:g,hasProvider:_}=co(u),{getReferenceProps:b,getFloatingProps:C}=nu([ao(u,{delay:()=>_?h.current:ef,mouseOnly:!0}),eu(u,{visibleOnly:!0}),cl(u,{referencePress:!0})]),{isMounted:T,status:E}=td(u,{duration:g||!n?0:150}),D=T?Q.jsx(ic,{root:t,children:Q.jsxs(`div`,{ref:c.setFloating,style:{...l,...ud(f.transformOrigin),visibility:p||E===`close`?void 0:`hidden`},className:`emdash-inline-ui-tooltip`,"data-status":E,"data-instant":g?``:void 0,dir:`auto`,"aria-hidden":`true`,...C(),children:[e,Q.jsxs(`svg`,{ref:s,width:`20`,height:`10`,viewBox:`0 0 20 10`,className:`emdash-inline-ui-tooltip-arrow`,"data-side":d.startsWith(`bottom`)?`bottom`:`top`,style:{left:f.arrow?.x},children:[Q.jsx(`path`,{className:`emdash-inline-ui-tooltip-arrow-fill`,d:`M9.66437 2.60207L4.80758 6.97318C4.07308 7.63423 3.11989 8 2.13172 8H0V10H20V8H18.5349C17.5468 8 16.5936 7.63423 15.8591 6.97318L11.0023 2.60207C10.622 2.2598 10.0447 2.25979 9.66437 2.60207Z`}),Q.jsx(`path`,{className:`emdash-inline-ui-tooltip-arrow-shadow`,d:`M8.99542 1.85876C9.75604 1.17425 10.9106 1.17422 11.6713 1.85878L16.5281 6.22989C17.0789 6.72568 17.7938 7.00001 18.5349 7.00001L15.89 7L11.0023 2.60207C10.622 2.2598 10.0447 2.2598 9.66436 2.60207L4.77734 7L2.13171 7.00001C2.87284 7.00001 3.58774 6.72568 4.13861 6.22989L8.99542 1.85876Z`}),Q.jsx(`path`,{className:`emdash-inline-ui-tooltip-arrow-stroke`,d:`M10.3333 3.34539L5.47654 7.71648C4.55842 8.54279 3.36693 9 2.13172 9H0V8H2.13172C3.11989 8 4.07308 7.63423 4.80758 6.97318L9.66437 2.60207C10.0447 2.25979 10.622 2.2598 11.0023 2.60207L15.8591 6.97318C16.5936 7.63423 17.5468 8 18.5349 8H20V9H18.5349C17.2998 9 16.1083 8.54278 15.1901 7.71648L10.3333 3.34539Z`})]})]})}):null;return{setReference:c.setReference,getReferenceProps:b,tooltip:D}}function rf({label:e,active:t,onClick:n,children:r}){let{setReference:i,getReferenceProps:a,tooltip:o}=nf(e);return Q.jsxs(Q.Fragment,{children:[Q.jsx(`button`,{ref:i,type:`button`,className:`emdash-inline-ui-button`,"aria-label":e,"aria-pressed":t,...a({onMouseDown:e=>e.preventDefault(),onClick:n}),children:r}),o]})}function af({label:e,icon:t,tooltip:n,pressed:r,expanded:i,buttonRef:a,onClick:o}){let{setReference:s,getReferenceProps:c,tooltip:l}=nf(n??e),u=ai([s,a]),d=w.useId();return Q.jsxs(Q.Fragment,{children:[Q.jsxs(`button`,{ref:u,type:`button`,className:`emdash-inline-ui-trigger emdash-inline-ui-text-button`,"aria-pressed":r,"aria-haspopup":i===void 0?void 0:`dialog`,"aria-expanded":i,"aria-describedby":n===void 0?void 0:d,"data-open":i?``:void 0,...c({onMouseDown:e=>e.preventDefault(),onClick:o}),children:[t,Q.jsx(`span`,{className:`emdash-inline-ui-text-button-label`,children:e}),n!==void 0&&Q.jsx(`span`,{id:d,"aria-hidden":`true`,className:`emdash-inline-ui-sr-only`,children:n})]}),n===void 0?null:l]})}function of(){return Q.jsx(`div`,{"aria-hidden":`true`,className:`emdash-inline-ui-separator`})}function sf({editor:e,label:t,open:n,onOpenChange:r,placement:i,iconOnly:o,trigger:s,groups:c}){let l=w.useContext(ad),u=w.useRef([]),d=w.useRef([]),[f,p]=w.useState(null),h=w.useRef(null),g=()=>{e.isDestroyed||e.view.focus()},{refs:_,floatingStyles:v,context:C,middlewareData:T,isPositioned:E,update:D}=ul({open:n,onOpenChange:(e,t,n)=>{r(e),!e&&n===`escape-key`&&g()},placement:i,strategy:`fixed`,transform:!1,middleware:[y(4),x({padding:8}),S({padding:8}),m({padding:8,apply:({availableHeight:e,elements:t})=>{t.floating.style.maxHeight=`${Math.min(416,Math.max(0,e))}px`}}),ld(()=>h.current?.getBoundingClientRect()??new DOMRect)],whileElementsMounted:a});w.useLayoutEffect(()=>{let e=h.current?.closest(`[role="toolbar"]`)?.parentElement;if(!e)return;let t=new DOMRect;_.setPositionReference({contextElement:e,getBoundingClientRect:()=>(e.isConnected&&(t=e.getBoundingClientRect()),t)})},[_]),dd(n,D);let O=ai([_.setReference,h]),{isMounted:k,status:A}=td(C,{duration:{open:100,close:75}}),{getReferenceProps:j,getFloatingProps:M,getItemProps:N}=nu([il(C),cl(C),du(C,{role:`menu`}),lu(C,{listRef:u,activeIndex:f,onNavigate:p,loop:!0}),nd(C,{listRef:d,activeIndex:f,onMatch:n?p:void 0})]),P=0;return Q.jsxs(Q.Fragment,{children:[Q.jsx(`button`,{ref:O,type:`button`,className:`emdash-inline-ui-trigger`,"aria-label":t,"data-icon-only":o?``:void 0,"data-open":n?``:void 0,...j({onMouseDown:e=>e.preventDefault()}),children:s}),k&&Q.jsx(ic,{root:l,children:Q.jsx(tl,{context:C,modal:!1,returnFocus:!1,disabled:A===`close`,children:Q.jsx(`div`,{ref:_.setFloating,style:{...v,...ud(T.transformOrigin),visibility:E||A===`close`?void 0:`hidden`},className:`emdash-inline-ui-menu`,"data-status":A,"data-emdash-bubble-popup":``,...M({onKeyDown:e=>{e.key===`Tab`&&(e.preventDefault(),r(!1),g())}}),children:c.map((e,t)=>Q.jsxs(w.Fragment,{children:[t>0&&Q.jsx(`div`,{role:`separator`,className:`emdash-inline-ui-menu-separator`}),Q.jsxs(`div`,{role:`group`,"aria-label":e.label,children:[e.label&&Q.jsx(`div`,{"aria-hidden":`true`,className:`emdash-inline-ui-menu-label`,children:e.label}),e.items.map(e=>{let t=P++;return Q.jsxs(`button`,{ref:n=>{u.current[t]=n,d.current[t]=e.label},type:`button`,role:e.role??`menuitem`,"aria-checked":e.role?e.checked===!0:void 0,disabled:e.disabled,tabIndex:f===t?0:-1,className:`emdash-inline-ui-menu-item`,"data-highlighted":f===t?``:void 0,...N({onClick:()=>{r(!1),e.onSelect()}}),children:[Q.jsx(e.icon,{className:`emdash-inline-ui-menu-icon`,"aria-hidden":`true`}),Q.jsx(`span`,{className:`emdash-inline-ui-menu-text`,children:e.label}),e.checked&&Q.jsx(b,{className:`emdash-inline-ui-menu-check`,"aria-hidden":`true`})]},e.label)})]})]},e.label??t))})})})]})}var cf=`button:not([disabled]), a[href], input`;function lf(e,t){w.useEffect(()=>{let n=e.view.dom,r=e=>{if(e.key!==`Tab`||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented||e.isComposing)return;let n=t.querySelector(`[role="toolbar"]`)?.querySelector(cf);n&&(e.preventDefault(),n.focus())};return n.addEventListener(`keydown`,r),()=>n.removeEventListener(`keydown`,r)},[e,t])}var uf=`a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]`;function df(e){let t=e.view.dom;for(let e of document.querySelectorAll(uf))if(!(e.tabIndex<0||t.contains(e)||e.closest(`.emdash-inline-ui`))&&t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING&&(e.focus(),document.activeElement===e))return!0;return!1}function ep(e,t){if(e.nativeEvent.isComposing||e.defaultPrevented)return;let n=e.currentTarget,r=[...n.querySelectorAll(cf)];if(e.key===`Escape`||e.key===`Tab`&&e.shiftKey&&document.activeElement===r[0]){e.preventDefault(),t.isDestroyed||t.view.focus();return}if(e.key===`Tab`&&!e.shiftKey&&document.activeElement===r.at(-1)&&df(t)){e.preventDefault();return}let i=[...n.querySelectorAll(`button:not([disabled]), a[href]`)].filter(e=>e.getClientRects().length>0),a=i.findIndex(e=>e===document.activeElement);if(a===-1)return;let o=getComputedStyle(n).direction===`rtl`?-1:1,s;switch(e.key){case`ArrowRight`:s=a+o;break;case`ArrowLeft`:s=a-o;break;case`Home`:s=0;break;case`End`:s=i.length-1;break;default:return}e.preventDefault(),i[(s+i.length)%i.length]?.focus()}function tp(e){if(!(e instanceof HTMLElement)||typeof e.animate!=`function`)return;let t=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.animate(t?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`translateY(2px) scale(0.98)`},{opacity:1,transform:`none`}],{duration:120,easing:`cubic-bezier(0.23, 1, 0.32, 1)`})}var np=`
	@property --emdash-inline-ui-fade-start {
		syntax: "<length>";
		inherits: false;
		initial-value: 0px;
	}
	@property --emdash-inline-ui-fade-end {
		syntax: "<length>";
		inherits: false;
		initial-value: 0px;
	}
	@keyframes emdash-inline-ui-scroll-fade {
		0% { --emdash-inline-ui-fade-start: 0px; }
		10%, 100% { --emdash-inline-ui-fade-start: 24px; }
		0%, 90% { --emdash-inline-ui-fade-end: 24px; }
		100% { --emdash-inline-ui-fade-end: 0px; }
	}
	@keyframes emdash-inline-ui-menu-in {
		from { opacity: 0; scale: 0.97; }
	}
	@keyframes emdash-inline-ui-tooltip-in {
		from { opacity: 0; scale: 0.9; }
	}
	.emdash-inline-ui {
		position: absolute;
		inset-block-start: 0;
		inset-inline-start: 0;
		z-index: 1000000;
		color-scheme: light dark;
		--emdash-ui-surface: light-dark(#fff, oklch(20.5% 0 0));
		--emdash-ui-raised: light-dark(#fff, oklch(17% 0 0));
		--emdash-ui-text: light-dark(#1d2327, oklch(97% 0 0));
		--emdash-ui-subtle: light-dark(#646970, oklch(70.8% 0 0));
		--emdash-ui-placeholder: light-dark(oklch(70.8% 0 0), oklch(55.6% 0 0));
		--emdash-ui-tint: light-dark(#f0f0f1, oklch(26.9% 0 0));
		--emdash-ui-line: light-dark(oklch(14.5% 0 0 / 0.1), oklch(32% 0 0));
		--emdash-ui-hairline: light-dark(oklch(93.5% 0 0), oklch(26.9% 0 0));
		--emdash-ui-fill: light-dark(#dcdcde, oklch(26.9% 0 0));
		--emdash-ui-link: light-dark(oklch(42.4% 0.199 265.638), oklch(70.7% 0.165 254.624));
		--emdash-ui-danger: light-dark(oklch(50.5% 0.213 27.518), oklch(70.4% 0.191 22.216));
		--emdash-ui-danger-ring: light-dark(oklch(63.7% 0.237 25.331), oklch(57.7% 0.245 27.325));
		--emdash-ui-focus: light-dark(oklch(15% 0 0), oklch(93.5% 0 0));
		--emdash-ui-brand: light-dark(oklch(57.72% 0.2324 260), oklch(51.948% 0.2324 260));
		--emdash-ui-tip-shadow: light-dark(oklch(92.8% 0.006 264.531), transparent);
		--emdash-ui-tip-stroke: light-dark(transparent, oklch(26.9% 0 0));
		--emdash-ui-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
		color: var(--emdash-ui-text);
		font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji",
			"Segoe UI Symbol", "Noto Color Emoji";
		font-size: 14px;
		font-style: normal;
		font-weight: 400;
		line-height: 20px;
		letter-spacing: normal;
		text-align: start;
		text-transform: none;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}
	.emdash-inline-ui :where(*, *::before, *::after) {
		box-sizing: border-box;
	}
	.emdash-inline-ui :where(button, input, a) {
		min-width: 0;
		min-height: 0;
		margin: 0;
		font: inherit;
		color: inherit;
		letter-spacing: inherit;
		text-decoration: none;
		text-shadow: none;
		text-transform: none;
	}
	.emdash-inline-ui :where(svg) {
		display: block;
		flex: none;
	}
	.emdash-inline-ui-bar,
	.emdash-inline-ui-menu,
	.emdash-inline-ui .emdash-slash-menu {
		border-radius: 10px;
		background: var(--emdash-ui-surface);
		box-shadow: 0 0 0 1px var(--emdash-ui-line), var(--emdash-ui-shadow);
	}
	.emdash-inline-ui-bar {
		display: flex;
		max-width: 100%;
		align-items: center;
		gap: 2px;
		padding: 4px;
	}
	.emdash-inline-ui-toolbar {
		display: flex;
		min-width: 0;
		align-items: center;
		gap: 2px;
		margin: -4px;
		padding: 4px;
		overflow-x: auto;
		scroll-padding-inline: 4px;
		border-radius: inherit;
		scrollbar-width: none;
		animation: emdash-inline-ui-scroll-fade linear;
		animation-timeline: scroll(self inline);
		mask-image: linear-gradient(
			to var(--emdash-inline-ui-fade-direction, right),
			transparent,
			black var(--emdash-inline-ui-fade-start),
			black calc(100% - var(--emdash-inline-ui-fade-end)),
			transparent
		);
	}
	.emdash-inline-ui-toolbar:dir(rtl) {
		--emdash-inline-ui-fade-direction: left;
	}
	.emdash-inline-ui-toolbar::-webkit-scrollbar {
		display: none;
	}
	.emdash-inline-ui-button,
	.emdash-inline-ui-trigger {
		display: inline-flex;
		flex: none;
		height: 32px;
		align-items: center;
		justify-content: center;
		gap: 4px;
		padding: 0;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--emdash-ui-text);
		cursor: pointer;
		outline: none;
		box-shadow: none;
		font-size: 14px;
		line-height: 20px;
		-webkit-tap-highlight-color: transparent;
	}
	.emdash-inline-ui-button {
		width: 32px;
	}
	.emdash-inline-ui-trigger {
		padding-inline: 8px;
		cursor: default;
	}
	.emdash-inline-ui-trigger[data-icon-only] {
		width: 32px;
		padding-inline: 0;
	}
	.emdash-inline-ui-button:hover,
	.emdash-inline-ui-trigger:hover,
	.emdash-inline-ui-trigger[data-open] {
		background: var(--emdash-ui-tint);
	}
	.emdash-inline-ui-button[aria-pressed="true"],
	.emdash-inline-ui-trigger[aria-pressed="true"] {
		background: var(--emdash-ui-tint);
		color: var(--emdash-ui-link);
	}
	.emdash-inline-ui-text-button {
		gap: 6px;
		cursor: pointer;
	}
	.emdash-inline-ui-text-button > svg {
		width: 16px;
		height: 16px;
	}
	.emdash-inline-ui-button:focus-visible {
		box-shadow: 0 0 0 2px var(--emdash-ui-brand);
	}
	.emdash-inline-ui-trigger:focus-visible,
	.emdash-inline-ui-link-url:focus-visible {
		box-shadow: 0 0 0 2px color-mix(in oklch, var(--emdash-ui-focus) 50%, transparent);
	}
	.emdash-inline-ui-button svg,
	.emdash-inline-ui-trigger > svg:only-child {
		width: 16px;
		height: 16px;
	}
	.emdash-inline-ui-trigger-label {
		max-width: 128px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.emdash-inline-ui-caret {
		width: 12px;
		height: 12px;
		color: var(--emdash-ui-subtle);
	}
	.emdash-inline-ui-separator {
		flex: none;
		width: 1px;
		height: 20px;
		margin-inline: 2px;
		background: var(--emdash-ui-hairline);
	}
	.emdash-inline-ui-link-edit {
		display: flex;
		min-width: 0;
		align-items: flex-start;
		gap: 4px;
	}
	.emdash-inline-ui-field {
		display: flex;
		min-width: 0;
		flex-direction: column;
		gap: 4px;
	}
	.emdash-inline-ui-field-row {
		display: flex;
		min-width: 0;
		align-items: center;
		gap: 4px;
	}
	.emdash-inline-ui-input {
		width: 288px;
		min-width: 0;
		max-width: 100%;
		height: 32px;
		padding: 0 12px;
		border: 0;
		border-radius: 8px;
		background: var(--emdash-ui-surface);
		box-shadow: 0 0 0 1px var(--emdash-ui-line);
		color: var(--emdash-ui-text);
		font-size: 14px;
		line-height: 20px;
		outline: none;
	}
	.emdash-inline-ui-input::placeholder {
		color: var(--emdash-ui-placeholder);
		opacity: 1;
	}
	.emdash-inline-ui-input:focus {
		box-shadow: 0 0 0 1.5px color-mix(in oklch, var(--emdash-ui-focus) 50%, transparent);
	}
	.emdash-inline-ui-input[aria-invalid="true"] {
		box-shadow: 0 0 0 1px var(--emdash-ui-danger-ring);
	}
	.emdash-inline-ui-input[aria-invalid="true"]:focus {
		box-shadow: 0 0 0 1.5px color-mix(in oklch, var(--emdash-ui-danger-ring) 50%, transparent);
	}
	.emdash-inline-ui-field-error {
		max-width: 288px;
		margin: 0;
		padding: 4px 8px;
		color: var(--emdash-ui-danger);
		font-size: 12px;
		line-height: 16px;
	}
	.emdash-inline-ui-link-preview {
		max-width: min(448px, calc(100vw - 16px));
	}
	.emdash-inline-ui-link-globe {
		width: 16px;
		height: 16px;
		margin-inline-start: 6px;
		color: var(--emdash-ui-subtle);
	}
	.emdash-inline-ui-link-url {
		min-width: 0;
		overflow: hidden;
		padding-inline: 6px;
		border-radius: 4px;
		color: var(--emdash-ui-link);
		font-size: 14px;
		outline: none;
		text-decoration: none;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.emdash-inline-ui-link-url:hover {
		text-decoration: underline;
	}
	span.emdash-inline-ui-link-url {
		color: var(--emdash-ui-subtle);
	}
	.emdash-inline-ui-menu {
		min-width: 224px;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 4px;
		outline: none;
	}
	/*
	 * Entrances are animations: floating-ui leaves its opening status before
	 * the first paint, so a transition from it would never run. Exits are
	 * transitions, as the closing status keeps the element on the page.
	 */
	.emdash-inline-ui-menu,
	.emdash-inline-ui .emdash-slash-menu {
		animation: emdash-inline-ui-menu-in 100ms cubic-bezier(0, 0, 0.2, 1);
		transition: opacity 75ms cubic-bezier(0, 0, 0.2, 1);
	}
	.emdash-inline-ui-menu[data-status="close"],
	.emdash-inline-ui .emdash-slash-menu[data-status="close"] {
		opacity: 0;
		pointer-events: none;
	}
	.emdash-inline-ui-menu-label {
		padding: 6px 8px 2px;
		color: var(--emdash-ui-subtle);
		font-size: 12px;
		font-weight: 500;
		line-height: 16px;
		user-select: none;
	}
	.emdash-inline-ui-menu-separator {
		height: 1px;
		margin: 4px -4px;
		background: var(--emdash-ui-hairline);
	}
	.emdash-inline-ui-menu-item {
		display: flex;
		width: 100%;
		height: 32px;
		align-items: center;
		gap: 8px;
		padding: 0 8px;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--emdash-ui-text);
		cursor: default;
		outline: none;
		text-align: start;
		user-select: none;
	}
	.emdash-inline-ui-menu-item[data-highlighted] {
		background: var(--emdash-ui-tint);
	}
	.emdash-inline-ui-menu-item:disabled {
		opacity: 0.5;
		pointer-events: none;
	}
	.emdash-inline-ui-menu-icon {
		width: 16px;
		height: 16px;
		color: var(--emdash-ui-subtle);
	}
	.emdash-inline-ui-menu-check {
		width: 16px;
		height: 16px;
	}
	.emdash-inline-ui-menu-text {
		min-width: 0;
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.emdash-inline-ui-tooltip {
		padding: 6px 10px;
		border-radius: 6px;
		background: var(--emdash-ui-raised);
		box-shadow: 0 10px 15px -3px var(--emdash-ui-tip-shadow), 0 4px 6px -4px var(--emdash-ui-tip-shadow);
		color: var(--emdash-ui-text);
		font-size: 13px;
		line-height: calc(1 / 0.85);
		outline: 1px solid var(--emdash-ui-fill);
		pointer-events: none;
		width: max-content;
		max-width: min(288px, calc(100vw - 16px));
		overflow-wrap: break-word;
		animation: emdash-inline-ui-tooltip-in 150ms cubic-bezier(0.4, 0, 0.2, 1);
		transition-property: scale, opacity;
		transition-duration: 150ms;
		transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
	}
	.emdash-inline-ui-tooltip[data-status="close"] {
		scale: 0.9;
		opacity: 0;
	}
	.emdash-inline-ui-tooltip[data-instant] {
		animation: none;
		transition-duration: 0ms;
	}
	.emdash-inline-ui-tooltip-arrow {
		position: absolute;
		display: block;
	}
	.emdash-inline-ui-tooltip-arrow[data-side="top"] {
		bottom: -8px;
		rotate: 180deg;
	}
	.emdash-inline-ui-tooltip-arrow[data-side="bottom"] {
		top: -8px;
	}
	.emdash-inline-ui-tooltip-arrow-fill {
		fill: var(--emdash-ui-raised);
	}
	.emdash-inline-ui-tooltip-arrow-shadow {
		fill: var(--emdash-ui-tip-shadow);
	}
	.emdash-inline-ui-tooltip-arrow-stroke {
		fill: var(--emdash-ui-tip-stroke);
	}
	.emdash-inline-ui .emdash-slash-menu {
		display: flex;
		width: 320px;
		max-width: calc(100vw - 16px);
		flex-direction: column;
		overflow: hidden;
	}
	.emdash-slash-menu-viewport {
		min-height: 0;
		flex: 1;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 4px;
		scroll-padding-block: 4px;
	}
	.emdash-slash-menu-group-label {
		padding: 6px 8px 2px;
		color: var(--emdash-ui-subtle);
		font-size: 12px;
		font-weight: 500;
		line-height: 16px;
		user-select: none;
	}
	[role="group"] + [role="group"] > .emdash-slash-menu-group-label {
		padding-block-start: 12px;
	}
	.emdash-slash-menu-item {
		display: flex;
		width: 100%;
		height: 32px;
		align-items: center;
		gap: 10px;
		padding: 0 8px;
		border: 0;
		border-radius: 6px;
		background: transparent;
		color: var(--emdash-ui-text);
		cursor: default;
		outline: none;
		text-align: start;
	}
	.emdash-slash-menu-item[aria-current="true"] {
		background: var(--emdash-ui-tint);
	}
	.emdash-slash-menu-icon {
		width: 18px;
		height: 18px;
		color: var(--emdash-ui-subtle);
	}
	.emdash-slash-menu-title {
		min-width: 0;
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.emdash-slash-menu-markdown {
		flex: none;
		padding-inline-start: 12px;
		color: var(--emdash-ui-subtle);
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 12px;
		line-height: 16px;
	}
	.emdash-slash-menu-empty {
		margin: 0;
		padding: 6px 8px;
		color: var(--emdash-ui-subtle);
	}
	.emdash-slash-menu-footer {
		display: flex;
		flex: none;
		align-items: center;
		gap: 12px;
		padding: 8px 12px;
		border-block-start: 1px solid var(--emdash-ui-hairline);
		color: var(--emdash-ui-subtle);
		font-size: 12px;
		line-height: 16px;
	}
	.emdash-slash-menu-footer-text {
		min-width: 0;
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.emdash-inline-ui-sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	@media (max-width: 639px) {
		.emdash-inline-ui-text-button {
			width: 32px;
			padding-inline: 0;
		}
		.emdash-inline-ui-text-button-label {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}
	@media (pointer: coarse) {
		.emdash-inline-ui-button,
		.emdash-inline-ui-trigger,
		.emdash-inline-ui-input {
			height: 44px;
		}
		/* iOS zooms the page into a field with smaller text. */
		.emdash-inline-ui-input {
			font-size: 16px;
		}
		.emdash-inline-ui-button,
		.emdash-inline-ui-trigger[data-icon-only] {
			width: 44px;
		}
		.emdash-inline-ui-menu-item,
		.emdash-slash-menu-item {
			height: 44px;
		}
		.emdash-slash-menu-esc {
			display: none;
		}
	}
	@media (max-width: 639px) and (pointer: coarse) {
		.emdash-inline-ui-text-button {
			width: 44px;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.emdash-inline-ui-menu,
		.emdash-inline-ui-tooltip,
		.emdash-inline-ui .emdash-slash-menu {
			animation: none;
			transition: none;
		}
	}
`;export{ai as C,nu as S,td as T,rd as _,sf as a,cl as b,af as c,ep as d,ud as f,lf as g,sd as h,rf as i,tf as l,ld as m,ad as n,of as o,tp as p,id as r,od as s,np as t,cd as u,tl as v,du as w,ul as x,ic as y};