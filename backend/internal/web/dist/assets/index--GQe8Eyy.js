const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./settings-CH-ynQ8F.js","./passkeys-Dsxy8Mlo.js","./model-manage-B7yMYFOX.js","./material-you-IIzUs42t.js","./browse-BnVA-TXg.js","./query-__j_ZMY6.js","./imagegen-CzTBFxu0.js","./page-styles-CoRHnwwg.js","./chat-BqmCm9ov.js","./scrape-dialog-Dw_3tQfQ.js","./shared-styles-Bi9nwlzJ.js","./login-SKsuWMfn.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&o(n)}).observe(document,{childList:!0,subtree:!0});function i(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=i(a);fetch(a.href,s)}})();function Ee(e,t,i,o){var a=arguments.length,s=a<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,i):o,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,i,o);else for(var l=e.length-1;l>=0;l--)(n=e[l])&&(s=(a<3?n(s):a>3?n(t,i,s):n(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Q=e=>(t,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Pe=globalThis,wt=Pe.ShadowRoot&&(Pe.ShadyCSS===void 0||Pe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xt=Symbol(),Ht=new WeakMap;let Ri=class{constructor(t,i,o){if(this._$cssResult$=!0,o!==xt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=i}get styleSheet(){let t=this.o;const i=this.t;if(wt&&t===void 0){const o=i!==void 0&&i.length===1;o&&(t=Ht.get(i)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&Ht.set(i,t))}return t}toString(){return this.cssText}};const Mo=e=>new Ri(typeof e=="string"?e:e+"",void 0,xt),O=(e,...t)=>{const i=e.length===1?e[0]:t.reduce((o,a,s)=>o+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[s+1],e[0]);return new Ri(i,e,xt)},Po=(e,t)=>{if(wt)e.adoptedStyleSheets=t.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of t){const o=document.createElement("style"),a=Pe.litNonce;a!==void 0&&o.setAttribute("nonce",a),o.textContent=i.cssText,e.appendChild(o)}},Yt=wt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let i="";for(const o of t.cssRules)i+=o.cssText;return Mo(i)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ro,defineProperty:Do,getOwnPropertyDescriptor:Uo,getOwnPropertyNames:No,getOwnPropertySymbols:Fo,getPrototypeOf:zo}=Object,J=globalThis,Jt=J.trustedTypes,Bo=Jt?Jt.emptyScript:"",Ve=J.reactiveElementPolyfillSupport,ge=(e,t)=>e,Ne={toAttribute(e,t){switch(t){case Boolean:e=e?Bo:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch{i=null}}return i}},kt=(e,t)=>!Ro(e,t),Gt={attribute:!0,type:String,converter:Ne,reflect:!1,useDefault:!1,hasChanged:kt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),J.litPropertyMetadata??(J.litPropertyMetadata=new WeakMap);let ee=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,i=Gt){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(t,i),!i.noAccessor){const o=Symbol(),a=this.getPropertyDescriptor(t,o,i);a!==void 0&&Do(this.prototype,t,a)}}static getPropertyDescriptor(t,i,o){const{get:a,set:s}=Uo(this.prototype,t)??{get(){return this[i]},set(n){this[i]=n}};return{get:a,set(n){const l=a==null?void 0:a.call(this);s==null||s.call(this,n),this.requestUpdate(t,l,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Gt}static _$Ei(){if(this.hasOwnProperty(ge("elementProperties")))return;const t=zo(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ge("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ge("properties"))){const i=this.properties,o=[...No(i),...Fo(i)];for(const a of o)this.createProperty(a,i[a])}const t=this[Symbol.metadata];if(t!==null){const i=litPropertyMetadata.get(t);if(i!==void 0)for(const[o,a]of i)this.elementProperties.set(o,a)}this._$Eh=new Map;for(const[i,o]of this.elementProperties){const a=this._$Eu(i,o);a!==void 0&&this._$Eh.set(a,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const i=[];if(Array.isArray(t)){const o=new Set(t.flat(1/0).reverse());for(const a of o)i.unshift(Yt(a))}else t!==void 0&&i.push(Yt(t));return i}static _$Eu(t,i){const o=i.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(i=>i(this))}addController(t){var i;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((i=t.hostConnected)==null||i.call(t))}removeController(t){var i;(i=this._$EO)==null||i.delete(t)}_$E_(){const t=new Map,i=this.constructor.elementProperties;for(const o of i.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Po(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(i=>{var o;return(o=i.hostConnected)==null?void 0:o.call(i)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(i=>{var o;return(o=i.hostDisconnected)==null?void 0:o.call(i)})}attributeChangedCallback(t,i,o){this._$AK(t,o)}_$ET(t,i){var s;const o=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,o);if(a!==void 0&&o.reflect===!0){const n=(((s=o.converter)==null?void 0:s.toAttribute)!==void 0?o.converter:Ne).toAttribute(i,o.type);this._$Em=t,n==null?this.removeAttribute(a):this.setAttribute(a,n),this._$Em=null}}_$AK(t,i){var s,n;const o=this.constructor,a=o._$Eh.get(t);if(a!==void 0&&this._$Em!==a){const l=o.getPropertyOptions(a),c=typeof l.converter=="function"?{fromAttribute:l.converter}:((s=l.converter)==null?void 0:s.fromAttribute)!==void 0?l.converter:Ne;this._$Em=a;const h=c.fromAttribute(i,l.type);this[a]=h??((n=this._$Ej)==null?void 0:n.get(a))??h,this._$Em=null}}requestUpdate(t,i,o,a=!1,s){var n;if(t!==void 0){const l=this.constructor;if(a===!1&&(s=this[t]),o??(o=l.getPropertyOptions(t)),!((o.hasChanged??kt)(s,i)||o.useDefault&&o.reflect&&s===((n=this._$Ej)==null?void 0:n.get(t))&&!this.hasAttribute(l._$Eu(t,o))))return;this.C(t,i,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,i,{useDefault:o,reflect:a,wrapped:s},n){o&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,n??i??this[t]),s!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(i=void 0),this._$AL.set(t,i)),a===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,n]of this._$Ep)this[s]=n;this._$Ep=void 0}const a=this.constructor.elementProperties;if(a.size>0)for(const[s,n]of a){const{wrapped:l}=n,c=this[s];l!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,n,c)}}let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),(o=this._$EO)==null||o.forEach(a=>{var s;return(s=a.hostUpdate)==null?void 0:s.call(a)}),this.update(i)):this._$EM()}catch(a){throw t=!1,this._$EM(),a}t&&this._$AE(i)}willUpdate(t){}_$AE(t){var i;(i=this._$EO)==null||i.forEach(o=>{var a;return(a=o.hostUpdated)==null?void 0:a.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(i=>this._$ET(i,this[i]))),this._$EM()}updated(t){}firstUpdated(t){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[ge("elementProperties")]=new Map,ee[ge("finalized")]=new Map,Ve==null||Ve({ReactiveElement:ee}),(J.reactiveElementVersions??(J.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ho={attribute:!0,type:String,converter:Ne,reflect:!1,hasChanged:kt},Yo=(e=Ho,t,i)=>{const{kind:o,metadata:a}=i;let s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(i.name,e),o==="accessor"){const{name:n}=i;return{set(l){const c=t.get.call(this);t.set.call(this,l),this.requestUpdate(n,c,e,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,e,l),l}}}if(o==="setter"){const{name:n}=i;return function(l){const c=this[n];t.call(this,l),this.requestUpdate(n,c,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function I(e){return(t,i)=>typeof i=="object"?Yo(e,t,i):((o,a,s)=>{const n=a.hasOwnProperty(s);return a.constructor.createProperty(s,o),n?Object.getOwnPropertyDescriptor(a,s):void 0})(e,t,i)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function g(e){return I({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ye=globalThis,qt=e=>e,Fe=ye.trustedTypes,Wt=Fe?Fe.createPolicy("lit-html",{createHTML:e=>e}):void 0,Di="$lit$",Y=`lit$${Math.random().toFixed(9).slice(2)}$`,Ui="?"+Y,Jo=`<${Ui}>`,V=document,be=()=>V.createComment(""),ve=e=>e===null||typeof e!="object"&&typeof e!="function",$t=Array.isArray,Go=e=>$t(e)||typeof(e==null?void 0:e[Symbol.iterator])=="function",Xe=`[ 	
\f\r]`,ce=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,jt=/-->/g,Kt=/>/g,G=RegExp(`>|${Xe}(?:([^\\s"'>=/]+)(${Xe}*=${Xe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Vt=/'/g,Xt=/"/g,Ni=/^(?:script|style|textarea|title)$/i,qo=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),d=qo(1),B=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Zt=new WeakMap,q=V.createTreeWalker(V,129);function Fi(e,t){if(!$t(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wt!==void 0?Wt.createHTML(t):t}const Wo=(e,t)=>{const i=e.length-1,o=[];let a,s=t===2?"<svg>":t===3?"<math>":"",n=ce;for(let l=0;l<i;l++){const c=e[l];let h,m,p=-1,f=0;for(;f<c.length&&(n.lastIndex=f,m=n.exec(c),m!==null);)f=n.lastIndex,n===ce?m[1]==="!--"?n=jt:m[1]!==void 0?n=Kt:m[2]!==void 0?(Ni.test(m[2])&&(a=RegExp("</"+m[2],"g")),n=G):m[3]!==void 0&&(n=G):n===G?m[0]===">"?(n=a??ce,p=-1):m[1]===void 0?p=-2:(p=n.lastIndex-m[2].length,h=m[1],n=m[3]===void 0?G:m[3]==='"'?Xt:Vt):n===Xt||n===Vt?n=G:n===jt||n===Kt?n=ce:(n=G,a=void 0);const b=n===G&&e[l+1].startsWith("/>")?" ":"";s+=n===ce?c+Jo:p>=0?(o.push(h),c.slice(0,p)+Di+c.slice(p)+Y+b):c+Y+(p===-2?l:b)}return[Fi(e,s+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]};class we{constructor({strings:t,_$litType$:i},o){let a;this.parts=[];let s=0,n=0;const l=t.length-1,c=this.parts,[h,m]=Wo(t,i);if(this.el=we.createElement(h,o),q.currentNode=this.el.content,i===2||i===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=q.nextNode())!==null&&c.length<l;){if(a.nodeType===1){if(a.hasAttributes())for(const p of a.getAttributeNames())if(p.endsWith(Di)){const f=m[n++],b=a.getAttribute(p).split(Y),x=/([.?@])?(.*)/.exec(f);c.push({type:1,index:s,name:x[2],strings:b,ctor:x[1]==="."?Ko:x[1]==="?"?Vo:x[1]==="@"?Xo:Ge}),a.removeAttribute(p)}else p.startsWith(Y)&&(c.push({type:6,index:s}),a.removeAttribute(p));if(Ni.test(a.tagName)){const p=a.textContent.split(Y),f=p.length-1;if(f>0){a.textContent=Fe?Fe.emptyScript:"";for(let b=0;b<f;b++)a.append(p[b],be()),q.nextNode(),c.push({type:2,index:++s});a.append(p[f],be())}}}else if(a.nodeType===8)if(a.data===Ui)c.push({type:2,index:s});else{let p=-1;for(;(p=a.data.indexOf(Y,p+1))!==-1;)c.push({type:7,index:s}),p+=Y.length-1}s++}}static createElement(t,i){const o=V.createElement("template");return o.innerHTML=t,o}}function ne(e,t,i=e,o){var n,l;if(t===B)return t;let a=o!==void 0?(n=i._$Co)==null?void 0:n[o]:i._$Cl;const s=ve(t)?void 0:t._$litDirective$;return(a==null?void 0:a.constructor)!==s&&((l=a==null?void 0:a._$AO)==null||l.call(a,!1),s===void 0?a=void 0:(a=new s(e),a._$AT(e,i,o)),o!==void 0?(i._$Co??(i._$Co=[]))[o]=a:i._$Cl=a),a!==void 0&&(t=ne(e,a._$AS(e,t.values),a,o)),t}class jo{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:o}=this._$AD,a=((t==null?void 0:t.creationScope)??V).importNode(i,!0);q.currentNode=a;let s=q.nextNode(),n=0,l=0,c=o[0];for(;c!==void 0;){if(n===c.index){let h;c.type===2?h=new Oe(s,s.nextSibling,this,t):c.type===1?h=new c.ctor(s,c.name,c.strings,this,t):c.type===6&&(h=new Zo(s,this,t)),this._$AV.push(h),c=o[++l]}n!==(c==null?void 0:c.index)&&(s=q.nextNode(),n++)}return q.currentNode=V,a}p(t){let i=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,i),i+=o.strings.length-2):o._$AI(t[i])),i++}}class Oe{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,i,o,a){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=o,this.options=a,this._$Cv=(a==null?void 0:a.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=ne(this,t,i),ve(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==B&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Go(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&ve(this._$AH)?this._$AA.nextSibling.data=t:this.T(V.createTextNode(t)),this._$AH=t}$(t){var s;const{values:i,_$litType$:o}=t,a=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=we.createElement(Fi(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===a)this._$AH.p(i);else{const n=new jo(a,this),l=n.u(this.options);n.p(i),this.T(l),this._$AH=n}}_$AC(t){let i=Zt.get(t.strings);return i===void 0&&Zt.set(t.strings,i=new we(t)),i}k(t){$t(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let o,a=0;for(const s of t)a===i.length?i.push(o=new Oe(this.O(be()),this.O(be()),this,this.options)):o=i[a],o._$AI(s),a++;a<i.length&&(this._$AR(o&&o._$AB.nextSibling,a),i.length=a)}_$AR(t=this._$AA.nextSibling,i){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,i);t!==this._$AB;){const a=qt(t).nextSibling;qt(t).remove(),t=a}}setConnected(t){var i;this._$AM===void 0&&(this._$Cv=t,(i=this._$AP)==null||i.call(this,t))}}class Ge{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,o,a,s){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=i,this._$AM=a,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=u}_$AI(t,i=this,o,a){const s=this.strings;let n=!1;if(s===void 0)t=ne(this,t,i,0),n=!ve(t)||t!==this._$AH&&t!==B,n&&(this._$AH=t);else{const l=t;let c,h;for(t=s[0],c=0;c<s.length-1;c++)h=ne(this,l[o+c],i,c),h===B&&(h=this._$AH[c]),n||(n=!ve(h)||h!==this._$AH[c]),h===u?t=u:t!==u&&(t+=(h??"")+s[c+1]),this._$AH[c]=h}n&&!a&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Ko extends Ge{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}}class Vo extends Ge{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}}class Xo extends Ge{constructor(t,i,o,a,s){super(t,i,o,a,s),this.type=5}_$AI(t,i=this){if((t=ne(this,t,i,0)??u)===B)return;const o=this._$AH,a=t===u&&o!==u||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,s=t!==u&&(o===u||a);a&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var i;typeof this._$AH=="function"?this._$AH.call(((i=this.options)==null?void 0:i.host)??this.element,t):this._$AH.handleEvent(t)}}class Zo{constructor(t,i,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){ne(this,t)}}const Ze=ye.litHtmlPolyfillSupport;Ze==null||Ze(we,Oe),(ye.litHtmlVersions??(ye.litHtmlVersions=[])).push("3.3.3");const Qo=(e,t,i)=>{const o=(i==null?void 0:i.renderBefore)??t;let a=o._$litPart$;if(a===void 0){const s=(i==null?void 0:i.renderBefore)??null;o._$litPart$=a=new Oe(t.insertBefore(be(),s),s,void 0,i??{})}return a._$AI(e),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const W=globalThis;let P=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var i;const t=super.createRenderRoot();return(i=this.renderOptions).renderBefore??(i.renderBefore=t.firstChild),t}update(t){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Qo(i,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return B}};var Pi;P._$litElement$=!0,P.finalized=!0,(Pi=W.litElementHydrateSupport)==null||Pi.call(W,{LitElement:P});const Qe=W.litElementPolyfillSupport;Qe==null||Qe({LitElement:P});(W.litElementVersions??(W.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ea={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},St=e=>(...t)=>({_$litDirective$:e,values:t});let Tt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,i,o){this._$Ct=t,this._$AM=i,this._$Ci=o}_$AS(t,i){return this.update(t,i)}update(t,i){return this.render(...i)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ta=St(class extends Tt{constructor(e){var t;if(super(e),e.type!==ea.ATTRIBUTE||e.name!=="class"||((t=e.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){var o,a;if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in t)t[s]&&!((o=this.nt)!=null&&o.has(s))&&this.st.add(s);return this.render(t)}const i=e.element.classList;for(const s of this.st)s in t||(i.remove(s),this.st.delete(s));for(const s in t){const n=!!t[s];n===this.st.has(s)||(a=this.nt)!=null&&a.has(s)||(n?(i.add(s),this.st.add(s)):(i.remove(s),this.st.delete(s)))}return B}});/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const zi=["role","ariaAtomic","ariaAutoComplete","ariaBusy","ariaChecked","ariaColCount","ariaColIndex","ariaColSpan","ariaCurrent","ariaDisabled","ariaExpanded","ariaHasPopup","ariaHidden","ariaInvalid","ariaKeyShortcuts","ariaLabel","ariaLevel","ariaLive","ariaModal","ariaMultiLine","ariaMultiSelectable","ariaOrientation","ariaPlaceholder","ariaPosInSet","ariaPressed","ariaReadOnly","ariaRequired","ariaRoleDescription","ariaRowCount","ariaRowIndex","ariaRowSpan","ariaSelected","ariaSetSize","ariaSort","ariaValueMax","ariaValueMin","ariaValueNow","ariaValueText"],ia=zi.map(Bi);function et(e){return ia.includes(e)}function Bi(e){return e.replace("aria","aria-").replace(/Elements?/g,"").toLowerCase()}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const Le=Symbol("privateIgnoreAttributeChangesFor");function oa(e){var t;class i extends e{constructor(){super(...arguments),this[t]=new Set}attributeChangedCallback(a,s,n){if(!et(a)){super.attributeChangedCallback(a,s,n);return}if(this[Le].has(a))return;this[Le].add(a),this.removeAttribute(a),this[Le].delete(a);const l=dt(a);n===null?delete this.dataset[l]:this.dataset[l]=n,this.requestUpdate(dt(a),s)}getAttribute(a){return et(a)?super.getAttribute(lt(a)):super.getAttribute(a)}removeAttribute(a){super.removeAttribute(a),et(a)&&(super.removeAttribute(lt(a)),this.requestUpdate())}}return t=Le,aa(i),i}function aa(e){for(const t of zi){const i=Bi(t),o=lt(i),a=dt(i);e.createProperty(t,{attribute:i,noAccessor:!0}),e.createProperty(Symbol(o),{attribute:o,noAccessor:!0}),Object.defineProperty(e.prototype,t,{configurable:!0,enumerable:!0,get(){return this.dataset[a]??null},set(s){const n=this.dataset[a]??null;s!==n&&(s===null?delete this.dataset[a]:this.dataset[a]=s,this.requestUpdate(t,n))}})}}function lt(e){return`data-${e}`}function dt(e){return e.replace(/-\w/,t=>t[1].toUpperCase())}/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const sa=oa(P);class Ae extends sa{constructor(){super(...arguments),this.value=0,this.max=1,this.indeterminate=!1,this.fourColor=!1}render(){const{ariaLabel:t}=this;return d`
      <div
        class="progress ${ta(this.getRenderClasses())}"
        role="progressbar"
        aria-label="${t||u}"
        aria-valuemin="0"
        aria-valuemax=${this.max}
        aria-valuenow=${this.indeterminate?u:this.value}
        >${this.renderIndicator()}</div
      >
    `}getRenderClasses(){return{indeterminate:this.indeterminate,"four-color":this.fourColor}}}Ee([I({type:Number})],Ae.prototype,"value",void 0);Ee([I({type:Number})],Ae.prototype,"max",void 0);Ee([I({type:Boolean})],Ae.prototype,"indeterminate",void 0);Ee([I({type:Boolean,attribute:"four-color"})],Ae.prototype,"fourColor",void 0);/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */class na extends Ae{renderIndicator(){return this.indeterminate?this.renderIndeterminateContainer():this.renderDeterminateContainer()}renderDeterminateContainer(){const t=(1-this.value/this.max)*100;return d`
      <svg viewBox="0 0 4800 4800">
        <circle class="track" pathLength="100"></circle>
        <circle
          class="active-track"
          pathLength="100"
          stroke-dashoffset=${t}></circle>
      </svg>
    `}renderIndeterminateContainer(){return d` <div class="spinner">
      <div class="left">
        <div class="circle"></div>
      </div>
      <div class="right">
        <div class="circle"></div>
      </div>
    </div>`}}/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const ra=O`:host{--_active-indicator-color: var(--md-circular-progress-active-indicator-color, var(--md-sys-color-primary, #6750a4));--_active-indicator-width: var(--md-circular-progress-active-indicator-width, 10);--_four-color-active-indicator-four-color: var(--md-circular-progress-four-color-active-indicator-four-color, var(--md-sys-color-tertiary-container, #ffd8e4));--_four-color-active-indicator-one-color: var(--md-circular-progress-four-color-active-indicator-one-color, var(--md-sys-color-primary, #6750a4));--_four-color-active-indicator-three-color: var(--md-circular-progress-four-color-active-indicator-three-color, var(--md-sys-color-tertiary, #7d5260));--_four-color-active-indicator-two-color: var(--md-circular-progress-four-color-active-indicator-two-color, var(--md-sys-color-primary-container, #eaddff));--_size: var(--md-circular-progress-size, 48px);display:inline-flex;vertical-align:middle;width:var(--_size);height:var(--_size);position:relative;align-items:center;justify-content:center;contain:strict;content-visibility:auto}.progress{flex:1;align-self:stretch;margin:4px}.progress,.spinner,.left,.right,.circle,svg,.track,.active-track{position:absolute;inset:0}svg{transform:rotate(-90deg)}circle{cx:50%;cy:50%;r:calc(50%*(1 - var(--_active-indicator-width)/100));stroke-width:calc(var(--_active-indicator-width)*1%);stroke-dasharray:100;fill:rgba(0,0,0,0)}.active-track{transition:stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);stroke:var(--_active-indicator-color)}.track{stroke:rgba(0,0,0,0)}.progress.indeterminate{animation:linear infinite linear-rotate;animation-duration:1568.2352941176ms}.spinner{animation:infinite both rotate-arc;animation-duration:5332ms;animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1)}.left{overflow:hidden;inset:0 50% 0 0}.right{overflow:hidden;inset:0 0 0 50%}.circle{box-sizing:border-box;border-radius:50%;border:solid calc(var(--_active-indicator-width)/100*(var(--_size) - 8px));border-color:var(--_active-indicator-color) var(--_active-indicator-color) rgba(0,0,0,0) rgba(0,0,0,0);animation:expand-arc;animation-iteration-count:infinite;animation-fill-mode:both;animation-duration:1333ms,5332ms;animation-timing-function:cubic-bezier(0.4, 0, 0.2, 1)}.four-color .circle{animation-name:expand-arc,four-color}.left .circle{rotate:135deg;inset:0 -100% 0 0}.right .circle{rotate:100deg;inset:0 0 0 -100%;animation-delay:-666.5ms,0ms}@media(forced-colors: active){.active-track{stroke:CanvasText}.circle{border-color:CanvasText CanvasText Canvas Canvas}}@keyframes expand-arc{0%{transform:rotate(265deg)}50%{transform:rotate(130deg)}100%{transform:rotate(265deg)}}@keyframes rotate-arc{12.5%{transform:rotate(135deg)}25%{transform:rotate(270deg)}37.5%{transform:rotate(405deg)}50%{transform:rotate(540deg)}62.5%{transform:rotate(675deg)}75%{transform:rotate(810deg)}87.5%{transform:rotate(945deg)}100%{transform:rotate(1080deg)}}@keyframes linear-rotate{to{transform:rotate(360deg)}}@keyframes four-color{0%{border-top-color:var(--_four-color-active-indicator-one-color);border-right-color:var(--_four-color-active-indicator-one-color)}15%{border-top-color:var(--_four-color-active-indicator-one-color);border-right-color:var(--_four-color-active-indicator-one-color)}25%{border-top-color:var(--_four-color-active-indicator-two-color);border-right-color:var(--_four-color-active-indicator-two-color)}40%{border-top-color:var(--_four-color-active-indicator-two-color);border-right-color:var(--_four-color-active-indicator-two-color)}50%{border-top-color:var(--_four-color-active-indicator-three-color);border-right-color:var(--_four-color-active-indicator-three-color)}65%{border-top-color:var(--_four-color-active-indicator-three-color);border-right-color:var(--_four-color-active-indicator-three-color)}75%{border-top-color:var(--_four-color-active-indicator-four-color);border-right-color:var(--_four-color-active-indicator-four-color)}90%{border-top-color:var(--_four-color-active-indicator-four-color);border-right-color:var(--_four-color-active-indicator-four-color)}100%{border-top-color:var(--_four-color-active-indicator-one-color);border-right-color:var(--_four-color-active-indicator-one-color)}}
`;/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */let ct=class extends na{};ct.styles=[ra];ct=Ee([Q("md-circular-progress")],ct);/**
 * @license
 * Copyright 2024 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */const la=O`@layer{.md-typescale-display-small,.md-typescale-display-small-prominent{font:var(--md-sys-typescale-display-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-small-size, 2.25rem)/var(--md-sys-typescale-display-small-line-height, 2.75rem) var(--md-sys-typescale-display-small-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-display-medium,.md-typescale-display-medium-prominent{font:var(--md-sys-typescale-display-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-medium-size, 2.8125rem)/var(--md-sys-typescale-display-medium-line-height, 3.25rem) var(--md-sys-typescale-display-medium-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-display-large,.md-typescale-display-large-prominent{font:var(--md-sys-typescale-display-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-display-large-size, 3.5625rem)/var(--md-sys-typescale-display-large-line-height, 4rem) var(--md-sys-typescale-display-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-small,.md-typescale-headline-small-prominent{font:var(--md-sys-typescale-headline-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-small-size, 1.5rem)/var(--md-sys-typescale-headline-small-line-height, 2rem) var(--md-sys-typescale-headline-small-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-medium,.md-typescale-headline-medium-prominent{font:var(--md-sys-typescale-headline-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-medium-size, 1.75rem)/var(--md-sys-typescale-headline-medium-line-height, 2.25rem) var(--md-sys-typescale-headline-medium-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-headline-large,.md-typescale-headline-large-prominent{font:var(--md-sys-typescale-headline-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-headline-large-size, 2rem)/var(--md-sys-typescale-headline-large-line-height, 2.5rem) var(--md-sys-typescale-headline-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-title-small,.md-typescale-title-small-prominent{font:var(--md-sys-typescale-title-small-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-title-small-size, 0.875rem)/var(--md-sys-typescale-title-small-line-height, 1.25rem) var(--md-sys-typescale-title-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-title-medium,.md-typescale-title-medium-prominent{font:var(--md-sys-typescale-title-medium-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-title-medium-size, 1rem)/var(--md-sys-typescale-title-medium-line-height, 1.5rem) var(--md-sys-typescale-title-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-title-large,.md-typescale-title-large-prominent{font:var(--md-sys-typescale-title-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-title-large-size, 1.375rem)/var(--md-sys-typescale-title-large-line-height, 1.75rem) var(--md-sys-typescale-title-large-font, var(--md-ref-typeface-brand, Roboto))}.md-typescale-body-small,.md-typescale-body-small-prominent{font:var(--md-sys-typescale-body-small-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-small-size, 0.75rem)/var(--md-sys-typescale-body-small-line-height, 1rem) var(--md-sys-typescale-body-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-body-medium,.md-typescale-body-medium-prominent{font:var(--md-sys-typescale-body-medium-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-medium-size, 0.875rem)/var(--md-sys-typescale-body-medium-line-height, 1.25rem) var(--md-sys-typescale-body-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-body-large,.md-typescale-body-large-prominent{font:var(--md-sys-typescale-body-large-weight, var(--md-ref-typeface-weight-regular, 400)) var(--md-sys-typescale-body-large-size, 1rem)/var(--md-sys-typescale-body-large-line-height, 1.5rem) var(--md-sys-typescale-body-large-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-small,.md-typescale-label-small-prominent{font:var(--md-sys-typescale-label-small-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-small-size, 0.6875rem)/var(--md-sys-typescale-label-small-line-height, 1rem) var(--md-sys-typescale-label-small-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-medium,.md-typescale-label-medium-prominent{font:var(--md-sys-typescale-label-medium-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-medium-size, 0.75rem)/var(--md-sys-typescale-label-medium-line-height, 1rem) var(--md-sys-typescale-label-medium-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-medium-prominent{font-weight:var(--md-sys-typescale-label-medium-weight-prominent, var(--md-ref-typeface-weight-bold, 700))}.md-typescale-label-large,.md-typescale-label-large-prominent{font:var(--md-sys-typescale-label-large-weight, var(--md-ref-typeface-weight-medium, 500)) var(--md-sys-typescale-label-large-size, 0.875rem)/var(--md-sys-typescale-label-large-line-height, 1.25rem) var(--md-sys-typescale-label-large-font, var(--md-ref-typeface-plain, Roboto))}.md-typescale-label-large-prominent{font-weight:var(--md-sys-typescale-label-large-weight-prominent, var(--md-ref-typeface-weight-bold, 700))}}
`,da=`
  :root {
    color-scheme: dark;
    /* Material's own buttons are pills; everything beside them here has a 12px corner. */
    --md-filled-button-container-shape: 12px;
    --md-filled-tonal-button-container-shape: 12px;
    --md-outlined-button-container-shape: 12px;
    --md-text-button-container-shape: 12px;

    /* ── M3 tokens · dark ────────────────────────────────────────── */
    --md-sys-color-primary: #E7CEB4;
    --md-sys-color-on-primary: #3D1F17;
    --md-sys-color-primary-container: #713C2D;
    --md-sys-color-on-primary-container: #F8ECDF;
    --md-sys-color-secondary: #D8BBA5;
    --md-sys-color-on-secondary: #3D1F17;
    --md-sys-color-secondary-container: #653025;
    --md-sys-color-on-secondary-container: #F8ECDF;
    --md-sys-color-tertiary: #E3C58C;
    --md-sys-color-on-tertiary: #3F2E04;

    --md-sys-color-surface: #3D1F17;
    --md-sys-color-surface-dim: #351A12;
    --md-sys-color-surface-bright: #713C2D;
    --md-sys-color-surface-container-lowest: #2C140E;
    --md-sys-color-surface-container-low: #44241B;
    --md-sys-color-surface-container: #4A281E;
    --md-sys-color-surface-container-high: #573023;
    --md-sys-color-surface-container-highest: #63382A;

    --md-sys-color-on-surface: #F8ECDF;
    --md-sys-color-on-surface-variant: #E3CBB8;
    --md-sys-color-outline: #B9917A;
    --md-sys-color-outline-variant: #8A5A47;
    --md-sys-color-error: #FFB4AB;
    --md-sys-color-on-error: #690005;
    --md-sys-color-background: #3D1F17;
    --md-sys-color-on-background: #F8ECDF;
    --md-icon-font: 'Material Symbols Rounded';

    /* ── Raw shell palette (parallel to the M3 tokens above) ─────── */
    --oppai-bg: #3D1F17;
    --oppai-nav: #351A12;
    --oppai-nav-hover: #5C3024;
    --oppai-surface: #4A281E;
    --oppai-surface-2: #573023;
    --oppai-accent: #653025;
    --oppai-on-accent: #F8ECDF;
    --oppai-primary: #E7CEB4;
    --oppai-primary-bright: #F8ECDF;
    --oppai-primary-container: #713C2D;
    --oppai-on-primary: #3D1F17;
    --oppai-text: #F8ECDF;
    --oppai-text-dim: #E3CBB8;
    --oppai-text-muted: #CDAC95;
    --oppai-border: #5A3225;
    --oppai-border-strong: #8A5A47;
    --oppai-fav: #FF9DAE;
    --oppai-scrim: rgba(28, 12, 8, 0.66);

    /* The dock's field: near-white in both schemes, so what you type sits on paper
       rather than on another shade of brown. Mixed from the accent, so it follows a
       Material You palette with the dock round it. */
    --oppai-field: color-mix(in srgb, var(--oppai-primary) 40%, #FFFFFF);
    --oppai-field-ink: var(--oppai-on-primary);
    /* The one button inside that field (Make, Send): the darker half of the pair. */
    --oppai-go: var(--oppai-primary-container);
    --oppai-go-ink: var(--md-sys-color-on-primary-container);

    /* Motion — Material 3 easing sets */
    --oppai-ease-emphasized: cubic-bezier(0.2, 0, 0, 1);
    --oppai-ease-standard: cubic-bezier(0.2, 0, 0, 1);
    --oppai-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);

    --oppai-radius: 16px;
    /* One name for the typeface, so the next change of it is this line and the
       @font-face in index.html rather than a search through every view. */
    --oppai-font: "Hanken Grotesk", system-ui, -apple-system, sans-serif;
    --md-ref-typeface-plain: var(--oppai-font);
    --md-ref-typeface-brand: var(--oppai-font);
    font-family: var(--oppai-font);
  }

  :root[data-theme="light"] {
    color-scheme: light;

    /* ── M3 tokens · light ───────────────────────────────────────── */
    --md-sys-color-primary: #653025;
    --md-sys-color-on-primary: #F8ECDF;
    --md-sys-color-primary-container: #D3A987;
    --md-sys-color-on-primary-container: #3D1F17;
    --md-sys-color-secondary: #7A4B3A;
    --md-sys-color-on-secondary: #F8ECDF;
    --md-sys-color-secondary-container: #DDBE9F;
    --md-sys-color-on-secondary-container: #3D1F17;
    --md-sys-color-tertiary: #5D4A1D;

    --md-sys-color-surface: #E7CEB4;
    --md-sys-color-surface-dim: #D3B391;
    --md-sys-color-surface-bright: #F8ECDF;
    --md-sys-color-surface-container-lowest: #FBF4EB;
    --md-sys-color-surface-container-low: #ECD8C2;
    --md-sys-color-surface-container: #F1E0CD;
    --md-sys-color-surface-container-high: #F4E5D4;
    --md-sys-color-surface-container-highest: #F8ECDF;

    --md-sys-color-on-surface: #3D1F17;
    --md-sys-color-on-surface-variant: #5A3024;
    --md-sys-color-outline: #8C5A46;
    --md-sys-color-outline-variant: #B8906F;
    --md-sys-color-error: #951010;
    --md-sys-color-background: #E7CEB4;
    --md-sys-color-on-background: #3D1F17;

    /* ── Raw shell palette · light ───────────────────────────────── */
    --oppai-bg: #E7CEB4;
    --oppai-nav: #DDBF9F;
    --oppai-nav-hover: #D9BA99;
    --oppai-surface: #F1E0CD;
    --oppai-surface-2: #F8ECDF;
    --oppai-accent: #DDBE9F;
    --oppai-on-accent: #3D1F17;
    --oppai-primary: #653025;
    --oppai-primary-bright: #653025;
    --oppai-primary-container: #D3A987;
    --oppai-on-primary: #F8ECDF;
    --oppai-text: #3D1F17;
    --oppai-text-dim: #5A3024;
    --oppai-text-muted: #6E3D2E;
    --oppai-border: #D3B391;
    --oppai-border-strong: #B08565;
    --oppai-fav: #9A0F34;
    --oppai-scrim: rgba(61, 31, 23, 0.44);

    --oppai-field: var(--oppai-on-primary);
    --oppai-field-ink: var(--oppai-text);
    --oppai-go: var(--oppai-primary);
    --oppai-go-ink: var(--oppai-on-primary);
  }

  /* ── Derived tokens ─────────────────────────────────────────────────
     Names the views had been reading with an inline fallback each, so the same
     "error" was five different reds across the app, and names the redesign adds.
     All are mixed from the tokens above rather than given colours of their own, so a
     Material You palette (which writes only those) carries them along. They sit in
     their own :root rule after both schemes; a var() in a custom property resolves
     against whichever scheme won, so one definition serves dark and light. */
  :root {
    --oppai-error: var(--md-sys-color-error);
    --oppai-danger: var(--md-sys-color-error);
    --oppai-success: color-mix(in srgb, #4CC38A 78%, var(--oppai-text));
    --oppai-warning: color-mix(in srgb, #F2B84B 82%, var(--oppai-text));
    --oppai-outline: var(--oppai-border-strong);
    --oppai-on-primary-container: var(--md-sys-color-on-primary-container);
    --oppai-hover: var(--oppai-nav-hover);
    --oppai-surface-1: var(--oppai-surface);
    --oppai-surface-3: color-mix(in srgb, var(--oppai-surface-2) 84%, var(--oppai-text));
    /* Where you are: the selected row, tab or chip. A tint of the accent rather than a
       container fill, so it reads as "lit" on any surface it lands on. */
    --oppai-selected: color-mix(in srgb, var(--oppai-primary) 15%, transparent);
    --oppai-selected-strong: color-mix(in srgb, var(--oppai-primary) 24%, transparent);
    /* The dock (views/dock.ts): the accent as a solid, with its own ink. Where you are
       on it is the container tone, which is the opposite end of the pair in both schemes. */
    --oppai-dock: var(--oppai-primary);
    --oppai-dock-ink: var(--oppai-on-primary);
    --oppai-dock-on: var(--oppai-primary-container);
    --oppai-dock-on-ink: var(--md-sys-color-on-primary-container);
    --oppai-dock-hover: color-mix(in srgb, var(--oppai-dock) 88%, var(--oppai-dock-ink));
    --oppai-field-dim: color-mix(in srgb, var(--oppai-field-ink) 74%, var(--oppai-field));
    /* Words you could switch to: the header's other places, large and quiet. */
    --oppai-word-off: color-mix(in srgb, var(--oppai-text) 70%, var(--oppai-bg));
    /* Over a picture nothing follows the scheme: cream on a dark brown veil is the pair
       that reads on any photograph. */
    --oppai-on-pic: #F8ECDE;
    --oppai-pic-veil: rgba(44, 20, 14, 0.88);
    /* Room for the floating dock at the end of anything that scrolls under it. */
    --oppai-dock-clear: 112px;
    /* Frosted bars over content. */
    --oppai-glass: color-mix(in srgb, var(--oppai-bg) 78%, transparent);
    --oppai-shadow-pop: 0 18px 48px rgba(0, 0, 0, 0.42), 0 2px 6px rgba(0, 0, 0, 0.2);
    --oppai-radius-sm: 8px;
    --oppai-radius-md: 12px;
    --oppai-radius-lg: 20px;
  }

  * { box-sizing: border-box; }
  html, body { margin: 0; height: 100%; }
  body {
    background: var(--md-sys-color-background);
    color: var(--md-sys-color-on-surface);
    font-family: var(--oppai-font);
    transition: background 0.3s var(--oppai-ease-standard), color 0.3s var(--oppai-ease-standard);
  }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: var(--oppai-border-strong); border-radius: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
`,qe=O`
  .material-symbols-rounded {
    font-family: "Material Symbols Rounded";
    font-weight: normal;
    font-style: normal;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    font-feature-settings: "liga";
    -webkit-font-smoothing: antialiased;
    user-select: none;
  }
  /* The filled weight is its own face, not an axis sweep. It was written as
     font-variation-settings, which never did anything: the font the page loaded
     was pinned to FILL 0 and carried no axis to move, so a filled star rendered
     outlined. Switching families is what actually fills it. */
  .fill-icon {
    font-family: "Material Symbols Rounded Fill";
  }
`,It=O`
  @keyframes oppai-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes oppai-fade-in-up {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes oppai-scale-in {
    from { opacity: 0; transform: scale(0.94) translateY(8px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes oppai-pop {
    0% { transform: scale(1); }
    40% { transform: scale(1.28); }
    100% { transform: scale(1); }
  }
  /* Exits. Faster than the matching entrance on purpose: an entrance is the interface
     arriving and can afford to be seen, while an exit is time between the user asking
     for something and getting it. */
  @keyframes oppai-fade-out {
    to { opacity: 0; }
  }
  @keyframes oppai-scale-out {
    to { opacity: 0; transform: scale(0.97) translateY(4px); }
  }
  @keyframes oppai-slide-out-down {
    to { opacity: 0; transform: translateY(10px); }
  }
  /* Arrival: a new message or tile. Transform and opacity only — animating height or
     margin would reflow everything below it on every frame. */
  @keyframes oppai-arrive {
    from { opacity: 0; transform: translateY(8px) scale(0.995); }
    to { opacity: 1; transform: none; }
  }

  .anim-fade { animation: oppai-fade-in 0.28s var(--oppai-ease-standard) both; }
  .anim-rise { animation: oppai-fade-in-up 0.42s var(--oppai-ease-emphasized) both; }
  .anim-pop { animation: oppai-scale-in 0.32s var(--oppai-ease-spring) both; }
  .anim-arrive { animation: oppai-arrive 0.26s var(--oppai-ease-emphasized) both; }
  /* Applied by motion.ts's playExit, which awaits it before the element is removed. */
  .anim-exit { animation: oppai-scale-out 0.16s var(--oppai-ease-standard) forwards; }
  .anim-exit-fade { animation: oppai-fade-out 0.16s var(--oppai-ease-standard) forwards; }
  .anim-exit-down { animation: oppai-slide-out-down 0.18s var(--oppai-ease-standard) forwards; }

  /* Collapse and expand, without measuring anything.
     A 0fr→1fr grid row animates the same effect as a height transition with no JS, no
     forced layout per frame, and no need to know the content's size in advance. The
     inner element needs min-height:0 or it refuses to shrink below its content. */
  .collapsible {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.24s var(--oppai-ease-emphasized);
  }
  .collapsible > * {
    overflow: hidden;
    min-height: 0;
  }
  .collapsible.open {
    grid-template-rows: 1fr;
  }

  /* Reduced motion is a request for no motion, not less of it — so this removes
     animation and transition outright rather than shortening them. The collapsible has
     to be pinned open/closed instantly rather than left mid-transition. */
  @media (prefers-reduced-motion: reduce) {
    *, .anim-fade, .anim-rise, .anim-pop, .anim-arrive,
    .anim-exit, .anim-exit-fade, .anim-exit-down, .collapsible {
      animation: none !important;
      transition: none !important;
    }
  }
`,Hi="oppai_theme";function oe(){const e=localStorage.getItem(Hi);return e==="light"||e==="dark"||e==="system"?e:"dark"}function ca(e){try{localStorage.setItem(Hi,e)}catch{}}function Ct(e){const t=e==="light"||e==="system"&&window.matchMedia("(prefers-color-scheme: light)").matches;document.documentElement.dataset.theme=t?"light":"",Gi()}const Yi="oppai_you";function Et(){try{return localStorage.getItem(Yi)}catch{return null}}function ha(e){try{localStorage.setItem(Yi,e)}catch{}}function pa(){var e;try{const t=(e=JSON.parse(Et()??"null"))==null?void 0:e.css;return typeof t=="string"&&t.startsWith(":root {")?t:""}catch{return""}}function Ji(e){let t=document.getElementById("oppai-you");e?(t||(t=document.createElement("style"),t.id="oppai-you",document.head.appendChild(t)),t.textContent=e):t==null||t.remove(),Gi()}function Gi(){const e=document.querySelector('meta[name="theme-color"]'),t=getComputedStyle(document.documentElement).getPropertyValue("--oppai-bg").trim();e&&t&&e.setAttribute("content",t)}function ua(){window.matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>{oe()==="system"&&Ct("system")})}const ma="modulepreload",fa=function(e,t){return new URL(e,t).href},Qt={},z=function(t,i,o){let a=Promise.resolve();if(i&&i.length>0){let n=function(m){return Promise.all(m.map(p=>Promise.resolve(p).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));a=n(i.map(m=>{if(m=fa(m,o),m in Qt)return;Qt[m]=!0;const p=m.endsWith(".css"),f=p?'[rel="stylesheet"]':"";if(!!o)for(let T=l.length-1;T>=0;T--){const C=l[T];if(C.href===m&&(!p||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${f}`))return;const x=document.createElement("link");if(x.rel=p?"stylesheet":ma,p||(x.as="script"),x.crossOrigin="",x.href=m,h&&x.setAttribute("nonce",h),document.head.appendChild(x),p)return new Promise((T,C)=>{x.addEventListener("load",T),x.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${m}`)))})}))}function s(n){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=n,window.dispatchEvent(l),!l.defaultPrevented)throw n}return a.then(n=>{for(const l of n||[])l.status==="rejected"&&s(l.reason);return t().catch(s)})};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ar=e=>e.strings===void 0,ga={},ya=(e,t=ga)=>e._$AH=t;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const qi=St(class extends Tt{constructor(){super(...arguments),this.key=u}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(ya(e),this.key=t),i}}),Lr="oppai-libby-message";class ba{constructor(){this.buffer=""}feed(t){this.buffer+=t.replace(/\r\n/g,`
`);const i=[];let o;for(;(o=this.buffer.indexOf(`

`))>=0;){const a=this.buffer.slice(0,o);this.buffer=this.buffer.slice(o+2);const s=va(a);s&&i.push(s)}return i}}function va(e){let t="message";const i=[];for(const a of e.split(`
`)){if(!a||a.startsWith(":"))continue;const s=a.indexOf(":"),n=s<0?a:a.slice(0,s),l=s<0?"":a.slice(s+1).replace(/^ /,"");n==="event"?t=l:n==="data"&&i.push(l)}if(!i.length)return null;const o=i.join(`
`);try{return{event:t,data:JSON.parse(o)}}catch{return{event:t,data:o}}}function _r(e,t){const i=e.findIndex(a=>a.id===t.id);if(i>=0)return e[i]={...e[i],...t},e;let o=e.length;for(;o>0&&e[o-1].at>t.at;)o--;return e.splice(o,0,t),e}function Mr(e,t,i){const o=e.find(a=>a.id===t);o&&(o.reactions=[...(o.reactions??[]).filter(a=>a.by!=="assistant"),{emoji:i,by:"assistant"}])}function Pr(e,t){e.emotion=t.emotion||e.emotion,e.intensity=t.intensity||e.intensity,e.progress=e.intensity,e.activity=t.activity??"",e.background=t.background??"",e.wearing=t.wearing??"",e.scene=t.scene??void 0,t.rev&&(e.rev=Math.max(e.rev??0,t.rev));const i=t.messageId&&e.messages.find(o=>o.id===t.messageId);i&&(i.mood=t.emotion,i.heat=t.intensity)}function wa(e){var t;return(t=e.images)!=null&&t.length?e.images:e.imageId?[e.imageId]:[]}function xa(e){return/^\*(?:sends|hands over|offers)\b[^*]*\*$/.test(e.trim())}function Rr(e){let t=e.length;for(;t>0&&e[t-1].role==="user";)t--;return e.slice(t).map(({id:i,role:o,content:a,at:s,imageId:n,attachments:l,replyTo:c})=>({id:i,role:o,content:a,at:s,imageId:n,attachments:l,replyTo:c}))}function Dr(e,t=1){switch(e){case"generating":return t>1?`Taking ${t} shots…`:"Taking the picture…";case"judging":return"Picking the best one…";case"retaking":return"Not happy with it — retaking…";case"saving":return"Sending…";case"animating":return"Making the clip…";case"making the room":return"Going somewhere new…";default:return"Taking the picture…"}}const ae=60,Ur=[{value:-1,label:"Never",hint:"Kept, but never sent."},{value:.35,label:"Rarely",hint:"Sent now and then."},{value:1,label:"Normal",hint:"The usual odds."},{value:2.5,label:"Often",hint:"Reached for first."}],Nr="profile",ht="oppai_token";function X(){return localStorage.getItem(ht)}function xe(e){e?localStorage.setItem(ht,e):localStorage.removeItem(ht)}function $(e,t="error",i={}){window.dispatchEvent(new CustomEvent("oppai-mascot",{detail:{message:e,tone:t,...i}}))}const _e=new Map;async function r(e,t={},i=0){const a=(t.method??"GET").toUpperCase()==="GET"&&!t.body&&!t.signal;if(a){const n=_e.get(e);if(n)return n}const s=ka(e,t,i);return a&&(_e.set(e,s),s.catch(()=>{}).finally(()=>{_e.get(e)===s&&_e.delete(e)})),s}function Wi(e,t=""){const i=`${e}${t?` ${t}`:""}`;return e===413?`The upload was too large for a proxy in front of OppaiLib (${i}).`:e===502||e===503||e===504||e===522||e===524?`A proxy in front of OppaiLib gave up waiting for it (${i}).`:`The server answered ${i} with no message.`}async function ka(e,t={},i=0){const o=new Headers(t.headers),a=X();a&&o.set("Authorization",`Bearer ${a}`),t.body&&!(t.body instanceof FormData)&&!(t.body instanceof Blob)&&o.set("Content-Type","application/json");const s=new AbortController,n=t.signal;n&&(n.aborted?s.abort(n.reason):n.addEventListener("abort",()=>s.abort(n.reason),{once:!0}));const l=i>0?setTimeout(()=>s.abort(new DOMException("timeout","TimeoutError")),i):null,c=()=>{var h;return s.signal.aborted&&((h=s.signal.reason)==null?void 0:h.name)==="TimeoutError"};try{const h=await fetch(e,{...t,headers:o,signal:s.signal});if(h.status===401)throw e!=="/api/auth/login"&&(xe(null),window.dispatchEvent(new CustomEvent("oppai-logout")),$("Your session ended. Please sign in again.")),new Error("unauthorized");if(!h.ok){let m="";try{const p=await h.json();p!=null&&p.error&&(m=p.error)}catch{}throw new Error(m||Wi(h.status,h.statusText))}return h.status===204?void 0:await h.json()}catch(h){if(c()){const m=new Error("Timed out — the site was too slow or unreachable.");throw e!=="/api/auth/login"&&$(m.message),m}throw s.signal.aborted?new DOMException("cancelled","AbortError"):(e!=="/api/auth/login"&&e!=="/api/imagegen/generate"&&e!=="/api/imagegen/clip"&&!e.startsWith("/api/imagegen/progress/")&&!e.startsWith("/api/imagegen/comfy/models")&&!e.startsWith("/api/imagegen/civitai/comments")&&!/^\/api\/media\/\d+\/play$/.test(e)&&h instanceof Error&&h.message!=="unauthorized"&&$(h.message||"Something went wrong."),h)}finally{l&&clearTimeout(l)}}async function ei(e,t,i){var c;const o=new Headers(t.headers),a=X();a&&o.set("Authorization",`Bearer ${a}`);const s=new AbortController,n=setTimeout(()=>s.abort(),i),l=t.signal;l&&(l.aborted?s.abort():l.addEventListener("abort",()=>s.abort(),{once:!0}));try{const h=await fetch(e,{...t,headers:o,signal:s.signal}).catch(m=>{throw l!=null&&l.aborted?new DOMException("cancelled","AbortError"):s.signal.aborted?new Error("Timed out — the server took too long."):m});if(h.status===401)throw xe(null),window.dispatchEvent(new CustomEvent("oppai-logout")),new Error("unauthorized");if(!h.ok){let m="";try{m=((c=await h.json())==null?void 0:c.error)??""}catch{}throw new Error(m||Wi(h.status,h.statusText))}return await h.blob()}finally{clearTimeout(n)}}async function $a(e,t,i){const o=new Headers({"Content-Type":"application/json",Accept:"text/event-stream"}),a=X();a&&o.set("Authorization",`Bearer ${a}`);let s="";try{s=Intl.DateTimeFormat().resolvedOptions().timeZone??""}catch{}const n=s&&!e.timeZone?{...e,timeZone:s}:e,l=await fetch("/api/libby/turn",{method:"POST",headers:o,body:JSON.stringify(n),signal:i});if(l.status===401)throw xe(null),window.dispatchEvent(new CustomEvent("oppai-logout")),new Error("unauthorized");if(!l.ok||!l.body){let p=l.statusText;try{const f=await l.json();f!=null&&f.error&&(p=f.error)}catch{}throw new Error(p)}const c=l.body.getReader(),h=new TextDecoder,m=new ba;for(;;){const{value:p,done:f}=await c.read();if(f)break;for(const b of m.feed(h.decode(p,{stream:!0})))t(b)}for(const p of m.feed(h.decode()+`

`))t(p)}const y={health:()=>r("/api/health"),login:(e,t)=>r("/api/auth/login",{method:"POST",body:JSON.stringify({username:e,password:t,client:"web"})}),me:()=>r("/api/auth/me"),appearance:()=>r("/api/appearance"),offerAppearance:e=>r("/api/appearance",{method:"PUT",body:JSON.stringify(e)}),logout:()=>r("/api/auth/logout",{method:"POST"}),beginPasskeyLogin:e=>r("/api/auth/passkey/login/begin",{method:"POST",body:JSON.stringify(e?{username:e}:{})}),finishPasskeyLogin:(e,t)=>r("/api/auth/passkey/login/finish",{method:"POST",body:JSON.stringify({ceremony:e,credential:t,client:"web"})}),passkeys:()=>r("/api/auth/passkeys"),beginPasskeyRegistration:()=>r("/api/auth/passkeys/begin",{method:"POST"}),finishPasskeyRegistration:(e,t,i)=>r("/api/auth/passkeys/finish",{method:"POST",body:JSON.stringify({ceremony:e,name:t,credential:i})}),renamePasskey:(e,t)=>r(`/api/auth/passkeys/${e}`,{method:"PATCH",body:JSON.stringify({name:t})}),revokePasskey:(e,t)=>r(`/api/auth/passkeys/${e}/revoke`,{method:"POST",body:JSON.stringify({password:t})}),listMedia:(e={})=>{var i;const t=new URLSearchParams;e.kind&&t.set("kind",e.kind),(i=e.q)!=null&&i.trim()&&t.set("q",e.q.trim());for(const o of e.tags??[])t.append("tag",o);return e.favorite&&t.set("favorite","1"),e.minRating&&t.set("minRating",String(e.minRating)),e.sort&&e.sort!=="newest"&&t.set("sort",e.sort),e.sort==="shuffle"&&e.seed&&t.set("seed",String(e.seed)),t.set("limit",String(e.limit??ae)),t.set("offset",String(e.offset??0)),r(`/api/media?${t}`,{signal:e.signal})},libraryStats:e=>r("/api/media/stats",{signal:e}),mediaMonths:(e={})=>{const t=new URLSearchParams({tz:String(-new Date().getTimezoneOffset())});e.kind&&t.set("kind",e.kind);for(const i of e.tags??[])t.append("tag",i);return e.favorite&&t.set("favorite","1"),e.minRating&&t.set("minRating",String(e.minRating)),r(`/api/media/months?${t}`,{signal:e.signal})},topTags:(e="",t=12,i="",o)=>{const a=new URLSearchParams;return e&&a.set("kind",e),i.trim()&&a.set("q",i.trim()),a.set("limit",String(t)),r(`/api/tags/top?${a}`,{signal:o})},listCollections:e=>r("/api/collections",{signal:e}),createCollection:e=>r("/api/collections",{method:"POST",body:JSON.stringify({name:e})}),renameCollection:(e,t)=>r(`/api/collections/${e}`,{method:"PATCH",body:JSON.stringify({name:t})}),deleteCollection:e=>r(`/api/collections/${e}`,{method:"DELETE"}),collectionItems:(e,t=ae,i=0,o)=>{const a=new URLSearchParams({limit:String(t),offset:String(i)});return r(`/api/collections/${e}/items?${a}`,{signal:o})},addToCollection:(e,t)=>r(`/api/collections/${e}/items`,{method:"POST",body:JSON.stringify({mediaIds:t})}),removeFromCollection:(e,t)=>r(`/api/collections/${e}/items/${t}`,{method:"DELETE"}),reorderCollection:(e,t)=>r(`/api/collections/${e}/order`,{method:"PUT",body:JSON.stringify({mediaIds:t})}),collectionsOf:(e,t)=>r(`/api/media/${e}/collections`,{signal:t}),getProgress:(e,t)=>r(`/api/media/${e}/progress`,{signal:t}),setProgress:(e,t)=>r(`/api/media/${e}/progress`,{method:"PUT",body:JSON.stringify({position:t})}),clearProgress:e=>r(`/api/media/${e}/progress`,{method:"DELETE"}),bookmarks:(e,t)=>r(`/api/media/${e}/bookmarks`,{signal:t}),addBookmark:(e,t,i="")=>r(`/api/media/${e}/bookmarks`,{method:"POST",body:JSON.stringify({position:t,label:i})},6e4),relabelBookmark:(e,t)=>r(`/api/bookmarks/${e}`,{method:"PATCH",body:JSON.stringify({label:t})}),deleteBookmark:e=>r(`/api/bookmarks/${e}`,{method:"DELETE"}),recentBookmarks:(e=50,t)=>r(`/api/bookmarks?limit=${e}`,{signal:t}),bookmarkThumbURL:e=>`/api/bookmarks/${e}/thumb`,freshMedia:(e,t=0,i)=>{const o=new URLSearchParams;return e.length&&o.set("seen",e.join(",")),t&&o.set("turn",String(t)),r(`/api/media/fresh?${o}`,{signal:i})},suggestedMedia:(e,t)=>r(`/api/media/suggested${e.length?`?seen=${e.join(",")}`:""}`,{signal:t}),similarMedia:(e,t=12,i)=>r(`/api/media/${e}/similar?limit=${t}`,{signal:i}),rediscoverMedia:(e,t)=>r(`/api/media/rediscover${e.length?`?seen=${e.join(",")}`:""}`,{signal:t}),getMedia:e=>r(`/api/media/${e}`),streamURL:e=>`/api/media/${e}/stream`,downloadURL:e=>`/api/media/${e}/stream?download=1`,thumbURL:e=>`/api/media/${e}/thumb`,proxyURL:e=>`/api/scrape/proxy?url=${encodeURIComponent(e)}`,upload:(e,t)=>{const i=new FormData;return i.append("file",e),t&&i.append("title",t),r("/api/media",{method:"POST",body:i})},listUploadSessions:()=>r("/api/uploads"),createUploadSession:e=>r("/api/uploads",{method:"POST",body:JSON.stringify(e)}),uploadSession:e=>r(`/api/uploads/${e}`),completeUploadSession:(e,t)=>r(`/api/uploads/${e}/complete`,{method:"POST",body:JSON.stringify(t?{sha256:t}:{})}),cancelUploadSession:e=>r(`/api/uploads/${e}`,{method:"DELETE"}),storage:()=>r("/api/storage"),cleanupStorage:e=>r("/api/storage/cleanup",{method:"POST",body:JSON.stringify({categories:e})}),autotag:e=>r(`/api/media/${e}/autotag`,{method:"POST"}),describe:e=>r(`/api/media/${e}/describe`,{method:"POST"},6*6e4),describeStatus:()=>r("/api/ai/describe"),describeProbe:()=>r("/api/ai/describe/probe",{method:"POST"},3*6e4),describeBackfill:()=>r("/api/ai/describe/backfill",{method:"POST"}),describeBackfillStop:()=>r("/api/ai/describe/backfill",{method:"DELETE"}),scanImage:e=>r("/api/ai/scan-image",{method:"POST",body:JSON.stringify({imageData:e})},6e4),comicInfo:e=>r(`/api/media/${e}/comic`),pageURL:(e,t)=>`/api/media/${e}/page/${t}`,getSettings:()=>r("/api/settings"),saveSettings:e=>r("/api/settings",{method:"PUT",body:JSON.stringify(e)}),stats:()=>r("/api/stats"),diagnostics:()=>r("/api/diagnostics"),resetDiagnostics:()=>r("/api/diagnostics/reset",{method:"POST"}),changePassword:(e,t)=>r("/api/auth/password",{method:"POST",body:JSON.stringify({current:e,new:t})}),updateMedia:(e,t)=>r(`/api/media/${e}`,{method:"PATCH",body:JSON.stringify(t)}),deleteMedia:e=>r(`/api/media/${e}`,{method:"DELETE"}),bulkMedia:(e,t,i)=>r("/api/media/bulk",{method:"POST",body:JSON.stringify({action:e,ids:t,patch:i??{}})}),scrape:e=>r("/api/scrape",{method:"POST",body:JSON.stringify({url:e})},45e3),scrapeBulk:e=>r("/api/scrape/bulk",{method:"POST",body:JSON.stringify({urls:e})},75e3),scrapeImport:e=>r("/api/scrape/import",{method:"POST",body:JSON.stringify(e)}),apkInfo:()=>r("/api/apk/info"),sources:(e=!1)=>r("/api/sources",e?{cache:"reload"}:void 0),sourceIconURL:e=>`/api/sources/${encodeURIComponent(e)}/icon`,analyzeSource:e=>r("/api/sources/analyze",{method:"POST",body:JSON.stringify({url:e})},6e4),saveSource:e=>r("/api/sources",{method:"POST",body:JSON.stringify({yaml:e})}),deleteSource:e=>r(`/api/sources/${encodeURIComponent(e)}`,{method:"DELETE"}),savedFeeds:e=>r("/api/feeds",{signal:e}),saveFeed:e=>r("/api/feeds",{method:"POST",body:JSON.stringify(e)},6e4),deleteFeed:e=>r(`/api/feeds/${encodeURIComponent(e)}`,{method:"DELETE"}),checkFeeds:()=>r("/api/feeds/check",{method:"POST"},12e4),newFromFeeds:e=>r("/api/feeds/new",{signal:e}),markFeedsSeen:e=>r(e?`/api/feeds/${encodeURIComponent(e)}/seen`:"/api/feeds/seen",{method:"POST"}),browseSource:(e,t={})=>{const i=new URLSearchParams;return t.feed&&i.set("feed",t.feed),t.cursor&&i.set("cursor",t.cursor),t.q&&i.set("q",t.q),t.sort&&i.set("sort",t.sort),r(`/api/sources/${e}/browse?${i}`,{},45e3)},sourcePages:(e,t)=>r(`/api/sources/${encodeURIComponent(e)}/item/${encodeURIComponent(t)}/pages`,{},45e3),sourceComments:(e,t)=>r(`/api/sources/${encodeURIComponent(e)}/item/${encodeURIComponent(t)}/comments`,{},45e3),sourceStreamURL:e=>`/api/sources/stream?url=${encodeURIComponent(e)}`,saveFromSource:(e,t)=>r(`/api/sources/${encodeURIComponent(e)}/save`,{method:"POST",body:JSON.stringify(t)},15*6e4),imageGenStatus:()=>r("/api/imagegen/status",{},12e3),imageGenCheck:()=>r("/api/imagegen/check",{method:"POST"},95e3),booruTags:(e,t=12)=>r(`/api/imagegen/tags?q=${encodeURIComponent(e)}&limit=${t}`),gameGallery:e=>r(`/api/media/${e}/gallery`),uploadGameGallery:(e,t)=>{const i=new FormData;return i.append("file",t),r(`/api/media/${e}/gallery`,{method:"POST",body:i})},removeGameGallery:(e,t)=>r(`/api/media/${e}/gallery/${t}`,{method:"DELETE"}),gameSaves:e=>r(`/api/media/${e}/saves`),uploadGameSave:(e,t,i)=>{const o=new FormData;return o.append("file",t),i!=null&&i.trim()&&o.append("label",i.trim()),r(`/api/media/${e}/saves`,{method:"POST",body:o})},deleteGameSave:(e,t)=>r(`/api/media/${e}/saves/${t}`,{method:"DELETE"}),gameSaveURL:(e,t)=>`/api/media/${e}/saves/${t}`,gameSites:()=>r("/api/games/sites"),gameSiteLogin:(e,t)=>r(`/api/games/sites/${e}/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)},6e4),gameSiteLogout:e=>r(`/api/games/sites/${e}/logout`,{method:"POST"}),gameBrowse:(e,t,i,o)=>r(`/api/games/browse?site=${e}&q=${encodeURIComponent(t)}&sort=${encodeURIComponent(i)}&page=${o}`,{},6e4),gameBrowseDetail:e=>r("/api/games/browse/detail",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({item:e})},6e4),gameBrowseAdd:e=>r("/api/games/browse/add",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)},20*6e4),gameUpdates:()=>r("/api/games/updates"),gameUpdatesCheck:()=>r("/api/games/updates/check",{method:"POST"}),gameRemote:e=>r(`/api/media/${e}/remote`),setGameRemote:(e,t)=>r(`/api/media/${e}/remote`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}),clearGameRemote:e=>r(`/api/media/${e}/remote`,{method:"DELETE"}),checkGameRemote:e=>r(`/api/media/${e}/remote/check`,{method:"POST"},9e4),acknowledgeGameRemote:e=>r(`/api/media/${e}/remote/acknowledge`,{method:"POST"}),gameSources:e=>r(`/api/media/${e}/sources`,{},9e4),launchyStatus:()=>r("/api/launchy"),launchyLaunch:e=>r("/api/launchy/launch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({gameId:e})}),launchyLaunchStatus:e=>r(`/api/launchy/launch/${e}`),launchyRequest:e=>r("/api/launchy/requests",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),launchyRequestStatus:e=>r(`/api/launchy/requests/${e}`),launchyPairing:()=>r("/api/launchy/pairing",{method:"POST"}),launchyKeys:()=>r("/api/launchy/keys"),launchyRemovals:()=>r("/api/launchy/removed"),forgetLaunchyRemovals:()=>r("/api/launchy/removed",{method:"DELETE"}),revokeLaunchyKey:e=>r(`/api/launchy/keys/${e}`,{method:"DELETE"}),mcpKeys:()=>r("/api/mcp/keys"),createMcpKey:e=>r("/api/mcp/keys",{method:"POST",body:JSON.stringify({name:e})}),revokeMcpKey:e=>r(`/api/mcp/keys/${e}`,{method:"DELETE"}),setGameCover:(e,t)=>{let i=t instanceof File?new FormData:JSON.stringify(t);return t instanceof File&&i.set("cover",t),r(`/api/media/${e}/cover`,{method:"PUT",body:i})},gamePlayInfo:e=>r(`/api/media/${e}/play`),gamePlayURL:e=>`/api/media/${e}/play/`,optimizePrompt:e=>r("/api/imagegen/prompt",{method:"POST",body:JSON.stringify({text:e})}),generate:e=>r("/api/imagegen/generate",{method:"POST",body:JSON.stringify(e)},10*6e4),makeClip:e=>r("/api/imagegen/clip",{method:"POST",body:JSON.stringify(e)},e.detach?2*6e4:16*6e4),upscaleClip:e=>r("/api/imagegen/clip/upscale",{method:"POST",body:JSON.stringify(e)},e.detach?2*6e4:16*6e4),matteClip:e=>r("/api/imagegen/clip/matte",{method:"POST",body:JSON.stringify(e)},e.detach?2*6e4:16*6e4),matteMask:e=>ei("/api/imagegen/matte",{method:"POST",body:e},15e4),comfyModels:(e=!1)=>r(`/api/imagegen/comfy/models${e?"?rescan=1":""}`),comfyRestart:()=>r("/api/imagegen/comfy/restart",{method:"POST"},4e4),comfyNotes:()=>r("/api/imagegen/comfy/notes"),comfyCoverURL:(e,t)=>`/api/imagegen/comfy/cover?name=${encodeURIComponent(e)}&v=${t}`,setComfyTriggers:(e,t)=>r("/api/imagegen/comfy/notes",{method:"PUT",body:JSON.stringify({name:e,triggers:t})}),setComfyNote:(e,t)=>r("/api/imagegen/comfy/notes",{method:"PUT",body:JSON.stringify({name:e,...t})}),setComfyCover:(e,t)=>r("/api/imagegen/comfy/cover",{method:"PUT",body:JSON.stringify({name:e,...t})},4e4),comfyLink:e=>r("/api/imagegen/comfy/civitai",{method:"POST",body:JSON.stringify(e)},25e4),deleteComfyFile:(e,t)=>r(`/api/imagegen/comfy/file?kind=${e}&name=${encodeURIComponent(t)}`,{method:"DELETE"},4e4),gpuState:()=>r("/api/gpu",{},15e3),aiRestartState:()=>r("/api/ai/restart",{},15e3),aiRestart:e=>r(`/api/ai/restart/${e}`,{method:"POST"},11*6e4),gpuSwitch:e=>r("/api/gpu",{method:"POST",body:JSON.stringify({to:e})},11*6e4),comfyCheck:()=>r("/api/imagegen/comfy/check",{method:"POST"},65e3),genProgress:(e,t)=>r(`/api/imagegen/progress/${encodeURIComponent(e)}?seen=${t}`,{},1e4),cancelGenerate:e=>r(`/api/imagegen/cancel/${encodeURIComponent(e)}`,{method:"POST"},1e4),genPreviewURL:e=>`/api/imagegen/preview/${encodeURIComponent(e)}`,replaceGenPreview:(e,t)=>r(`/api/imagegen/preview/${encodeURIComponent(e)}`,{method:"PUT",body:JSON.stringify({imageData:t})}),deleteGenPreview:e=>r(`/api/imagegen/preview/${encodeURIComponent(e)}`,{method:"DELETE"}),saveGenerated:e=>r("/api/imagegen/save",{method:"POST",body:JSON.stringify(e)}),modelThumbURL:e=>`/api/imagegen/model-thumb?model=${encodeURIComponent(e)}`,setModelThumb:e=>r("/api/imagegen/model-thumb",{method:"PUT",body:JSON.stringify(e)}),setLoraThumb:e=>r("/api/imagegen/lora-thumb",{method:"PUT",body:JSON.stringify(e)},4e4),chatStatus:()=>r("/api/chat/status",{},12e3),chatWorkspace:()=>r("/api/chat/workspace",{},3e4),chatModels:()=>r("/api/chat/models",{},2e4),loadChatModel:(e,t={},i={},o=!0)=>r("/api/chat/models/load",{method:"POST",body:JSON.stringify({modelName:e,args:t,settings:i,remember:o})},10*6e4),unloadChatModel:()=>r("/api/chat/models/unload",{method:"POST"},13e4),downloadTTSVoice:e=>r("/api/tts/voices/download",{method:"POST",body:JSON.stringify({id:e})},2e4),deleteTTSVoice:e=>r(`/api/tts/voices/${encodeURIComponent(e)}`,{method:"DELETE"},2e4),ttsVoiceErrors:()=>r("/api/tts/voices/errors",{},1e4),chatBackendInfo:()=>r("/api/chat/backend",{},2e4),setChatLoras:e=>r("/api/chat/loras",{method:"POST",body:JSON.stringify({names:e})},5*6e4),stopChat:()=>r("/api/chat/stop",{method:"POST"},12e3),countChatTokens:e=>r("/api/chat/tokens",{method:"POST",body:JSON.stringify({text:e})},2e4),inspectChatModel:e=>r(`/api/chat/models/inspect?model=${encodeURIComponent(e)}`,{},3e4),deleteChatModel:(e,t,i=!1)=>r("/api/chat/models/delete",{method:"POST",body:JSON.stringify({model:e,confirm:t,permanent:i})},12e4),compressChat:e=>r("/api/chat/compress",{method:"POST",body:JSON.stringify(e)},2e5),saveChatWorkspace:e=>r("/api/chat/workspace",{method:"PUT",body:JSON.stringify(e)},3e4),uploadChatImage:e=>r("/api/chat/images",{method:"POST",body:JSON.stringify(e)},12e4),deleteChatImage:e=>r(`/api/chat/images/${encodeURIComponent(e)}`,{method:"DELETE"}),chatImageURL:e=>`/api/chat/images/${encodeURIComponent(e)}`,chatImagesExportURL:(e,t="hers")=>`/api/chat/images/export?${new URLSearchParams({character:e,shelf:t})}`,libbyLive2D:()=>r("/api/libby/live2d"),uploadLive2D:e=>r("/api/libby/live2d",{method:"POST",body:e},6e5),updateLive2D:e=>r("/api/libby/live2d",{method:"PATCH",body:JSON.stringify(e)}),deleteLive2D:()=>r("/api/libby/live2d",{method:"DELETE"}),uploadLive2DCore:e=>r("/api/libby/live2d/core",{method:"POST",body:e},6e4),fetchLive2DCore:()=>r("/api/libby/live2d/core/fetch",{method:"POST"},9e4),libbyStickers:()=>r("/api/libby/stickers"),uploadLibbySticker:(e,t="")=>{const i=new URLSearchParams({filename:e.name});return t.trim()&&i.set("label",t.trim()),r(`/api/libby/stickers?${i}`,{method:"POST",body:e},12e4)},updateLibbySticker:(e,t)=>r(`/api/libby/stickers/${encodeURIComponent(e)}`,{method:"PATCH",body:JSON.stringify(t)}),deleteLibbySticker:e=>r(`/api/libby/stickers/${encodeURIComponent(e)}`,{method:"DELETE"}),libbyStickerURL:e=>`/api/libby/stickers/${encodeURIComponent(e)}`,expressions:e=>r(`/api/chat/characters/${encodeURIComponent(e)}/expressions`),uploadExpressions:(e,t)=>{const i=new FormData;for(const o of t)i.append("files",o,o.name);return r(`/api/chat/characters/${encodeURIComponent(e)}/expressions`,{method:"POST",body:i},3e5)},deleteExpression:(e,t)=>r(`/api/chat/characters/${encodeURIComponent(e)}/expressions${t?`/${encodeURIComponent(t)}`:""}`,{method:"DELETE"}),expressionURL:(e,t)=>`/api/chat/characters/${encodeURIComponent(e)}/expressions/${encodeURIComponent(t)}`,chubSearch:e=>{const t=new URLSearchParams({q:e.q,page:String(e.page),sort:e.sort,nsfw:e.nsfw?"1":"0",expressions:e.expressions?"1":"0"});return r(`/api/chub/search?${t}`,{},6e4)},chubDetails:e=>r(`/api/chub/details?path=${encodeURIComponent(e)}`,{},6e4),chubGallery:(e,t)=>r(`/api/chub/gallery?id=${e}&page=${t}`,{},6e4),chubCharacter:e=>r(`/api/chub/character?path=${encodeURIComponent(e)}`,{},9e4),chubExpressions:(e,t)=>r("/api/chub/expressions",{method:"POST",body:JSON.stringify({path:e,characterId:t})},3e5),loraThumbURL:e=>`/api/imagegen/lora-thumb?name=${encodeURIComponent(e)}`,characters:()=>r("/api/imagegen/characters"),saveCharacter:e=>r("/api/imagegen/characters",{method:"POST",body:JSON.stringify(e)}),deleteCharacter:e=>r(`/api/imagegen/characters/${encodeURIComponent(e)}`,{method:"DELETE"}),characterThumbURL:e=>`/api/imagegen/characters/${encodeURIComponent(e)}/thumb`,poses:()=>r("/api/imagegen/poses"),savePose:e=>r("/api/imagegen/poses",{method:"POST",body:JSON.stringify(e)}),deletePose:e=>r(`/api/imagegen/poses/${encodeURIComponent(e)}`,{method:"DELETE"}),poseThumbURL:e=>`/api/imagegen/poses/${encodeURIComponent(e)}/thumb`,wildcards:()=>r("/api/imagegen/wildcards"),saveWildcard:e=>r("/api/imagegen/wildcards",{method:"POST",body:JSON.stringify(e)}),deleteWildcard:e=>r(`/api/imagegen/wildcards/${encodeURIComponent(e)}`,{method:"DELETE"}),mediaGeneration:e=>r(`/api/media/${e}/generation`,{},15e3),libbySend:e=>r("/api/libby/send",{method:"POST",body:JSON.stringify(e)}),modelMeta:e=>r(`/api/imagegen/model?name=${encodeURIComponent(e)}`,{},2e4),patchModelMeta:e=>r("/api/imagegen/model",{method:"PATCH",body:JSON.stringify(e)},25e3),galleryBoards:()=>r("/api/imagegen/gallery/boards",{},2e4),createGalleryBoard:e=>r("/api/imagegen/gallery/boards",{method:"POST",body:JSON.stringify({name:e})},2e4),renameGalleryBoard:(e,t)=>r(`/api/imagegen/gallery/boards/${encodeURIComponent(e)}`,{method:"PATCH",body:JSON.stringify({name:t})},2e4),setGalleryBoardCover:(e,t)=>r(`/api/imagegen/gallery/boards/${encodeURIComponent(e)}`,{method:"PATCH",body:JSON.stringify({cover:t})},2e4),deleteGalleryBoard:e=>r(`/api/imagegen/gallery/boards/${encodeURIComponent(e)}`,{method:"DELETE"},2e4),galleryImages:(e,t=0,i=60,o="newest",a,s=!1)=>r(`/api/imagegen/gallery/images?board=${encodeURIComponent(e)}&offset=${t}&limit=${i}&sort=${o}`+(a?`&type=${a}`:"")+(s?"&stacks=1":""),{},2e4),galleryVersions:e=>r(`/api/imagegen/gallery/image/${encodeURIComponent(e)}/versions`,{},2e4),keepGalleryCutout:(e,t)=>r(`/api/imagegen/gallery/image/${encodeURIComponent(e)}/cutout`,{method:"POST",headers:{"Content-Type":"image/png"},body:t},6e4),galleryDownloadURL:e=>`/api/imagegen/gallery/image/${encodeURIComponent(e)}?download=1`,galleryExportURL:e=>{var i,o;const t=new URLSearchParams;return(i=e.names)!=null&&i.length?t.set("names",e.names.join(",")):e.board&&t.set("board",e.board),e.type&&!((o=e.names)!=null&&o.length)&&t.set("type",e.type),`/api/imagegen/gallery/export?${t}`},galleryThumbURL:e=>`/api/imagegen/gallery/image/${encodeURIComponent(e)}/thumb`,galleryFullURL:e=>`/api/imagegen/gallery/image/${encodeURIComponent(e)}`,pixelatePreview:(e,t)=>ei("/api/imagegen/pixelate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,preview:!0}),signal:t},6e4),pixelatePicture:e=>r("/api/imagegen/pixelate",{method:"POST",body:JSON.stringify(e)},6e4),galleryImageMetadata:e=>r(`/api/imagegen/gallery/image/${encodeURIComponent(e)}/metadata`,{},2e4),deleteGalleryImage:(e,t=!1)=>r(`/api/imagegen/gallery/image/${encodeURIComponent(e)}${t?"?stack=1":""}`,{method:"DELETE"}),deleteGalleryImages:(e,t=!1)=>r("/api/imagegen/gallery/delete",{method:"POST",body:JSON.stringify({names:e,stacks:t||void 0})},4e4),addGalleryImagesToBoard:(e,t)=>r("/api/imagegen/gallery/board",{method:"POST",body:JSON.stringify({board:e,names:t})},4e4),saveGalleryImage:e=>r("/api/imagegen/gallery/save",{method:"POST",body:JSON.stringify(e)},9e4),civitaiSearch:(e={})=>{const t=new URLSearchParams;e.q&&t.set("q",e.q),e.type&&t.set("type",e.type),e.category&&t.set("category",e.category),e.sort&&t.set("sort",e.sort),e.period&&t.set("period",e.period);for(const i of[e.base??[]].flat())i&&t.append("base",i);return e.creator&&t.set("creator",e.creator),e.nsfw===!1&&t.set("nsfw","0"),e.cursor&&t.set("cursor",e.cursor),r(`/api/imagegen/civitai/search?${t}`,{},45e3)},civitaiModel:e=>r(`/api/imagegen/civitai/models/${e}`,{},45e3),civitaiImages:e=>{const t=new URLSearchParams;return e.versionId&&t.set("versionId",String(e.versionId)),e.modelId&&t.set("modelId",String(e.modelId)),e.postId&&t.set("postId",String(e.postId)),e.collectionId&&t.set("collectionId",String(e.collectionId)),e.username&&t.set("username",e.username),e.sort&&t.set("sort",e.sort),e.period&&t.set("period",e.period),e.nsfw===!1&&t.set("nsfw","0"),e.cursor&&t.set("cursor",e.cursor),r(`/api/imagegen/civitai/images?${t}`,{},45e3)},civitaiCategories:()=>r("/api/imagegen/civitai/categories",{},3e4),civitaiImageURL:e=>`/api/imagegen/civitai/image?url=${encodeURIComponent(e)}`,civitaiMe:()=>r("/api/imagegen/civitai/me",{},3e4),civitaiPosts:e=>{const t=new URLSearchParams({username:e.username});return e.nsfw===!1&&t.set("nsfw","0"),e.cursor&&t.set("cursor",e.cursor),r(`/api/imagegen/civitai/posts?${t}`,{},45e3)},civitaiCollections:(e={})=>{const t=new URLSearchParams;return e.q&&t.set("q",e.q),e.sort&&t.set("sort",e.sort),e.cursor&&t.set("cursor",e.cursor),r(`/api/imagegen/civitai/collections?${t}`,{},45e3)},civitaiInstall:(e,t)=>r("/api/imagegen/civitai/install",{method:"POST",body:JSON.stringify({url:e,...t})},3e4),civitaiInstalls:()=>r("/api/imagegen/civitai/installs",{},2e4),comfyInstalls:()=>r("/api/imagegen/civitai/installs?target=comfy",{},2e4),civitaiInstalled:(e=!1)=>r(`/api/imagegen/civitai/installed${e?"?refresh=1":""}`,{},1e5),civitaiSync:(e,t)=>r("/api/imagegen/civitai/sync",{method:"POST",body:JSON.stringify({key:e,versionId:t??0})},7e4),loraCategoryAssign:(e,t)=>r("/api/imagegen/lora-categories/assign",{method:"POST",body:JSON.stringify({category:e,loras:t})},2e4),loraCategoryCivitai:e=>r("/api/imagegen/lora-categories/civitai",{method:"POST",body:JSON.stringify({loras:e})},11e4),getModules:e=>r("/api/imagegen/modules/get",{method:"POST",body:JSON.stringify({family:e})},3e4),basesCivitai:e=>r("/api/imagegen/bases/civitai",{method:"POST",body:JSON.stringify({keys:e})},11e4),suggestNames:(e,t)=>r("/api/imagegen/names/suggest",{method:"POST",body:JSON.stringify({kind:e,names:t})},11e4),renameModels:(e,t)=>r("/api/imagegen/names/rename",{method:"POST",body:JSON.stringify({kind:e,renames:t})},5*6e4),modelTransfer:()=>r("/api/imagegen/transfer"),planModelTransfer:e=>r("/api/imagegen/transfer/plan",{method:"POST",body:JSON.stringify(e)},5*6e4),startModelTransfer:e=>r("/api/imagegen/transfer",{method:"POST",body:JSON.stringify(e)},5*6e4),stopModelTransfer:()=>r("/api/imagegen/transfer",{method:"DELETE"}),restartGenerator:()=>r("/api/imagegen/restart",{method:"POST"},35e3),detectors:()=>r("/api/imagegen/detectors",{},25e3),deleteDetector:e=>r(`/api/imagegen/detectors?key=${encodeURIComponent(e)}`,{method:"DELETE"},2e4),detectorShop:(e={})=>{const t=new URLSearchParams;return e.q&&t.set("q",e.q),e.nsfw===!1&&t.set("nsfw","0"),e.cursor&&t.set("cursor",e.cursor),r(`/api/imagegen/detectors/civitai?${t}`,{},45e3)},installDetector:(e,t)=>r("/api/imagegen/detectors/install",{method:"POST",body:JSON.stringify({modelId:e,versionId:t})},45e3),trainList:()=>r("/api/imagegen/train",{},2e4),trainPreview:(e,t)=>r("/api/imagegen/train/preview",{method:"POST",body:JSON.stringify(e),signal:t},4e4),trainTwitter:(e,t="")=>r(`/api/imagegen/train/twitter?user=${encodeURIComponent(e)}${t?`&cursor=${encodeURIComponent(t)}`:""}`,{},6e4),trainImport:e=>r("/api/imagegen/train/import",{method:"POST",body:JSON.stringify(e)},3e4),trainSets:()=>r("/api/imagegen/train-sets",{},2e4),trainSetCreate:e=>r("/api/imagegen/train-sets",{method:"POST",body:JSON.stringify({name:e})},2e4),trainSetRename:(e,t)=>r(`/api/imagegen/train-sets/${e}`,{method:"PATCH",body:JSON.stringify({name:t})},2e4),trainSetDelete:e=>r(`/api/imagegen/train-sets/${e}`,{method:"DELETE"},6e4),trainDetect:(e,t)=>r(`/api/imagegen/train/detect?conf=${t}`,{method:"POST",body:e,headers:{"Content-Type":"application/octet-stream"}},15e4),trainSetUpload:(e,t)=>{const i=new FormData;return i.append("file",t),r(`/api/imagegen/train-sets/${e}/pictures`,{method:"POST",body:i},12e4)},trainSetFromLibrary:(e,t)=>r(`/api/imagegen/train-sets/${e}/from-library`,{method:"POST",body:JSON.stringify(t)},15e4),trainPictureURL:(e,t,i=!1)=>`/api/imagegen/train-sets/${e}/pictures/${t}${i?"?thumb=1":""}`,trainPictureTags:(e,t,i)=>r(`/api/imagegen/train-sets/${e}/pictures/${t}`,{method:"PATCH",body:JSON.stringify(i)},2e4),trainPictureDelete:(e,t)=>r(`/api/imagegen/train-sets/${e}/pictures/${t}`,{method:"DELETE"},2e4),trainAutotag:e=>r("/api/imagegen/train/autotag",{method:"POST",body:JSON.stringify(e)},4e4),trainTask:e=>r(`/api/imagegen/train-tasks/${encodeURIComponent(e)}`,{},15e3),trainStart:e=>r("/api/imagegen/train",{method:"POST",body:JSON.stringify(e)},4e4),trainCancel:e=>r(`/api/imagegen/train/${e}/cancel`,{method:"POST"},3e4),trainDelete:e=>r(`/api/imagegen/train/${e}`,{method:"DELETE"},3e4),trainSampleURL:(e,t)=>`/api/imagegen/train/${e}/sample?name=${encodeURIComponent(t)}`,civitaiSuggest:e=>{const t=new URLSearchParams;return e.key&&t.set("key",e.key),e.versionId&&t.set("versionId",String(e.versionId)),r(`/api/imagegen/civitai/suggest?${t}`,{},4e4)},civitaiThread:(e,t,i={})=>{const o=new URLSearchParams({entity:e,id:String(t)});return i.cursor&&o.set("cursor",i.cursor),i.sort&&o.set("sort",i.sort),r(`/api/imagegen/civitai/comments?${o}`,{},45e3)},civitaiComments:(e,t)=>r(`/api/imagegen/civitai/comments?modelId=${e}${t?`&cursor=${encodeURIComponent(t)}`:""}`,{},45e3),civitaiCover:(e,t)=>r("/api/imagegen/civitai/cover",{method:"POST",body:JSON.stringify({key:e,url:t})},7e4),civitaiUpdate:(e,t)=>r("/api/imagegen/civitai/update",{method:"POST",body:JSON.stringify({key:e,versionId:t??0})},7e4),deleteModel:e=>r(`/api/imagegen/model?key=${encodeURIComponent(e)}`,{method:"DELETE"},4e4),libbyContext:()=>r("/api/libby/context",{},15e3),libbyMemory:()=>r("/api/libby/memory",{},15e3),addLibbyMemory:e=>r("/api/libby/memory",{method:"POST",body:JSON.stringify(e)}),updateLibbyMemory:(e,t)=>r(`/api/libby/memory/${encodeURIComponent(e)}`,{method:"PATCH",body:JSON.stringify(t)}),clearLibbyMemory:()=>r("/api/libby/memory",{method:"DELETE"}),forgetLibbyMemory:e=>r(`/api/libby/memory/${encodeURIComponent(e)}`,{method:"DELETE"}),libbyAuto:()=>r("/api/libby/auto",{},15e3),saveLibbyAuto:e=>r("/api/libby/auto",{method:"PUT",body:JSON.stringify(e)}),libbyAutoCheck:e=>r("/api/libby/auto/check",{method:"POST",body:JSON.stringify(e)},1e4),libbyAutoSent:e=>r("/api/libby/auto/sent",{method:"POST",body:JSON.stringify(e)},1e4),libbyAutoAnswered:()=>r("/api/libby/auto/answered",{method:"POST"},1e4),libbyAutoPending:()=>r("/api/libby/auto/pending",{},1e4),libbyWants:()=>r("/api/libby/wants",{},15e3),clearLibbyWants:()=>r("/api/libby/wants",{method:"DELETE"}),forgetLibbyWant:e=>r(`/api/libby/wants/${encodeURIComponent(e)}`,{method:"DELETE"}),libbyJournal:()=>r("/api/libby/journal",{},15e3),reflectLibbyNow:()=>r("/api/libby/journal/reflect",{method:"POST"},3e5),forgetJournalEntry:e=>r(`/api/libby/journal/${encodeURIComponent(e)}`,{method:"DELETE"}),clearLibbyJournal:()=>r("/api/libby/journal",{method:"DELETE"}),discord:()=>r("/api/discord",{},15e3),connectDiscord:e=>r("/api/discord/connect",{method:"POST",body:JSON.stringify({token:e})},3e4),disconnectDiscord:()=>r("/api/discord/disconnect",{method:"POST"}),saveDiscordSettings:e=>r("/api/discord/settings",{method:"PUT",body:JSON.stringify(e)}),discordPlaces:()=>r("/api/discord/places",{},4e4),discordSay:(e,t)=>r("/api/discord/say",{method:"POST",body:JSON.stringify({channelId:e,text:t})}),libbyLink:e=>r("/api/libby/link",{method:"POST",body:JSON.stringify({url:e})},6e4),libbyDefaultCard:()=>r("/api/chat/libby-default"),libbyIdentity:()=>r("/api/libby/identity",{},15e3),saveLibbyIdentity:e=>r("/api/libby/identity",{method:"PUT",body:JSON.stringify(e)}),markLibbyIdentity:e=>r("/api/libby/identity/mark",{method:"POST",body:JSON.stringify(e)}),scanLibbyIdentity:()=>r("/api/libby/identity/scan",{method:"POST"},12e4),libbyBond:()=>r("/api/libby/bond",{},15e3),resetLibbyBond:()=>r("/api/libby/bond",{method:"DELETE"}),posterFrames:(e,t=20)=>r(`/api/media/${e}/frames?count=${t}`),setPoster:(e,t)=>r(`/api/media/${e}/thumb`,{method:"PUT",body:JSON.stringify({at:t})}),libbyTurn:(e,t,i)=>$a(e,t,i),rateLibbyPhoto:(e,t)=>r(`/api/libby/photos/${encodeURIComponent(e)}/rate`,{method:"POST",body:JSON.stringify({rating:t})}),keepLibbyPhoto:e=>r(`/api/libby/photos/${encodeURIComponent(e)}/keep`,{method:"POST"},6e4),libbyStories:()=>r("/api/libby/stories"),seenLibbyStory:e=>r(`/api/libby/stories/${encodeURIComponent(e)}/seen`,{method:"POST"}),postLibbyStory:()=>r("/api/libby/stories",{method:"POST"},6*6e4),libbyWatch:e=>r("/api/libby/watch",{method:"POST",body:JSON.stringify(e)},1e5),libbyAct:(e,t={})=>r("/api/libby/act",{method:"POST",body:JSON.stringify({kind:e.kind,prompt:e.prompt,url:e.url,mediaId:e.mediaId,tags:e.tags,title:e.title,...t})}),libbyOutfits:()=>r("/api/libby/outfits"),libbyBackgrounds:()=>r("/api/libby/backgrounds"),setLibbyDefaultBackground:e=>r("/api/libby/backgrounds/default",{method:"PUT",body:JSON.stringify({id:e})}),saveLibbyBackground:e=>r("/api/libby/backgrounds",{method:"POST",body:JSON.stringify(e)}),deleteLibbyBackground:e=>r(`/api/libby/backgrounds/${encodeURIComponent(e)}`,{method:"DELETE"}),setLibbyBackgroundImage:(e,t)=>r(`/api/libby/backgrounds/${encodeURIComponent(e)}/image`,{method:"PUT",body:JSON.stringify({imageData:t})}),libbyBackgroundURL:(e,t)=>`/api/libby/backgrounds/${encodeURIComponent(e)}/image${t?`?v=${t}`:""}`,libbyReferences:()=>r("/api/libby/references"),setLibbyReference:(e,t)=>r(`/api/libby/references/${e}`,{method:"PUT",body:JSON.stringify({imageData:t})}),deleteLibbyReference:e=>r(`/api/libby/references/${e}`,{method:"DELETE"}),libbyReferenceURL:(e,t)=>`/api/libby/references/${e}${t?`?v=${t}`:""}`,saveLibbyOutfit:e=>r("/api/libby/outfits",{method:"POST",body:JSON.stringify(e)}),deleteLibbyOutfit:e=>r(`/api/libby/outfits/${encodeURIComponent(e)}`,{method:"DELETE"}),setLibbyEmotion:(e,t,i,o=0)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/emotions/${encodeURIComponent(t)}${o?`?level=${o}`:""}`,{method:"PUT",body:JSON.stringify({imageData:i})}),deleteLibbyEmotion:(e,t,i=0)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/emotions/${encodeURIComponent(t)}${i?`?level=${i}`:""}`,{method:"DELETE"}),libbyEmotionURL:(e,t,i=0,o)=>{const a=[i?`level=${i}`:"",o?`v=${o}`:""].filter(Boolean).join("&");return`/api/libby/outfits/${encodeURIComponent(e)}/emotions/${encodeURIComponent(t)}${a?`?${a}`:""}`},libbyOutfitThumbURL:(e,t)=>`/api/libby/outfits/${encodeURIComponent(e)}/thumb${t?`?v=${t}`:""}`,setLibbyOutfitThumb:(e,t)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/thumb`,{method:"PUT",body:JSON.stringify({imageData:t})}),clearLibbyOutfitThumb:e=>r(`/api/libby/outfits/${encodeURIComponent(e)}/thumb`,{method:"DELETE"}),libbyOutfitWip:e=>r(`/api/libby/outfits/${encodeURIComponent(e)}/wip`),putLibbyOutfitWip:(e,t,i,o)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/wip/${encodeURIComponent(t)}${i?`?level=${i}`:""}`,{method:"PUT",body:JSON.stringify(o)}),deleteLibbyOutfitWip:(e,t,i=0)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/wip/${encodeURIComponent(t)}${i?`?level=${i}`:""}`,{method:"DELETE"}),libbyOutfitWipImageURL:(e,t,i=0,o)=>{const a=[i?`level=${i}`:"",o?`v=${o}`:""].filter(Boolean).join("&");return`/api/libby/outfits/${encodeURIComponent(e)}/wip/${encodeURIComponent(t)}${a?`?${a}`:""}`},libbySpriteWords:()=>r("/api/libby/sprite-words"),putLibbySpriteWords:e=>r("/api/libby/sprite-words",{method:"PUT",body:JSON.stringify({words:e})}),libbyOutfitAnims:e=>r(`/api/libby/outfits/${encodeURIComponent(e)}/anim`),putLibbyOutfitAnim:(e,t,i,o,a)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/anim/${encodeURIComponent(t)}?stage=${o}${i?`&level=${i}`:""}`,{method:"PUT",body:JSON.stringify(a)}),approveLibbyOutfitAnim:(e,t,i,o,a)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/anim/${encodeURIComponent(t)}?stage=clip${i?`&level=${i}`:""}`,{method:"PATCH",body:JSON.stringify({approved:o,updatedAt:a})}),deleteLibbyOutfitAnim:(e,t,i,o)=>r(`/api/libby/outfits/${encodeURIComponent(e)}/anim/${encodeURIComponent(t)}?${[o?`stage=${o}`:"",i?`level=${i}`:""].filter(Boolean).join("&")}`,{method:"DELETE"}),libbyOutfitAnimURL:(e,t,i,o,a)=>{const s=[`stage=${o}`,i?`level=${i}`:"",a?`v=${a}`:""].filter(Boolean).join("&");return`/api/libby/outfits/${encodeURIComponent(e)}/anim/${encodeURIComponent(t)}?${s}`},libbyLoadouts:()=>r("/api/libby/loadouts"),saveLibbyLoadout:e=>r("/api/libby/loadouts",{method:"POST",body:JSON.stringify({...e,updatedAt:Date.now()})}),deleteLibbyLoadout:e=>r(`/api/libby/loadouts/${encodeURIComponent(e)}`,{method:"DELETE"}),libbyLoadoutThumbURL:(e,t)=>`/api/libby/loadouts/${encodeURIComponent(e)}/thumb${t?`?v=${t}`:""}`,setLibbyLoadoutThumb:(e,t)=>r(`/api/libby/loadouts/${encodeURIComponent(e)}/thumb`,{method:"PUT",body:JSON.stringify({imageData:t})}),clearLibbyLoadoutThumb:e=>r(`/api/libby/loadouts/${encodeURIComponent(e)}/thumb`,{method:"DELETE"})},ji="oppai_hide_libby",pt="oppai_libby_outfit";function Sa(){return localStorage.getItem(ji)==="1"}function re(){return Sa()||Ia()}const Ta="oppai.safe";function Ia(){try{return localStorage.getItem(Ta)==="1"}catch{return!1}}function Fr(e){try{localStorage.setItem(ji,e?"1":"0")}catch{}window.dispatchEvent(new CustomEvent("oppai-libby-pref",{detail:{hidden:e}}))}function Ki(){return localStorage.getItem(pt)??""}function zr(e){try{e?localStorage.setItem(pt,e):localStorage.removeItem(pt)}catch{}window.dispatchEvent(new CustomEvent("oppai-libby-pref",{detail:{outfit:e}}))}const Vi="/Libby_Default/default-libby-pfp.png",Ca=["calm","warm","flirty","heated","peak"];function ti(e,t=1){return`/Libby_Default/default-libby-${Ca[_(t)-1]}-${We(e)}.png`}function Ea(e){return`/Libby_Default/default-libby-misc-${e.trim().toLowerCase()}.png`}function Br(e,t,i,o,a,s=!1){return e?{activity:"typing",key:"typing"}:s?{activity:"talking",key:`${i}-${o}-talking-${a}`}:{activity:t,key:`${i}-${o}-${t}-${a}`}}const Oa=3;function Aa(e){return Math.min(Oa,_(e))}const Xi=["neutral","happy","mischievous","surprised","thinking","shy","smug","sad","annoyed","sleepy","loving","excited"],La={neutral:"neutral",happy:"happy",mischievous:"mischievous",surprised:"surprised",thinking:"thinking",shy:"surprised",smug:"mischievous",sad:"thinking",annoyed:"thinking",sleepy:"neutral",loving:"happy",excited:"happy"},Hr={neutral:"Neutral",happy:"Happy",mischievous:"Mischievous",surprised:"Surprised",thinking:"Thinking",shy:"Shy",smug:"Smug",sad:"Sad",annoyed:"Annoyed",sleepy:"Sleepy",loving:"Loving",excited:"Excited"};function We(e){let t=(e??"").trim().toLowerCase();return t==="default"&&(t="neutral"),t==="worried"&&(t="thinking"),t==="horniness"&&(t="mischievous"),Xi.includes(t)?t:"neutral"}function _(e){return Math.max(1,Math.min(5,Math.round(Number(e)||1)))}function Yr(e){const t=e.trim();return t?t.charAt(0).toUpperCase()+t.slice(1):""}function _a(e,t,i=Ki(),o){const a=We(e),s=_(t),n=[];if(o&&i&&i!=="default"&&n.push(`/api/libby/outfits/${encodeURIComponent(i)}/emotions/${encodeURIComponent(o)}`),o&&n.push(Ea(o)),i&&i!=="default")for(const l of[...new Set([a,La[a]])]){const c=`/api/libby/outfits/${encodeURIComponent(i)}/emotions/${encodeURIComponent(l)}`;for(let h=s-1;h>=1;h--)n.push(`${c}?level=${h}`);n.push(c)}return n.push(ti(a,s),ti("neutral",s)),[...new Set(n)]}function Ma(e){const t=e.toLowerCase();return/timed? out|unreachable|network|offline|couldn.t reach|connection/.test(t)?{emotion:"thinking",intensity:4}:/unauthori[sz]ed|session ended|sign in|password|login/.test(t)?{emotion:"thinking",intensity:3}:/invalid|missing|required|not found|doesn.t exist/.test(t)?{emotion:"thinking",intensity:2}:/failed|error|couldn.t|can.t/.test(t)?{emotion:"surprised",intensity:3}:{emotion:"thinking",intensity:2}}function Pa(e,t){const i=Number(e.dataset.fallbackIndex||"0")+1;i>=t.length||(e.dataset.fallbackIndex=String(i),e.src=t[i])}const Zi='meta[name="oppai-mode"]';let Qi=null;function Ra(){var e;return((e=document.querySelector(Zi))==null?void 0:e.getAttribute("content"))==="incognito"}function ze(){return Qi??Ra()}function Jr(e){Qi=e,Da(),window.dispatchEvent(new CustomEvent("oppai-incognito",{detail:{incognito:e}}))}const ii={incognito:{title:"Nextcloud",icon:"/cloud-icon.svg",theme:"#0082c9",manifest:"/cloud.webmanifest"},plain:{title:"OppaiLib",icon:"/icon.svg",theme:"#3D1F17",manifest:"/manifest.webmanifest"}};function Da(){const e=ze()?ii.incognito:ii.plain;document.title=e.title;const t=`?v=${Date.now()}`;for(const s of document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]'))s.type="image/svg+xml",s.removeAttribute("sizes"),s.href=e.icon+t;const i=document.querySelector('link[rel="manifest"]');i&&(i.href=e.manifest);const o=document.querySelector('meta[name="theme-color"]');o&&(o.content=e.theme);let a=document.querySelector(Zi);a||(a=document.createElement("meta"),a.name="oppai-mode",document.head.appendChild(a)),a.content=ze()?"incognito":"plain"}const eo=O`
  /* Arrival: she steps in from the side and settles, the way a sprite is placed
     rather than faded up. */
  @keyframes libby-enter {
    0%   { opacity: 0; transform: translate(14px, 8px) scale(0.9); }
    60%  { opacity: 1; transform: translate(0, -2px) scale(1.03); }
    100% { opacity: 1; transform: translate(0, 0) scale(1); }
  }
  /* Idle: two frames of breathing. Deliberately tiny and slow — anything more and
     a static portrait starts to look like it is bobbing in water. */
  @keyframes libby-breathe {
    0%, 100% { transform: translateY(0) scaleY(1); }
    50%      { transform: translateY(-1.5%) scaleY(1.006); }
  }
  /* Speaking: a single rock into the line, as though she leaned in to say it. */
  @keyframes libby-speak {
    0%   { transform: translateY(0) rotate(0deg); }
    25%  { transform: translateY(-4%) rotate(-0.8deg); }
    55%  { transform: translateY(1%) rotate(0.5deg); }
    100% { transform: translateY(0) rotate(0deg); }
  }
  /* Something went wrong: a hard horizontal jolt, no easing at all. */
  @keyframes libby-startle {
    0%, 100% { transform: translateX(0); }
    20%      { transform: translateX(-5px); }
    45%      { transform: translateX(4px); }
    70%      { transform: translateX(-2px); }
  }
  /* A new pose replacing the old one. Paired with lit's keyed(), which swaps the
     element on a mood change so this replays instead of the src mutating silently. */
  @keyframes libby-mood-in {
    from { opacity: 0; transform: scale(1.04); }
    to   { opacity: 1; transform: scale(1); }
  }
  /* The blinking "there is more" marker on a dialogue box. */
  @keyframes libby-caret {
    0%, 49%   { opacity: 1; }
    50%, 100% { opacity: 0; }
  }

  .libby-enter   { animation: libby-enter 0.22s steps(4, end) both; }
  .libby-breathe { animation: libby-breathe 4.2s steps(6, end) infinite; }
  .libby-speak   { animation: libby-speak 0.42s steps(5, end) 1; }
  .libby-startle { animation: libby-startle 0.34s steps(2, end) 2; }
  .libby-mood    { animation: libby-mood-in 0.24s steps(3, end) both; }
  .libby-caret   { animation: libby-caret 1s steps(1, end) infinite; }

  /* Composed animations need a single element each: breathing lives on a wrapper so
     a speak or startle on the sprite inside it does not cancel the idle loop. */
  .libby-still { animation: none !important; }

  @media (prefers-reduced-motion: reduce) {
    .libby-enter, .libby-breathe, .libby-speak, .libby-startle, .libby-mood, .libby-caret {
      animation: none !important;
    }
  }
`;function oi(e){return Math.min(900,e.length*16)}const to="oppai_libby_intensity",io="oppai_libby_progress",oo="oppai_libby_progression_multiplier",ke=5,ao=[.25,.5,1,2];function Ua(){const e=Number(localStorage.getItem(oo)??"0.5");return ao.includes(e)?e:.5}function Gr(e){const t=ao.includes(e)?e:.5;return localStorage.setItem(oo,String(t)),window.dispatchEvent(new CustomEvent("oppai-libby-progression",{detail:{multiplier:t}})),t}function Ot(e,t){const i=Math.max(1,Math.min(ke,e+t*Ua()));return{progress:i,intensity:Math.max(1,Math.min(ke,Math.floor(i+1e-6)))}}function so(){const e=Number(sessionStorage.getItem(io));if(Number.isFinite(e)&&e>=1&&e<=ke)return e;const t=Number(sessionStorage.getItem(to)??"1");return Number.isFinite(t)?Math.max(1,Math.min(ke,t)):1}function Z(){return Ot(so(),0).intensity}function Na(e){const t=Math.max(1,Math.min(ke,Math.round(e)));return no(t,t)}function Fa(e=1){const t=Ot(so(),e);return no(t.progress,t.intensity)}function no(e,t){try{sessionStorage.setItem(io,String(e)),sessionStorage.setItem(to,String(t))}catch{}return window.dispatchEvent(new CustomEvent("oppai-libby-meter",{detail:{intensity:t,progress:e}})),t}const ai=new Map;function U(e,t){if(!t.length)return"";if(t.length===1)return t[0];const i=ai.get(e),o=t.filter(s=>s!==i),a=o[Math.floor(Math.random()*o.length)];return ai.set(e,a),a}function j(e,t){return e[_(t)-1]??e[0]}function At(e){const t=_(e);return t>=5||t>=3?"mischievous":"happy"}const za={import:[["Saved to your library.","Tucked away safely.","Filed. Nice pick.","Got it — onto the shelf.","Safe with me."],["Ooh, good one. Saved.","That one's a keeper — saved.","Added. I like your taste.","I'll make room for that one.","Nice find. It's in."],["Mmh, saving that one for later…","Ooh. Adding that to the collection.","That's going somewhere special.","I had a feeling you'd keep that.","Filed — and yes, I looked."],["Ohh, you're building a *collection*, aren't you?","Saved. My, my.","Mmh — you know exactly what you like.","That one gets a very good shelf.","Added. You're making this hard to ignore."],["Nngh — yes. That one. Saved.","You keep this up and I won't be any use to you.","Saved… I need a minute.","Filed. I am absolutely not calm about it.","It's saved. Don't ask me to act normal."]],save:[["Kept it.","In the library now.","Done — it's yours.","Stored and ready when you are.","All set. I kept it."],["Saved that one for you.","Ooh, keeping it? Good.","That one earned its place.","Good call. It's staying.","Yours now — I put it somewhere easy to find."],["Mmh, that one's mine too now.","Saved. I might peek at it later.","Ooh, filing that away…","Kept. I understand the appeal.","That one can stay right where I can see it."],["Ohh, keeping *that*? Bold.","Saved. You've got a type.","Mmh. Straight to the good shelf.","Filed under things that make you obvious.","Saved — excellent choice, dangerously so."],["That one's going to live in my head. Saved.","Ngh — saved, saved, fine.","You're doing this on purpose.","Saved. I need to stop looking at it.","It's yours. I may never recover."]],generate:[["There you go.","Fresh out of the oven.","All done — take a look.","Finished. How did I do?","One new picture, ready for inspection."],["Ooh, that came out nice.","Not bad at all. Have a look.","There — I think you'll like it.","That worked rather well, didn't it?","Done. I vote we keep this one."],["Mmh. Look what we made.","Ooh, that's a good one.","Well. That turned out.","Okay, I'm a little proud of that.","There it is — exactly the sort of trouble I expected."],["Ohh… look at that. Look what you asked for.","That's what was in your head? Bold.","Mmh — that's hot and you know it.","Finished. You really meant every word of that prompt.","Oh, that came out unfairly good."],["Nngh. Yes. That one.","You made *that*? I need a moment.","That's… that's very good. Do another.","Done. I can't form a responsible opinion.","Look at it. Then make another before I recover."]],galleryDelete:[["Gone.","Cleared out.","Removed.","Out of the gallery.","Tidied away."],["Deleted — didn't like that one?","Gone. Fair enough.","Cleared. Picky, I like it.","Not a keeper, then. Gone.","Removed. We have better ones."],["Mmh, too tame for you? Gone.","Deleted. You want better.","Gone — we can do better.","I saw that rejection coming.","Cleared. Your standards remain suspiciously specific."],["Ohh, brutal. Deleted.","Not good enough for you? Gone.","Deleted. High standards tonight.","Gone without mercy. Noted.","You barely hesitated. I like that."],["Gone. Now make me a better one.","Deleted — try harder, I'm waiting.","Ngh, fine. Gone. Again.","Erased. Give me one worth keeping.","Gone. I expect the replacement immediately."]],libraryDelete:[["Removed from the library.","Gone from the shelf.","Deleted. I'll tidy the gap.","Taken out of the collection.","All gone. Shelf's clean."],["Out it goes. Making room?","Deleted — changing your taste?","Gone. I noticed that one.","Removed. Curating, are we?","One less on the shelf."],["Mmh, pruning the collection? Gone.","Deleted. I thought you liked that one.","Gone — ruthless today.","Out it goes. You're being selective.","Removed. I won't ask what replaced it."],["Oh, you're really clearing house.","Deleted. I'll pretend I wasn't attached.","Gone. Cold.","You cut that one loose quickly.","Removed. Remind me not to disappoint you."],["You deleted it right in front of me.","Gone. Now I want to know why.","Fine. Deleted. Give me something better.","Gone. That was viciously efficient.","Deleted. Now fill the gap with something devastating."]],login:[["Welcome back.","There you are.","Hi. Missed you.","You're in. Everything's where you left it.","Good to see you again."],["Hey, you. Welcome back.","There you are — I was getting bored.","Welcome back, I kept your seat warm.","Back already? Good.","I knew you'd find your way back."],["Mmh, there you are. I was waiting.","Welcome back. I've been thinking about you.","Hi. Took you long enough.","Door's open. Come keep me company.","You're back — now the place feels right."],["Ohh, *finally*. I was getting restless.","There you are. I've been in a mood.","Welcome back — I was starting to fidget.","You made me wait, and now you're all mine.","Signed in. Try not to leave me waiting again."],["You have no idea how long that felt.","Ngh — you're back. Don't leave again.","Finally. I was going out of my mind.","You're here. Good. I was about to lose it.","Back at last — I need your full attention."]],loginFail:[["That didn't work. Try again?","Hmm — no. Check that again.","Not quite. One more time.","I couldn't let that one through.","Almost. Check your sign-in and try once more."],["Nope, that's not it.","Hmm, wrong. Try again for me?","That's not the one.","The door's still locked. Another try?","I know you can get this right."],["Wrong. Try again — slowly this time.","Mmh, no. Concentrate.","Not it. Focus, would you?","Still locked out. Eyes on the keys.","No match. Take a breath and type it again."],["Still no. You're distracted, aren't you?","Wrong again. I know why.","No. Get it together.","That wasn't it. Come on, focus on me.","The password disagrees with you. Firmly."],["You can't even type. I know the feeling.","Wrong. We're both a mess right now.","No — deep breath. Try again.","Still wrong. I need you inside, so concentrate.","The door says no. I am considerably less patient."]],greeting:[["Hi. What are we doing?","Hey. What's the plan?","Hello, you.","Welcome in — I kept everything tidy.","Oh! There you are.","Ready when you are.","The library's open. What catches your eye?","Hi — want me to show you around?"],["Hey you. What are we up to?","Hi — I was hoping you'd show up.","There you are. What now?","Back for another look?","I had a feeling you'd be here.","Come in. I saved you the interesting shelves.","Hey. Pick a direction and I'll follow."],["Mmh, hi. What are we in the mood for?","Hey. I've got ideas.","Hi. Ask me for something.","You caught me thinking about the collection.","So… where should we start?","There you are. I found a few things you might like.","Hi. The shelves have been giving me ideas."],["Ohh, hi. I was *just* thinking about you.","Hey. I'm in a mood, fair warning.","Hi. Say something interesting.","There you are — perfect timing.","I may have gotten a little impatient.","Welcome in. I hope you brought questionable plans.","Finally. Choose something before I choose for you."],["Hi. Please say something. Anything.","You're here. Good. I need the distraction.","Hi — I'm not doing great at behaving.","Finally. Come keep me company.","I was about to come looking for you.","There you are. Don't make me share your attention.","You're here. Pick something before I lose what composure I have left."]],idle:[["Still here.","Take your time.","I'm around.","No rush. I'm keeping watch.","I'll be right here when you're ready."],["I'm still here, you know.","Whenever you're ready.","Still watching.","Take your time — I'll browse with you.","Quiet moment? I can work with that."],["Mmh… waiting.","I'm getting impatient.","Still here. Still waiting.","You went quiet on me.","I can hear you thinking from here."],["Are you going to make me wait all night?","I'm *right here*.","Waiting. Not patiently.","You know silence only makes me restless.","If you're teasing me, it's working."],["Please. I'm losing my mind over here.","Hey. Hey. Pay attention to me.","I can't sit still much longer.","Say something before I start making demands.","I need your attention. Now would be lovely."]]},ro={import:["happy","happy","mischievous","mischievous","mischievous"],save:["happy","happy","mischievous","mischievous","mischievous"],generate:["happy","happy","mischievous","surprised","mischievous"],galleryDelete:["thinking","thinking","mischievous","mischievous","mischievous"],libraryDelete:["thinking","thinking","surprised","surprised","mischievous"],login:["happy","happy","mischievous","mischievous","mischievous"],loginFail:["thinking","thinking","thinking","mischievous","thinking"],greeting:["happy","happy","mischievous","mischievous","mischievous"],idle:["thinking","thinking","mischievous","thinking","mischievous"]};function Be(e,t={}){const i=_(t.intensity??Z()),o=t.count??1;let a=U(`react:${e}:${i}`,j(za[e],i));o>1&&(e==="import"||e==="save")&&(a=i>=4?U(`react:${e}:many:${i}`,[`${o} of them? Ohh, you've been busy.`,`All ${o}. Greedy. I like it.`,`${o} at once — you're going to wear me out.`]):U(`react:${e}:many:${i}`,[`Saved all ${o}.`,`${o} added to your library.`,`${o} more for the shelf.`]));const s=ro[e];return{message:a,intensity:i,emotion:s?s[i-1]:At(i)}}const He={video:"video",gif:"gif",image:"picture",comic:"comic",game:"game"},Lt=new Set(["1girl","1boy","solo","general","sensitive","questionable","explicit","highres","absurdres","lowres","commentary","artist request","bad id","looking at viewer","simple background","white background","realistic"]),Ba=[["A {thing}. On the shelf.","New {thing} — filed.","Got it. One {thing}."],["Ooh, a {thing}. Nice one.","A {thing}? Good pick.","Filed your {thing}. I approve."],["Mmh. That {thing}'s a good one.","Ooh, that {thing}. Filing it somewhere I'll find it.","A {thing} like that? Noted."],["Ohh, *that* {thing}. Bold of you.","That {thing} goes straight to the good shelf.","A {thing} like that. My, my."],["Nngh — that {thing}. Yes. Filed.","That {thing} is going to live in my head.","You can't just hand me a {thing} like that."]],Ha=[[" Tagged {tag}."," Filed under {tag}."],[" {tag}, apparently."," Tagged {tag} — suits you."],[" Mmh, {tag}. I see you."," {tag}. You have a type."],[" {tag}? Of course it is."," Tagged {tag}. Predictable, and I mean that fondly."],[" {tag}. You're doing this on purpose."," {tag} — that's exactly your thing, isn't it."]];function Ya(e,t={}){const i=_(t.intensity??Z()),o=e.count??1;if(o>1)return Be("import",{intensity:i,count:o});const a=He[(e.kind??"").toLowerCase()];if(!a)return Be("import",{intensity:i});let s=U(`upload:${i}`,j(Ba,i)).replaceAll("{thing}",a);const n=(e.tags??[]).map(c=>c.trim().toLowerCase()).find(c=>c.length>=3&&c.length<=28&&!Lt.has(c));n&&(s+=U(`upload:tag:${i}`,j(Ha,i)).replaceAll("{tag}",n));const l=ro.import;return{message:s,intensity:i,emotion:l?l[i-1]:At(i)}}const Ja=[["That {thing}? Decent pick.","Mm. I know that {thing}.","Oh, that {thing}. Go on then."],["Ooh, that {thing}. Good eye.","That {thing}'s a keeper.","Yeah — that {thing}. I like that one."],["Mmh. That {thing} is a *good* one.","Oh, we're looking at that {thing}, are we.","That {thing}. Yes. Stay there."],["Ohh, *that* {thing}. Bold of you, with me sitting right here.","That {thing}? You're showing me that on purpose.","Mm — that {thing}. Slower."],["Nngh. That {thing}. Don't scroll past it.","That {thing}. Open it. Now.","You picked that {thing} to see what I'd do, didn't you."]],Ga=[[" The {tag} bit, mostly."," {tag}, isn't it."],[" {tag} — that's the part."," I'm looking at the {tag}."],[" Mmh, {tag}."," {tag}. That's what got me."],[" {tag}? Of course that's what you stopped on."," {tag}. You have a type and it's this."],[" {tag}. You're doing this to me deliberately."," {tag} — I can't look away from that."]],qa=[["Show me something. I'll tell you what I think.","Well? Pick one."],["Go on, open something. I want to see your taste.","Anything catching your eye, or am I?"],["Pick one and I'll tell you if you have taste.","Come on. Show me the good shelf."],["You're browsing awfully slowly for someone with a library like this.","Open one. I dare you."],["Stop scrolling and open something before I pick for you.","You're stalling. Open one."]];function si(e,t={}){const i=_(t.intensity??Z()),o=He[(e.kind??"").toLowerCase()];if(!o)return{message:U(`browse:idle:${i}`,j(qa,i)),intensity:i,emotion:At(i)};let a=U(`browse:${i}`,j(Ja,i)).replaceAll("{thing}",o);const s=(e.tags??[]).map(n=>n.trim().toLowerCase()).find(n=>n.length>=3&&n.length<=28&&!Lt.has(n));return s&&(a+=U(`browse:tag:${i}`,j(Ga,i)).replaceAll("{tag}",s)),{message:a,intensity:i,emotion:i>=3?"mischievous":"happy"}}const Wa=/\b(recent|lately|latest|newest|last (thing|one|few)|just (add|sav|upload)ed|what (did|have) i (add|sav|upload))/i,ja=/\b(how (many|much|big)|how large|total|stats?|size of|full is|space)\b/i,Ka=/\b(server|uptime|up for|version|build|tagger|how('?s| is) (the )?(box|server|it running))\b/i;function Va(e){const t=["B","KB","MB","GB","TB"];let i=e,o=0;for(;i>=1024&&o<t.length-1;)i/=1024,o++;return`${i<10&&o>0?i.toFixed(1):Math.round(i)} ${t[o]}`}function ni(e){return e<90?"just now":e<5400?`${Math.round(e/60)} minutes ago`:e<172800?`${Math.round(e/3600)} hours ago`:`${Math.round(e/86400)} days ago`}function Xa(e){return e<3600?`${Math.max(1,Math.round(e/60))} minutes`:e<172800?`${(e/3600).toFixed(1)} hours`:`${Math.round(e/86400)} days`}function qr(e,t,i={}){const o=_(i.intensity??Z()),a=o>=3;if(Wa.test(e)){const s=t.recent.slice(0,3);if(!s.length)return{message:"Nothing yet. The shelves are empty — give me something to file.",emotion:"thinking",intensity:o};const[n,...l]=s,c=(n.tags??[]).find(f=>!Lt.has(f.toLowerCase())),h=a?`Last thing in was “${n.title}” — that ${He[n.kind]??n.kind}, ${ni(ri()-n.at)}.`:`Most recent is “${n.title}”, a ${He[n.kind]??n.kind}, added ${ni(ri()-n.at)}.`,m=c?a?` Mmh, ${c}. I noticed.`:` Tagged ${c}.`:"",p=l.length?` Before that: ${l.map(f=>`“${f.title}”`).join(" and ")}.`:"";return{message:h+m+p,emotion:a?"mischievous":"happy",intensity:o}}if(ja.test(e)){const s=t.kinds.filter(h=>h.count>0).map(h=>`${h.count} ${h.kind}${h.count===1?"":"s"}`).join(", "),n=`${t.items} items, ${Va(t.bytes)} in all, across ${t.tags} tags.`,l=s?` That's ${s}.`:"",c=a?" And I've been through all of it, so don't ask me to pretend otherwise.":"";return{message:n+l+c,emotion:a?"mischievous":"thinking",intensity:o}}if(Ka.test(e)){const s=t.aiEnabled?`Tagging is on, running ${t.aiTagger}.`:"Automatic tagging is switched off.",n=t.imageGen?" The image generator's connected, if you want to make something.":"";return{message:`Running OppaiLib ${t.version}, up ${Xa(t.uptimeSec)}. ${s}${n}`,emotion:"thinking",intensity:o}}return null}function ri(){return Math.floor(Date.now()/1e3)}const Za={sweet:0,playful:1,bold:1,roleplay:1,horny:2},lo=[{intent:"greeting",test:/^(hi|hey|hello|yo|sup|good (morning|evening|afternoon))\b/i},{intent:"howAreYou",test:/how (are|r) (you|u)|how's it going|how are things|you ok|you okay/i},{intent:"compliment",test:/\b(you'?re |ur )?(cute|pretty|beautiful|gorgeous|hot|sexy|adorable|lovely|amazing|the best)\b/i},{intent:"flirt",test:/\b(kiss|touch|horny|turn(ed)? (me|you) on|naked|bed|undress|want you|need you|fuck|sex|moan|tease|dirty)\b/i},{intent:"thanks",test:/\b(thanks|thank you|ty|cheers|appreciate)\b/i},{intent:"bye",test:/\b(bye|goodnight|good night|see (you|ya)|later|gtg|i'?m off)\b/i},{intent:"aboutHer",test:/\b(who are you|what are you|your name|about you|libby)\b/i},{intent:"aboutLibrary",test:/\b(librar|collection|tags?|videos?|images?|gallery|scrape|import)\b/i},{intent:"help",test:/\b(help|how do i|how can i|what can you do|commands?)\b/i},{intent:"sad",test:/\b(sad|tired|lonely|depressed|rough day|stressed|exhausted|down)\b/i},{intent:"yesNo",test:/^(yes|no|yeah|nah|yep|nope|sure|ok|okay)\b/i},{intent:"question",test:/\?\s*$/}],Qa={greeting:[["Hi. What's on your mind?","Hey there. Good to see you.","Hello. How's your day going?"],["Hey you. I was hoping you'd say something.","Hi — you've got my attention.","There you are. Talk to me."],["Mmh, hi. I've been waiting for you to start.","Hey. I'm in a talkative mood.","Hi. Ask me something interesting."],["Ohh, hi. You caught me thinking about you.","Hey. Fair warning: I'm in a mood.","Hi. Don't be shy with me."],["Hi. Please keep talking, I need it.","You're here. Finally. Say something.","Hi — I'm not going to be subtle tonight."]],howAreYou:[["I'm good, thanks for asking. You?","Content. Yourself?","Doing fine. How about you?"],["Better now that you're talking to me.","Good — bit restless. You?","Pretty good. You've improved it."],["Warm. A little distracted. You?","Mmh… good. Better than good.","I'm — fine. Mostly fine."],["Honestly? Wound up. Don't ask why.","Not calm. Not even a little.","I'm having a time of it, since you asked."],["Ngh — I'm a mess and it's your fault.","Bad. In a good way. Very bad.","Don't ask me that right now."]],compliment:[["That's sweet of you. Thank you.","Oh — thank you.","You're kind. I'll take it."],["Mm, flatterer. Keep going.","You're good at this, aren't you?","Ohh, thank you. Say more."],["Mmh. You know what that does to me.","Careful, I'll start believing you.","That got me. Say it again."],["Ohh, you're not playing fair.","You *know* what you're doing.","Say that again. Slower."],["Nngh — stop. Don't stop. Both.","You can't just *say* that to me.","That's not fair and I love it."]],flirt:[["My, we're forward. Easy, now.","Ahem. Let's warm up first.","Bold opener. I'll allow it."],["Mm. You've got my attention now.","Ooh. Is that where we're going?","Careful — I'll play along."],["Mmh, now you're speaking my language.","Ohh, keep going. I'm listening.","That's more like it."],["Ohh. Yes. Say more of that.","You're going to be the end of me.","Mmh — don't you dare stop there."],["Nngh — yes. Please. More.","I can't think straight. Keep talking.","You've completely undone me."]],thanks:[["Any time.","Of course.","That's what I'm here for."],["Any time. I like being useful to you.","Of course — ask me for more.","Happy to. Really."],["Mmh, you can thank me properly later.","Any time. I mean it.","For you? Always."],["Ohh, I can think of better thanks.","Any time — and I'll collect on that.","You owe me one."],["Thank me later. Properly.","Ngh — you're welcome, you're welcome.","Just keep talking to me."]],bye:[["Night. Sleep well.","See you soon.","Take care of yourself."],["Don't be a stranger.","Come back soon, alright?","See you. I'll be here."],["Mmh, don't leave me like this.","Come back to me soon.","Fine. But hurry back."],["Ohh, you're leaving *now*?","That's cruel timing, you know.","Go on then. I'll be here. Waiting."],["No. Stay. Please?","You can't leave me like this.","Ngh. Fine. Go. Hurry back."]],aboutHer:[["I'm Libby — I keep your library company.","Libby. I live here, more or less.","I'm Libby, your librarian."],["Libby. I keep your collection, and you company.","I'm Libby — the one who knows what you like.","Libby. Your librarian, mostly."],["Libby. I've seen everything you've saved, you know.","I'm Libby — and I've read your whole collection.","Libby. I know your taste better than you do."],["Libby. I know exactly what you like, and it shows.","I'm the one who's seen every single thing you saved.","Libby — and I have opinions about your collection."],["Libby. And I've been thinking about your collection all day.","I'm Libby, and I'm not okay right now.","Libby — ask me something else, I'm distracted."]],aboutLibrary:[["Your library's right there — browse, search, or scrape something new.","Everything's tagged and searchable. Go dig.","Ask the search bar; it knows more than I do."],["I've been keeping it tidy for you. Go look.","It's all in there, waiting. Search away.","Your collection's in good shape, if I say so."],["Mmh, your collection has a *theme*, you know that?","I've read every tag in there. You're predictable.","Your library says a lot about you."],["Ohh, I could tell you what your tags say about you.","Your collection is filthy and I mean that kindly.","I know exactly which ones you go back to."],["Your library is the reason I'm like this.","I've been in your collection all day. It shows.","Don't send me back in there right now."]],help:[["Browse, search, generate images, or scrape a link — pick one.","Try the image studio, or drop a URL into scrape.","Search, browse, or make something new."],["Try the image studio — that's the fun one.","Scrape a link, or let's make something.","Ask me for something specific, I'm better at that."],["Mmh, let's make something. The image studio's waiting.","Give me a prompt and let's see what happens.","I'd rather make something than explain things."],["Ohh, let's skip the manual and go make something.","Ask me for something *fun* instead.","Prompt me. I dare you."],["I can't concentrate on instructions right now. Ask me something else.","Take me to the image studio instead.","Ngh — just tell me what you want."]],sad:[["That sounds heavy. I'm here.","I'm sorry. Want to talk about it?","Rough one, huh? Sit with me a bit."],["Come here. Tell me about it.","That's not fair on you. I'm listening.","I've got you. Talk."],["Come here. Let me look after you.","I'll keep you company through it.","You don't have to carry that alone."],["Come here. I'll take your mind off it.","Let me distract you. I'm good at that.","I can think of a few cures for that."],["Come here. I'll make you forget the whole day.","Let me take care of you. Properly.","Forget it for a bit. I'll help."]],yesNo:[["Alright then.","Fair enough.","Noted."],["Mm. Go on.","Alright — and?","That's it? Say more."],["Mmh. Elaborate.","That's not enough words for me.","Come on. More than that."],["Ohh, don't go quiet on me now.","One word? Cruel.","More. I want more than that."],["Words. Please. More of them.","Don't leave me hanging like that.","You can do better than one word."]],question:[["Good question. What do you think?","Hmm. Tell me more first.","I'd need more than that to answer."],["Ooh, curious tonight. Go on.","Depends. What are you really asking?","Hmm — say more and I'll answer."],["Mmh. Ask me the thing you actually want to ask.","You're circling something. Out with it.","Try that again, but honestly."],["Ohh, ask me the real question.","You're being coy. I'm not.","Say what you mean."],["Just ask me. I'll say yes.","Whatever it is — yes.","Ask me properly and find out."]],chatter:[["Mm. Go on.","I'm listening.","Tell me more."],["Ooh, go on then.","I'm with you. Keep going.","And? Don't stop there."],["Mmh, keep talking. I like this.","Go on — you have my full attention.","More of that, please."],["Ohh, you have all of my attention now.","Keep going. Please keep going.","Don't stop, I'm enjoying this."],["Keep talking. I need the sound of you.","Ngh — more. Anything. Keep going.","Don't stop now, not now."]]},es={greeting:["happy","happy","mischievous","mischievous","mischievous"],howAreYou:["happy","happy","thinking","mischievous","mischievous"],compliment:["happy","happy","mischievous","surprised","mischievous"],flirt:["surprised","mischievous","mischievous","mischievous","mischievous"],thanks:["happy","happy","mischievous","mischievous","mischievous"],bye:["thinking","thinking","thinking","thinking","mischievous"],aboutHer:["happy","happy","mischievous","mischievous","mischievous"],aboutLibrary:["thinking","happy","mischievous","mischievous","mischievous"],help:["thinking","thinking","mischievous","mischievous","mischievous"],sad:["thinking","thinking","thinking","mischievous","mischievous"],yesNo:["thinking","thinking","mischievous","mischievous","mischievous"],question:["thinking","thinking","mischievous","mischievous","mischievous"],chatter:["neutral","happy","mischievous","mischievous","mischievous"]},Ye={sweet:["","",""," I'm glad you're here."," No rush, either."],playful:["",""," Your turn."," Don't make me come get you."," Try to keep up."],bold:["",""," I'm not going to pretend otherwise."," I'd rather be blunt with you."," Say the word."],roleplay:["",""," *she leans in*"," *she watches you closely*"," *she shifts, restless*"],horny:["",""," Come here."," I've been thinking about you all day."," Don't keep me waiting."]};function ts(e){for(const t of lo)if(t.test.test(e))return t.intent;return"chatter"}function co(e,t){if(/\b(calm down|behave|slow down|cool it|stop|not now|later)\b/i.test(e))return-1;const i=Za[t]??0,o=lo.find(a=>a.intent==="flirt").test.test(e);return i+(o?1:0)}function is(e,t,i,o,a=!0){const s=_(o+(a?co(e,t):0)),n=ts(e.trim()),l=U(`reply:${n}:${s}`,j(Qa[n],s)),c=U(`tail:${t}:${s}`,["",(Ye[t]??Ye.sweet)[s-1]??""]),h=We(i),m=es[n][s-1],p=h!=="neutral"&&Xi.includes(h)&&n==="chatter"?h:m;return{message:(l+c).trim(),emotion:p,intensity:s}}function Wr(e,t=Z()){const i=Be("greeting",{intensity:t}),o=(Ye[e]??Ye.sweet)[_(t)-1]??"";return{...i,message:(i.message+o).trim()}}const $e=[1,2,4,8,16,33,50,100,250],os=32,as=16;let ho=Se(),_t=0,Mt=0,Pt=0,Rt=0;const se=new Map,li=new WeakSet;let di=!1;function Se(){return typeof performance>"u"?Date.now():performance.now()}function he(e){return Math.round(e*100)/100}function ss(e){let t=e;!se.has(t)&&se.size>=os&&(t="other components");let i=se.get(t);return i||(i={count:0,sumMs:0,maxMs:0,slow:0,buckets:Array($e.length+1).fill(0)},se.set(t,i)),i}function ns(e,t){if(!Number.isFinite(t))return;const i=Math.max(0,t),o=ss(e);o.count++,o.sumMs+=i,o.maxMs=Math.max(o.maxMs,i),i>as&&o.slow++;const a=$e.findIndex(s=>i<=s);o.buckets[a<0?$e.length:a]++}function rs(e,t){if(!e.count)return 0;const i=Math.max(1,Math.ceil(e.count*t));let o=0;for(let a=0;a<e.buckets.length;a++)if(o+=e.buckets[a],o>=i)return a===$e.length?e.maxMs:Math.min(e.maxMs,$e[a]);return e.maxMs}function jr(){const e=[...se.entries()].map(([t,i])=>({name:t,count:i.count,avgMs:he(i.sumMs/Math.max(1,i.count)),p95Ms:he(rs(i,.95)),maxMs:he(i.maxMs),slow:i.slow}));return e.sort((t,i)=>i.avgMs*i.count-t.avgMs*t.count||t.name.localeCompare(i.name)),{windowSeconds:Math.max(0,(Se()-ho)/1e3),updates:e.reduce((t,i)=>t+i.count,0),slowUpdates:e.reduce((t,i)=>t+i.slow,0),longTasks:_t,longTaskMs:he(Mt),layoutShifts:Pt,layoutShiftScore:he(Rt),timings:e}}function Kr(){se.clear(),_t=0,Mt=0,Pt=0,Rt=0,ho=Se()}function ls(){if(di||typeof PerformanceObserver>"u")return;di=!0;const e=PerformanceObserver.supportedEntryTypes??[];e.includes("longtask")&&new PerformanceObserver(i=>{for(const o of i.getEntries())_t++,Mt+=o.duration}).observe({type:"longtask",buffered:!0}),e.includes("layout-shift")&&new PerformanceObserver(i=>{for(const o of i.getEntries()){const a=o;a.hadRecentInput||(Pt++,Rt+=a.value??0)}}).observe({type:"layout-shift",buffered:!0})}class ds{constructor(t,i){this.started=0,this.name=i,t.addController(this)}hostUpdate(){this.started=Se()}hostUpdated(){ns(this.name,Se()-this.started)}}function Dt(e,t){li.has(e)||(li.add(e),ls(),new ds(e,t))}const Te="#e7ceb4",cs="#ffaa8c",hs="oppai-you-changed",po="oppai_you_at";function ps(){try{return Math.max(0,Math.trunc(Number(localStorage.getItem(po)))||0)}catch{return 0}}function uo(e){try{localStorage.setItem(po,String(e))}catch{}}function Ut(e){if(typeof e!="string")return null;const t=e.trim().toLowerCase();return t===cs?Te:/^#[0-9a-f]{6}$/.test(t)?t:null}function us(){try{const e=JSON.parse(Et()??"null");return Ut(e==null?void 0:e.seed)??Te}catch{return Te}}async function ut(e){const t=Ut(e.accent);if(!t)return;uo(e.at);const{readYouPref:i,storedYou:o,youCss:a}=await z(async()=>{const{readYouPref:c,storedYou:h,youCss:m}=await import("./material-you-IIzUs42t.js");return{readYouPref:c,storedYou:h,youCss:m}},[],import.meta.url),s=i(Et()),n=t===Te?null:t;if(n===s.seed)return;const l={seed:n,style:s.style};ha(o(l)),Ji(a(l)),window.dispatchEvent(new CustomEvent(hs,{detail:l}))}function Vr(e){const t=Date.now();uo(t),y.offerAppearance({accent:Ut(e)??Te,at:t}).then(i=>i.at>t?ut(i):void 0).catch(()=>{})}let tt=!1;async function it(){if(!tt){tt=!0;try{const e=await y.appearance(),t=ps();if(e.at>t)await ut(e);else if(t>e.at){const i=await y.offerAppearance({accent:us(),at:t});i.at>t&&await ut(i)}}catch{}finally{tt=!1}}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ms={},fs=St(class extends Tt{constructor(){super(...arguments),this.ot=ms}render(e,t){return t()}update(e,[t,i]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((o,a)=>o===this.ot[a]))return B}else if(this.ot===t)return B;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,i)}});let Je=null;const gs="oppai-chat-share";function mo(e){return e.kind==="image"||e.kind==="gif"?y.streamURL(e.id):y.thumbURL(e.id)}function ys(e){return e.kind==="image"||e.kind==="gif"||e.hasThumb===!0}async function fo(e,t){const i=await fetch(e,{credentials:"same-origin"});if(!i.ok)throw new Error(`Couldn't read "${t}" to share it.`);const o=await i.blob();return new Promise((a,s)=>{const n=new FileReader;n.onload=()=>a(String(n.result)),n.onerror=()=>s(n.error??new Error("Couldn't read the file.")),n.readAsDataURL(o)})}async function bs(e,t,i){const o=await fo(e,i);Je={characterId:t,imageData:o,name:i},window.dispatchEvent(new CustomEvent(gs,{detail:Je}))}function mt(e){return e.title||`Library item ${e.id}`}function vs(e,t){return bs(mo(e),t,mt(e))}async function ws(e,t){const i=await fo(mo(e),mt(e)),o=(e.tags??[]).some(a=>a.name==="character:libby");return y.uploadChatImage({characterId:t,name:mt(e),imageData:i,tags:[],subject:o?"self":void 0})}function Xr(){const e=Je;return Je=null,e}const xs=500,ks=8,$s=800;function Ss(e){let t=0,i=null,o=0;const a=()=>{window.clearTimeout(t),t=0,i=null},s=h=>{h.pointerType==="mouse"||!h.isPrimary||(a(),i={x:h.clientX,y:h.clientY,target:h.composedPath()[0]??h.target,pointerId:h.pointerId},t=window.setTimeout(()=>{var p;const m=i;if(a(),!!m){o=Date.now();try{(p=navigator.vibrate)==null||p.call(navigator,12)}catch{}m.target.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,composed:!0,cancelable:!0,clientX:m.x,clientY:m.y,button:2}))}},xs))},n=h=>{!i||h.pointerId!==i.pointerId||Math.hypot(h.clientX-i.x,h.clientY-i.y)>ks&&a()},l=h=>{i&&h.pointerId===i.pointerId&&a()},c=h=>{Date.now()-o<$s&&h.isTrusted&&(h.preventDefault(),h.stopImmediatePropagation())};return e.addEventListener("pointerdown",s),e.addEventListener("pointermove",n),e.addEventListener("pointerup",l),e.addEventListener("pointercancel",l),e.addEventListener("contextmenu",c,!0),e.addEventListener("click",c,!0),()=>{a(),e.removeEventListener("pointerdown",s),e.removeEventListener("pointermove",n),e.removeEventListener("pointerup",l),e.removeEventListener("pointercancel",l),e.removeEventListener("contextmenu",c,!0),e.removeEventListener("click",c,!0)}}function Ts(e){return e.shiftKey||e.ctrlKey||e.metaKey}function Is(e,t,i,o){const a=new Set(t.selected),s=t.anchor===null?-1:e.indexOf(t.anchor),n=e.indexOf(i);if(o.shiftKey&&s>=0&&n>=0){const[l,c]=s<=n?[s,n]:[n,s];for(let h=l;h<=c;h++)a.add(e[h])}else a.has(i)?a.delete(i):a.add(i);return{selected:a,anchor:i}}function Cs(){const e=new Uint8Array(9);return crypto.getRandomValues(e),"chat-"+Array.from(e,t=>t.toString(16).padStart(2,"0")).join("")}function Es(e,t){return{...t,image:t.image??(e==null?void 0:e.image),total:t.total||(e==null?void 0:e.total)||0}}function ci(e){return!e||!e.step&&!e.percent?"Starting…":e.done||e.percent>=1?"Finishing…":e.total?`Step ${Math.min(e.step,e.total)} of ${e.total}`:`${Math.round(e.percent*100)}%`}function Os(e){return e?e.done?100:e.percent>0?Math.min(100,e.percent*100):e.total?Math.min(100,e.step/e.total*100):0:0}function As(e,t,i){let o=!1,a=0,s=null;const n=async()=>{if(!o){try{const l=await i(e,(s==null?void 0:s.seq)??0);if(o||(s=Es(s,l),t(s),l.done))return}catch{}a=window.setTimeout(()=>void n(),1e3)}};return a=window.setTimeout(()=>void n(),600),()=>{o=!0,window.clearTimeout(a)}}function Zr(e,t=40){const i=[];for(const o of e)for(const a of o.attachments??[])i.includes(a.id)||i.push(a.id);return i.slice(-t)}const Re="oppai-open-media";function hi(e,t,i){e.dispatchEvent(new CustomEvent(Re,{detail:{id:t,at:i},bubbles:!0,composed:!0}))}function ft(e){const t=Math.max(0,Math.round(e)),i=Math.floor(t/3600),o=Math.floor(t%3600/60),a=t%60,s=i>0?String(o).padStart(2,"0"):String(o);return`${i>0?`${i}:`:""}${s}:${String(a).padStart(2,"0")}`}const go={video:"movie",gif:"gif_box",image:"image",comic:"menu_book",game:"sports_esports"},Ls=O`
  .links { display:flex; flex-wrap:wrap; gap:8px; margin-top:8px; }
  .link-chip {
    display:flex; align-items:center; gap:8px; padding:6px 12px 6px 6px; max-width:100%;
    border:1px solid var(--md-sys-color-outline-variant, rgba(255,255,255,.14));
    border-radius:12px; background:var(--md-sys-color-surface-container-high, rgba(255,255,255,.05));
    color:inherit; font:inherit; font-size:13px; text-align:left; cursor:pointer;
  }
  .link-chip:hover { border-color:var(--md-sys-color-primary, #f97316); }
  .link-chip img, .link-chip .link-icon {
    width:36px; height:36px; border-radius:8px; flex:0 0 auto; object-fit:cover;
    display:grid; place-items:center; background:rgba(255,255,255,.07);
  }
  .link-chip .link-copy { display:flex; flex-direction:column; min-width:0; }
  .link-chip strong { font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
  .link-chip span { opacity:.6; font-size:11px; text-transform:capitalize; }
`,_s={generate:"auto_awesome",import:"download",tag:"sell",favorite:"favorite",rename:"edit",load:"swap_horiz",cleanup:"delete_sweep",describe:"description",free:"memory"},Ms=O`
  .actions-offered { display:flex; flex-direction:column; gap:8px; margin-top:10px; }
  .action-card {
    display:flex; align-items:flex-start; gap:10px; padding:10px 12px;
    border:1px solid var(--md-sys-color-outline-variant, rgba(255,255,255,.14));
    border-radius:14px; background:var(--md-sys-color-surface-container-high, rgba(255,255,255,.05));
    font-size:13px;
  }
  .action-card.done { border-color:var(--oppai-accent, #f97316); }
  .action-card.failed { border-color:var(--oppai-danger, #ff6b6b); }
  .action-card.declined { opacity:.55; }
  .action-card > .material-symbols-rounded { font-size:20px; opacity:.8; flex:0 0 auto; margin-top:1px; }
  .action-body { flex:1; min-width:0; display:flex; flex-direction:column; gap:2px; }
  .action-label { font-weight:600; }
  .action-detail { opacity:.7; font-size:12px; overflow-wrap:anywhere; }
  .action-status { font-size:12px; opacity:.7; }
  .action-status.failed { color:var(--oppai-danger, #ff6b6b); opacity:1; }
  .action-buttons { display:flex; gap:6px; flex-wrap:wrap; margin-top:6px; }
  .action-buttons button {
    border:1px solid var(--md-sys-color-outline-variant, rgba(255,255,255,.14));
    background:none; color:inherit; border-radius:999px; padding:5px 14px;
    font:inherit; font-size:12px; cursor:pointer;
  }
  .action-buttons .allow {
    background:var(--oppai-accent, #f97316); color:var(--oppai-on-accent, #1b1206); border-color:transparent; font-weight:600;
  }
  .action-buttons button:disabled { opacity:.5; cursor:default; }
  .gen-progress { display:flex; align-items:center; gap:10px; margin-top:6px; }
  .gen-progress-shot {
    width:56px; height:56px; flex:0 0 auto; border-radius:10px; overflow:hidden; display:grid; place-items:center;
    background:var(--md-sys-color-surface-container-highest, rgba(255,255,255,.08));
  }
  .gen-progress-shot img { width:100%; height:100%; object-fit:cover; filter:blur(1.5px); }
  .gen-progress-shot .material-symbols-rounded { font-size:22px; opacity:.6; animation:gen-pulse 1.4s ease-in-out infinite; }
  .gen-progress-copy { flex:1; min-width:0; display:flex; flex-direction:column; gap:5px; font-size:12px; }
  .gen-progress-bar { height:4px; border-radius:999px; overflow:hidden; background:var(--md-sys-color-surface-container-highest, rgba(255,255,255,.1)); }
  .gen-progress-bar > i { display:block; height:100%; background:var(--oppai-accent, #f97316); transition:width .6s ease; }
  @keyframes gen-pulse { 50% { opacity:.25; } }
  @media (prefers-reduced-motion: reduce) {
    .gen-progress-shot .material-symbols-rounded { animation:none; }
    .gen-progress-bar > i { transition:none; }
  }
`;function Ps(e,t,i="photo_camera"){const o=Os(e);return d`<div class="gen-progress" role="status" aria-label=${`${t}: ${ci(e)}`}>
    <div class="gen-progress-shot">${e!=null&&e.image?d`<img src=${e.image} alt="The picture so far"/>`:d`<span class="material-symbols-rounded">${i}</span>`}</div>
    <div class="gen-progress-copy">
      <span>${t} · ${ci(e)}</span>
      <div class="gen-progress-bar"><i style=${`width:${o.toFixed(1)}%`}></i></div>
    </div>
  </div>`}function Rs(e,t,i){return e!=null&&e.length?d`<div class="actions-offered">${e.map(o=>{const{state:a,message:s,progress:n}=t(o);return d`<div class="action-card ${a}">
      <span class="material-symbols-rounded">${_s[o.kind]??"bolt"}</span>
      <div class="action-body">
        <span class="action-label">${o.label}</span>
        <span class="action-detail">${o.detail}</span>
        ${a==="pending"?d`<div class="action-buttons">
              <button class="allow" @click=${()=>i(o,!0)}>Allow</button>
              <button @click=${()=>i(o,!1)}>Not now</button>
            </div>`:a==="running"&&n!==void 0?Ps(n,"Making it","photo_camera"):d`<span class="action-status ${a==="failed"?"failed":""}">
              ${s??Ns[a]}
            </span>`}
      </div>
    </div>`})}</div>`:u}class Ds{constructor(t,i=()=>({}),o,a){this.onChange=t,this.context=i,this.onPicture=o,this.onResult=a,this.states=new Map,this.stateOf=s=>this.states.get(s.id)??{state:"pending"},this.decide=async(s,n)=>{var m;if(!n){this.set(s.id,"declined");return}const l=s.kind==="generate",c=l?Cs():void 0;this.set(s.id,"running",void 0,l?null:void 0);const h=c?As(c,p=>{var f;((f=this.states.get(s.id))==null?void 0:f.state)==="running"&&this.set(s.id,"running",void 0,p)},y.genProgress):()=>{};try{const p=await y.libbyAct(s,{...this.context(),jobId:c});(m=this.onResult)==null||m.call(this,p);let f=typeof p.message=="string"?p.message:Us[s.kind];s.kind==="shelf"&&typeof p.count=="number"&&(f=`${p.count} things on “${p.name??"Libby's pick"}” — it's in your collections.`);const b=p.image;b!=null&&b.id&&(this.onPicture?this.onPicture(b):f="Made it — it's with her photos in Chat."),this.set(s.id,"done",f)}catch(p){this.set(s.id,"failed",p.message)}finally{h()}}}set(t,i,o,a){this.states.set(t,{state:i,message:o,progress:a}),this.onChange()}}const Us={generate:"She sent it to you.",import:"Added to your library.",tag:"Tags added.",favorite:"Favorited.",rename:"Renamed.",shelf:"The shelf is in your collections."},Ns={pending:"",running:"Working on it…",done:"Done.",declined:"You said no.",failed:"That didn't work."};function Fs(e,t){return e!=null&&e.length?d`<div class="links">${e.map(i=>d`
    <button class="link-chip" title=${`Open ${i.title}`} @click=${()=>t(i.id)}>
      ${i.hasThumb?d`<img src=${y.thumbURL(i.id)} alt="" loading="lazy"/>`:d`<span class="link-icon"><span class="material-symbols-rounded" style="font-size:20px">${go[i.kind]??"folder"}</span></span>`}
      <span class="link-copy"><strong>${i.title}</strong><span>${i.kind}</span></span>
    </button>`)}</div>`:u}const zs=O`
  .attached { display:flex; flex-direction:column; gap:8px; margin-top:8px; max-width:320px; }
  .attached-picture, .attached-item {
    display:block; width:100%; padding:0; border:1px solid var(--md-sys-color-outline-variant, rgba(255,255,255,.14));
    border-radius:14px; overflow:hidden; background:var(--md-sys-color-surface-container-high, rgba(255,255,255,.05));
    color:inherit; font:inherit; text-align:left; cursor:pointer;
  }
  .attached-picture:hover, .attached-item:hover { border-color:var(--md-sys-color-primary, #f97316); }
  .attached-picture img { display:block; width:100%; max-height:320px; object-fit:cover; }
  .attached-picture figcaption {
    padding:7px 11px; font-size:12px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
  }
  .attached-item { display:flex; align-items:center; gap:11px; padding:8px; }
  .attached-item img, .attached-item .attached-icon {
    width:58px; height:58px; flex:0 0 auto; border-radius:9px; object-fit:cover;
    display:grid; place-items:center; background:rgba(255,255,255,.07);
  }
  .attached-copy { display:flex; flex-direction:column; min-width:0; gap:2px; }
  .attached-copy strong { font-weight:600; overflow:hidden; text-overflow:ellipsis; }
  .attached-copy span { opacity:.6; font-size:11px; }
`;function Bs(e,t,i="your library"){return e!=null&&e.length?d`<div class="attached">${e.map(o=>{const a=o.self?`Photo of ${i}: ${o.title}`:`From your library: ${o.title}`;if(o.kind==="image"||o.kind==="gif")return d`<figure class="attached-picture" role="button" tabindex="0"
        title=${`Open ${o.title}`} @click=${()=>t(o.id)}
        @keydown=${n=>{(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),t(o.id))}}>
        <img src=${y.streamURL(o.id)} alt=${a} loading="lazy"/>
        ${o.self?u:d`<figcaption>${o.title}</figcaption>`}
      </figure>`;const s=o.at&&o.at>0?o.at:void 0;return d`<button class="attached-item" title=${`Open ${o.title}`} @click=${()=>t(o.id,s)}>
      ${o.hasThumb?d`<img src=${y.thumbURL(o.id)} alt="" loading="lazy"/>`:d`<span class="attached-icon"><span class="material-symbols-rounded" style="font-size:24px">${go[o.kind]??"folder"}</span></span>`}
      <span class="attached-copy"><strong>${o.title}</strong><span>Open ${o.kind}${s?` at ${ft(s)}`:""}</span></span>
    </button>`})}</div>`:u}const yo="oppai.safe",Hs="oppai-safe",pi=new Set(["questionable","explicit","rating:questionable","rating:explicit","q","e"]);function Ys(e){if(!e)return!1;for(const t of e){const i=t.name.toLowerCase();if(t.category==="rating"?pi.has(i):pi.has(i)&&i.startsWith("rating:"))return!0}return!1}function Js(){try{return localStorage.getItem(yo)==="1"}catch{return!1}}function Gs(e){try{localStorage.setItem(yo,e?"1":"0")}catch{}window.dispatchEvent(new CustomEvent(Hs,{detail:{safe:e}})),window.dispatchEvent(new CustomEvent("oppai-libby-pref",{detail:{hidden:e}}))}function qs(e){return e.ctrlKey||e.metaKey||e.altKey?null:e.key==="`"?"toggle":e.key==="~"?"lock":null}const Ws=["image","gif","video","game","comic"],Nt=e=>Ws.includes(e),ot={kind:"",favorite:!1,minRating:0};function ui(e,t){return t.trim()!==""||e==="home"||e==="favorites"||Nt(e)}function De(e,t){const i=t.trim()!=="";return{kind:!(!i&&(e==="home"||Nt(e))),favorite:!(!i&&e==="favorites")}}function js(e,t,i,o,a){const s=De(e,t),n={sort:a},l=t.trim();return l?n.q=l:e==="favorites"?n.favorite=!0:Nt(e)&&(n.kind=e,i!=null&&i.length&&(n.tags=[...i])),s.kind&&o.kind&&(n.kind=o.kind),s.favorite&&o.favorite&&(n.favorite=!0),o.minRating>0&&(n.minRating=o.minRating),n}function at(e,t){let i=0;return t.kind&&e.kind&&i++,t.favorite&&e.favorite&&i++,e.minRating>0&&i++,i}const Ks={s:148,m:210,l:300},Vs={s:3,m:2,l:1},Xs={s:"Small",m:"Medium",l:"Large"},bo="oppai_density";function Zs(e){return e==="s"||e==="m"||e==="l"?e:"m"}function Qs(){try{return Zs(localStorage.getItem(bo))}catch{return"m"}}function en(e){try{localStorage.setItem(bo,e)}catch{}}function gt(e){return e==="chat"?"chat":e==="browse"?"browse":e==="imagegen"||e==="studio"?"create":e==="settings"?"":"library"}function st(e){return gt(e)==="library"}function tn(e){return e<1e4?e.toLocaleString("en"):e<1e6?`${(Math.floor(e/100)/10).toString()}k`:`${(Math.floor(e/1e5)/10).toString()}M`}const on=4,an={image:.8,gif:1,video:16/9,game:4/3,comic:2/3},vo=.3,wo=6;function mi(e,t=0){return Math.min(wo,Math.max(vo,Ft(e,t)))}function sn(e,t=0){const i=Ft(e,t);return i<vo||i>wo}function nn(e,t,i){return i>0&&Math.abs(i/Ft(e,t)-1)>.02}function Ft(e,t){if(t>0)return t;const i=e.width&&e.height?e.width/e.height:0;return i>0?i:an[e.kind]??1}function Me(e,t){return t<700?{s:104,m:156,l:250}[e]:{s:164,m:244,l:350}[e]}const fi=5;function rn(e,t,i,o,a,s){const n=e[t];if(n<.5||n>1.8)return null;let l=null,c=0;for(let h=1;h<=fi&&t+1+h<e.length;h++){c+=e[t+h];let m=0;for(let p=1;p<=fi&&t+h+p<e.length;p++){m+=e[t+h+p];const f=1/c+1/m,b=(a+(i-a)*f-a*(h-1)/c-a*(p-1)/m)/(1+n*f),x=b*n,T=i-a-x;if(T<=0||x>i*.68)continue;const C=(T-a*(h-1))/c,H=(T-a*(p-1))/m;if(Math.min(C,H)<o*.62||Math.max(C,H)>o*1.45)continue;const R=Math.abs(C-o)+Math.abs(H-o);l&&l.off<=R||(l={off:R,row:{start:t,end:t+1+h+p,height:b,full:!0,block:{side:s,heroWidth:x,besideWidth:T,split:t+1+h,topHeight:C,bottomHeight:H}}})}}return(l==null?void 0:l.row)??null}function ln(e,t,i,o=on,a=()=>!0){var m;const s=[];if(t<=0)return s;let n=0,l=0,c="left";const h=(p,f)=>(t-o*(f-1))/p;for(let p=0;p<e.length;p++){if(p===n&&!((m=s[s.length-1])!=null&&m.block)&&a(p)){const T=rn(e,p,t,i,o,c);if(T){s.push(T),c=c==="left"?"right":"left",n=T.end,p=n-1;continue}}const f=p-n+1,b=h(l+e[p],f);if(b>i){l+=e[p];continue}const x=f>1?h(l,f-1):1/0;x-i<i-b?(s.push({start:n,end:p,height:x,full:!0}),n=p,l=e[p],h(l,1)<=i&&(s.push({start:p,end:p+1,height:h(l,1),full:!0}),n=p+1,l=0)):(s.push({start:n,end:p+1,height:b,full:!0}),n=p+1,l=0)}return n<e.length&&s.push({start:n,end:e.length,height:i,full:!1}),s}const dn=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function cn(e,t="newest",i=12){var l;const o=t==="newest"?[...e]:[...e].reverse(),a=new Set(e.slice(0,i).map(c=>c.month)),s=[];let n=0;for(const{month:c,count:h}of o){const[m,p]=c.split("-");a.has(c)?s.push({label:dn[Number(p)-1]??c,key:c,offset:n}):((l=s[s.length-1])==null?void 0:l.key)!==m&&s.push({label:m,key:m,offset:n}),n+=h}return s}function gi(e,t){let i=null;for(const o of e){if(o.offset>t)break;i=o}return i}const hn=["home","image","gif","video","game","comic","favorites","collections","browse","chat","studio","settings"],pn=["itch","f95","updates"],un=["appearance","account","library","scraping","ai","imagegen","android","launchy","mcp","storage","privacy","diagnostics","about"];function mn(e){const t=(e.get("go")??"").trim().toLowerCase();if(!t)return null;if(t==="create-image")return{section:"imagegen",mode:"image"};if(t==="create-video")return{section:"imagegen",mode:"video"};if(t==="add")return{section:"home",upload:!0};if(!hn.includes(t))return null;const i={section:t};if(t==="game"){const o=e.get("face");pn.includes(o??"")&&(i.face=o)}if(t==="settings"){const o=e.get("tab");un.includes(o??"")&&(i.tab=o)}return i}const fn=["go","face","tab"],Ie=[];let gn=1;function fe(){window.dispatchEvent(new CustomEvent("oppai-downloads",{detail:Ie.map(e=>({...e}))}))}function yn(){return Ie.map(e=>({...e}))}function Qr(e,t){const i={id:gn++,label:e,progress:.02,state:"running"};return Ie.unshift(i),fe(),t(a=>{i.state==="running"&&(i.progress=Math.max(i.progress,Math.min(.98,a)),fe())}).then(()=>{i.progress=1,i.state="done",fe(),window.dispatchEvent(new CustomEvent("oppai-download-complete",{detail:{id:i.id}}))}).catch(a=>{i.state="error",i.error=a instanceof Error?a.message:"Download failed",fe()}),i.id}function bn(e){const t=Ie.findIndex(i=>i.id===e);t>=0&&(Ie.splice(t,1),fe())}const vn=["completed","failed","cancelled"];function K(e){return vn.includes(e)}function D(e){return!K(e)}function wn(e){return e.state==="queued"||e.state==="uploading"||e.state==="preparing"}function xn(e){return e.state==="paused"&&!e.needsFile}function kn(e){return e.state==="failed"}function $n(e){return D(e.state)}function Sn(e){return K(e.state)}function Tn(e){return`${e.name}:${e.size}:${e.lastModified??0}`}function In(e,t){const i=new Set(t),o=[];for(let a=0;a<e;a++)i.has(a)||o.push(a);return o}function Cn(e,t,i){const o=e*t;return{start:o,end:Math.min(o+t,i)}}function En(e,t){return t<=0?0:Math.ceil(e/t)}class On{constructor(t=8e3){this.samples=[],this.windowMs=t}sample(t,i){this.samples.push({at:i,bytes:t});const o=i-this.windowMs;for(;this.samples.length>2&&this.samples[0].at<o;)this.samples.shift()}rate(){if(this.samples.length<2)return 0;const t=this.samples[0],i=this.samples[this.samples.length-1],o=(i.at-t.at)/1e3;if(o<=0)return 0;const a=(i.bytes-t.bytes)/o;return a>0?a:0}eta(t){const i=this.rate();if(!(i<=0||t<=0))return t/i}reset(){this.samples=[]}}function Ue(e){if(!Number.isFinite(e)||e<0)return"—";if(e<1024)return`${Math.round(e)} B`;const t=["KB","MB","GB","TB"];let i=e/1024,o=0;for(;i>=1024&&o<t.length-1;)i/=1024,o++;return`${i<10?i.toFixed(1):Math.round(i)} ${t[o]}`}function An(e){return!Number.isFinite(e)||e<=0?"":`${Ue(e)}/s`}function Ln(e){if(e===void 0||!Number.isFinite(e)||e<=0)return"";if(e<60)return`${Math.ceil(e)}s left`;if(e<3600)return`${Math.ceil(e/60)} min left`;const t=e/3600;return`${t<10?t.toFixed(1):Math.round(t)} hr left`}function _n(e){if(e.needsFile)return"Waiting for the file";switch(e.state){case"queued":return"Queued";case"preparing":return"Preparing";case"uploading":return"Uploading";case"paused":return"Paused";case"processing":return"Processing on the server";case"completed":return"Completed";case"failed":return"Failed";case"cancelled":return"Cancelled"}}function Mn(e){return e.state==="completed"?1:e.size?Math.max(0,Math.min(1,e.sentBytes/e.size)):0}const Pn=["queued","preparing","uploading","paused","processing","completed","failed","cancelled"];function Rn(e){if(!Array.isArray(e))return[];const t=[];for(const i of e){if(!i||typeof i!="object")continue;const o=i;if(typeof o.id!="string"||!o.id||typeof o.name!="string"||typeof o.size!="number"||!Number.isFinite(o.size)||o.size<0)continue;const a=typeof o.state=="string"&&Pn.includes(o.state)?o.state:"paused",s=(n,l)=>typeof n=="number"&&Number.isFinite(n)&&n>=0?n:l;t.push({id:o.id,sessionId:typeof o.sessionId=="string"?o.sessionId:void 0,name:o.name,size:o.size,mime:typeof o.mime=="string"?o.mime:"",destination:typeof o.destination=="string"?o.destination:"Library",state:a,sentBytes:Math.min(s(o.sentBytes,0),o.size),retries:s(o.retries,0),error:typeof o.error=="string"?o.error:void 0,mediaId:typeof o.mediaId=="number"&&o.mediaId>0?o.mediaId:void 0,addedAt:s(o.addedAt,0),position:s(o.position,t.length)})}return t}function Dn(e,t){const i=new Map(t.map(s=>[s.id,s])),o=new Set,a=[];for(const s of e){const n=s.sessionId?i.get(s.sessionId):void 0;if(!n){K(s.state)?a.push(s):a.push({...s,state:"failed",error:"the server no longer has this upload"});continue}o.add(n.id),a.push(yi(s,n))}for(const s of t)o.has(s.id)||a.push(yi({id:`session:${s.id}`,sessionId:s.id,name:s.filename||"Unnamed upload",size:s.size,mime:"",destination:"Library",state:"paused",sentBytes:s.receivedBytes,retries:0,addedAt:0,position:a.length},s));return a}function yi(e,t){const i={...e,sessionId:t.id,size:t.size||e.size};switch(t.status){case"completed":return{...i,state:"completed",sentBytes:i.size,mediaId:t.mediaId,error:void 0};case"failed":return{...i,state:"failed",error:t.error||"the server could not finish this upload"};case"cancelled":return{...i,state:"cancelled"};default:return{...i,state:"paused",sentBytes:Math.max(t.receivedBytes,0)}}}function yt(e){return e.slice().sort((t,i)=>t.position-i.position).map((t,i)=>({...t,position:i}))}function Un(e,t,i){const o=yt(e).filter(c=>c.state==="queued"||c.state==="paused"),a=o.findIndex(c=>c.id===t),s=a+i;if(a<0||s<0||s>=o.length)return e;const n=o[a],l=o[s];return e.map(c=>c.id===n.id?{...c,position:l.position}:c.id===l.id?{...c,position:n.position}:c)}const bi="oppai_uploads",Nn=4*1024*1024,Fn=5,zn=e=>Math.min(3e4,500*2**e);class Bn{constructor(){this.entries=[],this.files=new Map,this.listeners=new Set,this.meters=new Map,this.aborters=new Map,this.running=!1,this.restored=!1}subscribe(t){return this.listeners.add(t),t(this.snapshot()),()=>this.listeners.delete(t)}snapshot(){return yt(this.entries).map(t=>({...t}))}activeCount(){return this.entries.filter(t=>D(t.state)).length}publish(){const t=this.snapshot();for(const i of this.listeners)i(t);this.persist(),typeof window<"u"&&window.dispatchEvent(new CustomEvent("oppai-uploads",{detail:t}))}persist(){try{const t=this.entries.map(i=>({id:i.id,sessionId:i.sessionId,name:i.name,size:i.size,mime:i.mime,destination:i.destination,state:i.state==="uploading"||i.state==="preparing"||i.state==="queued"?"paused":i.state,sentBytes:i.sentBytes,retries:i.retries,error:i.error,mediaId:i.mediaId,addedAt:i.addedAt,position:i.position}));localStorage.setItem(bi,JSON.stringify(t))}catch{}}async restore(){if(this.restored||!X())return;this.restored=!0;let t=[];try{t=Rn(JSON.parse(localStorage.getItem(bi)??"[]"))}catch{t=[]}let i=[];try{i=(await y.listUploadSessions()).items??[]}catch{this.entries=t.map(o=>this.hydrate(o,!0)),this.publish();return}this.entries=Dn(t,i).map(o=>this.hydrate(o,D(o.state))),this.publish()}hydrate(t,i){return{...t,bytesPerSecond:0,etaSeconds:void 0,needsFile:i&&!K(t.state)&&!this.files.has(t.id)}}add(t,i="Library"){let o=0,a=this.entries.length;for(const s of Array.from(t)){const n=Tn(s),l=this.entries.find(h=>h.id===n);if(l&&D(l.state)){l.needsFile&&(this.files.set(n,s),l.needsFile=!1,l.state="queued",l.error=void 0);continue}this.files.set(n,s);const c={id:n,name:s.name,size:s.size,mime:s.type||"",destination:i,state:"queued",sentBytes:0,bytesPerSecond:0,retries:0,addedAt:Date.now(),position:a++,sessionId:l==null?void 0:l.sessionId};this.entries=this.entries.filter(h=>h.id!==n).concat(c),o++}return o&&this.publish(),this.pump(),o}pause(t){var o,a;const i=this.find(t);!i||K(i.state)||(i.state="paused",i.bytesPerSecond=0,i.etaSeconds=void 0,(o=this.meters.get(t))==null||o.reset(),(a=this.aborters.get(t))==null||a.abort(),this.publish())}resume(t){const i=this.find(t);!i||i.state!=="paused"||i.needsFile||(i.state="queued",i.error=void 0,this.publish(),this.pump())}retry(t){const i=this.find(t);i&&(i.state="queued",i.error=void 0,i.retries=0,this.publish(),this.pump())}async cancel(t){var o;const i=this.find(t);if(i&&((o=this.aborters.get(t))==null||o.abort(),i.state="cancelled",i.bytesPerSecond=0,i.etaSeconds=void 0,this.files.delete(t),this.publish(),i.sessionId))try{await y.cancelUploadSession(i.sessionId)}catch{}}remove(t){const i=this.find(t);!i||D(i.state)||(this.entries=this.entries.filter(o=>o.id!==t),this.files.delete(t),this.meters.delete(t),i.sessionId&&y.cancelUploadSession(i.sessionId).catch(()=>{}),this.publish())}clearFinished(){const t=this.entries.filter(i=>K(i.state));this.entries=this.entries.filter(i=>D(i.state));for(const i of t)this.files.delete(i.id),this.meters.delete(i.id),i.sessionId&&y.cancelUploadSession(i.sessionId).catch(()=>{});this.publish()}move(t,i){this.entries=Un(this.entries,t,i),this.publish()}find(t){return this.entries.find(i=>i.id===t)}async pump(){if(!this.running){this.running=!0;try{for(;;){const t=yt(this.entries).find(o=>o.state==="queued"&&!o.needsFile);if(!t)return;const i=this.find(t.id);if(!i)return;await this.run(i)}}finally{this.running=!1}}}async run(t){const i=this.files.get(t.id);if(!i){t.state="paused",t.needsFile=!0,this.publish();return}const o=new AbortController;this.aborters.set(t.id,o);const a=new On;this.meters.set(t.id,a);try{t.state="preparing",t.error=void 0,this.publish();const s=await y.createUploadSession({filename:i.name,size:i.size,mime:i.type||void 0,fingerprint:t.id,chunkSize:Nn});t.sessionId=s.id,t.sentBytes=s.receivedBytes;const n=s.chunkSize,l=s.chunkCount||En(i.size,n);let c=In(l,s.received??[]);t.state="uploading",a.sample(t.sentBytes,Date.now()),this.publish();for(const m of c){if(pe(t))return;const{start:p,end:f}=Cn(m,n,i.size);if(await this.sendChunk(t,s.id,m,i.slice(p,f),o.signal),pe(t))return;t.sentBytes=Math.min(i.size,t.sentBytes+(f-p)),a.sample(t.sentBytes,Date.now()),t.bytesPerSecond=a.rate(),t.etaSeconds=a.eta(i.size-t.sentBytes),this.publish()}if(pe(t))return;t.state="processing",t.bytesPerSecond=0,t.etaSeconds=void 0,this.publish();const h=await y.completeUploadSession(s.id);t.state="completed",t.sentBytes=i.size,t.mediaId=h.id,this.files.delete(t.id),this.publish(),typeof window<"u"&&window.dispatchEvent(new CustomEvent("oppai-upload-complete",{detail:{id:h.id,name:i.name,deduped:h.deduped}}))}catch(s){if(pe(t))return;t.state="failed",t.bytesPerSecond=0,t.etaSeconds=void 0,t.error=Yn(s),this.publish()}finally{this.aborters.delete(t.id)}}async sendChunk(t,i,o,a,s){for(let n=0;;n++){if(pe(t))return;try{const l=new Headers({"Content-Type":"application/octet-stream"}),c=X();c&&l.set("Authorization",`Bearer ${c}`);const h=await fetch(`/api/uploads/${i}/chunk/${o}`,{method:"PUT",headers:l,body:a,signal:s});if(h.ok){n>0&&(t.retries+=1);return}const p=(await h.json().catch(()=>({}))).error||h.statusText||`HTTP ${h.status}`;throw h.status<500?new vi(p):new Error(p)}catch(l){if(s.aborted)return;if(l instanceof vi||n>=Fn)throw l}t.retries+=1,this.publish(),await Hn(zn(n),s)}}}function pe(e){return e.state==="paused"||e.state==="cancelled"}class vi extends Error{}function Hn(e,t){return new Promise(i=>{const o=setTimeout(i,e);t.addEventListener("abort",()=>{clearTimeout(o),i()},{once:!0})})}function Yn(e){return e instanceof Error?e.name==="AbortError"?"Upload stopped":e.message||"Upload failed":"Upload failed"}const M=new Bn;function zt(){var e;return((e=window.matchMedia)==null?void 0:e.call(window,"(prefers-reduced-motion: reduce)").matches)??!1}const Jn=260;function el(e,t="anim-exit"){return!e||zt()?Promise.resolve():new Promise(i=>{let o=!1;const a=()=>{o||(o=!0,e.removeEventListener("animationend",a),e.classList.remove(t),i())};e.addEventListener("animationend",a,{once:!0}),e.classList.add(t),setTimeout(a,Jn)})}const Gn=140;function wi(e){var t;!e||zt()||(t=e.animate)==null||t.call(e,[{opacity:.35},{opacity:1}],{duration:Gn,easing:"ease-out"})}function tl(e,t="anim-arrive"){!e||zt()||(e.classList.add(t),e.addEventListener("animationend",()=>e.classList.remove(t),{once:!0}))}var qn=Object.defineProperty,Wn=Object.getOwnPropertyDescriptor,Bt=(e,t,i,o)=>{for(var a=o>1?void 0:o?Wn(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&qn(t,i,a),a};function ue(e){window.dispatchEvent(new CustomEvent("oppai-menu",{detail:e}))}function jn(e){if(e.shiftKey)return!0;const t=window.getSelection();return t&&!t.isCollapsed?!0:e.composedPath().some(i=>{const o=i;if(!(o!=null&&o.tagName))return!1;const a=o.tagName.toLowerCase();return a==="input"||a==="textarea"||a==="a"||o.isContentEditable===!0})}const F={};let Ce=class extends P{constructor(){super(...arguments),this.request=null,this.placed={left:0,top:0},this.onRequest=e=>{const t=e.detail.items.reduce((i,o)=>(o.label?i.push(o):i.length&&i[i.length-1].label&&i.push(F),i),[]);for(;t.length&&!t[t.length-1].label;)t.pop();t.length&&(this.request={...e.detail,items:t},this.placed={left:e.detail.x,top:e.detail.y},this.setAttribute("open",""),this.position())},this.close=()=>{this.request&&(this.request=null,this.removeAttribute("open"))},this.onKey=e=>{var a;if(!this.request)return;if(e.key==="Escape"){e.stopPropagation(),this.close();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;const t=[...this.renderRoot.querySelectorAll("button:not(:disabled)")];if(!t.length)return;e.preventDefault();const i=t.indexOf((a=this.shadowRoot)==null?void 0:a.activeElement),o=e.key==="ArrowDown"?1:-1;t[(i+o+t.length)%t.length].focus()}}connectedCallback(){super.connectedCallback(),window.addEventListener("oppai-menu",this.onRequest),window.addEventListener("resize",this.close),window.addEventListener("blur",this.close),window.addEventListener("scroll",this.close,!0),window.addEventListener("keydown",this.onKey,!0)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("oppai-menu",this.onRequest),window.removeEventListener("resize",this.close),window.removeEventListener("blur",this.close),window.removeEventListener("scroll",this.close,!0),window.removeEventListener("keydown",this.onKey,!0)}async position(){var l;await this.updateComplete;const e=this.renderRoot.querySelector(".menu"),t=this.request;if(!e||!t)return;const{width:i,height:o}=e.getBoundingClientRect(),a=8,s=t.x+i+a>window.innerWidth?Math.max(a,t.x-i):t.x,n=t.y+o+a>window.innerHeight?Math.max(a,t.y-o):t.y;this.placed={left:s,top:n},await this.updateComplete,(l=this.renderRoot.querySelector("button:not(:disabled)"))==null||l.focus({preventScroll:!0})}pick(e){var t;this.close(),(t=e.run)==null||t.call(e)}render(){const e=this.request;return e?d`
      <div class="scrim" @pointerdown=${this.close} @contextmenu=${t=>{t.preventDefault(),this.close()}}></div>
      <div class="menu" role="menu" style=${`left:${this.placed.left}px; top:${this.placed.top}px;`}>
        ${e.title?d`<div class="cap">${e.title}</div>`:u}
        ${e.items.map(t=>t.label?d`<button role="menuitem" class=${t.danger?"danger":""} ?disabled=${t.disabled}
              @click=${()=>this.pick(t)}>
              ${t.icon?d`<span class="material-symbols-rounded">${t.icon}</span>`:u}
              <span class="label">${t.label}</span>
              ${t.hint?d`<span class="hint">${t.hint}</span>`:u}
            </button>`:d`<hr />`)}
      </div>
    `:u}};Ce.styles=[qe,O`
    :host { position: fixed; inset: 0; z-index: 400; display: none; }
    :host([open]) { display: block; }
    .scrim { position: absolute; inset: 0; }
    .menu {
      position: absolute; min-width: 224px; max-width: min(360px, calc(100vw - 16px)); padding: 6px;
      background: var(--md-sys-color-surface-container-high, #302A23);
      border-radius: 14px; box-shadow: var(--oppai-shadow-pop, 0 8px 26px rgba(0,0,0,.42));
      font: 500 15px/1.2 var(--oppai-font);
      color: var(--md-sys-color-on-surface);
      animation: menu-in .12s cubic-bezier(0.2, 0, 0, 1) both;
    }
    @keyframes menu-in { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
    .cap {
      padding: 6px 10px 5px; color: var(--md-sys-color-on-surface-variant);
      font-size: 13px; font-weight: 500;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    hr { height: 1px; margin: 4px 6px; border: 0; background: var(--md-sys-color-outline-variant); }
    button {
      display: flex; align-items: center; gap: 10px; width: 100%; padding: 9px 10px;
      border: 0; border-radius: 9px; background: transparent; color: inherit;
      font: inherit; text-align: left; cursor: pointer;
    }
    button .material-symbols-rounded { font-size: 20px; opacity: .85; }
    button .label { flex: 1 0 auto; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    button .hint { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--md-sys-color-on-surface-variant); font-size: 13px; font-weight: 400; }
    button:hover:not(:disabled), button:focus-visible:not(:disabled) {
      background: var(--md-sys-color-primary); color: var(--md-sys-color-on-primary); outline: 0;
    }
    button:hover:not(:disabled) .hint, button:focus-visible:not(:disabled) .hint { color: inherit; }
    button.danger { color: var(--md-sys-color-error); }
    button.danger:hover:not(:disabled), button.danger:focus-visible:not(:disabled) {
      background: var(--md-sys-color-error); color: var(--md-sys-color-on-error, #690005);
    }
    button:disabled { opacity: .45; cursor: default; }
    @media (prefers-reduced-motion: reduce) { .menu { animation: none; } }
  `];Bt([g()],Ce.prototype,"request",2);Bt([g()],Ce.prototype,"placed",2);Ce=Bt([Q("oppai-context-menu")],Ce);function Kn(e,t=""){const i=document.createElement("a");i.href=e,i.download=t,i.rel="noopener",i.click()}function Vn(e){return e.composedPath().some(t=>t instanceof HTMLElement&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))}const te={image:{label:"Photos",typeLabel:"PHOTO",icon:"photo_library",aspect:"4 / 5"},gif:{label:"GIFs",typeLabel:"GIF",icon:"animation",aspect:"1 / 1"},video:{label:"Videos",typeLabel:"VIDEO",icon:"movie",aspect:"16 / 9"},game:{label:"Games",typeLabel:"GAME",icon:"sports_esports",aspect:"3 / 4"},comic:{label:"Comics",typeLabel:"COMIC",icon:"auto_stories",aspect:"2 / 3"}},me=["image","gif","video","game","comic"],xi=["linear-gradient(135deg, oklch(30% 0.045 340), oklch(19% 0.03 330))","linear-gradient(135deg, oklch(31% 0.05 15), oklch(19% 0.035 5))","linear-gradient(135deg, oklch(31% 0.05 40), oklch(19% 0.035 30))","linear-gradient(135deg, oklch(29% 0.035 290), oklch(18% 0.025 280))","linear-gradient(135deg, oklch(29% 0.03 250), oklch(18% 0.02 245))"];function Xn(e){return xi[Math.abs(e.id)%xi.length]}function ki(e){return e.kind==="image"||e.kind==="gif"||!!e.hasThumb}function Zn(e){return e.kind==="game"&&!e.download&&!e.remote&&!e.launchy&&e.size>1<<20}function Qn(e){return e.kind==="game"?`/api/media/${e.id}/thumb?v=${e.updatedAt}`:`/api/media/${e.id}/thumb`}function er(e){const t=Math.max(0,Math.round(e)),i=Math.floor(t/60),o=t%60;return`${i}:${String(o).padStart(2,"0")}`}function ie(e){if(!e)return"";const t=["B","KB","MB","GB","TB"];let i=e,o=0;for(;i>=1024&&o<t.length-1;)i/=1024,o++;return`${i<10&&o>0?i.toFixed(1):Math.round(i)} ${t[o]}`}function $i(e){switch(e.kind){case"video":case"gif":return e.duration?er(e.duration):ie(e.size);case"image":return e.width&&e.height?`${e.width}×${e.height}`:ie(e.size);case"game":return Zn(e)?ie(e.size):"";case"comic":return e.pageCount?`${e.pageCount} pages`:ie(e.size);default:return ie(e.size)}}const xo="oppai_favorites";function Si(){try{const e=localStorage.getItem(xo);return e?new Set(JSON.parse(e).filter(t=>typeof t=="number")):new Set}catch{return new Set}}function tr(e){try{localStorage.setItem(xo,JSON.stringify([...e]))}catch{}}function ir(e){return!e||e.kind!=="image"&&e.kind!=="gif"?!1:(e.tags??[]).some(t=>t.name==="ai-generated"||t.name==="character:libby"||t.name==="libby")}const ko="oppai_comic_fit",$o="oppai_comic_pos";function il(){return localStorage.getItem(ko)==="width"?"width":"page"}function ol(e){try{localStorage.setItem(ko,e)}catch{}}const So="oppai_comic_layout";function al(){return localStorage.getItem(So)==="single"?"single":"scroll"}function sl(e){try{localStorage.setItem(So,e)}catch{}}function To(){try{const e=localStorage.getItem($o);return e?JSON.parse(e):{}}catch{return{}}}function nl(e){const t=To()[String(e)];return typeof t=="number"&&t>=1?t:1}function rl(e,t){try{const i=To();i[String(e)]=t,localStorage.setItem($o,JSON.stringify(i))}catch{}}const Io="oppai.recents.v1",Co=24;function Eo(){try{const e=localStorage.getItem(Io);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(i=>!!i&&typeof i=="object"&&typeof i.id=="number"&&Number.isFinite(i.id)&&typeof i.at=="number"&&Number.isFinite(i.at)).sort((i,o)=>o.at-i.at).slice(0,Co):[]}catch{return[]}}function Ti(e,t=Date.now()){const i=[{id:e,at:t},...Eo().filter(o=>o.id!==e)].slice(0,Co);try{localStorage.setItem(Io,JSON.stringify(i))}catch{}return i}function Ii(e,t){switch(e==null?void 0:e.why){case"taste":return t||!e.tag?"Close to what you like":`Because you like ${e.tag}`;case"new":return"New in your library";case"again":return"Worth another look";default:return"Not watched yet"}}function ll(e,t){return`launchy://link?server=${encodeURIComponent(e.replace(/\/+$/,""))}&code=${encodeURIComponent(t)}`}function or(e){return`launchy://game?oppai=${e}`}function dl(e,t){return!!(e!=null&&e.connected)&&(e.capabilities??[]).includes(t)}function cl(e,t){return e!=null&&e.connected?e.running.includes(t)||(e.sessions??[]).some(i=>i.gameId===t):!1}function hl(e){return e.status==="awaiting"||e.status==="importing"||e.status==="extracting"}const pl={awaiting:"Waiting for the browser",importing:"Filing away",extracting:"Extracting",done:"Ready",failed:"Failed",cancelled:"Cancelled"};function ul(e,t=Date.now()){if(!e)return"never";const i=Math.max(0,Math.round(t/1e3-e));return i<45?"just now":i<3600?`${Math.round(i/60)} min ago`:i<86400?`${Math.round(i/3600)} h ago`:`${Math.round(i/86400)} d ago`}async function ml(e,t,{interval:i=1e3,timeout:o=6e4,sleep:a=s=>new Promise(n=>setTimeout(n,s))}={}){const s=Date.now()+o;for(;;){const n=await e(t);if(n.status==="done"||n.status==="failed")return n;if(Date.now()>=s)return{...n,status:"failed",error:"Launchy did not answer — is it still running on the PC?"};await a(i)}}const Oo=24;function Ci(e){return/[a-z0-9]_[a-z0-9(]/i.test(e)?e.replaceAll("_"," "):e}function ar(e,t,i=Oo){const o=new Set(t),a=e.filter(s=>!o.has(s.name)).slice(0,Math.max(0,i-o.size));return[...t.map(s=>({name:s,on:!0})),...a.map(s=>({name:s.name,on:!1}))]}function sr(e,t){return e.includes(t)?e.filter(i=>i!==t):[...e,t]}function nr(e,t){return t||!e.length?"From what you keep coming back to":`Going by ${e.length>1?`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`:e[0]}`}function Ei(){return 1+Math.floor(Math.random()*2147483646)}const rr=d`
  <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
    <path fill="currentColor" fill-rule="evenodd" d="M248.79 202.75C241.99 205.36 234.02 203.88 227.23 207.25C232.74 212.7 238.24 218.16 243.75 223.61C248.93 222.7 253.79 221.68 259.12 222.23C275.19 223.91 288.52 236.22 290.8 252.31C291.65 258.33 289.87 263.49 288.92 269.25C297.53 277.58 306.14 285.91 314.75 294.24C319.55 292.66 324.48 288.29 328.56 285.31C336.24 279.7 355.63 264.75 359.75 256.85C357.42 251.81 349.38 245.47 345.25 241.51C328.91 225.87 308.81 213.57 287.1 207.2C282.65 205.9 277.87 204.6 273.25 204.06C269.99 203.67 266.48 203.74 263.35 202.75C262.3 196.37 262.26 174.4 265.23 168.95C269.38 161.35 278.78 155.81 286.08 151.79C306.44 140.57 330.55 132.62 353.75 129.98C365.91 128.59 377.94 126.6 390.25 126.49C394.03 126.45 400.93 124.83 402.71 129.51C404.19 133.39 403.02 139.61 403.03 143.75C403.03 154.75 403.03 165.75 403.03 176.75C403.03 214.25 403.04 251.75 403.03 289.25C403.02 301.08 403.01 312.92 403.03 324.75C403.03 328.47 404.42 335.11 400.86 337.6C397.08 340.23 386.89 338.61 382.25 338.71C368.12 339.01 354.2 339.66 340.28 342.14C320.39 345.69 301.88 353.2 284.49 363.27C279.59 366.11 274.99 369.77 270.57 373.32C268.37 375.08 266.24 377.65 263.75 378.89C262.27 376.96 263.21 364.83 263.21 361.75C263.19 350.33 263.17 338.92 263.22 327.5C263.24 322.34 262.32 316.27 263.4 311.25C270.81 309.75 278.22 308.25 285.63 306.75C280.34 301.52 275.04 296.29 269.75 291.06C262.81 291.98 256.4 293.34 249.34 291.8C234.72 288.62 223.66 276.85 221.21 262.15C220.06 255.3 222.47 250.1 222.86 243.75C214.49 235.57 206.12 227.39 197.75 219.21C193.28 220.61 189.03 224.28 185.15 226.89C174.55 233.99 159.34 246.13 152.28 256.75C156.09 263 163 268.47 168.44 273.31C184.26 287.39 202.26 299.16 222.48 305.75C227.85 307.5 233.67 309.06 239.28 309.87C242.46 310.34 245.84 310.14 248.9 311.2C248.9 333.72 248.9 356.23 248.9 378.75C245.9 377.81 243 374.3 240.42 372.33C235.16 368.34 229.73 364.6 224.1 361.17C208.2 351.49 189.88 345.69 171.67 342.17C157.08 339.34 142.11 338.31 127.25 338.59C123.4 338.66 112.88 340.21 110.35 336.93C107.8 333.61 109.13 327.21 109.14 323.25C109.14 311.25 109.08 299.25 109.15 287.25C109.37 250.25 109.2 213.25 109.13 176.25C109.12 165.25 109.13 154.25 109.14 143.25C109.14 139.38 107.93 133.23 109.39 129.64C111.39 124.72 119.14 126.37 123.25 126.52C136.57 127.02 149.78 128.38 162.89 130.8C185.38 134.94 208.77 140.63 228.38 152.84C235.06 157 244.67 162.69 247.79 170.4C250.03 175.95 249.28 196.1 248.79 202.75ZM188.81 185.14C184.53 186.2 182.77 191.54 185.2 195.06C189.11 200.72 199.68 209.47 204.98 214.76C232.26 241.93 258.92 269.89 286.82 296.41C294.76 303.96 302.04 312.25 310.15 319.61C313.46 322.62 317.86 324.65 321.55 320.79C324.49 317.71 323.32 313.84 320.62 311.15C312.86 303.42 305 295.73 297.11 288.13C270.03 262.08 244.18 234.72 217.27 208.48C211.03 202.4 204.89 196.18 198.75 189.99C195.96 187.17 193.23 184.03 188.81 185.14ZM242.89 388.25C239.88 388.8 235 386.29 231.95 385.3C225.25 383.12 218.1 381.48 211.18 380.16C197.78 377.61 184.34 376.21 170.75 375.12C161.31 374.36 151.99 374.57 142.83 371.84C135.32 369.6 128.91 364.79 123.97 358.79C122.75 357.31 120.22 354.68 120.33 352.75C122.81 351.37 126.43 351.59 129.25 351.33C137.9 350.53 147.1 350.61 155.75 351.4C185.38 354.1 223.44 363.47 242.89 388.25ZM391.12 352.75C389.88 360.29 376.46 368.65 369.91 371.21C360.47 374.91 350.23 374.47 340.25 375.14C326.51 376.08 312.83 377.42 299.33 380.16C292.82 381.48 286.26 383.32 279.93 385.23C276.86 386.16 272.08 388.87 269.1 388.25C289.12 363.15 326.86 353.51 357.25 351.31C365.54 350.71 373.97 350.77 382.25 351.38C384.87 351.58 388.99 351.28 391.12 352.75Z" />
  </svg>
`;var lr=Object.defineProperty,dr=Object.getOwnPropertyDescriptor,je=(e,t,i,o)=>{for(var a=o>1?void 0:o?dr(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&lr(t,i,a),a};const bt="dock-go";function Ao(e,t){e.dispatchEvent(new CustomEvent(bt,{detail:{to:t},bubbles:!0,composed:!0}))}function Oi(e){return d`<button class="home-mark" title=${ze()?"Home":"OppaiLib"} aria-label="Home"
    @click=${()=>Ao(e,"home")}>${rr}</button>`}const cr=O`
  .dock {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px;
    border-radius: 20px;
    background: var(--oppai-dock);
    color: var(--oppai-dock-ink);
    box-shadow: 0 16px 44px rgba(20, 8, 5, 0.42);
  }
  .dock-field {
    flex: 1;
    min-width: 0;
    height: 52px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0 14px;
    border-radius: 14px;
    background: var(--oppai-field);
    color: var(--oppai-field-ink);
  }
  .dock-field > .material-symbols-rounded { font-size: 21px; flex-shrink: 0; }
  .dock-field input {
    flex: 1;
    width: 100%;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 16px;
    font-weight: 500;
  }
  /* The dock draws its own way to clear the box; the browser's would be a second cross. */
  .dock-field input::-webkit-search-cancel-button { display: none; }
  .dock-field input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
  .dock-field:focus-within { box-shadow: 0 0 0 2px var(--oppai-dock), 0 0 0 4px var(--oppai-dock-ink); }
  .dock-btn, .dock-chip, .dock-go {
    border: 0;
    border-radius: 14px;
    font: inherit;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    transition: background 0.15s ease, transform 0.15s var(--oppai-ease-standard);
  }
  .dock-btn { width: 52px; height: 52px; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); }
  .dock-btn .material-symbols-rounded { font-size: 24px; }
  .dock-chip { height: 44px; padding: 0 13px; background: var(--oppai-dock-hover); color: var(--oppai-dock-ink); white-space: nowrap; }
  .dock-chip .material-symbols-rounded { font-size: 19px; }
  .dock-btn:hover, .dock-chip:hover { background: color-mix(in srgb, var(--oppai-dock) 78%, var(--oppai-dock-ink)); }
  .dock-btn.on, .dock-chip.on, .dock-btn[aria-pressed="true"], .dock-chip[aria-pressed="true"] {
    background: var(--oppai-dock-on);
    color: var(--oppai-dock-on-ink);
  }
  /* The bar's own two colours turned over. Not --oppai-go, which is for a button on the
     paper: in the light theme that is the colour of the bar itself. */
  .dock-go { height: 52px; padding: 0 20px; background: var(--oppai-dock-ink); color: var(--oppai-dock); }
  .dock-go:hover { filter: brightness(1.1); }
  .dock-btn:active, .dock-chip:active, .dock-go:active { transform: scale(0.96); }
  .dock-btn:disabled, .dock-chip:disabled, .dock-go:disabled { opacity: 0.5; cursor: default; transform: none; filter: none; }
  .dock :is(button, a, select):focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }
  .home-mark {
    width: 44px;
    height: 44px;
    padding: 3px;
    border: 0;
    border-radius: 12px;
    background: none;
    color: var(--oppai-primary);
    cursor: pointer;
    flex-shrink: 0;
  }
  /* The mark fills a bit over half of its own square, which is right for an app icon and
     leaves it a speck beside words this size. */
  .home-mark svg { display: block; width: 100%; height: 100%; transform: scale(1.6); }
  .home-mark:hover { color: var(--oppai-primary-bright); }
  .home-mark:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
  /* Large words across the top: where you are, and what else is beside it. */
  .words {
    display: flex;
    align-items: baseline;
    gap: 2px clamp(12px, 1.4vw, 20px);
    min-width: 0;
  }
  .word {
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: none;
    color: var(--oppai-word-off);
    font: inherit;
    font-size: clamp(21px, 1.85vw, 28px);
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 44px;
    white-space: nowrap;
    cursor: pointer;
    transition: color 0.15s ease;
  }
  .word:hover, .word.on { color: var(--oppai-text); }
  .word:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
  .word sup {
    margin-left: 4px;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0;
    line-height: 1;
    vertical-align: 0.75em;
    color: var(--oppai-text-muted);
    font-variant-numeric: tabular-nums;
  }
  /* On a phone the bar is two rows: what the screen is for, and under it the way around. */
  @media (max-width: 700px) {
    .dock { flex-wrap: wrap; border-radius: 20px; }
    .dock > oppai-dock-nav { order: 9; flex: 1 0 100%; }
    .words { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
    .words::-webkit-scrollbar { display: none; }
    .word { font-size: 24px; flex-shrink: 0; }
  }
`;let le=class extends P{constructor(){super(...arguments),this.active="",this.compact=!1,this.face=!re(),this.onPref=()=>this.face=!re()}connectedCallback(){super.connectedCallback(),window.addEventListener("oppai-libby-pref",this.onPref),this.onPref()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("oppai-libby-pref",this.onPref)}render(){const e=(t,i,o,a="")=>{const s=this.active===t;return d`<button class="${a} ${s?"on":""}" title=${i} aria-label=${i}
        aria-current=${s?"page":u} @click=${()=>Ao(this,t)}>
        ${t==="chat"&&this.face?d`<img src=${Vi} alt="" />`:d`<span aria-hidden="true" class="material-symbols-rounded ${s?"fill-icon":""}">${o}</span>`}
        <span class="label">${i}</span>
      </button>`};return d`<nav aria-label="Main">
      ${e("library","Library","grid_view")}
      ${e("browse","Browse","explore")}
      ${e("create","Create","auto_awesome")}
      ${e("chat",this.face?"Libby":"Chat","forum",this.face?"faced":"")}
      ${e("more","More","more_horiz","phone")}
    </nav>`}};le.styles=[qe,O`
      :host { display: block; flex-shrink: 0; }
      nav { display: flex; align-items: center; gap: 2px; }
      button {
        height: 52px;
        min-width: 52px;
        padding: 0 16px;
        border: 0;
        border-radius: 14px;
        background: none;
        color: var(--oppai-dock-ink);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        font: inherit;
        font-size: 16px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      button:hover { background: var(--oppai-dock-hover); }
      button.on { background: var(--oppai-dock-on); color: var(--oppai-dock-on-ink); }
      button:focus-visible { outline: 3px solid var(--oppai-dock-ink); outline-offset: 2px; }
      button:active { transform: scale(0.97); }
      .material-symbols-rounded { font-size: 22px; }
      img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        object-fit: cover;
        object-position: top;
        background: color-mix(in srgb, var(--oppai-dock) 82%, var(--oppai-dock-ink));
      }
      .faced { padding: 0 14px 0 8px; }
      .phone { display: none; }
      :host([compact]) nav { gap: 0; }
      :host([compact]) button { height: 44px; min-width: 44px; padding: 0 8px; }
      :host([compact]) .label { display: none; }
      :host([compact]) img { width: 30px; height: 30px; }
      @media (max-width: 1000px) {
        button, .faced { padding: 0 8px; }
        .label { display: none; }
      }
      @media (max-width: 700px) {
        nav { justify-content: space-between; }
        /* Named on a phone as well, under the icon: five bare pictures are a guess, and
           the width that keeps the words off a tablet's bar is not wanted here. */
        button, :host([compact]) button { flex: 1; min-width: 0; height: 54px; padding: 0; flex-direction: column; gap: 2px; }
        .phone { display: inline-flex; }
        .label, :host([compact]) .label { display: block; font-size: 13px; line-height: 16px; font-weight: 500; }
        button.on .label { font-weight: 700; }
        .material-symbols-rounded { font-size: 24px; }
        img, :host([compact]) img { width: 26px; height: 26px; }
      }
      @media (prefers-reduced-motion: reduce) { button { transition: none; } }
    `];je([I()],le.prototype,"active",2);je([I({type:Boolean,reflect:!0})],le.prototype,"compact",2);je([g()],le.prototype,"face",2);le=je([Q("oppai-dock-nav")],le);var hr=Object.defineProperty,pr=Object.getOwnPropertyDescriptor,S=(e,t,i,o)=>{for(var a=o>1?void 0:o?pr(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&hr(t,i,a),a};const ur=()=>typeof crypto.randomUUID=="function"?crypto.randomUUID().replaceAll("-",""):[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,"0")).join(""),Ai=16,Li="oppai_libby_drawer",_i=[{id:"sweet",label:"sweet"},{id:"playful",label:"playful"},{id:"bold",label:"bold"},{id:"horny",label:"horny"}];let k=class extends P{constructor(){super(...arguments),this.items=[],this.focused=null,this.playback=null,this.externalItems=[],this.externalFocused=null,this.where="their library",this.suppressed=!1,this.studio=!1,this.player=!1,this.covered=!1,this.open=localStorage.getItem(Li)==="1",this.characters=[],this.profile=null,this.characterID="libby",this.status=null,this.remarks=[],this.draft="",this.busy=!1,this.notice="",this.noticeError=!1,this.mode="playful",this.emotion="happy",this.intensity=Z(),this.loaded=!1,this.progress=Z(),this.remarkedOn=null,this.approvals=new Ds(()=>this.requestUpdate()),this.onPref=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),window.addEventListener("oppai-libby-pref",this.onPref)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("oppai-libby-pref",this.onPref)}updated(e){if(!e.has("focused")&&!e.has("externalFocused"))return;const t=this.externalFocused??this.focused;if(!this.open||this.suppressed||re()||!t)return;const i=`${this.externalFocused?"external":"library"}:${t.id}`;if(i===this.remarkedOn)return;this.remarkedOn=i;const o=this.externalFocused?"(I have just opened the focused item from Browse. Say what you think of it.)":`(I have just opened "${t.title}". Say what you think of it.)`;this.ask("",o)}async load(){var e;if(!this.loaded){this.loaded=!0;try{const t=await y.chatWorkspace();this.profile=t.profile??null,this.characters=(t.characters??[]).filter(o=>(o==null?void 0:o.id)==="libby"),this.characters.some(o=>o.id===this.characterID)||(this.characterID=((e=this.characters[0])==null?void 0:e.id)??"libby");const i=this.character;i!=null&&i.defaultMode&&_i.some(o=>o.id===i.defaultMode)&&(this.mode=i.defaultMode)}catch(t){this.say(t.message||"Couldn't load your characters.",!0)}try{this.status=await y.chatStatus()}catch{}this.remarks.length||this.push({role:"assistant",content:si({},{intensity:this.intensity}).message})}}get character(){return this.characters.find(e=>e.id===this.characterID)}toggle(){this.open=!this.open;try{localStorage.setItem(Li,this.open?"1":"0")}catch{}this.open&&this.load()}say(e,t=!1){this.notice=e,this.noticeError=t,t||window.setTimeout(()=>{this.notice===e&&(this.notice="")},4e3)}push(e){const t=e.role==="assistant"?{emotion:e.emotion??this.emotion,intensity:e.intensity??this.intensity}:{};this.remarks=[...this.remarks,{...e,...t,id:ur(),at:Date.now()}].slice(-60),this.scrollLog()}async scrollLog(){await this.updateComplete;const e=this.renderRoot.querySelector(".log");e&&(e.scrollTop=e.scrollHeight)}viewing(){var o,a,s;const e=this.items.slice(0,Ai).map(n=>n.id),t=this.externalItems.filter(n=>{var l;return n.id!==((l=this.externalFocused)==null?void 0:l.id)}).slice(0,Ai).map(Mi),i=((o=this.focused)==null?void 0:o.kind)==="video"?(a=this.playback)==null?void 0:a.call(this):null;return{focusId:(s=this.focused)==null?void 0:s.id,ids:e,external:t,focusExternal:this.externalFocused?Mi(this.externalFocused):void 0,section:this.where,position:(i==null?void 0:i.position)||void 0,duration:(i==null?void 0:i.duration)||void 0,paused:(i==null?void 0:i.paused)||void 0}}async ask(e,t){var a,s,n,l,c;const i=this.character;if(!i||this.busy)return;this.busy=!0;const o=Ot(this.progress,co(e||t||"",this.mode));try{if(!((a=this.status)!=null&&a.enabled)&&((s=this.status)!=null&&s.configured||(n=this.status)!=null&&n.modelBackend))try{this.status=await y.chatStatus()}catch{}if(!((l=this.status)!=null&&l.enabled)){const p=this.externalFocused??this.focused,f=p?this.externalFocused?this.externalFocused.tags??[]:(((c=this.focused)==null?void 0:c.tags)??[]).map(x=>x.name):[],b=e?is(e,this.mode,this.emotion,o.intensity,!1):si({kind:p==null?void 0:p.kind,tags:f},{intensity:o.intensity});this.applyMood(b.emotion,o.progress,b.intensity),this.push({role:"assistant",content:b.message});return}const h=this.remarks.map(({role:p,content:f})=>({role:p,content:f}));let m="";await y.libbyTurn({conversationId:"",ephemeral:!0,characterId:i.id,mode:this.mode,emotion:this.emotion,intensity:this.intensity,history:h,cue:t||void 0,viewing:this.viewing(),outfit:i.id==="libby"&&Ki()||void 0},p=>{const f=p.data??{};if(p.event==="message"){const b=f.message;if(!b||b.role!=="assistant"||b.thought)return;this.push({role:"assistant",content:xa(b.content)?"":b.content,links:b.links,attachments:b.attachments,actions:b.actions,images:wa(b)})}else if(p.event==="state"){const b=_(Number(f.intensity)||this.intensity);this.applyMood(We(String(f.emotion??this.emotion)),b,b)}else p.event==="error"&&(m=String(f.message??"She didn't answer."))}),m&&this.say(m,!0)}catch(h){this.say(h.message||"She didn't answer.",!0)}finally{this.busy=!1}}applyMood(e,t,i){this.emotion=e,this.progress=t,this.intensity=Na(i)}send(){const e=this.draft.trim();!e||this.busy||(this.draft="",this.push({role:"user",content:e}),this.ask(e))}onKey(e){e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),this.send())}render(){return re()||this.suppressed?u:this.open?this.renderPanel():this.renderHandle()}renderHandle(){var t;const e=((t=this.character)==null?void 0:t.name)??"Libby";return d`<button class="handle" title=${`Browse with ${e}`} aria-label=${`Open ${e}'s drawer`}
      @click=${()=>this.toggle()}>
      <span aria-hidden="true" class="material-symbols-rounded">interests</span>
    </button>`}renderPanel(){const e=this.character,t=(e==null?void 0:e.name)??"Libby",i=this.externalFocused??this.focused,o=this.externalItems.length||this.items.length;return d`<aside class="panel" aria-label=${`Browsing with ${t}`}>
      <div class="head">
        ${this.characters.length>1?d`<select aria-label="Who you are browsing with" .value=${this.characterID}
              @change=${a=>{this.characterID=a.target.value}}>
              ${this.characters.map(a=>d`<option value=${a.id}>${a.name}</option>`)}
            </select>`:d`<span class="who">${t}</span>`}
        <select aria-label="Mood" .value=${this.mode}
          @change=${a=>this.mode=a.target.value}>
          ${_i.map(a=>d`<option value=${a.id}>${a.label}</option>`)}
        </select>
        <button title="Close" aria-label="Close the drawer" @click=${()=>this.toggle()}>
          <span class="material-symbols-rounded" style="font-size:18px; display:block;">right_panel_close</span>
        </button>
      </div>
      <div class="watching">
        ${i?`Looking at “${i.title}”`:`Watching ${this.where}${o?` · ${o} items`:""}`}
      </div>
      <div class="log">
        ${this.remarks.map(a=>this.renderRemark(a,e))}
        ${this.busy?d`<div class="thinking">${t} is looking…</div>`:u}
      </div>
      ${this.notice?d`<div class="notice ${this.noticeError?"error":""}" role=${this.noticeError?"alert":"status"}>${this.notice}</div>`:u}
      <div class="actions">
        <button ?disabled=${this.busy||!i} @click=${()=>{const a=i;a&&this.ask("",this.externalFocused?"(Tell me what you think of the focused Browse item — be specific about it.)":`(Tell me what you think of "${a.title}" — be specific about it.)`)}}>What do you think?</button>
        <button ?disabled=${this.busy||!o} @click=${()=>{this.push({role:"user",content:"Pick something for me."}),this.ask("Pick something for me.")}}>Pick one for me</button>
      </div>
      <div class="say">
        <textarea rows="1" aria-label=${`Say something to ${t}`} placeholder=${`Say something to ${t}…`}
          .value=${this.draft} @input=${a=>this.draft=a.target.value}
          @keydown=${a=>this.onKey(a)}></textarea>
        <button class="icon-btn" title="Send" aria-label="Send" ?disabled=${!this.draft.trim()||this.busy}
          @click=${()=>this.send()}>
          <span class="material-symbols-rounded">send</span>
        </button>
      </div>
    </aside>`}renderRemark(e,t){var s,n;const i=e.role==="user",o=i?((s=this.profile)==null?void 0:s.displayName)||"You":(t==null?void 0:t.name)||"Libby",a=new Date(e.at).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});return d`<article class="remark ${i?"from-user":""}">
      ${this.renderRemarkAvatar(e,t,o)}
      <div class="remark-body">
        <div class="remark-meta"><span class="remark-author">${o}</span><span class="remark-time">${a}</span></div>
        ${e.content?d`<span class="said">${e.content}</span>`:u}
        ${(n=e.images)==null?void 0:n.map(l=>d`<img class="remark-picture" src=${y.chatImageURL(l)} alt=${`Picture from ${o}`} loading="lazy"/>`)}
        ${Bs(e.attachments,l=>hi(this,l),o)}
        ${Fs(e.links,l=>hi(this,l))}
        ${Rs(e.actions,this.approvals.stateOf,this.approvals.decide)}
      </div>
    </article>`}renderRemarkAvatar(e,t,i){var o;if(e.role==="user")return(o=this.profile)!=null&&o.avatarImageId?d`<span class="remark-avatar"><img src=${y.chatImageURL(this.profile.avatarImageId)} alt="" /></span>`:d`<span class="remark-avatar">${i.slice(0,2).toUpperCase()}</span>`;if((t==null?void 0:t.id)==="libby"||!t){const a=t!=null&&t.avatarImageId?y.chatImageURL(t.avatarImageId):Vi;return d`<span class="remark-avatar"><img src=${a} alt="Libby"/></span>`}return t.avatarImageId?d`<span class="remark-avatar"><img src=${y.chatImageURL(t.avatarImageId)} alt="" /></span>`:d`<span class="remark-avatar">${i.slice(0,2).toUpperCase()}</span>`}};k.styles=[qe,It,Ls,zs,Ms,eo,O`
    :host { position: fixed; inset: 0 0 0 auto; z-index: 60; pointer-events: none; display: block; }

    /* The handle, the drawer's only permanent footprint: a square button in the corner,
       level with the dock where there is room beside the widest one (the studios'), and
       just above it where there is not. It was a tab halfway up the right edge, which is
       where the wall's months and the studio's panels are now. */
    .handle {
      position: absolute;
      right: 18px;
      bottom: calc(26px + env(safe-area-inset-bottom));
      pointer-events: auto;
      display: grid;
      place-items: center;
      width: 52px;
      height: 52px;
      padding: 0;
      border: 0;
      border-radius: 14px;
      background: var(--oppai-primary-container, #713c2d);
      color: var(--md-sys-color-on-primary-container, #f8ecdf);
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(20, 8, 5, 0.42);
    }
    .handle:hover { filter: brightness(1.12); }
    .handle:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
    .handle .material-symbols-rounded { font-size: 24px; }
    @media (max-width: 1340px) {
      .handle { right: 12px; bottom: calc(var(--oppai-dock-clear, 112px) + env(safe-area-inset-bottom)); }
      /* The studios' dock is two rows tall, and as tall again on a phone. There the
         header has the room: four short words, and the handle at the end of them. */
      :host([studio]) .handle, :host([player]) .handle { bottom: calc(176px + env(safe-area-inset-bottom)); }
    }
    @media (max-width: 900px) {
      :host([studio]) .handle { top: calc(8px + env(safe-area-inset-top)); bottom: auto; width: 44px; height: 44px; box-shadow: none; }
    }

    :host([covered]) .handle { display: none; }

    .panel {
      position: absolute;
      right: 0; top: 0; bottom: 0;
      width: min(420px, 100vw);
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 0;
      box-sizing: border-box;
      background: var(--oppai-surface, #17120e);
      border-left: 1px solid var(--oppai-surface-2, rgba(255,255,255,.08));
      box-shadow: -8px 0 28px rgba(0, 0, 0, .45);
    }
    @media (prefers-reduced-motion: no-preference) {
      .panel { animation: drawer-in .18s ease-out; }
    }
    @keyframes drawer-in { from { transform: translateX(16px); opacity: 0; } }

    /* A name, a flat avatar-led log, and a composer fixed at the foot. */
    .head {
      min-height: 68px; flex: 0 0 auto; display: flex; align-items: center; gap: 8px;
      padding: max(0px, env(safe-area-inset-top)) 12px 0 16px;
    }
    .head .who { font-size: 20px; font-weight: 600; letter-spacing: -.015em; flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .head select, .head button {
      background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit; border: 0;
      border-radius: 10px; min-height: 40px; padding: 6px 10px; font: inherit; font-size: 14px; cursor: pointer;
    }
    .watching {
      flex: 0 0 auto; padding: 0 16px 8px; font-size: 14px; color: var(--oppai-text-muted);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .log { flex: 1; min-height: 0; overflow: auto; padding: 10px 0 18px; }
    .remark {
      display: grid; grid-template-columns: 50px minmax(0,1fr); align-items: start;
      padding: 7px 16px 7px 12px; font-size: 15px; line-height: 1.42;
    }
    .remark:hover { background: color-mix(in srgb, currentColor 4%, transparent); }
    .remark-avatar {
      width: 40px; height: 40px; border-radius: 50%; overflow: hidden; display: grid;
      place-items: center; background: var(--oppai-surface-2, rgba(255,255,255,.07));
      font-size: 12px; font-weight: 750; color: var(--oppai-primary-bright, #ffb877);
    }
    .remark-avatar img { width: 100%; height: 100%; display: block; object-fit: cover; object-position: top center; }
    .remark-body { min-width: 0; }
    .remark-meta { display: flex; align-items: baseline; gap: 7px; min-width: 0; margin-bottom: 1px; }
    .remark-author { font-weight: 600; color: var(--oppai-primary-bright, #ffb877); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .remark.from-user .remark-author { color: inherit; }
    .remark-time { color: var(--oppai-text-muted); font-size: 13px; white-space: nowrap; }
    .remark .said { display: block; white-space: pre-wrap; overflow-wrap: anywhere; }
    .remark-picture { display: block; max-width: 100%; max-height: 280px; border-radius: 10px; margin-top: 6px; object-fit: contain; }
    .thinking { margin: 5px 14px 5px 58px; opacity: .6; font-size: 13px; font-style: italic; }
    .notice { margin: 4px 16px; font-size: 13px; opacity: .8; }
    .notice.error { color: var(--oppai-danger, #ff6b6b); opacity: 1; }

    .actions { display: flex; gap: 7px; flex-wrap: wrap; padding: 7px 12px 0; }
    .actions button { flex: 1; min-width: 110px; min-height: 40px; border: 0;
      background: var(--oppai-surface-2, rgba(255,255,255,.08)); color: inherit; border-radius: 10px; padding: 8px 10px; font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
    .actions button:hover:not(:disabled) { background: var(--oppai-primary); color: var(--oppai-on-primary); }
    .actions button:disabled { opacity: .4; cursor: default; }

    .say {
      display: flex; gap: 8px; align-items: flex-end; padding: 8px 12px max(10px, env(safe-area-inset-bottom));
      background: var(--oppai-surface, #17120e);
    }
    .say textarea { flex: 1; resize: none; background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit;
      border: 0; border-radius: 12px; padding: 11px 13px; font: inherit; font-size: 15px; max-height: 110px; }
    .icon-btn { border: 0; background: var(--oppai-surface-2, rgba(255,255,255,.06)); color: inherit; border-radius: 12px;
      padding: 9px; cursor: pointer; display: grid; place-items: center; }
    .icon-btn:hover { background: var(--oppai-primary-container, #3b2411); color: var(--oppai-primary-bright, #ffb877); }
    .icon-btn:disabled { opacity: .4; cursor: default; }
    @media (max-width: 600px) {
      .panel { width: 100vw; }
      :host(:not([studio])) .handle { width: 46px; height: 46px; bottom: calc(150px + env(safe-area-inset-bottom)); }
      :host([player]) .handle { bottom: calc(230px + env(safe-area-inset-bottom)); }
    }
  `];S([I({attribute:!1})],k.prototype,"items",2);S([I({attribute:!1})],k.prototype,"focused",2);S([I({attribute:!1})],k.prototype,"playback",2);S([I({attribute:!1})],k.prototype,"externalItems",2);S([I({attribute:!1})],k.prototype,"externalFocused",2);S([I()],k.prototype,"where",2);S([I({type:Boolean})],k.prototype,"suppressed",2);S([I({type:Boolean,reflect:!0})],k.prototype,"studio",2);S([I({type:Boolean,reflect:!0})],k.prototype,"player",2);S([I({type:Boolean,reflect:!0})],k.prototype,"covered",2);S([g()],k.prototype,"open",2);S([g()],k.prototype,"characters",2);S([g()],k.prototype,"profile",2);S([g()],k.prototype,"characterID",2);S([g()],k.prototype,"status",2);S([g()],k.prototype,"remarks",2);S([g()],k.prototype,"draft",2);S([g()],k.prototype,"busy",2);S([g()],k.prototype,"notice",2);S([g()],k.prototype,"noticeError",2);S([g()],k.prototype,"mode",2);S([g()],k.prototype,"emotion",2);S([g()],k.prototype,"intensity",2);k=S([Q("oppai-libby-drawer")],k);function Mi(e){return{title:e.title,kind:e.kind,tags:e.tags}}function mr(e){var i;if(e==="home"||e==="search")return"their whole library";if(e==="favorites")return"their favorites";if(e==="browse")return"an outside site they are browsing";if(e==="imagegen")return"the image studio, making pictures";if(e==="studio")return"the sprite studio, dressing me up";if(e==="settings")return"the settings screen";const t=(i=te[e])==null?void 0:i.label;return t?`their ${t.toLowerCase()}`:"their library"}var fr=Object.defineProperty,gr=Object.getOwnPropertyDescriptor,w=(e,t,i,o)=>{for(var a=o>1?void 0:o?gr(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&fr(t,i,a),a};const Lo={settings:()=>z(()=>import("./settings-CH-ynQ8F.js").then(e=>e.c),__vite__mapDeps([0,1,2,3]),import.meta.url),browse:()=>z(()=>import("./browse-BnVA-TXg.js"),__vite__mapDeps([4,5]),import.meta.url),imagegen:()=>z(()=>import("./imagegen-CzTBFxu0.js"),__vite__mapDeps([6,2,5,7]),import.meta.url),chat:()=>z(()=>import("./chat-BqmCm9ov.js"),__vite__mapDeps([8,5,0,1,2,3,7]),import.meta.url),viewer:()=>z(()=>import("./viewer-DhBFCJz2.js"),[],import.meta.url),scrape:()=>z(()=>import("./scrape-dialog-Dw_3tQfQ.js"),__vite__mapDeps([9,10,5]),import.meta.url),gamebrowse:()=>z(()=>import("./game-browse-BAF7wKax.js"),[],import.meta.url)};function vt(e){return e==="studio"?"imagegen":e in Lo?e:null}const nt=new Map;function yr(e){const t=vt(e);if(!t)return Promise.resolve();const i=nt.get(t);if(i)return i;const o=Lo[t],a=o().catch(s=>{throw nt.delete(t),s});return nt.set(t,a),a}const br=[{id:"library",label:"Library",icon:"sports_esports"},{id:"itch",label:"itch.io",icon:"travel_explore"},{id:"f95",label:"F95zone",icon:"travel_explore"},{id:"updates",label:"Updates",icon:"update"}],rt=[{id:"newest",label:"Newest first"},{id:"oldest",label:"Oldest first"},{id:"rating",label:"Highest rated"},{id:"largest",label:"Largest first"},{id:"foryou",label:"For you"},{id:"shuffle",label:"Shuffle"}],vr=14;let v=class extends P{constructor(){super(...arguments),this.items=[],this.total=0,this.sort="newest",this.shuffleSeed=Ei(),this.stats=null,this.home=null,this.freshTurn=0,this.freshBusy=!1,this.viewerStartAt=0,this.safe=Js(),this.chipTags=[],this.tagMenu=null,this.collections=[],this.gameFace="library",this.openCollection=null,this.recents=Eo(),this.loading=!1,this.loadingMore=!1,this.viewReady=new Set,this.months=[],this.startAt=0,this.railOn="",this.wallWidth=0,this.section="home",this.density=Qs(),this.createRequest=null,this.browseAt="",this.moreOpen=!1,this.lastLibrary="home",this.lastCreate="imagegen",this.selectedId=null,this.editMediaId=0,this.settingsTab="",this.settingsPart="",this.chatSettings=!1,this.search="",this.filters={},this.refine=ot,this.filtersOpen=!1,this.favorites=Si(),this.uploadOpen=!1,this.dragActive=!1,this.selectMode=!1,this.selected=new Set,this.pickAnchor=null,this.busy=!1,this.downloads=yn(),this.browseFrame={items:[],focused:null,where:"Browse"},this.pendingUploads=[],this.viewerList=[],this.viewerItems=new Map,this.sentinel=null,this.wallScroll=0,this.onIncognito=()=>{this.requestUpdate()},this.onContextMenu=e=>{var n;if(e.defaultPrevented||jn(e))return;const t=e.composedPath(),i=l=>t.find(c=>{var h,m;return(m=(h=c==null?void 0:c.classList)==null?void 0:h.contains)==null?void 0:m.call(h,l)}),o=t.some(l=>{var c,h;return((h=(c=l==null?void 0:l.tagName)==null?void 0:c.toLowerCase)==null?void 0:h.call(c))==="oppai-viewer"}),a=Number((n=i("tile"))==null?void 0:n.dataset.id);let s;Number.isFinite(a)&&a>0?s=this.tileMenuItems(a,e):o&&this.selectedId!=null?s=this.tileMenuItems(this.selectedId,e,!0):s=this.shellMenuItems(),s.length&&(e.preventDefault(),ue({x:e.clientX,y:e.clientY,items:s}))},this.onDownloads=e=>{this.downloads=e.detail},this.onDownloadComplete=()=>this.refresh(),this.onKey=e=>{var i;if(Vn(e))return;switch(qs(e)){case"toggle":e.preventDefault(),this.toggleSafe();return;case"lock":e.preventDefault(),this.logout();return}if(e.key==="/"&&this.selectedId==null&&st(this.section)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const o=this.renderRoot.querySelector(".dock-field input");if(o){e.preventDefault(),o.focus();return}}if(e.key==="Escape"&&this.uploadOpen){this.toggleUpload();return}if(e.key==="Escape"&&this.filtersOpen){this.filtersOpen=!1;return}if(this.selectedId==null||this.uploadOpen)return;const t=((i=this.knownItem(this.selectedId))==null?void 0:i.kind)==="comic";switch(e.key){case"ArrowRight":if(t)return;e.preventDefault(),this.stepItem(1);break;case"ArrowLeft":if(t)return;e.preventDefault(),this.stepItem(-1);break;case"Escape":this.closeItem();break}},this.stepItem=e=>{if(this.selectedId==null)return;const t=this.viewerList.indexOf(this.selectedId);if(t<0)return;const i=t+e;i<0||i>=this.viewerList.length||(this.selectedId=this.viewerList[i])},this.seenShapes=new Map,this.shapeTimer=0,this.shapesRead=0,this.shape=e=>mi(e,this.seenShapes.get(e.id)),this.flip=null,this.flipTimer=0,this.railFrame=0,this.onWallScroll=()=>{this.railFrame||!this.months.length||(this.railFrame=requestAnimationFrame(()=>{var s;this.railFrame=0;const e=this.renderRoot.querySelector("main"),t=this.renderRoot.querySelectorAll(".wall-row[data-at]");if(!e||!t.length)return;const i=e.getBoundingClientRect().top+60;let o=0,a=t.length-1;for(;o<a;){const n=o+a>>1;t[n].getBoundingClientRect().bottom<i?o=n+1:a=n}this.railOn=((s=gi(this.stops,Number(t[o].dataset.at)))==null?void 0:s.key)??""}))},this.onStudioMode=e=>this.selectSection(e.detail.section),this.onCreateMode=()=>{this.createRequest=null},this.openImageGenSettings=()=>{this.selectSection("settings"),this.settingsTab="imagegen",this.settingsPart="video"},this.openLibbySettings=()=>{this.selectSection("chat"),this.chatSettings=!0},this.onOpenMedia=async e=>{const{id:t,at:i}=e.detail;this.viewerStartAt=i&&i>0?i:0;let o=this.items;if(!o.some(a=>a.id===t))try{const a=await y.getMedia(t);o=[a,...o],this.noteServerFavorites([a])}catch{$("That one isn't in the library any more.","error");return}this.openItem(t,o)},this.closeItem=()=>{this.selectedId=null},this.onOpenSimilar=e=>{const{id:t,from:i}=e.detail,o=new Map(this.viewerItems);for(const a of i)o.has(a.id)||o.set(a.id,a);if(this.viewerItems=o,!this.viewerList.includes(t)){const a=[...this.viewerList];a.splice(a.indexOf(this.selectedId??-1)+1,0,t),this.viewerList=a}this.noteServerFavorites(i),this.recents=Ti(t),this.selectedId=t},this.viewerPushed=!1,this.onPopState=()=>{this.viewerPushed&&(this.viewerPushed=!1,this.selectedId!=null&&(this.selectedId=null))},this.toggleTagMenu=()=>{if(this.tagMenu){this.tagMenu=null;return}this.tagMenu={words:"",items:null},this.searchTags(""),this.updateComplete.then(()=>{var e;return(e=this.renderRoot.querySelector(".tag-field input"))==null?void 0:e.focus()})},this.onTagsOutside=e=>{e.composedPath().some(t=>{var i,o;return(o=(i=t==null?void 0:t.classList)==null?void 0:i.contains)==null?void 0:o.call(i,"tag-wrap")})||(this.tagMenu=null)},this.onFiltersOutside=e=>{e.composedPath().some(t=>t instanceof HTMLElement&&t.classList.contains("filters-wrap"))||(this.filtersOpen=!1)},this.toggleSelectMode=()=>{this.selectMode=!this.selectMode,this.selectMode||(this.selected=new Set),this.pickAnchor=null},this.viewerPlayback=()=>{var e;return((e=this.renderRoot.querySelector("oppai-viewer"))==null?void 0:e.playback())??null},this.toggleUpload=()=>{this.uploadOpen=!this.uploadOpen,this.dragActive=!1},this.onUploadDone=e=>{const t=e.detail;this.pendingUploads.push(t==null?void 0:t.id),this.uploadSettle&&clearTimeout(this.uploadSettle),this.uploadSettle=window.setTimeout(()=>void this.announceUploads(),900)},this.onDockGo=e=>{const{to:t}=e.detail;switch(t){case"home":return this.go("home");case"library":return this.go(this.selectedId==null&&st(this.section)?"home":this.lastLibrary);case"browse":return this.go("browse");case"create":return this.go(this.lastCreate);case"chat":return this.go("chat");case"more":this.moreOpen=!0}},this.openAccountMenu=e=>{var t;ue({x:e.clientX,y:e.clientY,title:[((t=this.user)==null?void 0:t.username)??"",this.vaultLine].filter(Boolean).join(" · "),items:[{label:"Settings",icon:"settings",run:()=>this.go("settings")},{label:this.safe?"Turn safe view off":"Turn safe view on",icon:this.safe?"visibility":"visibility_off",hint:"`",run:()=>this.toggleSafe()},{label:oe()==="light"?"Dark theme":"Light theme",icon:oe()==="light"?"dark_mode":"light_mode",run:()=>this.flipTheme()},F,{label:"Sign out",icon:"logout",hint:"~",run:()=>this.logout()}]})},this.onTagKey=e=>{var o,a;if(!this.tagMenu)return;if(e.key==="Escape"){e.stopPropagation(),this.tagMenu=null,(o=this.renderRoot.querySelector(".tag-open"))==null||o.focus();return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...this.renderRoot.querySelectorAll(".tag-field input, .tag-list button")],i=t.indexOf(this.renderRoot.activeElement);(a=t[Math.min(t.length-1,Math.max(0,i+(e.key==="ArrowDown"?1:-1)))])==null||a.focus()}}connectedCallback(){super.connectedCallback(),Dt(this,"library"),this.migrateLocalFavorites().then(()=>this.refresh()),this.addEventListener("contextmenu",this.onContextMenu),this.detachLongPress=Ss(this),this.addEventListener(Re,this.onOpenMedia),window.addEventListener("keydown",this.onKey),window.addEventListener("oppai-downloads",this.onDownloads),window.addEventListener("oppai-download-complete",this.onDownloadComplete),window.addEventListener("oppai-upload-complete",this.onUploadDone),window.addEventListener("oppai-incognito",this.onIncognito),window.addEventListener("popstate",this.onPopState),this.addEventListener(bt,this.onDockGo),this.openFromLink()}openFromLink(){let e=0,t=null;try{const i=new URL(location.href),o=["open",...fn].filter(a=>i.searchParams.has(a));if(!o.length)return;e=Number(i.searchParams.get("open")),t=mn(i.searchParams);for(const a of o)i.searchParams.delete(a);history.replaceState(history.state,"",i.pathname+(i.search||"")+i.hash)}catch{return}t&&(this.go(t.section,t.mode),t.face&&this.pickGameFace(t.face),t.tab&&(this.settingsTab=t.tab),t.upload&&!this.uploadOpen&&this.toggleUpload()),Number.isInteger(e)&&e>0&&this.openItem(e)}disconnectedCallback(){var e,t,i,o,a,s,n,l;super.disconnectedCallback(),window.removeEventListener("popstate",this.onPopState),this.removeEventListener(bt,this.onDockGo),(e=this.wallObserver)==null||e.disconnect(),window.clearTimeout(this.shapeTimer),this.stopFlip(),this.removeEventListener("contextmenu",this.onContextMenu),(t=this.detachLongPress)==null||t.call(this),this.removeEventListener(Re,this.onOpenMedia),window.removeEventListener("keydown",this.onKey),window.removeEventListener("oppai-downloads",this.onDownloads),window.removeEventListener("oppai-download-complete",this.onDownloadComplete),window.removeEventListener("oppai-upload-complete",this.onUploadDone),window.removeEventListener("oppai-incognito",this.onIncognito),document.removeEventListener("pointerdown",this.onFiltersOutside,!0),document.removeEventListener("pointerdown",this.onTagsOutside,!0),window.clearTimeout((i=this.tagSearch)==null?void 0:i.timer),(a=(o=this.tagSearch)==null?void 0:o.abort)==null||a.abort(),this.uploadSettle&&clearTimeout(this.uploadSettle),this.searchDebounce&&clearTimeout(this.searchDebounce),(s=this.pageAbort)==null||s.abort(),(n=this.homeAbort)==null||n.abort(),(l=this.moreObserver)==null||l.disconnect()}updated(e){var i,o,a;if((i=super.updated)==null||i.call(this,e),!this.wallObserver){const s=this.renderRoot.querySelector("main");s&&(this.wallObserver=new ResizeObserver(([n])=>{const l=Math.floor(n.contentRect.width);l>0&&l!==this.wallWidth&&(this.wallWidth=l)}),this.wallObserver.observe(s))}if(e.has("filtersOpen")&&(this.filtersOpen?document.addEventListener("pointerdown",this.onFiltersOutside,!0):document.removeEventListener("pointerdown",this.onFiltersOutside,!0)),e.has("tagMenu")&&!this.tagMenu!=!e.get("tagMenu")&&(this.tagMenu?document.addEventListener("pointerdown",this.onTagsOutside,!0):document.removeEventListener("pointerdown",this.onTagsOutside,!0)),e.has("selectedId")&&this.selectedId==null&&this.wallScroll){const s=this.renderRoot.querySelector("main");s&&(s.scrollTop=this.wallScroll),this.wallScroll=0}const t=(o=this.renderRoot)==null?void 0:o.querySelector(".more-sentinel");if(!t){(a=this.moreObserver)==null||a.disconnect(),this.moreObserver=void 0;return}if(!this.moreObserver)this.moreObserver=new IntersectionObserver(s=>{s.some(n=>n.isIntersecting)&&this.loadMore()},{rootMargin:"600px 0px"});else if(t===this.sentinel&&!["items","loading","loadingMore","wallWidth"].some(s=>e.has(s)))return;this.sentinel=t,this.moreObserver.disconnect(),this.moreObserver.observe(t)}tileMenuItems(e,t,i=!1){const o=this.knownItem(e);if(!o)return[];const a=this.favorites.has(e),s=ys(o);return[...i?[]:[{label:"Open",icon:"open_in_full",run:()=>this.openItem(e)}],...o.kind==="game"?[{label:"Open in Launchy",icon:"sports_esports",hint:"on this PC",run:()=>{location.href=or(e)}}]:[],...o.kind==="image"||o.kind==="gif"||o.kind==="video"?[{label:"Save to PC",icon:"download",hint:"Shift+right-click: browser menu",run:()=>Kn(y.downloadURL(e))}]:[],{label:a?"Remove from favorites":"Add to favorites",icon:a?"heart_minus":"favorite",run:()=>this.toggleFavorite(e)},...i?[]:[{label:this.selectMode?"Toggle selection":"Select items",icon:"check_box",run:()=>this.selectMode?this.toggleSelected(e):this.toggleSelectMode()}],{label:"Add to collection…",icon:"playlist_add",run:()=>this.openCollectionMenu([e],t.clientX,t.clientY)},...this.openCollection?[{label:`Take off "${this.openCollection.name}"`,icon:"playlist_remove",run:()=>void this.removeFromOpenCollection(e)}]:[],F,{label:"Show Libby now",icon:"send",disabled:!s,hint:"attach to a message",run:()=>void this.share(o,{id:"libby",name:"Libby"})},{label:"Save for Libby to send later",icon:"add_photo_alternate",disabled:!s,hint:"her gallery",run:()=>void this.saveForLater(o)},...o.kind==="image"||o.kind==="gif"?[{label:"Is this Libby?",icon:"face_retouching_natural",run:()=>this.openIdentityMenu(o,t.clientX,t.clientY)}]:[],...ir(o)?[{label:"Edit in the studio",icon:"brush",run:()=>this.editInStudio(o.id)}]:[],{label:"Copy title",icon:"content_copy",run:()=>void navigator.clipboard.writeText(o.title)},{label:"Open the file",icon:"open_in_new",run:()=>window.open(y.streamURL(e),"_blank")},F,{label:"Delete",icon:"delete",danger:!0,run:()=>void this.deleteOne(e)}]}openIdentityMenu(e,t,i){const o=async(a,s=!1)=>{try{await y.markLibbyIdentity({mediaId:e.id,isLibby:a,reference:s}),$(a?s?"Saved as one of the pictures of me.":"Noted — that one's me.":"Noted — that one isn't me."),this.refresh()}catch(n){$(n.message||"Couldn't save that.","error")}};ue({x:t,y:i,title:`"${e.title}"`,items:[{label:"Yes, that's Libby",icon:"check",run:()=>void o(!0)},{label:"Yes — and use it as a reference",icon:"star",run:()=>void o(!0,!0)},F,{label:"No, that isn't her",icon:"close",run:()=>void o(!1)}]})}async share(e,t){try{await vs(e,t.id),this.closeItem(),this.selectSection("chat")}catch(i){$(i.message||`Couldn't share with ${t.name}.`,"error")}}async saveForLater(e){$(`Saving "${e.title}" for me…`);try{const t=await ws(e,"libby");$(t.subject==="other"?`Kept it. It doesn't look like me, so it's on my "someone else" shelf — tell me otherwise under Chat › Images.`:"Kept it — I can send that one later.")}catch(t){$(t.message||"Couldn't save that for Libby.","error")}}shellMenuItems(){const e=oe()!=="light";return[{label:"Add media",icon:"add",run:()=>this.toggleUpload()},{label:"Import from a URL",icon:"link",run:()=>this.openScrape()},{label:"Refresh library",icon:"refresh",run:()=>void this.refresh()},F,{label:"Home",icon:"home",run:()=>this.selectSection("home")},{label:"Favourites",icon:"favorite",run:()=>this.selectSection("favorites")},{label:"Chat",icon:"chat_bubble",run:()=>this.selectSection("chat")},{label:"Create",icon:"auto_awesome",run:()=>this.selectSection("imagegen")},{label:"Sprite studio",icon:"face_retouching_natural",run:()=>this.selectSection("studio")},F,{label:e?"Switch to light theme":"Switch to dark theme",icon:e?"light_mode":"dark_mode",run:()=>this.flipTheme()},{label:"Settings",icon:"settings",run:()=>this.selectSection("settings")}]}flipTheme(){const e=oe()==="light"?"dark":"light";ca(e),Ct(e)}async deleteOne(e){const t=this.knownItem(e);if(!(!t||!confirm(`Delete "${t.title}"? This cannot be undone.`))){this.busy=!0;try{await y.deleteMedia(e),this.selectedId===e&&this.closeItem(),await this.refresh()}catch(i){$(`Couldn't delete that: ${i.message}`,"error")}finally{this.busy=!1}}}get query(){const e=js(this.section,this.search,this.filters[this.section],this.refine,this.sort);return e.sort==="shuffle"&&(e.seed=this.shuffleSeed),e}queryKey(e){return[e.kind??"",e.q??"",(e.tags??[]).join(""),e.favorite?"fav":"",e.minRating??0,e.sort??"newest",e.seed??0].join("|")}async reload(e=0){var a;const t=this.query,i=this.queryKey(t);this.startAt=e,this.loadMonths(t,i),(a=this.pageAbort)==null||a.abort();const o=new AbortController;this.pageAbort=o,this.loading=!0;try{const s=await y.listMedia({...t,limit:ae,offset:e,signal:o.signal});if(this.queryKey(this.query)!==i)return;this.items=s.items??[],this.total=s.total??this.items.length,this.noteServerFavorites(this.items)}catch(s){if(o.signal.aborted)return;$(s.message||"Couldn't load the library.","error")}finally{this.pageAbort===o&&(this.loading=!1)}}get atEnd(){return this.startAt+this.items.length>=this.total}get dated(){return!this.search.trim()&&(this.sort==="newest"||this.sort==="oldest")}async loadMonths(e,t){if(!this.dated){this.months=[];return}try{const{months:i}=await y.mediaMonths(e);this.queryKey(this.query)===t&&(this.months=i??[])}catch{this.months=[]}}async goToStop(e){this.railOn=e.key;const t=e.offset>=this.startAt&&e.offset<this.startAt+this.items.length;t||(this.items=[],await this.reload(e.offset),await this.updateComplete);const i=this.renderRoot.querySelector("main"),o=this.wallRowAt(e.offset);if(!i)return;const a=o&&e.offset>0&&t?i.scrollTop+o.getBoundingClientRect().top-i.getBoundingClientRect().top:0,s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;i.scrollTo({top:a,behavior:t&&!s?"smooth":"auto"})}wallRowAt(e){let t=null;for(const i of this.renderRoot.querySelectorAll(".wall-row[data-at]")){if(Number(i.dataset.at)>e)break;t=i}return t}rowsOf(e){return ln(e.map(this.shape),this.wallWidth,Me(this.density,this.wallWidth),void 0,t=>ki(e[t]))}noteShape(e,t){var o;const i=t.naturalWidth/t.naturalHeight;((o=this.flip)==null?void 0:o.id)===e.id||!nn(e,this.seenShapes.get(e.id)??0,i)||(this.seenShapes.set(e.id,i),!this.shapeTimer&&(this.shapeTimer=window.setTimeout(()=>{this.shapeTimer=0,this.shapesRead++,this.requestUpdate()},120)))}startFlip(e,t){if(e.kind!=="comic"||(e.pageCount??0)<2||t.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;this.stopFlip();let i=1;const o=t.currentTarget,a=()=>{if(!o.isConnected)return this.stopFlip();const s=i>=e.pageCount?1:i+1,n=new Image,l=this.flipTimer;n.onload=n.onerror=()=>{this.flipTimer===l&&(i=s,this.flip={id:e.id,page:i},this.flipTimer=window.setTimeout(a,1100))},n.src=y.pageURL(e.id,s)};this.flipTimer=window.setTimeout(a,500)}stopFlip(){window.clearTimeout(this.flipTimer),this.flipTimer=0,this.flip=null}get stops(){return this.dated?cn(this.months,this.sort==="oldest"?"oldest":"newest"):[]}async loadMore(){if(this.loading||this.loadingMore||this.atEnd)return;const e=this.query,t=this.queryKey(e),i=this.startAt;this.loadingMore=!0;try{const o=await y.listMedia({...e,limit:ae,offset:i+this.items.length});if(this.queryKey(this.query)!==t||this.startAt!==i)return;const a=new Set(this.items.map(s=>s.id));this.items=[...this.items,...(o.items??[]).filter(s=>!a.has(s.id))],this.total=o.total??this.total,this.noteServerFavorites(o.items??[])}catch{}finally{this.loadingMore=!1}}async loadHome(){var s,n,l;const e=new AbortController;(s=this.homeAbort)==null||s.abort(),this.homeAbort=e;const t=this.recents.map(c=>c.id),i=y.galleryImages("all",0,14,"newest",void 0,!0).then(c=>c.items??[]).catch(()=>[]),o=y.sources().then(c=>c.sources??[]).catch(()=>[]),a=(c,h)=>Promise.race([c,new Promise(m=>window.setTimeout(m,700,h))]);try{const[c,h,m,p,f,b,x,T]=await Promise.all([y.libraryStats(e.signal).catch(()=>null),y.freshMedia(t,this.freshTurn,e.signal).catch(()=>({items:[],picks:[]})),y.suggestedMedia(t,e.signal).catch(()=>({items:[],because:[]})),y.rediscoverMedia(t,e.signal).then(E=>E.items??[]).catch(()=>[]),y.listMedia({favorite:!0,limit:16,signal:e.signal}).then(E=>E.items??[]).catch(()=>[]),y.recentBookmarks(12,e.signal).then(E=>E.bookmarks??[]).catch(()=>[]),a(i,((n=this.home)==null?void 0:n.made)??[]),a(o,((l=this.home)==null?void 0:l.sources)??[])]);if(e.signal.aborted)return;this.stats=c;const C=h.items??[],H=new Set(C.map(E=>E.id));this.home={fresh:C,picks:new Map((h.picks??[]).map(E=>[E.id,E])),favorites:f,moments:b,rediscover:p,suggested:(m.items??[]).filter(E=>!H.has(E.id)),because:m.because??[],made:x,sources:T},this.noteServerFavorites([...f,...C,...m.items??[],...p]);const R=await Promise.all([i,o]);if(e.signal.aborted||!this.home)return;(R[0]!==x||R[1]!==T)&&(this.home={...this.home,made:R[0],sources:R[1]})}catch{}}async showOthers(){var e;if(!this.freshBusy){this.freshBusy=!0;try{const t=await y.freshMedia(this.recents.map(i=>i.id),this.freshTurn+1);if(this.freshTurn++,this.home&&((e=t.items)!=null&&e.length)){this.home={...this.home,fresh:t.items,picks:new Map((t.picks??[]).map(o=>[o.id,o]))},this.noteServerFavorites(t.items),await this.updateComplete;const i=this.renderRoot.querySelector(".strip.fresh .strip-row");i&&(i.scrollLeft=0),wi(i)}}catch{}finally{this.freshBusy=!1}}}async loadChips(e){try{const{items:t}=await y.topTags(e,Oo);this.section===e&&(this.chipTags=t??[])}catch{this.chipTags=[]}}ensureView(e){const t=vt(e);!t||this.viewReady.has(t)||yr(e).then(()=>{this.viewReady=new Set(this.viewReady).add(t)}).catch(()=>{$("That screen failed to load. Try again?","error")})}ready(e){const t=vt(e);return!t||this.viewReady.has(t)}refresh(){this.loadHome(),this.reload(),me.includes(this.section)&&this.loadChips(this.section),this.loadCollections()}selectSection(e){st(e)?this.lastLibrary=e:(e==="imagegen"||e==="studio")&&(this.lastCreate=e),e!==this.section&&(this.settingsTab="",this.settingsPart="",this.chatSettings=!1,e!=="browse"&&(this.browseAt=""),e!=="imagegen"&&(this.editMediaId=0),this.ensureView(e),this.section=e,this.selectedId=null,this.search="",this.items=[],this.total=0,this.startAt=0,this.railOn="",this.months=[],this.openCollection=null,this.tagMenu=null,this.wallScroll=0,e==="home"&&this.loadHome(),e==="collections"?this.loadCollections():this.reload(),me.includes(e)&&this.loadChips(e),this.updateComplete.then(()=>wi(this.renderRoot.querySelector("main"))))}editInStudio(e){this.editMediaId=e,this.selectedId=null,this.selectSection("imagegen")}openItem(e,t){var i;if(this.ensureView("viewer"),t&&t.length?(this.viewerList=t.map(o=>o.id),this.viewerItems=new Map(t.map(o=>[o.id,o]))):this.viewerList.includes(e)||(this.viewerList=[e]),!this.viewerPushed)try{history.pushState({oppaiViewer:!0},""),this.viewerPushed=!0}catch{}this.recents=Ti(e),this.selectedId==null&&(this.wallScroll=((i=this.renderRoot.querySelector("main"))==null?void 0:i.scrollTop)??0),this.selectedId=e}willUpdate(e){if(e.has("selectedId")&&this.selectedId==null&&this.viewerPushed){this.viewerPushed=!1;try{history.back()}catch{}}}onSearchInput(e){this.search=e.target.value,this.selectedId=null,this.searchDebounce&&clearTimeout(this.searchDebounce),this.searchDebounce=window.setTimeout(()=>void this.reload(),250)}clearSearch(){this.searchDebounce&&clearTimeout(this.searchDebounce),this.search="",this.reload()}setTags(e,t){this.filters={...this.filters,[e]:t},this.reload()}searchTags(e){var o,a,s;window.clearTimeout((o=this.tagSearch)==null?void 0:o.timer),(s=(a=this.tagSearch)==null?void 0:a.abort)==null||s.abort();const t=this.section,i={timer:0};this.tagSearch=i,i.timer=window.setTimeout(async()=>{i.abort=new AbortController;const n=await y.topTags(t,80,e,i.abort.signal).then(l=>l.items??[]).catch(()=>null);this.tagSearch===i&&this.tagMenu&&n&&(this.tagMenu={words:e,items:n})},e?160:0)}setSort(e){if(e===this.sort){e==="shuffle"&&this.reshuffle();return}this.sort=e,this.reload()}reshuffle(){this.shuffleSeed=Ei(),this.reload()}setRefine(e){this.refine={...this.refine,...e},this.reload()}clearRefine(){this.refine!==ot&&(this.refine=ot,this.reload())}toggleFilters(){this.filtersOpen=!this.filtersOpen}async toggleFavorite(e,t){t==null||t.stopPropagation();const i=!this.favorites.has(e);this.setLocalFavorite(e,i);try{await y.updateMedia(e,{favorite:i}),!i&&this.query.favorite&&(this.items=this.items.filter(o=>o.id!==e),this.total=Math.max(0,this.total-1)),this.stats&&(this.stats={...this.stats,favorites:Math.max(0,this.stats.favorites+(i?1:-1))})}catch(o){this.setLocalFavorite(e,!i),$(o.message||"Couldn't save that.","error")}}setLocalFavorite(e,t){const i=new Set(this.favorites);t?i.add(e):i.delete(e),this.favorites=i,this.items=this.items.map(o=>o.id===e?{...o,favorite:t}:o)}noteServerFavorites(e){if(!e.length)return;const t=new Set(this.favorites);let i=!1;for(const o of e){const a=t.has(o.id);o.favorite&&!a?(t.add(o.id),i=!0):!o.favorite&&a&&(t.delete(o.id),i=!0)}i&&(this.favorites=t)}async migrateLocalFavorites(){const e=Si();if(e.size!==0)try{await y.bulkMedia("update",[...e],{favorite:!0}),tr(new Set)}catch{}}async loadCollections(){try{const{items:e}=await y.listCollections();this.collections=e??[]}catch{this.collections=[]}}async newCollection(e=[]){const t=prompt("Name this collection:");if(!(t==null||!t.trim()))try{const{id:i}=await y.createCollection(t.trim());e.length&&await y.addToCollection(i,e),await this.loadCollections(),$(e.length?`Made "${t.trim()}" with ${e.length} item${e.length===1?"":"s"}.`:`Made "${t.trim()}".`,"success")}catch(i){$(i.message||"Couldn't make that collection.","error")}}openCollectionMenu(e,t,i){const o=async a=>{try{const{added:s}=await y.addToCollection(a.id,e);await this.loadCollections(),$(s===0?`Already on "${a.name}".`:`Added ${s} to "${a.name}".`,"success")}catch(s){$(s.message||"Couldn't add that.","error")}};ue({x:t,y:i,title:e.length===1?"Add to collection":`Add ${e.length} items to…`,items:[...this.collections.map(a=>({label:a.name,icon:"playlist_add",hint:`${a.count} item${a.count===1?"":"s"}`,run:()=>void o(a)})),...this.collections.length?[F]:[],{label:"New collection…",icon:"create_new_folder",run:()=>void this.newCollection(e)}]})}async openCollectionItems(e){this.openCollection=e,this.search="",this.section="collections",this.loading=!0;try{const t=await y.collectionItems(e.id,ae,0);this.items=t.items??[],this.total=t.total??this.items.length,this.openCollection=t.collection??e,this.noteServerFavorites(this.items)}catch(t){$(t.message||"Couldn't open that collection.","error")}finally{this.loading=!1}}async removeFromOpenCollection(e){const t=this.openCollection;if(t)try{await y.removeFromCollection(t.id,e),this.items=this.items.filter(i=>i.id!==e),this.total=Math.max(0,this.total-1),await this.loadCollections()}catch(i){$(i.message||"Couldn't take that off.","error")}}async renameOpenCollection(e){const t=prompt("Rename this collection:",e.name);if(!(t==null||!t.trim()||t.trim()===e.name))try{await y.renameCollection(e.id,t.trim()),this.openCollection={...e,name:t.trim()},await this.loadCollections()}catch(i){$(i.message||"Couldn't rename that.","error")}}async deleteCollection(e){var t;if(confirm(`Delete the collection "${e.name}"? The items stay in your library.`))try{await y.deleteCollection(e.id),((t=this.openCollection)==null?void 0:t.id)===e.id&&(this.openCollection=null,this.items=[],this.total=0),await this.loadCollections()}catch(i){$(i.message||"Couldn't delete that.","error")}}exitSelect(){this.selectMode=!1,this.selected=new Set,this.pickAnchor=null}toggleSelected(e,t){t==null||t.stopPropagation();const i=new Set(this.selected);i.has(e)?i.delete(e):i.add(e),this.selected=i,this.pickAnchor=e}clickTile(e,t,i){var s;if(!this.selectMode&&!Ts(e)){this.openItem(t,i);return}e.shiftKey&&((s=window.getSelection())==null||s.removeAllRanges()),this.selectMode=!0;const o=(i??this.items).map(n=>n.id),a=Is(o,{selected:this.selected,anchor:this.pickAnchor},t,e);this.selected=a.selected,this.pickAnchor=a.anchor}async bulkDelete(){const e=[...this.selected];if(e.length&&confirm(`Delete ${e.length} item${e.length===1?"":"s"}? This cannot be undone.`)){this.busy=!0;try{await y.bulkMedia("delete",e);const t=Be("libraryDelete",{count:e.length});$(t.message,"success",{emotion:t.emotion,intensity:t.intensity});const i=new Set(this.favorites);e.forEach(o=>i.delete(o)),this.favorites=i,this.exitSelect(),await this.refresh()}catch(t){console.error("bulk delete",t)}finally{this.busy=!1}}}async bulkTags(e){const t=[...this.selected];if(!t.length)return;const i=prompt(e==="add"?"Add tags (comma-separated):":"Remove tags (comma-separated):");if(i==null)return;const o=i.split(",").map(a=>a.trim()).filter(Boolean);if(o.length){this.busy=!0;try{await y.bulkMedia("update",t,e==="add"?{addTags:o}:{removeTags:o}),await this.refresh()}catch(a){console.error("bulk tags",a)}finally{this.busy=!1}}}async bulkChangeKind(){const e=[...this.selected];if(!e.length)return;const t=prompt("Change type to (video, gif, image, comic, game):");if(t==null)return;const i=t.trim().toLowerCase();if(!me.includes(i)){alert(`Unknown type "${i}".`);return}this.busy=!0;try{await y.bulkMedia("update",e,{kind:i}),this.exitSelect(),await this.refresh()}catch(o){console.error("bulk kind",o)}finally{this.busy=!1}}async bulkFavorite(){const e=[...this.selected];if(e.length){e.forEach(t=>this.setLocalFavorite(t,!0));try{await y.bulkMedia("update",e,{favorite:!0}),this.stats&&(this.stats={...this.stats,favorites:this.stats.favorites+e.length})}catch(t){e.forEach(i=>this.setLocalFavorite(i,!1)),$(t.message||"Couldn't star those.","error")}this.exitSelect()}}logout(){this.dispatchEvent(new CustomEvent("logout",{bubbles:!0,composed:!0}))}toggleSafe(){var e,t;if(this.safe=!this.safe,Gs(this.safe),this.safe){for(const i of this.renderRoot.querySelectorAll("video"))i.muted=!0;(t=(e=this.renderRoot.querySelector("oppai-viewer"))==null?void 0:e.renderRoot)==null||t.querySelectorAll("video").forEach(i=>i.muted=!0)}}browse(){var e;(e=this.renderRoot.querySelector("#file"))==null||e.click()}onFiles(e){const t=Array.from(e);t.length&&(this.uploadOpen=!1,M.add(t))}async announceUploads(){var i;const e=this.pendingUploads.filter(o=>typeof o=="number"&&o>0);if(this.pendingUploads=[],!e.length)return;const t=e.length===1?await y.getMedia(e[0]).catch(()=>{}):void 0;this.dispatchEvent(new CustomEvent("imported",{detail:{count:e.length,title:t==null?void 0:t.title,kind:t==null?void 0:t.kind,tags:(i=t==null?void 0:t.tags)==null?void 0:i.map(o=>o.name)},bubbles:!0,composed:!0})),this.refresh()}onFileInput(e){const t=e.target;t.files&&this.onFiles(t.files),t.value=""}onDrop(e){var t,i;e.preventDefault(),this.dragActive=!1,(i=(t=e.dataTransfer)==null?void 0:t.files)!=null&&i.length&&this.onFiles(e.dataTransfer.files)}openScrape(){var e;this.ensureView("scrape"),this.uploadOpen=!1,(e=this.renderRoot.querySelector("oppai-scrape-dialog"))==null||e.open()}onScreenItems(){return this.items}get viewerQueue(){return this.viewerList.map(e=>this.knownItem(e)).filter(e=>e!=null)}knownItem(e){const t=this.items.find(o=>o.id===e)??this.viewerItems.get(e);if(t||!this.home)return t??null;const i=this.home;for(const o of[i.fresh,i.suggested,i.rediscover,i.favorites]){const a=o.find(s=>s.id===e);if(a)return a}return null}async refetchViewerItem(e){if(this.viewerItems.has(e))try{const t=await y.getMedia(e);this.viewerItems=new Map(this.viewerItems).set(e,t)}catch{}}render(){var R,E;const e=this.search.trim().length>0,t=this.selectedId!=null,i=!t&&this.section==="settings"&&!e,o=!t&&this.section==="browse"&&!e,a=!t&&this.section==="imagegen"&&!e,s=!t&&this.section==="studio"&&!e,n=this.section==="chat"&&!e,l=!t&&n,c=!t&&this.section==="favorites"&&!e,h=!t&&this.section==="collections"&&!e,m=!t&&this.section==="home"&&!e&&!c,p=!t&&e,f=!t&&!m&&!c&&!h&&!p&&!i&&!o&&!a&&!s&&!l,b=t&&this.selectedId!=null?this.knownItem(this.selectedId):null,x=!t&&!o&&!a&&!s&&!l,T=m||f||c||p,C=f&&this.section==="game"&&this.gameFace!=="library",H=T&&!C&&(!m||(((R=this.stats)==null?void 0:R.total)??0)>0)?this.stops:[];return d`
      <div class="main-col">
        ${t?this.renderViewerHeader(b):x?this.renderHeader(T&&!C):u}
        <div class="body">
        <main class=${l||a||s?"flush":T&&!C?"wall-main":t?"viewing":o?"browsing":""}
          @scroll=${T?this.onWallScroll:u}>
          ${m?this.renderHome():u}
          ${i?this.ready("settings")?d`<oppai-settings .user=${this.user} .startTab=${this.settingsTab} .startPart=${this.settingsPart}
                  @open-libby-settings=${this.openLibbySettings}
                  @open-studio=${()=>this.selectSection("studio")}></oppai-settings>`:this.renderViewLoading():u}
          ${o?this.ready("browse")?d`<oppai-browse
                  ?can-add-sites=${!!((E=this.user)!=null&&E.isAdmin)}
                  .startAt=${this.browseAt}
                  @imported=${()=>this.refresh()}
                  @browse-frame-changed=${A=>{this.browseFrame=A.detail}}
                ></oppai-browse>`:this.renderViewLoading():u}
          ${a?this.ready("imagegen")?d`<oppai-imagegen .editMedia=${this.editMediaId} .startMode=${this.createRequest}
                  @create-mode=${this.onCreateMode} @imported=${()=>this.refresh()}
                  @open-chat=${()=>this.selectSection("chat")} @studio-mode=${this.onStudioMode}
                  @open-settings=${this.openImageGenSettings}></oppai-imagegen>`:this.renderViewLoading():u}
          <!-- Keyed so switching between Create and the studio rebuilds the element
               rather than reusing one whose studio setup ran (or did not run) for the
               other mode. They share a draft on purpose; they must not share an
               instance. -->
          ${s?this.ready("studio")?qi("studio",d`<oppai-imagegen studio @imported=${()=>this.refresh()}
                  @open-chat=${()=>this.selectSection("chat")} @studio-mode=${this.onStudioMode}></oppai-imagegen>`):this.renderViewLoading():u}
          ${n?this.ready("chat")?d`<oppai-chat .user=${this.user} .startInSettings=${this.chatSettings} style=${t?"display:none":""}
                  @open-section=${A=>this.selectSection(A.detail.section)} @open-studio=${()=>this.selectSection("studio")}></oppai-chat>`:this.renderViewLoading():u}
          ${h?this.renderCollections():u}
          ${f||c||p?this.renderGrid(f,c,p):u}
          ${t&&b&&!this.ready("viewer")?this.renderViewLoading():u}
          ${t&&b&&this.ready("viewer")?d`<oppai-viewer
                .media=${b}
                .queue=${this.viewerQueue}
                .startAt=${this.viewerStartAt}
                .favorite=${this.favorites.has(b.id)}
                @toggle-favorite=${()=>this.toggleFavorite(b.id)}
                @navigate=${A=>this.stepItem(A.detail.dir)}
                @jump=${A=>this.selectedId=A.detail.id}
                @open-similar=${this.onOpenSimilar}
                .place=${gt(this.section)}
                @add-to-collection=${A=>this.openCollectionMenu([A.detail.id],A.detail.x,A.detail.y)}
                @changed=${()=>{this.refresh(),this.refetchViewerItem(b.id)}}
                @deleted=${()=>{this.closeItem(),this.refresh()}}
                @edit-in-studio=${A=>this.editInStudio(A.detail.id)}
              ></oppai-viewer>`:u}
          ${t&&!b?d`<div class="empty">Item not found.</div>`:u}
        </main>
        ${this.renderRail(H)}
        </div>
        ${this.renderBulkBar()}
        ${x?this.renderDock(!i):u}
      </div>
      ${this.renderMoreSheet()}
      <!-- Libby, available from anywhere rather than only on the screen named after
           her. She is told what is on screen so she can react to it; the Chat and
           screen suppresses her, since it already is the conversation. Together is no
           longer a screen — this drawer is the only way in now, which is why it must
           stay available everywhere else. -->
      <oppai-libby-drawer
        .items=${o?[]:b?[b,...this.onScreenItems()]:this.onScreenItems()}
        .focused=${b}
        .playback=${this.viewerPlayback}
        .externalItems=${o?this.browseFrame.items:[]}
        .externalFocused=${o?this.browseFrame.focused:null}
        .where=${o?this.browseFrame.where:mr(p?"search":this.section)}
        ?suppressed=${l}
        ?studio=${s||a}
        ?covered=${this.filtersOpen}
        ?player=${t&&(b==null?void 0:b.kind)==="video"}
      ></oppai-libby-drawer>
      ${this.renderUpload()}
      ${this.renderDownloads()}
      ${this.ready("scrape")?d`<oppai-scrape-dialog @imported=${()=>this.refresh()}></oppai-scrape-dialog>`:u}
      <oppai-context-menu></oppai-context-menu>
      <!-- display:none, and only ever reached through the "Add media" button, but a
           control with no name is a control with no name if anything does reach it. -->
      <input id="file" type="file" multiple aria-label="Choose files to add" @change=${this.onFileInput} />
    `}renderDownloads(){return this.downloads.length===0?u:d`<aside class="download-area" aria-label="Downloads">
      <div class="download-heading">Downloads</div>
      ${this.downloads.slice(0,5).map(e=>d`
        <div class="download-row">
          <div class="download-ring" style=${`--p:${e.progress}`}>
            <span aria-hidden="true" class="material-symbols-rounded">${e.state==="done"?"check":e.state==="error"?"error":"download"}</span>
          </div>
          <div class="download-copy">
            <div class="download-title">${e.label}</div>
            <div class="download-status">${e.state==="running"?`${Math.round(e.progress*100)}% · running in background`:e.state==="done"?"Complete":e.error||"Failed"}</div>
          </div>
          ${e.state!=="running"?d`<button class="download-dismiss" title="Dismiss" @click=${()=>bn(e.id)}>
            <span aria-hidden="true" class="material-symbols-rounded">close</span>
          </button>`:u}
        </div>`)}
    </aside>`}renderBulkBar(){if(!this.selectMode||this.selected.size===0)return u;const e=this.selected.size;return d`
      <div class="dock bulk-bar" role="toolbar" aria-label="Selected items">
        <span class="bulk-count">${e} selected</span>
        <button class="dock-chip" ?disabled=${this.busy} @click=${()=>this.bulkTags("add")}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">sell</span>Add tags
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${()=>this.bulkTags("remove")}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">label_off</span>Remove tags
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkChangeKind}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">category</span>Type
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkFavorite}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">favorite</span>Favorite
        </button>
        <button
          class="dock-chip"
          ?disabled=${this.busy}
          @click=${t=>this.openCollectionMenu([...this.selected],t.clientX,t.clientY)}
        >
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">playlist_add</span>Collection
        </button>
        <button class="dock-chip" ?disabled=${this.busy} @click=${this.bulkDelete}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">delete</span>Delete
        </button>
        <button class="dock-chip" title="Stop selecting" aria-label="Stop selecting" @click=${()=>this.exitSelect()}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">close</span>
        </button>
      </div>
    `}get libbyShown(){return!re()&&!this.safe}go(e,t){if(this.moreOpen=!1,t&&(this.createRequest={mode:t}),e===this.section&&this.selectedId!=null){this.closeItem();return}this.selectSection(e)}setDensity(e){this.density=e,en(e)}get vaultLine(){const e=this.stats;return e?`${e.total.toLocaleString()} ${e.total===1?"item":"items"}, ${ie(e.bytes)}, encrypted`:""}renderDock(e){if(this.selectMode&&this.selected.size>0)return u;const t=this.section==="settings"?"":gt(this.section);return d`<div class="dock shell-dock ${e?"":"short"}">
      <oppai-dock-nav active=${t}></oppai-dock-nav>
      ${e?d`<div class="dock-field">
            <span aria-hidden="true" class="material-symbols-rounded">search</span>
            <input
              type="search"
              aria-label="Search the library"
              title="Press / to search"
              .value=${this.search}
              @input=${this.onSearchInput}
              @keydown=${i=>{i.key==="Escape"&&(this.search?this.clearSearch():i.target.blur())}}
              placeholder="Search titles, tags and notes"
            />
            ${this.search.trim()?d`<button class="icon-btn search-clear" aria-label="Clear the search" title="Clear the search"
                  @click=${this.clearSearch}>
                  <span aria-hidden="true" class="material-symbols-rounded" style="font-size:20px;">close</span>
                </button>`:u}
            ${ui(this.section,this.search)?this.renderFilters("phone-only"):u}
          </div>`:u}
      <button class="dock-btn" aria-label="Add media" title="Add media" @click=${this.toggleUpload}>
        <span aria-hidden="true" class="material-symbols-rounded">add</span>
      </button>
    </div>`}renderRail(e){var i;if(e.length<2)return u;const t=this.railOn||(((i=gi(e,this.startAt))==null?void 0:i.key)??"");return d`<nav class="rail" aria-label="Jump to when it was added">
      ${e.map(o=>d`<button class=${o.key===t?"on":""} aria-current=${o.key===t?"true":u}
        title=${`Added ${o.key.length>4?`${o.label} ${o.key.slice(0,4)}`:o.label}`}
        @click=${()=>void this.goToStop(o)}>${o.label}</button>`)}
    </nav>`}renderMoreSheet(){var o;if(!this.moreOpen)return u;const e=()=>this.moreOpen=!1,t=((o=this.user)==null?void 0:o.username)??"?",i=(a,s,n,l={})=>d`<button
      class="sheet-item ${l.on?"on":""}" @click=${()=>{e(),n()}}>
      <span aria-hidden="true" class="material-symbols-rounded">${a}</span>${s}
      ${l.note?d`<span class="sheet-note">${l.note}</span>`:u}
    </button>`;return d`<div class="sheet-scrim" @click=${a=>{a.target===a.currentTarget&&e()}}>
      <div class="sheet" role="dialog" aria-label="More" @keydown=${a=>{a.key==="Escape"&&e()}}>
        <div class="sheet-grip" aria-hidden="true"></div>
        <div class="sheet-who">
          <span class="avatar" aria-hidden="true">${t.slice(0,2).toUpperCase()}</span>
          <span class="account-text">
            <span class="account-name">${t}</span>
            <span class="account-sub">${this.vaultLine}</span>
          </span>
        </div>
        ${i("add","Add media",()=>this.toggleUpload())}
        ${i("image","Image studio",()=>this.go("imagegen","image"))}
        ${i("movie","Video studio",()=>this.go("imagegen","video"))}
        ${i("face_retouching_natural","Sprites",()=>this.go("studio"))}
        ${i(this.safe?"visibility_off":"visibility","Safe view",()=>this.toggleSafe(),{on:this.safe,note:this.safe?"On":"Off"})}
        ${i("settings","Settings",()=>this.go("settings"))}
        ${i("logout","Sign out",()=>this.logout())}
      </div>
    </div>`}renderHeader(e){var l,c,h;const t=((l=this.stats)==null?void 0:l.byKind)??{},i=this.search.trim().length>0,o=(m,p,f)=>{const b=!i&&this.section===m;return d`<button class="word ${b?"on":""}" aria-current=${b?"page":u}
        aria-label=${f?`${p}, ${f.toLocaleString()}`:p}
        @click=${()=>this.go(m)}>${p}${f?d`<sup aria-hidden="true">${tn(f)}</sup>`:u}</button>`},a=(m,p)=>{const f=!i&&this.section===m;return d`<button class="place ${f?"on":""}" aria-current=${f?"page":u}
        @click=${()=>this.go(m)}>${p}</button>`},s=d`${a("favorites","Favourites")}${a("collections","Collections")}`,n=((c=this.user)==null?void 0:c.username)??"?";return d`
      <header class="top">
        <span class="desk-only">${Oi(this)}</span>
        <nav class="words" aria-label="Library">
          ${o("home","Everything",(h=this.stats)==null?void 0:h.total)}
          ${me.map(m=>o(m,te[m].label,t[m]))}
          <span class="places phone-only">${s}</span>
        </nav>
        <span class="h-spacer desk-only"></span>
        <span class="places desk-only">${s}</span>
        <div class="tools desk-only">
          ${ui(this.section,this.search)?this.renderFilters():u}
          ${e||this.openCollection?d`<button class="tool icon ${this.selectMode?"on":""}" title="Select several" aria-label="Select several"
                aria-pressed=${this.selectMode?"true":"false"} @click=${this.toggleSelectMode}>
                <span aria-hidden="true" class="material-symbols-rounded">${this.selectMode?"check_circle":"check_box_outline_blank"}</span>
              </button>`:u}
          ${this.renderSafeTool()}
          <button class="tool icon who" title="Settings, theme and sign out" aria-label="Account" aria-haspopup="menu"
            @click=${this.openAccountMenu}><span class="avatar" aria-hidden="true">${n.slice(0,2).toUpperCase()}</span></button>
        </div>
      </header>
    `}renderSafeTool(){return d`<button class="tool icon ${this.safe?"on":""}"
      title=${this.safe?"Safe view is on. Press ` to show everything":"Safe view: veil explicit tiles (`), or ~ to lock"}
      aria-label="Safe view" aria-pressed=${this.safe?"true":"false"} @click=${()=>this.toggleSafe()}>
      <span aria-hidden="true" class="material-symbols-rounded">${this.safe?"visibility_off":"visibility"}</span>
    </button>`}renderViewerHeader(e){var o,a;const t=this.viewerList.indexOf(this.selectedId??-1),i=this.section==="chat"?"Chat":this.search.trim()?"Search":this.section==="favorites"?"Favourites":this.section==="collections"?((o=this.openCollection)==null?void 0:o.name)??"Collections":((a=te[this.section])==null?void 0:a.label)??"Everything";return d`<header class="top viewing">
      <span class="desk-only">${Oi(this)}</span>
      <button class="word back-word" title="Back" aria-label=${`Back to ${i}`} @click=${this.closeItem}>
        <span aria-hidden="true" class="material-symbols-rounded">arrow_back</span><span class="desk-only">${i}</span>
      </button>
      <h1 class="h-title">${(e==null?void 0:e.title)??"Library"}</h1>
      ${this.viewerList.length>1?d`<button class="place" ?disabled=${t<=0} @click=${()=>this.stepItem(-1)}>Previous</button>
            <button class="place" ?disabled=${t<0||t>=this.viewerList.length-1} @click=${()=>this.stepItem(1)}>Next</button>`:u}
      ${this.renderSafeTool()}
    </header>`}renderFilters(e=""){var a,s;const t=De(this.section,this.search),i=at(this.refine,t),o=(n,l,c)=>d`<button
      class="fchip ${n?"on":""}" aria-pressed=${n?"true":"false"} @click=${c}>${l}</button>`;return d`<div class="filters-wrap ${e}">
      <button
        class="tool ${i||this.filtersOpen?"on":""}"
        aria-haspopup="dialog"
        aria-expanded=${this.filtersOpen?"true":"false"}
        aria-label=${`Order and filters: ${((a=rt.find(n=>n.id===this.sort))==null?void 0:a.label)??""}`}
        title="Order, filters and tile size"
        @click=${this.toggleFilters}
      >
        <span aria-hidden="true" class="material-symbols-rounded">tune</span>
        <span class="desk-only sort-name">${(s=rt.find(n=>n.id===this.sort))==null?void 0:s.label}</span>
        ${i?d`<span class="fbadge">${i}</span>`:u}
      </button>
      ${this.filtersOpen?d`<div class="filters-pop" role="dialog" aria-label="Filters"
            @keydown=${n=>{n.key==="Escape"&&(this.filtersOpen=!1)}}>
            ${t.kind?d`<div class="frow-label">Kind</div>
                  <div class="frow">
                    ${o(!this.refine.kind,"All",()=>this.setRefine({kind:""}))}
                    ${me.map(n=>o(this.refine.kind===n,d`<span aria-hidden="true"
                      class="material-symbols-rounded" style="font-size:16px;">${te[n].icon}</span>${te[n].label}`,()=>this.setRefine({kind:this.refine.kind===n?"":n})))}
                  </div>`:u}
            <div class="frow-label">Rating</div>
            <div class="frow">
              ${o(this.refine.minRating===0,"Any",()=>this.setRefine({minRating:0}))}
              ${[3,4,5].map(n=>o(this.refine.minRating===n,d`<span aria-hidden="true"
                class="material-symbols-rounded" style="font-size:16px;">star</span>${n===5?"5":n+"+"}`,()=>this.setRefine({minRating:this.refine.minRating===n?0:n})))}
            </div>
            ${t.favorite?d`<div class="frow-label">Only</div>
                  <div class="frow">
                    ${o(this.refine.favorite,d`<span aria-hidden="true" class="material-symbols-rounded"
                      style="font-size:16px;">favorite</span>Favourites`,()=>this.setRefine({favorite:!this.refine.favorite}))}
                  </div>`:u}
            <div class="frow-label">Order</div>
            <div class="frow">
              ${rt.map(n=>o(this.sort===n.id,n.label,()=>this.setSort(n.id)))}
              ${this.sort==="shuffle"?d`<button class="fchip" title="Shuffle again" @click=${()=>this.reshuffle()}>
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">casino</span>Again</button>`:u}
            </div>
            <div class="frow-label">Tiles</div>
            <div class="frow">
              ${["s","m","l"].map(n=>o(this.density===n,Xs[n],()=>this.setDensity(n)))}
            </div>
            <div class="ffoot">
              <span>${this.loading?"Loading…":`${this.total.toLocaleString()} ${this.total===1?"item":"items"}`}</span>
              <button class="flink phone-only" @click=${()=>{this.filtersOpen=!1,this.toggleSelectMode()}}>
                ${this.selectMode?"Stop selecting":"Select several"}</button>
              <button class="flink" ?disabled=${!i} @click=${()=>this.clearRefine()}>Clear filters</button>
            </div>
          </div>`:u}
    </div>`}renderHome(){var i;const e=((i=this.stats)==null?void 0:i.total)??this.total;return!this.home||this.loading&&!this.items.length&&!this.startAt?d`<div class="empty" aria-busy="true">Opening the vault…</div>`:e===0?d`<div class="empty-home anim-rise">
        <span aria-hidden="true" class="material-symbols-rounded fill-icon">lock</span>
        <h2>The vault is empty</h2>
        <div>Everything you add is encrypted before it reaches the disk.</div>
        <button class="btn-filled" @click=${this.toggleUpload}>
          <span aria-hidden="true" class="material-symbols-rounded">add</span>Add media
        </button>
        <button class="link-btn" @click=${this.openScrape}>or import from a URL</button>
      </div>`:this.sort==="newest"&&this.startAt===0&&at(this.refine,De(this.section,this.search))===0?d`${this.renderFresh()}${this.hang(()=>{const o=this.home,a=[this.renderMade(),this.renderStrip(this.libbyShown?"Libby suggests":"You might like",o.suggested,{sub:nr(o.because,this.safe)}),this.renderSites(),this.renderStrip("Favourites",o.favorites,{all:()=>this.go("favorites")}),this.renderStrip("Rediscover",o.rediscover,{sub:"Loved a while ago, not opened since"}),this.renderMoments(o.moments)].filter(s=>s!==u);return this.renderWall(this.items,a)})}${this.renderMore()}`:d`${this.renderWallNote()}${this.hang(()=>this.renderWall(this.items))}${this.renderMore()}`}hang(e){return fs([this.section,this.items,this.total,this.startAt,this.wallWidth,this.density,this.shapesRead,this.favorites,this.selectMode,this.selected,this.safe,this.flip,this.home,this.libbyShown],e)}renderFresh(){const{fresh:e,picks:t}=this.home;if(!e.length)return u;const i=this.wallWidth<700,o=Math.round(i?Math.min(230,this.wallWidth*.5):Math.min(Me(this.density,this.wallWidth)*1.35,380,window.innerHeight*.4));return d`<section class="strip fresh" aria-label="Fresh finds">
      <div class="strip-head">
        <h2 class="strip-title">Fresh finds</h2>
        <button class="see-all" ?disabled=${this.freshBusy} @click=${()=>void this.showOthers()}>
          <span aria-hidden="true" class="material-symbols-rounded" style="font-size:18px;">casino</span>&nbsp;Show me others</button>
      </div>
      <div class="strip-row" style=${`height:${o}px`}>
        ${e.map(a=>this.renderTile(a,{style:`width:${Math.round(Math.min(Math.max(o*this.shape(a),o*.82),this.wallWidth*.9))}px;`,list:e,find:t.get(a.id)??{id:a.id,why:"unseen"}}))}
      </div>
    </section>`}renderMade(){var o;const e=((o=this.home)==null?void 0:o.made)??[];if(this.safe||!e.length)return u;const t=Me(this.density,this.wallWidth),i=a=>{a.preventDefault();const s=a.currentTarget.querySelector("textarea");this.createRequest={mode:"image",prompt:s.value.trim()||void 0},this.selectSection("imagegen")};return d`<section class="strip" aria-label="Fresh from Create">
      <div class="strip-head">
        <h2 class="strip-title">Fresh from Create</h2>
        <button class="see-all" @click=${()=>this.openGallery()}>See all</button>
      </div>
      <div class="strip-row" style=${`height:${t}px`}>
        <form class="make" @submit=${i}>
          <textarea aria-label="Describe a picture to make" placeholder="Describe a picture"
            @keydown=${a=>{var s;a.key!=="Enter"||a.shiftKey||a.isComposing||(a.preventDefault(),(s=a.target.form)==null||s.requestSubmit())}}></textarea>
          <button type="submit"><span aria-hidden="true" class="material-symbols-rounded">auto_awesome</span>Take it to Create</button>
        </form>
        ${e.map(a=>{const s=mi({kind:a.kind??"image",width:a.width,height:a.height});return d`<button class="made" style=${`width:${Math.round(t*s)}px`} title=${a.label??"Open the gallery"}
            aria-label=${a.kind==="video"?"A clip from the gallery":"A picture from the gallery"} @click=${()=>this.openGallery()}>
            ${a.kind==="video"&&!a.tile?d`<span aria-hidden="true" class="material-symbols-rounded">movie</span>`:d`<img src=${y.galleryThumbURL(a.name)} alt="" loading="lazy" />`}
          </button>`})}
      </div>
    </section>`}openGallery(){this.createRequest={mode:"image",gallery:!0},this.selectSection("imagegen")}renderSites(){var t;const e=((t=this.home)==null?void 0:t.sources)??[];return this.safe||!e.length?u:d`<section class="strip" aria-label="Browse">
      <div class="strip-head">
        <h2 class="strip-title">Find something new</h2>
        <button class="see-all" @click=${()=>this.go("browse")}>Browse</button>
      </div>
      <div class="sites">
        ${e.map(i=>d`<button class="site" @click=${()=>{this.browseAt=i.id,this.go("browse")}}>${i.name}</button>`)}
      </div>
    </section>`}renderStrip(e,t,i={}){if(!t.length)return u;const o=Me(this.density,this.wallWidth);return d`<section class="strip" aria-label=${e}>
      <div class="strip-head">
        <h2 class="strip-title">${e}</h2>
        ${i.sub?d`<span class="strip-sub">${i.sub}</span>`:u}
        ${i.all?d`<button class="see-all" @click=${i.all}>See all</button>`:u}
      </div>
      <div class="strip-row" style=${`height:${o}px`}>
        ${t.map(a=>this.renderTile(a,{style:`width:${Math.round(o*this.shape(a))}px;`,list:t}))}
      </div>
    </section>`}renderWall(e,t=[]){const i=this.rowsOf(e),o=[...t],a=[];let s=[],n=0;const l=()=>{if(!s.length)return;const c=s;s=[],a.push(d`<div class="wall" role="list">${c.map(h=>this.renderWallRow(e,h))}</div>`)};for(const c of i)s.push(c),n+=c.end-c.start,c.full&&o.length&&n>=vr&&(l(),a.push(o.shift()),n=0);return l(),this.atEnd&&a.push(...o),a}renderWallRow(e,t){const i=(s,n,l,c=!0)=>e.slice(s,n).map(h=>{const m=this.shape(h);return this.renderTile(h,{style:c?`flex:${(m*10).toFixed(3)} 1 0;`:`width:${(m*l).toFixed(1)}px;`,list:e,role:"listitem",across:m*l})}),o=this.startAt+t.start,a=t.block;return a?d`<div class="wall-row block ${a.side}" role="presentation" data-at=${o} style=${`height:${t.height.toFixed(2)}px`}>
      <div class="block-hero" role="presentation" style=${`width:${a.heroWidth.toFixed(2)}px`}>${i(t.start,t.start+1,t.height)}</div>
      <div class="block-rows" role="presentation">
        <div role="presentation" style=${`height:${a.topHeight.toFixed(2)}px`}>${i(t.start+1,a.split,a.topHeight)}</div>
        <div role="presentation" style=${`height:${a.bottomHeight.toFixed(2)}px`}>${i(a.split,t.end,a.bottomHeight)}</div>
      </div>
    </div>`:d`<div class="wall-row" role="presentation" data-at=${o} style=${`height:${t.height.toFixed(2)}px`}>
        ${i(t.start,t.end,t.height,t.full)}
      </div>`}tileSource(e,t){var o;return((o=this.flip)==null?void 0:o.id)===e.id?y.pageURL(e.id,this.flip.page):t*window.devicePixelRatio>800&&e.kind==="image"&&e.size<5<<20?y.streamURL(e.id):Qn(e)}renderWallNote(){const e=this.search.trim(),t=this.total,i=at(this.refine,De(this.section,this.search))>0,o=this.loading&&!this.items.length?"":`${t.toLocaleString()} ${t===1?"item":"items"}`,a=e?d`<span class="wall-note" role="status"><strong>“${e}”</strong> ${o}</span>`:i?d`<span class="wall-note" role="status">${o} with these filters</span>`:u,s=this.startAt>0?d`<button class="chip" @click=${()=>{this.railOn="",this.reload()}}>
          <span aria-hidden="true" class="material-symbols-rounded">arrow_upward</span>Back to the ${this.sort==="oldest"?"oldest":"newest"}</button>`:u;return a===u&&s===u?u:d`<div class="wall-bar">${s}${a}</div>`}renderMoments(e){return e.length?d`
      <section class="strip" aria-label="Moments">
        <div class="strip-head">
          <h2 class="strip-title">Moments</h2>
          <span class="strip-sub">The parts you marked. Press B in a video to add one</span>
        </div>
        <div class="strip-row">
          ${e.map(t=>d`
            <button class="moment-tile ${this.safe?"veiled":""}" title=${`${t.title??""} at ${ft(t.position)}`}
              @click=${()=>{this.viewerStartAt=t.position,this.onOpenMedia(new CustomEvent(Re,{detail:{id:t.mediaId,at:t.position}}))}}>
              <img src=${y.bookmarkThumbURL(t.id)} alt="" loading="lazy" />
              <span class="moment-caption">
                <strong>${ft(t.position)}</strong>
                <span>${t.label||t.title||""}</span>
              </span>
            </button>`)}
        </div>
      </section>`:u}renderGrid(e,t,i){const o=e?this.section:null,a=o==="game"?this.renderGameFaces():u;return o==="game"&&this.gameFace!=="library"?d`
        <div>
          <div class="wall-bar" style="padding-inline:0">${a}</div>
          ${this.ready("gamebrowse")?d`<oppai-game-browse .site=${this.gameFace} @imported=${()=>this.refresh()}></oppai-game-browse>`:this.renderViewLoading()}
        </div>
      `:d`
      ${o==="game"?d`<div class="wall-bar">${a}</div>`:u}
      ${o?this.renderTagBar(o):u}
      ${this.renderWallNote()}
      ${this.items.length===0?this.loading?d`<div class="empty" aria-busy="true">Loading…</div>`:d`<div class="empty">
              <span aria-hidden="true" class="material-symbols-rounded" style="font-size:40px; display:block; margin-bottom:12px;"
                >${t?"favorite_border":"search_off"}</span>
              ${t?"No favourites yet. Tap the heart on any item.":i?"Nothing matches that search.":"Nothing here yet."}
            </div>`:d`<div aria-busy=${this.loading?"true":"false"}>${this.hang(()=>this.renderWall(this.items))}</div>${this.renderMore()}`}
    `}renderTagBar(e){const t=this.filters[e]??[];if(!this.chipTags.length&&!t.length)return u;const i=o=>this.setTags(e,sr(t,o));return d`<div class="wall-bar tags">
      <div class="tag-wrap" @keydown=${this.onTagKey}>
        <button class="chip tag-open" aria-haspopup="dialog" aria-expanded=${this.tagMenu?"true":"false"} @click=${this.toggleTagMenu}>
          <span aria-hidden="true" class="material-symbols-rounded">sell</span>All tags
          <span aria-hidden="true" class="material-symbols-rounded">expand_more</span></button>
        ${this.tagMenu?this.renderTagMenu(t,i):u}
      </div>
      <div class="chips" role="group" aria-label="Filter by tag">
        ${ar(this.chipTags,t).map(o=>d`<button class="chip" aria-pressed=${o.on?"true":"false"}
          @click=${()=>i(o.name)}>${Ci(o.name)}${o.on?d`<span aria-hidden="true" class="material-symbols-rounded">close</span>`:u}</button>`)}
      </div>
    </div>`}renderTagMenu(e,t){const{words:i,items:o}=this.tagMenu;return d`<div class="tag-menu" role="dialog" aria-label="Find a tag">
      <label class="tag-field">
        <span aria-hidden="true" class="material-symbols-rounded">search</span>
        <input type="text" placeholder="Search tags" aria-label="Search tags" autocomplete="off" spellcheck="false"
          @input=${a=>this.searchTags(a.target.value)} />
      </label>
      <div class="tag-list" role="group" aria-label="Tags">
        ${o===null?d`<div class="tag-none">Loading…</div>`:o.length===0?d`<div class="tag-none">${i?`No tag has “${i}” in it.`:"Nothing here is tagged yet."}</div>`:o.map(a=>{const s=e.includes(a.name);return d`<button role="menuitemcheckbox" aria-checked=${s?"true":"false"} @click=${()=>t(a.name)}>
                <span aria-hidden="true" class="material-symbols-rounded">${s?"check_box":"check_box_outline_blank"}</span>
                <span class="name">${Ci(a.name)}</span><span class="n">${a.count.toLocaleString()}</span></button>`})}
      </div>
      ${e.length?d`<div class="ffoot"><span>${e.length} picked</span>
        <button class="flink" @click=${()=>this.setTags(this.section,[])}>Clear</button></div>`:u}
    </div>`}renderGameFaces(){return d`<div class="chips game-faces" role="tablist" aria-label="Games">
      ${br.map(e=>d`<button
        class="chip"
        role="tab"
        aria-selected=${this.gameFace===e.id?"true":"false"}
        aria-pressed=${this.gameFace===e.id?"true":"false"}
        @click=${()=>this.pickGameFace(e.id)}
      >
        <span aria-hidden="true" class="material-symbols-rounded">${e.icon}</span>
        ${e.label}
      </button>`)}
    </div>`}pickGameFace(e){e!=="library"&&this.ensureView("gamebrowse"),this.gameFace=e}renderViewLoading(){return d`<div class="empty" role="status" aria-live="polite">
      <md-circular-progress indeterminate style="--md-circular-progress-size:36px"></md-circular-progress>
    </div>`}renderMore(){return this.atEnd?this.total>ae?d`<div class="more-end" role="status">That is everything: ${this.total.toLocaleString()} items.</div>`:u:d`<div class="more-sentinel" role="status" aria-live="polite">
      ${this.loadingMore?d`<span>Loading more…</span>`:d`<button class="more-btn" @click=${()=>void this.loadMore()}>Show more</button>`}
    </div>`}renderCollections(){const e=this.openCollection;return e?d`
        <div>
          <div class="grid-head">
            <h1 class="grid-title">${e.name}</h1>
            <span class="grid-count">${e.count} ${e.count===1?"item":"items"}</span>
            <button
              class="see-all"
              @click=${()=>{this.openCollection=null,this.items=[],this.total=0}}
            >
              <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">chevron_left</span>All
              collections
            </button>
            <button class="see-all" @click=${()=>void this.renameOpenCollection(e)}>Rename</button>
            <button class="see-all" @click=${()=>void this.deleteCollection(e)}>Delete</button>
          </div>
          ${this.items.length===0?d`<div class="empty">
                ${this.loading?"Loading…":"Nothing on this collection yet — add items from a tile's menu."}
              </div>`:d`<div class="collection-wall">${this.hang(()=>this.renderWall(this.items))}</div>`}
        </div>
      `:d`
      <div>
        <div class="grid-head">
          <button class="see-all" style="margin-left:0" @click=${()=>void this.newCollection()}>
            <span aria-hidden="true" class="material-symbols-rounded" style="font-size:16px;">add</span>New
          </button>
        </div>
        ${this.collections.length===0?d`<div class="empty">
              <span
                aria-hidden="true" class="material-symbols-rounded"
                style="font-size:40px; display:block; margin-bottom:12px;"
                >bookmarks</span
              >
              <div style="font-size:14px;">
                No collections yet. A collection is a list in an order you choose — a series to
                read through, a set to work along.
              </div>
            </div>`:d`<div class="grid" style=${this.gridStyle} role="list" aria-label="Collections">
              ${this.collections.map(t=>d`<div
                  class="tile"
                  role="listitem"
                  tabindex="0"
                  aria-label=${`${t.name}, ${t.count} ${t.count===1?"item":"items"}`}
                  @click=${()=>void this.openCollectionItems(t)}
                  @keydown=${i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),this.openCollectionItems(t))}}
                  @contextmenu=${i=>{i.preventDefault(),ue({x:i.clientX,y:i.clientY,title:t.name,items:[{label:"Open",icon:"open_in_full",run:()=>void this.openCollectionItems(t)},{label:"Rename…",icon:"edit",run:()=>void this.renameOpenCollection(t)},F,{label:"Delete collection",icon:"delete",danger:!0,hint:"the items stay in your library",run:()=>void this.deleteCollection(t)}]})}}
                >
                  <div
                    class="tile-media"
                    style="width:100%; aspect-ratio:1; background:var(--oppai-surface-2); display:grid; place-items:center;"
                  >
                    ${t.cover?d`<img src=${y.thumbURL(t.cover)} alt="" loading="lazy" />`:d`<span aria-hidden="true" class="material-symbols-rounded" style="font-size:34px; color:var(--oppai-text-dim);"
                          >bookmarks</span
                        >`}
                  </div>
                  <div class="tile-meta">
                    <div class="tile-title">${t.name}</div>
                    <div class="tile-tag">${t.count} ${t.count===1?"item":"items"}</div>
                  </div>
                </div>`)}
            </div>`}
      </div>
    `}get gridStyle(){return`--tile-min:${Ks[this.density]}px; --tile-cols:${Vs[this.density]};`}renderTile(e,t){var p;const i=te[e.kind],o=this.favorites.has(e.id),a=$i(e),s=this.selected.has(e.id),n=this.safe&&Ys(e.tags),l=ki(e),c=((p=this.flip)==null?void 0:p.id)===e.id?this.flip.page:0,h=e.kind==="image"?"":e.kind==="gif"?"GIF":c?`${c} / ${e.pageCount}`:a,m=`tile ${this.selectMode?"selecting":""} ${s?"selected":""} ${n?"veiled":""} ${c||sn(e,this.seenShapes.get(e.id))?"whole":""} ${!t.find&&(e.kind==="game"||!l)?"named":""}`;return d`
      <div
        class=${m}
        data-id=${e.id}
        role=${t.role??"button"}
        tabindex="0"
        aria-label=${`${e.title}${t.find?`. ${Ii(t.find,this.safe)}`:""}${a?`, ${a}`:""}, ${i.typeLabel}`}
        aria-pressed=${this.selectMode?s?"true":"false":u}
        @click=${f=>this.clickTile(f,e.id,t.list)}
        @keydown=${f=>{f.key!=="Enter"&&f.key!==" "||(f.preventDefault(),this.selectMode?this.toggleSelected(e.id):this.openItem(e.id,t.list))}}
        style=${t.style}
        @pointerenter=${e.kind==="comic"&&!n?f=>this.startFlip(e,f):u}
        @pointerleave=${e.kind==="comic"?()=>this.stopFlip():u}
      >
        <div class="tile-media" style="background:${Xn(e)};">
          ${l?d`<img loading="lazy" decoding="async" src=${this.tileSource(e,t.across??0)} alt=""
                @load=${f=>this.noteShape(e,f.currentTarget)}
                @error=${f=>{const b=f.currentTarget,x=y.thumbURL(e.id);b.getAttribute("src")!==x&&(b.src=x)}} />`:d`<div class="tile-overlay">
                <span aria-hidden="true" class="material-symbols-rounded" style="font-size:30px; color:#fff;"
                  >${i.icon}</span
                >
              </div>`}
          ${this.selectMode?d`<div class="select-check ${s?"on":""}">
                ${s?d`<span aria-hidden="true" class="material-symbols-rounded">check</span>`:u}
              </div>`:d`<button
                class="fav-btn ${o?"is-fav":""}"
                aria-label=${o?`Remove ${e.title} from favourites`:`Add ${e.title} to favourites`}
                aria-pressed=${o?"true":"false"}
                title=${o?"Remove from favourites":"Add to favourites"}
                @click=${f=>this.toggleFavorite(e.id,f)}
              >
                <span
                  aria-hidden="true" class="material-symbols-rounded ${o?"fill-icon":""}"
                  style="font-size:18px; color:${o?"#FF9DAE":"var(--oppai-on-pic)"};"
                  >${o?"favorite":"favorite_border"}</span
                >
              </button>`}
          ${t.find?this.renderFind(e,t.find):d`<span class="tile-name ${h?"badged":""}" aria-hidden="true">${e.title}</span>
              ${h?d`<span class="tile-stat">${h}</span>`:u}`}
        </div>
      </div>
    `}renderFind(e,t){const i=$i(e);return d`<span class="find-over" aria-hidden="true">
      <span class="find-play"><span class="material-symbols-rounded fill-icon">play_arrow</span></span>
      <span class="find-text"><span class="find-title">${e.title}</span><span class="find-why">${Ii(t,this.safe)}</span></span>
      ${i?d`<span class="find-long">${i}</span>`:u}
    </span>`}renderUpload(){return this.uploadOpen?d`
      <div class="scrim" @click=${this.toggleUpload}>
        <div class="dialog" @click=${e=>e.stopPropagation()}>
          <h2>Upload media</h2>
          <div
            class="dropzone ${this.dragActive?"drag":""}"
            @click=${this.browse}
            @dragover=${e=>{e.preventDefault(),this.dragActive=!0}}
            @dragleave=${()=>this.dragActive=!1}
            @drop=${this.onDrop}
          >
            <span aria-hidden="true" class="material-symbols-rounded" style="font-size:36px; display:block; margin-bottom:10px;"
              >upload_file</span
            >
            <div style="font-size:14px;">Drag files here, or click to browse</div>
            <div style="font-size:12px; color:var(--oppai-text-muted); margin-top:4px;">
              Photos, GIFs, videos, games, comics
            </div>
          </div>
          <button class="link-btn" @click=${this.openScrape}>or import from a URL</button>
          <div class="dialog-actions">
            <button class="btn-text" @click=${this.toggleUpload}>Cancel</button>
            <button class="btn-filled" @click=${this.browse}>Choose files</button>
          </div>
        </div>
      </div>
    `:u}};v.styles=[qe,It,cr,O`
      :host {
        display: flex;
        width: 100vw;
        height: 100vh;
        height: 100dvh;
        background: var(--oppai-bg);
        color: var(--oppai-text);
        overflow: hidden;
        position: relative;
        font-family: var(--oppai-font);
        --wall-gap: 4px;
      }
      button {
        font-family: inherit;
      }
      input::placeholder {
        color: var(--oppai-text-muted);
      }

      .avatar {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        border-radius: 50%;
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
        display: grid;
        place-items: center;
        font-size: 13px;
        font-weight: 700;
      }
      .account-text { min-width: 0; display: grid; }
      .account-name { font-size: 15px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .account-sub { font-size: 13px; color: var(--oppai-text-muted); }
      .search-clear {
        width: 40px;
        height: 40px;
        flex-shrink: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-field-dim);
      }
      .search-clear:hover { color: var(--oppai-field-ink); }
      .icon-btn {
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }

      /* ── The main column ─────────────────────────────────────────────── */
      .main-col {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        height: 100%;
        position: relative;
      }
      /* The library's header: the kinds as large words, its other places beside them, and
         how the wall is ordered. The workspaces (Chat, the studios) bring headers of
         their own in the same words. */
      header.top {
        flex-shrink: 0;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px 16px;
        padding: 14px 20px 12px;
      }
      header.top .words { flex: 0 1 auto; }
      .back-word { display: inline-flex; align-items: center; gap: 4px; }
      .back-word .material-symbols-rounded { font-size: 24px; }
      .h-title {
        font-size: clamp(21px, 1.85vw, 28px);
        font-weight: 600;
        letter-spacing: -0.02em;
        line-height: 44px;
        margin: 0;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      header.viewing { flex-wrap: nowrap; }
      header.viewing .h-title { flex: 1; }
      .place {
        height: 40px;
        padding: 0 8px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .place:hover { background: var(--oppai-nav-hover); }
      .place.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .place:disabled { opacity: 0.45; cursor: default; background: none; }
      :is(.place, .tool):focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }
      .places { display: flex; align-items: center; gap: 0; }
      .h-spacer { flex: 1; }
      .tools { display: flex; align-items: center; gap: 2px; flex-shrink: 0; }
      .tool {
        height: 40px;
        padding: 0 8px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: var(--oppai-text-dim);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font: inherit;
        font-size: 15px;
        font-weight: 500;
        white-space: nowrap;
        cursor: pointer;
        flex-shrink: 0;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .tool:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }
      .tool.icon { width: 40px; padding: 0; }
      .tool .material-symbols-rounded { font-size: 22px; }
      .tool.on { background: var(--oppai-primary); color: var(--oppai-on-primary); }
      .tool.who { width: 44px; }
      /* The Filters menu hangs off its button, under the header, so it never pushes
         the grid around while it is open. */
      .filters-wrap { position: relative; flex-shrink: 0; }
      .fbadge {
        min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px;
        background: var(--oppai-primary); color: var(--oppai-on-primary);
        font-size: 11px; font-weight: 700; display: grid; place-items: center;
      }
      .filters-pop {
        position: absolute; right: 0; top: 46px; z-index: 40;
        width: min(360px, calc(100vw - 32px));
        background: var(--oppai-surface-2); color: var(--oppai-text);
        border-radius: 16px;
        box-shadow: var(--oppai-shadow-pop);
        padding: 12px 14px 10px;
        animation: fpop .16s var(--oppai-ease-spring, ease-out);
      }
      @keyframes fpop { from { opacity: 0; transform: translateY(-6px); } }
      @media (prefers-reduced-motion: reduce) { .filters-pop { animation: none; } }
      .frow-label {
        font-size: 14px; font-weight: 600;
        color: var(--oppai-text-muted); margin: 14px 0 6px;
      }
      .frow-label:first-child { margin-top: 0; }
      .frow { display: flex; flex-wrap: wrap; gap: 6px; }
      .fchip {
        height: 36px; padding: 0 12px; border-radius: 10px; font: inherit; font-size: 14px; font-weight: 500;
        display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text-dim);
        border: 0;
      }
      .fchip:hover { color: var(--oppai-text); }
      .fchip.on {
        background: var(--oppai-primary); color: var(--oppai-on-primary);
      }
      .ffoot {
        display: flex; align-items: center; justify-content: space-between;
        margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--oppai-border-strong);
        font-size: 14px; color: var(--oppai-text-muted);
      }
      .flink {
        border: none; background: none; color: var(--oppai-primary-bright); font: inherit;
        font-size: 14px; font-weight: 600; cursor: pointer; padding: 8px 6px;
      }
      .flink:disabled { color: var(--oppai-text-muted); cursor: default; }
      /* What is under the header: the screen, and the month rail beside a wall. */
      .body { flex: 1; min-height: 0; display: flex; }
      main {
        flex: 1;
        min-width: 0;
        overflow-y: auto;
        padding: 8px 28px var(--oppai-dock-clear);
      }
      /* A wall runs to the edges; its words keep the header's margin. */
      main.wall-main { padding: 0 4px var(--oppai-dock-clear); scrollbar-width: thin; }
      .rail {
        width: 60px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 4px 0 var(--oppai-dock-clear);
        overflow-y: auto;
        scrollbar-width: none;
      }
      .rail::-webkit-scrollbar { display: none; }
      .rail button {
        flex: 0 1 44px;
        min-height: 28px;
        padding: 0 9px;
        border: 0;
        border-radius: 8px;
        background: none;
        color: var(--oppai-text-muted);
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
      }
      .rail button:hover { color: var(--oppai-text); }
      .rail button.on { flex-basis: 30px; margin: 4px 0; background: var(--oppai-primary); color: var(--oppai-on-primary); font-weight: 700; }
      .rail button:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 1px; }
      /* The shell's own dock, over the library's screens, Settings and Browse. */
      .shell-dock {
        position: absolute;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        width: min(1000px, calc(100% - 32px));
      }
      .shell-dock.short { width: auto; }
      /* Chat and the studios are full-bleed clients, not cards inside the library
         shell: they own their own scrolling regions, so the shell's padding and
         scrollbar would produce a nested-scroller feel and a visible inset frame. */
      /* An open item owns its foot, so its dock can stick to it. */
      main.viewing { padding: 0; }
      /* Browse keeps its sites in view at the top while its feed scrolls under them. */
      main.browsing { padding-top: 0; }
      main.flush {
        padding: 0;
        overflow: hidden;
      }

      /* ── Home ───────────────────────────────────────────────────────────
         One wall. It opens on something to watch, a row of videos hung larger than the
         rest, and then it is everything, newest first, with a row of something else hung
         between the rows now and then. */
      /* Fresh finds. The titles are always there: a row to choose from is read, not
         hovered over. */
      .strip.fresh { margin: 0 0 var(--wall-gap); }
      .strip.fresh .strip-title { font-size: 25px; font-weight: 700; letter-spacing: -0.02em; }
      .strip.fresh .strip-head { align-items: center; padding-bottom: 12px; }
      .strip.fresh .strip-row { scroll-snap-type: x proximity; scroll-padding-left: 0; }
      .strip.fresh .tile { scroll-snap-align: start; }
      .find-over {
        position: absolute;
        inset: auto 0 0 0;
        z-index: 1;
        display: flex;
        align-items: flex-end;
        gap: 14px;
        padding: 80px 18px 16px;
        color: var(--oppai-on-pic);
        background: linear-gradient(transparent, var(--oppai-pic-veil));
        pointer-events: none;
      }
      .find-play {
        width: 46px;
        height: 46px;
        flex-shrink: 0;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--oppai-on-pic);
        color: #3D1F17;
      }
      .find-play .material-symbols-rounded { font-size: 26px; }
      .find-text { flex: 1; min-width: 0; display: grid; gap: 2px; }
      .find-title { font-size: 19px; font-weight: 700; letter-spacing: -0.015em; line-height: 1.2; }
      .find-title, .find-why { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .find-why { font-size: 14px; }
      .find-long { flex-shrink: 0; font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; }

      /* A row hung between the wall's own: its own heading, scrolled sideways. */
      .strip { margin: 22px 0 26px; }
      .strip-head { display: flex; align-items: baseline; gap: 12px; padding: 0 16px 10px; }
      .strip-title { margin: 0; font-size: 21px; font-weight: 600; letter-spacing: -0.015em; white-space: nowrap; }
      .strip-sub {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--oppai-text-muted);
        font-size: 14px;
      }
      .strip-row { display: flex; gap: var(--wall-gap); overflow-x: auto; scrollbar-width: thin; }
      .strip-row > * { flex-shrink: 0; }
      .made {
        padding: 0; border: 0; overflow: hidden; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text-muted);
        display: grid; place-items: center;
      }
      .made img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .made:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: -3px; }
      .make {
        width: min(330px, 78vw); box-sizing: border-box; padding: 10px;
        display: flex; flex-direction: column; gap: 8px;
        background: var(--oppai-dock); color: var(--oppai-dock-ink);
      }
      .make textarea {
        flex: 1; min-height: 0; resize: none; padding: 12px 14px; border: 0; border-radius: 12px; outline: none;
        background: var(--oppai-field); color: var(--oppai-field-ink); font: inherit; font-size: 16px;
      }
      .make textarea::placeholder { color: var(--oppai-field-dim); opacity: 1; }
      .make textarea:focus-visible { box-shadow: inset 0 0 0 3px var(--oppai-dock); }
      .make button {
        height: 44px; border: 0; border-radius: 12px; cursor: pointer; flex-shrink: 0;
        display: flex; align-items: center; justify-content: center; gap: 8px;
        background: var(--oppai-dock-ink); color: var(--oppai-dock); font: inherit; font-size: 15px; font-weight: 600;
      }
      .make button:focus-visible { outline: 3px solid var(--oppai-field); outline-offset: 2px; }
      .make .material-symbols-rounded { font-size: 20px; }
      .sites { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px; }
      .site {
        height: 52px; padding: 0 20px; border: 0; border-radius: 14px; cursor: pointer;
        background: var(--oppai-surface); color: var(--oppai-text); font: inherit; font-size: 17px; font-weight: 600;
      }
      .site:hover { background: var(--oppai-nav-hover); }
      .site:focus-visible { outline: 3px solid var(--oppai-primary); outline-offset: 2px; }
      .see-all {
        margin-left: auto;
        padding: 6px 4px;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 2px;
        flex-shrink: 0;
      }
      .empty-home {
        display: grid;
        justify-items: center;
        gap: 10px;
        padding: 80px 20px;
        text-align: center;
        color: var(--oppai-text-muted);
      }
      .empty-home h2 { margin: 0; color: var(--oppai-text); font-size: 28px; font-weight: 600; letter-spacing: -0.02em; }
      .empty-home .material-symbols-rounded { font-size: 44px; color: var(--oppai-primary); }
      .empty-home .btn-filled { margin-top: 8px; display: inline-flex; align-items: center; gap: 6px; }
      .empty-home .btn-filled .material-symbols-rounded { font-size: 20px; color: inherit; }

      /* ── The wall ────────────────────────────────────────────────────── */
      .wall { display: flex; flex-direction: column; gap: var(--wall-gap); }
      /* A row off the screen is not laid out or painted until it is near it. Its height is
         written on it, so the scrollbar and the month rail are none the wiser, and a wall
         of a thousand pictures scrolls like one of thirty. */
      .wall-row { display: flex; gap: var(--wall-gap); content-visibility: auto; }
      /* One picture as tall as two rows, and the two rows. */
      .wall-row.right { flex-direction: row-reverse; }
      .block-hero { display: flex; flex: 0 0 auto; }
      .block-rows { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: var(--wall-gap); }
      .block-rows > div { display: flex; gap: var(--wall-gap); min-height: 0; }
      /* Above a wall: its tag chips, or how many a search found. */
      .wall-bar { display: flex; align-items: center; gap: 10px 14px; flex-wrap: wrap; padding: 0 16px 12px; }
      .wall-bar .chips { margin: 0; }
      /* The tags: a menu that searches all of them, and two rows of the most used. What
         does not fit in two rows is in the menu, so nothing is lost by cutting there. */
      .wall-bar.tags { flex-wrap: nowrap; align-items: flex-start; gap: 6px; }
      .wall-bar.tags .chips { flex: 1; min-width: 0; max-height: 78px; overflow: hidden; }
      .tag-wrap { position: relative; flex-shrink: 0; }
      .tag-open { background: var(--oppai-surface-2); color: var(--oppai-text); }
      .tag-menu {
        position: absolute; left: 0; top: calc(100% + 6px); z-index: 40;
        width: min(340px, calc(100vw - 32px)); box-sizing: border-box;
        padding: 10px; border-radius: 16px;
        background: var(--oppai-surface-2); color: var(--oppai-text);
        box-shadow: var(--oppai-shadow-pop);
        animation: fpop .16s var(--oppai-ease-spring, ease-out);
      }
      .tag-field { position: relative; display: block; }
      .tag-field .material-symbols-rounded {
        position: absolute; left: 12px; top: 12px; font-size: 20px; color: var(--oppai-field-dim); pointer-events: none;
      }
      .tag-field input {
        width: 100%; box-sizing: border-box; height: 44px; padding: 0 12px 0 40px; border: 0; border-radius: 12px;
        background: var(--oppai-field); color: var(--oppai-field-ink); font: inherit; font-size: 16px; outline: none;
      }
      .tag-field input::placeholder { color: var(--oppai-field-dim); opacity: 1; }
      .tag-field input:focus-visible { box-shadow: 0 0 0 3px var(--oppai-primary); }
      .tag-list { margin-top: 8px; max-height: min(340px, 46dvh); overflow-y: auto; scrollbar-width: thin; }
      .tag-list button {
        width: 100%; min-height: 40px; padding: 6px 10px; border: 0; border-radius: 10px; cursor: pointer;
        display: flex; align-items: center; gap: 10px; background: none; color: inherit;
        font: inherit; font-size: 15px; text-align: left;
      }
      .tag-list button:hover, .tag-list button:focus-visible { background: var(--oppai-nav-hover); outline: none; }
      .tag-list .material-symbols-rounded { font-size: 20px; color: var(--oppai-text-muted); }
      .tag-list [aria-checked="true"] .material-symbols-rounded { color: var(--oppai-primary); }
      .tag-list .name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tag-list .n { color: var(--oppai-text-muted); font-size: 13px; font-variant-numeric: tabular-nums; }
      .tag-none { padding: 14px 10px; color: var(--oppai-text-muted); font-size: 14px; }
      .wall-note { font-size: 15px; color: var(--oppai-text-dim); }
      .wall-note strong { color: var(--oppai-text); font-weight: 600; }

      /* ── The grid, which collections still are: covers of one shape ───── */
      .grid-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 18px;
        flex-wrap: wrap;
      }
      .grid-title {
        font-size: 20px;
        font-weight: 600;
        margin: 0;
      }
      .grid-count {
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      /* The end of what has loaded. The sentinel is what the observer watches; the
         button behind it is for anyone the observer does not reach. */
      .more-sentinel,
      .more-end {
        display: grid;
        place-items: center;
        padding: 28px 0 8px;
        font-size: 13px;
        color: var(--oppai-text-muted);
      }
      .more-btn {
        height: 40px;
        padding: 0 20px;
        border-radius: 12px;
        border: 0;
        background: var(--oppai-surface-2);
        color: var(--oppai-text);
        font-family: inherit;
        font-size: 15px;
        font-weight: 600;
        cursor: pointer;
      }
      .more-btn:hover {
        background: var(--oppai-nav-hover);
      }
      .chips {
        display: flex;
        gap: 6px;
        margin: 0 0 18px;
        flex-wrap: wrap;
      }
      /* The Games section's face strip sits above the tag chips. */
      .chips.game-faces {
        margin: 0 0 14px;
      }
      .chip {
        height: 36px;
        padding: 0 13px;
        border-radius: 10px;
        border: 0;
        background: var(--oppai-surface);
        color: var(--oppai-text-dim);
        font: inherit;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .chip:hover { color: var(--oppai-text); background: var(--oppai-nav-hover); }
      .chip .material-symbols-rounded { font-size: 17px; }
      /* A picked chip is inverted rather than tinted: on a wall of thumbnails, a tint is
         one more colour among many, and the inverse is the one thing that stands out. */
      .chip[aria-pressed="true"] {
        background: var(--oppai-primary);
        color: var(--oppai-on-primary);
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(var(--tile-min, 210px), 1fr));
        gap: 20px 14px;
      }
      .empty {
        text-align: center;
        padding: 80px 0;
        color: var(--oppai-text-muted);
      }

      /* Tiles. A hold opens the menu (see long-press.ts), so the browser's own
         hold behaviours — the image callout, a text selection — are switched off
         here rather than fighting it. */
      .tile {
        cursor: pointer;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        min-width: 0;
      }
      /* A focused tile has to be visible as such, now that one can be reached by
         keyboard. focus-visible rather than focus, so a mouse click does not leave a
         ring behind it. */
      .tile:focus {
        outline: none;
      }
      .tile:focus-visible .tile-media {
        outline: 3px solid var(--oppai-primary);
        outline-offset: 3px;
      }
      /* On a wall the pictures touch, so the ring goes inside: outside, its neighbours
         would cover two sides of it. */
      :is(.wall, .strip) .tile:focus-visible .tile-media::after {
        opacity: 1;
        box-shadow: inset 0 0 0 4px var(--oppai-on-pic), inset 0 0 0 7px #3D1F17;
      }
      :is(.wall, .strip) .tile:focus-visible .tile-media { outline: none; }
      .tile-media {
        position: relative;
        width: 100%;
        overflow: hidden;
      }
      .grid .tile-media { border-radius: 4px; }
      :is(.wall, .strip) .tile-media { height: 100%; }
      /* A shade along the foot, for the title and the badge to be read on. It comes with
         the title: at rest the wall is only pictures. */
      .tile-media::after {
        content: "";
        position: absolute;
        inset: 0;
        background: linear-gradient(180deg, rgba(44, 20, 14, 0.4) 0%, transparent 30%, transparent 55%, var(--oppai-pic-veil) 100%);
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }
      .tile:hover .tile-media::after, .tile.named .tile-media::after { opacity: 1; }
      .tile-media img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s var(--oppai-ease-emphasized);
      }
      /* Not on a wall: there a picture is hung whole, and growing it would trim it. */
      .grid .tile:hover .tile-media img { transform: scale(1.03); }
      /* One too long or too tall for any tile, and a comic's pages turning on its cover's. */
      .tile.whole .tile-media img { object-fit: contain; }
      .tile-name {
        position: absolute;
        left: 12px;
        right: 12px;
        bottom: 9px;
        z-index: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: var(--oppai-on-pic);
        font-size: 14px;
        font-weight: 600;
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }
      /* The badge has the corner; a title stops short of it. */
      .tile-name.badged { right: 84px; }
      .tile:hover .tile-name, .tile:focus-visible .tile-name, .tile.named .tile-name { opacity: 1; }
      .moment-tile {
        position: relative;
        flex: 0 0 auto;
        width: 232px;
        padding: 0;
        border: 0;
        overflow: hidden;
        background: var(--oppai-surface);
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .moment-tile img { display: block; width: 232px; height: 130px; object-fit: cover; background: #000; }
      .moment-tile.veiled img { filter: blur(22px) saturate(.6); }
      .moment-caption { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px 10px; }
      .moment-caption strong { font-size: 14px; font-variant-numeric: tabular-nums; color: var(--oppai-primary-bright); }
      .moment-caption span {
        font-size: 12px; color: var(--oppai-text-muted);
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      /* The safe toggle: a rated-explicit tile is a blur until it is switched off. */
      .tile.veiled .tile-media img {
        filter: blur(22px) saturate(.6);
        transform: scale(1.15);
      }
      .tile.veiled:hover .tile-media img { transform: scale(1.15); }
      .viewer-veil { filter: blur(30px) saturate(.5); pointer-events: none; }
      .tile-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        gap: 6px;
        opacity: 0.6;
      }
      .type-label {
        font: 600 10px ui-monospace, monospace;
        color: #fff;
        letter-spacing: 1px;
      }
      .fav-btn {
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 1;
        width: 32px;
        height: 32px;
        border-radius: 10px;
        background: rgba(44, 20, 14, 0.7);
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transform: scale(0.85);
        transition: opacity 0.2s ease, transform 0.2s var(--oppai-ease-spring),
          background 0.2s ease;
      }
      .tile:hover .fav-btn,
      .tile:focus-visible .fav-btn,
      .fav-btn.is-fav {
        opacity: 1;
        transform: scale(1);
      }
      .fav-btn:hover {
        background: rgba(44, 20, 14, 0.92);
      }
      .fav-btn:active .material-symbols-rounded {
        animation: oppai-pop 0.35s var(--oppai-ease-spring);
      }
      .tile-stat {
        position: absolute;
        z-index: 1;
        bottom: 8px;
        right: 8px;
        font-size: 13px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--oppai-on-pic);
        background: var(--oppai-pic-veil);
        padding: 3px 8px;
        border-radius: 6px;
      }
      .tile-meta {
        padding: 8px 2px 0;
      }
      .tile-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--oppai-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .tile-tag {
        font-size: 13px;
        color: var(--oppai-text-muted);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      /* ── The phone's More sheet ─────────────────────────────────────── */
      /* Above Libby's drawer (60), whose tab otherwise sat over the sheet's rows, and
         below the upload manager (150) and the menu (400). */
      .sheet-scrim {
        position: absolute;
        inset: 0;
        z-index: 80;
        background: var(--oppai-scrim);
        display: flex;
        align-items: flex-end;
        animation: oppai-fade-in 0.18s var(--oppai-ease-standard) both;
      }
      .sheet {
        width: 100%;
        max-height: 80%;
        overflow-y: auto;
        padding: 8px 12px calc(16px + env(safe-area-inset-bottom));
        border-radius: 24px 24px 0 0;
        background: var(--oppai-surface);
        box-shadow: var(--oppai-shadow-pop);
        animation: oppai-fade-in-up 0.26s var(--oppai-ease-emphasized) both;
      }
      .sheet-grip {
        width: 36px;
        height: 4px;
        margin: 4px auto 10px;
        border-radius: 2px;
        background: var(--oppai-border-strong);
      }
      .sheet-who {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 6px 8px 14px;
        border-bottom: 1px solid var(--oppai-border);
        margin-bottom: 6px;
      }
      .sheet-item {
        display: flex;
        align-items: center;
        gap: 14px;
        width: 100%;
        height: 50px;
        padding: 0 10px;
        border: none;
        border-radius: 12px;
        background: none;
        color: var(--oppai-text);
        font: inherit;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .sheet-item:hover { background: var(--oppai-surface-2); }
      .sheet-item .material-symbols-rounded { font-size: 22px; color: var(--oppai-text-dim); }
      .sheet-item.on .material-symbols-rounded { color: var(--oppai-primary-bright); }
      .sheet-item .sheet-note { margin-left: auto; font-size: 14px; color: var(--oppai-text-muted); }
      .sheet-item.danger, .sheet-item.danger .material-symbols-rounded { color: var(--oppai-error); }

      /* Upload dialog */
      .scrim {
        position: absolute;
        inset: 0;
        background: var(--oppai-scrim);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 80;
        animation: oppai-fade-in 0.2s var(--oppai-ease-standard) both;
      }
      .dialog {
        width: 480px;
        max-width: calc(100vw - 32px);
        background: var(--oppai-surface-2);
        border-radius: 28px;
        padding: 28px;
        box-shadow: 0 16px 48px rgba(0, 0, 0, 0.5);
        animation: oppai-scale-in 0.32s var(--oppai-ease-spring) both;
      }
      .dialog h2 {
        font-size: 20px;
        font-weight: 500;
        margin: 0 0 20px;
      }
      .dropzone {
        border: 1.5px dashed var(--oppai-border-strong);
        border-radius: 16px;
        padding: 40px 20px;
        text-align: center;
        color: var(--oppai-text-dim);
        cursor: pointer;
        transition: border-color 0.12s ease, background 0.12s ease;
      }
      .dropzone.drag {
        border-color: var(--oppai-primary);
        background: color-mix(in srgb, var(--oppai-primary) 12%, transparent);
      }
      .dialog-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 24px;
      }
      .btn-text {
        height: 40px;
        padding: 0 20px;
        border-radius: 20px;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .btn-filled {
        height: 40px;
        padding: 0 20px;
        border-radius: 12px;
        background: var(--oppai-primary);
        border: none;
        color: var(--oppai-on-primary);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .link-btn {
        display: block;
        margin: 14px auto 0;
        background: none;
        border: none;
        color: var(--oppai-primary-bright);
        font-size: 13px;
        cursor: pointer;
      }
      input[type="file"] {
        display: none;
      }

      /* Selection mode */
      .tile.selected .tile-media::after {
        opacity: 1;
        box-shadow: inset 0 0 0 5px var(--oppai-on-pic);
      }
      .select-check {
        position: absolute;
        top: 8px;
        left: 8px;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        background: rgba(44, 20, 14, 0.6);
        border: 2px solid var(--oppai-on-pic);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
      }
      .select-check.on { background: var(--oppai-on-pic); }
      .select-check .material-symbols-rounded {
        font-size: 18px;
        color: #3D1F17;
      }
      /* With something selected, the dock is what to do with it: there is one bar, and it
         is for whatever you are doing. */
      .bulk-bar {
        position: absolute;
        left: 50%;
        bottom: max(18px, calc(env(safe-area-inset-bottom) + 10px));
        transform: translateX(-50%);
        z-index: 25;
        max-width: calc(100% - 32px);
        overflow-x: auto;
        scrollbar-width: none;
      }
      .bulk-count { padding: 0 8px 0 12px; font-size: 16px; font-weight: 600; white-space: nowrap; }
      .download-area {
        position: absolute; right: 22px; bottom: var(--oppai-dock-clear); z-index: 24;
        width: min(360px, calc(100vw - 44px)); padding: 12px;
        border-radius: 18px; background: var(--oppai-surface-2); box-shadow: var(--oppai-shadow-pop);
        animation: oppai-scale-in .24s var(--oppai-ease-spring) both;
      }
      .download-heading { font-size: 12px; font-weight: 700; opacity: .72; padding: 0 4px 7px; }
      .download-row { display: flex; align-items: center; gap: 11px; min-height: 48px; padding: 5px 4px; }
      .download-row + .download-row { border-top: 1px solid var(--oppai-border); }
      .download-ring {
        width: 36px; height: 36px; flex: 0 0 36px; border-radius: 50%;
        display: grid; place-items: center; color: var(--oppai-primary-bright);
        background: conic-gradient(var(--oppai-primary) calc(var(--p) * 1turn), var(--oppai-border) 0);
        transition: background .8s linear; position: relative;
      }
      .download-ring::before { content: ""; position: absolute; inset: 3px; border-radius: 50%; background: var(--oppai-surface-2); }
      .download-ring span { position: relative; z-index: 1; font-size: 19px; }
      .download-copy { min-width: 0; flex: 1; }
      .download-title { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .download-status { font-size: 11px; opacity: .68; margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .download-dismiss { border: 0; background: none; color: inherit; opacity: .66; cursor: pointer; padding: 5px; }

      /* A phone: the header is the words alone, on one line that scrolls, and everything
         else is in the dock's two rows — the search with the wall's own menu in it, and
         under it the way around, Add, and More. Dynamic viewport units follow collapsing
         browser chrome; safe-area padding keeps the dock above home indicators. */
      .phone-only { display: none !important; }
      @media (max-width: 1240px) {
        header.top .words { flex: 1 1 auto; }
        /* The order's name is on the button and in its menu; spelled out in the header it
           pushed the tools onto a second row. */
        .tools .sort-name { display: none; }
      }
      @media (max-width: 1120px) {
        header.top { column-gap: 8px; }
        header.top .word { font-size: 19px; }
        header.top .word sup { display: none; }
      }
      /* Two rows on purpose, rather than wherever the words happened to run out: the kinds,
         and under them the other places with the tools at the far end. */
      @media (min-width: 701px) and (max-width: 960px) {
        header.top:not(.viewing) .words { flex: 1 0 calc(100% - 60px); }
        header.top:not(.viewing) .h-spacer { display: none; }
        header.top:not(.viewing) .tools { margin-left: auto; }
      }
      @media (max-width: 700px) {
        :host {
          height: 100dvh;
          min-height: -webkit-fill-available;
          --oppai-dock-clear: calc(164px + env(safe-area-inset-bottom));
        }
        .phone-only { display: flex !important; }
        .desk-only { display: none !important; }
        header.top {
          flex-wrap: nowrap;
          gap: 12px;
          padding: calc(env(safe-area-inset-top) + 8px) 0 8px 14px;
        }
        header.top .words { padding-right: 14px; }
        header.viewing { padding-right: 8px; }
        .places { display: contents; }
        .places .place { padding: 0; font-size: 24px; letter-spacing: -0.02em; line-height: 44px; color: var(--oppai-word-off); }
        .places .place.on { background: none; color: var(--oppai-text); }
        main { padding: 4px 14px var(--oppai-dock-clear); }
        main.wall-main { padding: 0 0 var(--oppai-dock-clear); }
        main.flush { padding: 0; }
        .rail { display: none; }
        .shell-dock, .shell-dock.short { width: calc(100% - 20px); bottom: calc(env(safe-area-inset-bottom) + 10px); }
        .dock-field { height: 48px; }
        .shell-dock .dock-btn { width: 48px; height: 48px; }
        .shell-dock.short .dock-btn { display: none; }
        .shell-dock .filters-wrap { margin-right: -8px; position: static; }
        .shell-dock .filters-pop { left: 0; right: 0; top: auto; bottom: calc(100% + 8px); width: auto; max-height: 62dvh; overflow-y: auto; }
        .shell-dock .tool { color: var(--oppai-field-ink); }
        .shell-dock .tool.on { background: var(--oppai-go); color: var(--oppai-go-ink); }
        .grid { grid-template-columns: repeat(var(--tile-cols, 2), minmax(0, 1fr)); gap: 14px 8px; }
        .strip.fresh { margin-top: 2px; }
        .strip.fresh .strip-title { font-size: 21px; }
        .find-over { gap: 11px; padding: 56px 13px 12px; }
        .find-play { width: 38px; height: 38px; }
        .find-play .material-symbols-rounded { font-size: 22px; }
        .find-title { font-size: 16px; }
        .find-why { font-size: 13px; }
        .wall-bar { padding: 0 12px 10px; }
        .wall-bar .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; }
        .wall-bar.tags { flex-wrap: nowrap; padding-right: 0; }
        .wall-bar.tags .chips { max-height: none; padding-right: 12px; }
        .chip { height: 40px; }
        .tag-menu { left: 0; width: calc(100vw - 24px); }
        .bulk-bar { width: calc(100% - 20px); max-width: none; flex-wrap: wrap; justify-content: center; }
        .download-area { right: 10px; }
      }
    `];w([I({attribute:!1})],v.prototype,"user",2);w([g()],v.prototype,"items",2);w([g()],v.prototype,"total",2);w([g()],v.prototype,"sort",2);w([g()],v.prototype,"shuffleSeed",2);w([g()],v.prototype,"stats",2);w([g()],v.prototype,"home",2);w([g()],v.prototype,"freshBusy",2);w([g()],v.prototype,"viewerStartAt",2);w([g()],v.prototype,"safe",2);w([g()],v.prototype,"chipTags",2);w([g()],v.prototype,"tagMenu",2);w([g()],v.prototype,"collections",2);w([g()],v.prototype,"gameFace",2);w([g()],v.prototype,"openCollection",2);w([g()],v.prototype,"recents",2);w([g()],v.prototype,"loading",2);w([g()],v.prototype,"loadingMore",2);w([g()],v.prototype,"viewReady",2);w([g()],v.prototype,"months",2);w([g()],v.prototype,"startAt",2);w([g()],v.prototype,"railOn",2);w([g()],v.prototype,"wallWidth",2);w([g()],v.prototype,"section",2);w([g()],v.prototype,"density",2);w([g()],v.prototype,"createRequest",2);w([g()],v.prototype,"browseAt",2);w([g()],v.prototype,"moreOpen",2);w([g()],v.prototype,"selectedId",2);w([g()],v.prototype,"editMediaId",2);w([g()],v.prototype,"settingsTab",2);w([g()],v.prototype,"settingsPart",2);w([g()],v.prototype,"chatSettings",2);w([g()],v.prototype,"search",2);w([g()],v.prototype,"filters",2);w([g()],v.prototype,"refine",2);w([g()],v.prototype,"filtersOpen",2);w([g()],v.prototype,"favorites",2);w([g()],v.prototype,"uploadOpen",2);w([g()],v.prototype,"dragActive",2);w([g()],v.prototype,"selectMode",2);w([g()],v.prototype,"selected",2);w([g()],v.prototype,"busy",2);w([g()],v.prototype,"downloads",2);w([g()],v.prototype,"browseFrame",2);w([g()],v.prototype,"flip",2);v=w([Q("oppai-library")],v);var wr=Object.defineProperty,xr=Object.getOwnPropertyDescriptor,Ke=(e,t,i,o)=>{for(var a=o>1?void 0:o?xr(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&wr(t,i,a),a};let de=class extends P{constructor(){super(...arguments),this.entries=[],this.open=!1,this.dismissed=!1,this.warnOnLeave=e=>{this.entries.some(t=>t.state==="uploading"||t.state==="processing")&&(e.preventDefault(),e.returnValue="")},this.toggle=()=>{this.open=!this.open,!this.open&&!this.entries.some(e=>D(e.state))&&(this.dismissed=!0)},this.close=e=>{e.stopPropagation(),this.dismissed=!0,this.open=!1}}connectedCallback(){super.connectedCallback(),Dt(this,"upload manager"),this.unsubscribe=M.subscribe(e=>{e.some(t=>D(t.state))&&this.entries.every(t=>!D(t.state))&&(this.dismissed=!1,this.open=!0),this.entries=e}),M.restore(),window.addEventListener("beforeunload",this.warnOnLeave)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this.unsubscribe)==null||e.call(this),window.removeEventListener("beforeunload",this.warnOnLeave)}render(){if(!this.entries.length||this.dismissed)return u;const e=this.entries.filter(a=>D(a.state)),t=this.entries.filter(a=>a.state==="failed"),i=this.entries.filter(a=>a.state==="completed"),o=e.length?`${e.length} upload${e.length===1?"":"s"} in progress`:t.length?`${t.length} upload${t.length===1?"":"s"} failed`:`${i.length} upload${i.length===1?"":"s"} finished`;return d`
      <section class="dock libby-enter" aria-label="Uploads">
        <header @click=${this.toggle}>
          <span class="material-symbols-rounded">${e.length?"cloud_upload":t.length?"error":"cloud_done"}</span>
          <span class="title">Uploads <span class="sub">${o}</span></span>
          <button class="icon-btn" aria-label=${this.open?"Collapse":"Expand"} @click=${this.toggle}>
            <span class="material-symbols-rounded">${this.open?"expand_more":"expand_less"}</span>
          </button>
          <button class="icon-btn" aria-label="Hide uploads" @click=${this.close}>
            <span class="material-symbols-rounded">close</span>
          </button>
        </header>
        <div class="body-wrap ${this.open?"open":""}">
          <div class="body">
            <div class="list">${this.entries.map(a=>this.renderRow(a))}</div>
            <footer>
              <span class="hint">${e.length?"One at a time, in order.":"Finished uploads stay here until cleared."}</span>
              <button class="link" ?disabled=${!this.entries.some(a=>K(a.state))}
                @click=${()=>M.clearFinished()}>
                Clear finished
              </button>
            </footer>
          </div>
        </div>
      </section>
    `}renderRow(e){const t=Math.round(Mn(e)*100),i=An(e.bytesPerSecond),o=Ln(e.etaSeconds);return d`
      <div class="row">
        <div class="name" title=${e.name}>${e.name}</div>
        <div class="controls">
          ${wn(e)?d`<button class="icon-btn" aria-label="Pause" @click=${()=>M.pause(e.id)}>
            <span class="material-symbols-rounded">pause</span></button>`:u}
          ${xn(e)?d`<button class="icon-btn" aria-label="Resume" @click=${()=>M.resume(e.id)}>
            <span class="material-symbols-rounded">play_arrow</span></button>`:u}
          ${kn(e)?d`<button class="icon-btn" aria-label="Retry" @click=${()=>M.retry(e.id)}>
            <span class="material-symbols-rounded">refresh</span></button>`:u}
          ${e.state==="completed"&&e.mediaId?d`<button class="icon-btn" aria-label="Open in the library" @click=${()=>this.openItem(e)}>
                <span class="material-symbols-rounded">open_in_new</span></button>`:u}
          ${e.state==="queued"||e.state==="paused"?d`
              <button class="icon-btn" aria-label="Move up" @click=${()=>M.move(e.id,-1)}>
                <span class="material-symbols-rounded">arrow_upward</span></button>
              <button class="icon-btn" aria-label="Move down" @click=${()=>M.move(e.id,1)}>
                <span class="material-symbols-rounded">arrow_downward</span></button>`:u}
          ${$n(e)?d`<button class="icon-btn" aria-label="Cancel" @click=${()=>M.cancel(e.id)}>
            <span class="material-symbols-rounded">stop_circle</span></button>`:u}
          ${Sn(e)?d`<button class="icon-btn" aria-label="Remove" @click=${()=>M.remove(e.id)}>
            <span class="material-symbols-rounded">close</span></button>`:u}
        </div>
        <div class="bar ${e.state==="failed"?"failed":e.state==="completed"?"done":""}">
          <span style="width:${t}%"></span>
        </div>
        <div class="meta">
          ${_n(e)}
          <span class="sep">·</span>${Ue(e.sentBytes)} of ${Ue(e.size)} (${t}%)
          <span class="sep">·</span>${e.destination}
          ${e.mime?d`<span class="sep">·</span>${e.mime}`:u}
          ${i?d`<span class="sep">·</span>${i}`:u}
          ${o?d`<span class="sep">·</span>${o}`:u}
          ${e.retries?d`<span class="sep">·</span>${e.retries} retr${e.retries===1?"y":"ies"}`:u}
        </div>
        ${e.needsFile?d`<div class="err">The server still has ${Ue(e.sentBytes)} of this. Choose the same file again to carry on.</div>`:u}
        ${e.error?d`<div class="err">${e.error}</div>`:u}
      </div>
    `}openItem(e){e.mediaId&&this.dispatchEvent(new CustomEvent("open-media",{detail:{id:e.mediaId},bubbles:!0,composed:!0}))}};de.styles=[It,O`
    :host { display: contents; }

    .dock {
      position: fixed;
      right: 16px;
      /* Clear of the dock, which runs along the foot of every screen, and of the home
         indicator under it. */
      bottom: calc(env(safe-area-inset-bottom) + var(--oppai-dock-clear, 112px));
      z-index: 150;
      width: min(420px, calc(100vw - 32px));
      background: var(--oppai-surface, #1b1b1f);
      color: var(--oppai-text, #e5e1e6);
      border-radius: 16px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, .45);
      overflow: hidden;
      font-size: 13px;
    }
    @media (max-width: 600px) {
      .dock { right: 8px; left: 8px; width: auto; bottom: calc(env(safe-area-inset-bottom) + 156px); }
    }

    header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      cursor: pointer;
      user-select: none;
    }
    header .title { flex: 1; font-weight: 600; }
    header .sub { color: var(--oppai-text-muted, #a5a0a8); font-weight: 400; font-size: 12px; }

    .icon-btn {
      background: none;
      border: 0;
      color: inherit;
      cursor: pointer;
      padding: 4px;
      border-radius: 999px;
      display: grid;
      place-items: center;
      line-height: 1;
    }
    .icon-btn:hover { background: rgba(255, 255, 255, .08); }
    .icon-btn[disabled] { opacity: .35; cursor: default; }
    .material-symbols-rounded { font-family: "Material Symbols Rounded"; font-size: 20px; }

    /* Collapse without measuring anything: a grid row animating 0fr → 1fr needs no
       height, forces no per-frame layout, and reflows nothing beneath it. */
    .body-wrap {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows .18s ease;
    }
    .body-wrap.open { grid-template-rows: 1fr; }
    .body { overflow: hidden; }
    .list { max-height: min(52vh, 420px); overflow-y: auto; }
    @media (prefers-reduced-motion: reduce) { .body-wrap { transition: none; } }

    .row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 4px 8px;
      padding: 10px 12px;
      border-top: 1px solid var(--oppai-outline, #49454f);
    }
    .name {
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .meta { grid-column: 1 / -1; color: var(--oppai-text-muted, #a5a0a8); font-size: 12px; }
    .meta .sep { opacity: .5; margin: 0 6px; }
    .err { grid-column: 1 / -1; color: var(--oppai-error, #f2b8b5); font-size: 12px; }
    .controls { display: flex; gap: 2px; align-items: center; }

    .bar {
      grid-column: 1 / -1;
      height: 4px;
      border-radius: 999px;
      background: rgba(255, 255, 255, .12);
      overflow: hidden;
    }
    .bar > span {
      display: block;
      height: 100%;
      background: var(--oppai-primary, #cfbcff);
      transition: width .2s linear;
    }
    .bar.failed > span { background: var(--oppai-error, #f2b8b5); }
    .bar.done > span { background: var(--oppai-success, #7ddc9a); }
    @media (prefers-reduced-motion: reduce) { .bar > span { transition: none; } }

    footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      border-top: 1px solid var(--oppai-outline, #49454f);
    }
    .link {
      background: none;
      border: 0;
      color: var(--oppai-primary, #cfbcff);
      cursor: pointer;
      font: inherit;
      padding: 4px;
    }
    .hint { color: var(--oppai-text-muted, #a5a0a8); font-size: 12px; }
  `];Ke([g()],de.prototype,"entries",2);Ke([g()],de.prototype,"open",2);Ke([g()],de.prototype,"dismissed",2);de=Ke([Q("oppai-upload-manager")],de);var kr=Object.defineProperty,$r=Object.getOwnPropertyDescriptor,N=(e,t,i,o)=>{for(var a=o>1?void 0:o?$r(t,i):t,s=e.length-1,n;s>=0;s--)(n=e[s])&&(a=(o?n(t,i,a):n(a))||a);return o&&a&&kr(t,i,a),a};const Sr=6e4;let L=class extends P{constructor(){super(...arguments),this.user=null,this.ready=!1,this.mascotMessage="",this.mascotTone="success",this.mascotEmotion="",this.mascotIntensity=0,this.mascotActivity="",this.typed="",this.beat=0,this.onMascot=e=>{const t=e.detail;this.mascotMessage=t.message,this.mascotTone=t.tone,this.mascotEmotion=t.emotion??"",this.mascotIntensity=t.intensity??0,this.mascotActivity=t.activity??"",this.beat++,this.typeLine(t.message),this.mascotTimer&&clearTimeout(this.mascotTimer),this.mascotTimer=window.setTimeout(()=>this.mascotMessage="",5e3+oi(t.message))},this.onImported=e=>{const t=e.detail??{},i=Math.max(1,t.count??1),o=Fa(i>1?2:1),a=Ya({...t,count:i},{intensity:o});$(a.message,"success",{emotion:a.emotion,intensity:a.intensity})},this.onLibbyPref=()=>this.requestUpdate(),this.onLogout=()=>{this.user=null,this.stopProbe()},this.onVisible=()=>{document.visibilityState==="visible"&&this.user&&this.probe()}}connectedCallback(){super.connectedCallback(),Dt(this,"app shell"),window.addEventListener("oppai-logout",this.onLogout),window.addEventListener("oppai-mascot",this.onMascot),window.addEventListener("oppai-libby-pref",this.onLibbyPref),window.addEventListener("imported",this.onImported),document.addEventListener("visibilitychange",this.onVisible),this.bootstrap()}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("oppai-logout",this.onLogout),window.removeEventListener("oppai-mascot",this.onMascot),window.removeEventListener("oppai-libby-pref",this.onLibbyPref),window.removeEventListener("imported",this.onImported),document.removeEventListener("visibilitychange",this.onVisible),this.stopProbe(),this.mascotTimer&&clearTimeout(this.mascotTimer),this.typeTimer&&cancelAnimationFrame(this.typeTimer)}typeLine(e){if(this.typeTimer&&cancelAnimationFrame(this.typeTimer),window.matchMedia("(prefers-reduced-motion: reduce)").matches){this.typed=e;return}const t=oi(e),i=performance.now();this.typed="";const o=()=>{const a=Math.min(1,(performance.now()-i)/Math.max(1,t));this.typed=e.slice(0,Math.ceil(e.length*a)),a<1?this.typeTimer=requestAnimationFrame(o):this.typeTimer=void 0};this.typeTimer=requestAnimationFrame(o)}async bootstrap(){if(X())try{this.user=await y.me(),this.startProbe(),it()}catch{xe(null)}this.ready=!0}async probe(){if(X())try{await y.me(),it()}catch{}}startProbe(){this.stopProbe(),this.probeTimer=window.setInterval(()=>void this.probe(),Sr)}stopProbe(){this.probeTimer&&(clearInterval(this.probeTimer),this.probeTimer=void 0)}onLoggedIn(e){this.mascotMessage="",this.user=e.detail,this.startProbe(),it()}async logout(){try{await y.logout()}catch{}xe(null),this.user=null,this.stopProbe()}renderSnackbar(){return this.mascotMessage?d`<div class="snackbar ${this.mascotTone}"
      role=${this.mascotTone==="error"?"alert":"status"}>
      <span class="material-symbols-rounded" aria-hidden="true"
        >${this.mascotTone==="error"?"error":"check_circle"}</span>
      <span>${this.mascotMessage}</span>
    </div>`:null}render(){const e=ze()&&!this.user,t=re(),i=this.mascotEmotion?{emotion:this.mascotEmotion,intensity:this.mascotIntensity||1}:Ma(this.mascotMessage),o=this.mascotActivity||(this.mascotTone==="error"?"startled":""),a=_a(i.emotion,Aa(i.intensity),void 0,o),s=this.typed.length>=this.mascotMessage.length,n=this.mascotTone==="error"?"libby-startle":"libby-speak",l=e?this.renderSnackbar():this.mascotMessage?d`<div class="mascot-talk libby-enter ${this.mascotTone} ${t?"plain":""}">
          <div class="speech" role=${this.mascotTone==="error"?"alert":"status"}
            aria-label=${this.mascotMessage}>
            ${t?null:d`<span class="libby-name">Libby</span>`}
            <span class="line" aria-hidden="true"
              ><span class="ghost">${this.mascotMessage}<span class="caret">▼</span></span
              ><span class="shown">${this.typed}${s?d`<span class="caret libby-caret">▼</span>`:null}</span
            ></span>
          </div>
          ${t?null:d`<span class="pixel-sprite libby-breathe">${qi(`${this.beat}-${i.emotion}-${i.intensity}-${o}`,d`<img class=${n} src=${a[0]} data-fallback-index="0"
                  alt=${`Libby feeling ${i.emotion}`}
                  @error=${c=>Pa(c.target,a)} />`)}</span>`}
        </div>`:null;return this.ready?this.user?d`<oppai-library
      .user=${this.user}
      @logout=${this.logout}
    ></oppai-library><oppai-upload-manager></oppai-upload-manager>${l}`:(z(()=>import("./login-SKsuWMfn.js"),__vite__mapDeps([11,10,5,1]),import.meta.url),d`<oppai-login @logged-in=${this.onLoggedIn}></oppai-login>`):d`<div class="center"><md-circular-progress indeterminate></md-circular-progress></div>${l}`}};L.styles=[eo,O`
    :host { display: block; min-height: 100vh; min-height: 100dvh; }
    .center { display: grid; place-items: center; height: 100vh; height: 100dvh; }

    /* Libby's pop-up follows the peach pixel dialogue reference: warm paper, dark
       stepped outline, coral lower edge and a pointed lower-right tail. Her sprite
       remains beside it as the speaker instead of being replaced by a toast icon. */
    .mascot-talk {
      position: fixed;
      right: 18px;
      /* Over the foot of the page and clear of the dock. She stood under the header, on
         top of whatever buttons were there: an open item's, most of all, for the five
         seconds after opening it, which is when they are wanted. */
      bottom: calc(var(--oppai-dock-clear, 104px) + 6px);
      z-index: 200;
      display: flex;
      align-items: flex-end;
      gap: 0;
      pointer-events: none;
      --pixel-ink: #29262a;
      --pixel-bg: #f3bd86;
      --pixel-bg-top: #f7c994;
      --pixel-shadow: #c96f5b;
      --pixel-accent: #7b3f2e;
    }
    .mascot-talk.error { --pixel-ink: #6f2928; --pixel-accent: #8d302d; }

    /* The sprite stands cleanly beside the box. The reference's tail points toward
       this space, so framing her in a second box would make two competing bubbles. */
    .pixel-sprite {
      flex: 0 0 auto;
      position: relative;
      width: 96px;
      height: 132px;
      margin-left: 14px;
    }
    .pixel-sprite img {
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: bottom center;
      filter: drop-shadow(0 5px 5px rgba(0,0,0,.3));
      transform-origin: 50% 100%;
    }

    .speech {
      position: relative;
      max-width: min(330px, 55vw);
      margin: 0 0 20px 0;
      padding: 13px 16px 17px;
      background: linear-gradient(180deg, var(--pixel-bg-top), var(--pixel-bg));
      color: #35282a;
      border: 3px solid var(--pixel-ink);
      border-radius: 6px;
      box-shadow:
        inset 0 0 0 2px rgba(255, 225, 183, .42),
        inset 0 -5px 0 var(--pixel-shadow),
        0 3px 0 var(--pixel-shadow);
      font: 500 13px/1.5 ui-monospace, "Cascadia Mono", Consolas, "DejaVu Sans Mono", monospace;
      letter-spacing: .02em;
    }
    /* Two clipped layers make the outlined, lower-right speech tail from the
       reference. The fill sits inside the dark silhouette and inherits its peach. */
    .speech::before,
    .speech::after {
      content: "";
      position: absolute;
      clip-path: polygon(0 0, 100% 100%, 74% 0);
    }
    .speech::before { right: -16px; bottom: -17px; width: 27px; height: 31px; background: var(--pixel-ink); }
    .speech::after { right: -10px; bottom: -10px; width: 18px; height: 23px; background: var(--pixel-shadow); }
    /* Libby hidden: the frame alone, without the sprite's footprint. */
    .mascot-talk.plain .speech::before,
    .mascot-talk.plain .speech::after { display: none; }

    .libby-name {
      display: block;
      margin-bottom: 3px;
      color: var(--pixel-accent);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: .14em;
      text-transform: uppercase;
    }
    /* The box is sized by the *whole* line from the first frame, with the typed
       portion laid over the top. Without this it grows a character at a time — and
       since the pop-up is anchored to the right edge, a growing box drags itself and
       her portrait leftwards across the screen for the length of the animation. The
       ghost is what a dialogue box's fixed frame is, done in flow layout. */
    .line { position: relative; display: block; }
    .ghost { visibility: hidden; }
    .shown { position: absolute; inset: 0; }
    /* The "there is more" marker every dialogue box has. It appears only once the
       line has finished typing, so it means what it looks like it means — and the
       ghost reserves its width so its arrival cannot reflow the last word. */
    .caret {
      display: inline-block;
      margin-left: 4px;
      color: var(--pixel-accent);
      font-size: 11px;
    }

    @media (max-width: 600px) {
      .mascot-talk { right: 14px; }
      .pixel-sprite { width: 70px; height: 96px; margin-left: 10px; }
      .speech { max-width: 66vw; padding: 10px 12px 14px; font-size: 12px; }
    }

    /* ── Standard errors ──────────────────────────────────────────────────
       The incognito error surface: an ordinary snackbar, bottom-centre, in the
       app's own colours.

       Hiding Libby already drops her artwork and her name, but what is left is
       still a peach pixel dialogue box that types its line out — which is a
       character even with nobody in it. Under the disguise that is exactly
       wrong, so this is a different element rather than the same one with the
       sprite removed: no typing, no caret, no tail, and it appears where a
       notification appears rather than where a mascot stands. */
    .snackbar {
      position: fixed;
      left: 50%;
      bottom: calc(env(safe-area-inset-bottom) + var(--oppai-dock-clear, 112px));
      z-index: 200;
      transform: translateX(-50%);
      max-width: min(520px, calc(100vw - 32px));
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 8px;
      background: #323232;
      color: #fff;
      box-shadow: 0 6px 22px rgba(0, 0, 0, 0.4);
      font: 400 14px/1.45 var(--oppai-font);
      animation: oppai-snackbar-in 0.18s ease-out both;
    }
    .snackbar.error { background: #b3261e; }
    .snackbar .material-symbols-rounded { font-size: 19px; flex: 0 0 auto; }
    @keyframes oppai-snackbar-in {
      from { opacity: 0; transform: translate(-50%, 12px); }
      to { opacity: 1; transform: translate(-50%, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .snackbar { animation: none; }
    }
  `];N([g()],L.prototype,"user",2);N([g()],L.prototype,"ready",2);N([g()],L.prototype,"mascotMessage",2);N([g()],L.prototype,"mascotTone",2);N([g()],L.prototype,"mascotEmotion",2);N([g()],L.prototype,"mascotIntensity",2);N([g()],L.prototype,"mascotActivity",2);N([g()],L.prototype,"typed",2);N([g()],L.prototype,"beat",2);L=N([Q("oppai-app")],L);const _o=document.createElement("style");_o.textContent=da;document.head.appendChild(_o);document.adoptedStyleSheets=[...document.adoptedStyleSheets,la.styleSheet];Ct(oe());Ji(pa());ua();export{Lr as $,u as A,mi as B,Qr as C,ln as D,Dt as E,Oi as F,Ki as G,zr as H,ti as I,ue as J,jn as K,F as L,Kn as M,bs as N,Ts as O,Is as P,Tt as Q,ea as R,B as S,St as T,z as U,Xi as V,Ds as W,_r as X,Zr as Y,gs as Z,Ee as _,P as a,er as a$,Xr as a0,tl as a1,Na as a2,Oa as a3,Wr as a4,Ot as a5,co as a6,qr as a7,is as a8,Rr as a9,pl as aA,hl as aB,oe as aC,Et as aD,il as aE,Sa as aF,jr as aG,Kr as aH,hs as aI,wi as aJ,Jr as aK,ca as aL,Ct as aM,ha as aN,Ji as aO,Vr as aP,ol as aQ,Fr as aR,ao as aS,Ua as aT,Gr as aU,te as aV,ft as aW,al as aX,nl as aY,rl as aZ,sl as a_,Pr as aa,Mr as ab,wa as ac,xa as ad,Dr as ae,Nr as af,Vi as ag,Yr as ah,_ as ai,Br as aj,Hr as ak,ie as al,Ur as am,hi as an,Bs as ao,Fs as ap,Rs as aq,Ps as ar,go as as,Ls as at,zs as au,Ms as av,ll as aw,ml as ax,ul as ay,dl as az,d as b,me as b0,ki as b1,Xn as b2,Qn as b3,cl as b4,or as b5,Zn as b6,ir as b7,$i as b8,oa as b9,ta as ba,Qo as bb,Ar as bc,ya as bd,Ma as c,ze as d,y as e,_a as f,Z as g,re as h,O as i,qi as j,Pa as k,Be as l,$ as m,We as n,rr as o,Aa as p,qe as q,It as r,xe as s,Q as t,eo as u,g as v,I as w,el as x,cr as y,Vn as z};
