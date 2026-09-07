"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Fe=globalThis,Et=Fe.ShadowRoot&&(Fe.ShadyCSS===void 0||Fe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,At=Symbol(),Kt=new WeakMap;let Fs=class{constructor(e,s,n){if(this._$cssResult$=true,n!==At)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Et&&e===void 0){const n=s!==void 0&&s.length===1;n&&(e=Kt.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Kt.set(s,e))}return e}toString(){return this.cssText}};const Tn=t=>new Fs(typeof t=="string"?t:t+"",void 0,At),Ws=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((n,i,a)=>n+(o=>{if(o._$cssResult$===true)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[a+1],t[0]);return new Fs(s,t,At)},Dn=(t,e)=>{if(Et)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const n=document.createElement("style"),i=Fe.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=s.cssText,t.appendChild(n)}},qt=Et?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const n of e.cssRules)s+=n.cssText;return Tn(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Cn,defineProperty:Mn,getOwnPropertyDescriptor:Rn,getOwnPropertyNames:On,getOwnPropertySymbols:Nn,getPrototypeOf:In}=Object,Ze=globalThis,Zt=Ze.trustedTypes,Ln=Zt?Zt.emptyScript:"",Fn=Ze.reactiveElementPolyfillSupport,be=(t,e)=>t,Pe={toAttribute(t,e){switch(e){case Boolean:t=t?Ln:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},zt=(t,e)=>!Cn(t,e),Gt={attribute:true,type:String,converter:Pe,reflect:false,useDefault:false,hasChanged:zt};Symbol.metadata??=Symbol("metadata"),Ze.litPropertyMetadata??=new WeakMap;let oe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=Gt){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(e,s),!s.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(e,n,s);i!==void 0&&Mn(this.prototype,e,i)}}static getPropertyDescriptor(e,s,n){const{get:i,set:a}=Rn(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:i,set(o){const l=i?.call(this);a?.call(this,o),this.requestUpdate(e,l,n)},configurable:true,enumerable:true}}static getPropertyOptions(e){return this.elementProperties.get(e)??Gt}static _$Ei(){if(this.hasOwnProperty(be("elementProperties")))return;const e=In(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(be("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(be("properties"))){const s=this.properties,n=[...On(s),...Nn(s)];for(const i of n)this.createProperty(i,s[i])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[n,i]of s)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[s,n]of this.elementProperties){const i=this._$Eu(s,n);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const i of n)s.unshift(qt(i))}else e!==void 0&&s.push(qt(e));return s}static _$Eu(e,s){const n=s.attribute;return n===false?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const n of s.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Dn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,n){this._$AK(e,n)}_$ET(e,s){const n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===true){const a=(n.converter?.toAttribute!==void 0?n.converter:Pe).toAttribute(s,n.type);this._$Em=e,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(e,s){const n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const a=n.getPropertyOptions(i),o=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Pe;this._$Em=i;const l=o.fromAttribute(s,a.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,s,n,i=false,a){if(e!==void 0){const o=this.constructor;if(i===false&&(a=this[e]),n??=o.getPropertyOptions(e),!((n.hasChanged??zt)(a,s)||n.useDefault&&n.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,n))))return;this.C(e,s,n)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(e,s,{useDefault:n,reflect:i,wrapped:a},o){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),a!==true||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(s=void 0),this._$AL.set(e,s)),i===true&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,a]of n){const{wrapped:o}=a,l=this[i];o!==true||this._$AL.has(i)||l===void 0||this.C(i,void 0,a,l)}}let e=false;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(s)):this._$EM()}catch(n){throw e=false,this._$EM(),n}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return true}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};oe.elementStyles=[],oe.shadowRootOptions={mode:"open"},oe[be("elementProperties")]=new Map,oe[be("finalized")]=new Map,Fn?.({ReactiveElement:oe}),(Ze.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Tt=globalThis,Yt=t=>t,He=Tt.trustedTypes,Vt=He?He.createPolicy("lit-html",{createHTML:t=>t}):void 0,js="$lit$",G=`lit$${Math.random().toFixed(9).slice(2)}$`,Ps="?"+G,Wn=`<${Ps}>`,ie=document,we=()=>ie.createComment(""),ve=t=>t===null||typeof t!="object"&&typeof t!="function",Dt=Array.isArray,jn=t=>Dt(t)||typeof t?.[Symbol.iterator]=="function",Qe=`[ 	
\f\r]`,_e=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Jt=/-->/g,Xt=/>/g,ee=RegExp(`>|${Qe}(?:([^\\s"'>=/]+)(${Qe}*=${Qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qt=/'/g,es=/"/g,Hs=/^(?:script|style|textarea|title)$/i,Pn=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),h=Pn(1),de=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),ts=new WeakMap,se=ie.createTreeWalker(ie,129);function Us(t,e){if(!Dt(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vt!==void 0?Vt.createHTML(e):e}const Hn=(t,e)=>{const s=t.length-1,n=[];let i,a=e===2?"<svg>":e===3?"<math>":"",o=_e;for(let l=0;l<s;l++){const r=t[l];let d,c,p=-1,u=0;for(;u<r.length&&(o.lastIndex=u,c=o.exec(r),c!==null);)u=o.lastIndex,o===_e?c[1]==="!--"?o=Jt:c[1]!==void 0?o=Xt:c[2]!==void 0?(Hs.test(c[2])&&(i=RegExp("</"+c[2],"g")),o=ee):c[3]!==void 0&&(o=ee):o===ee?c[0]===">"?(o=i??_e,p=-1):c[1]===void 0?p=-2:(p=o.lastIndex-c[2].length,d=c[1],o=c[3]===void 0?ee:c[3]==='"'?es:Qt):o===es||o===Qt?o=ee:o===Jt||o===Xt?o=_e:(o=ee,i=void 0);const m=o===ee&&t[l+1].startsWith("/>")?" ":"";a+=o===_e?r+Wn:p>=0?(n.push(d),r.slice(0,p)+js+r.slice(p)+G+m):r+G+(p===-2?l:m)}return[Us(t,a+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]};class $e{constructor({strings:e,_$litType$:s},n){let i;this.parts=[];let a=0,o=0;const l=e.length-1,r=this.parts,[d,c]=Hn(e,s);if(this.el=$e.createElement(d,n),se.currentNode=this.el.content,s===2||s===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=se.nextNode())!==null&&r.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(js)){const u=c[o++],m=i.getAttribute(p).split(G),y=/([.?@])?(.*)/.exec(u);r.push({type:1,index:a,name:y[2],strings:m,ctor:y[1]==="."?Bn:y[1]==="?"?Kn:y[1]==="@"?qn:Ge}),i.removeAttribute(p)}else p.startsWith(G)&&(r.push({type:6,index:a}),i.removeAttribute(p));if(Hs.test(i.tagName)){const p=i.textContent.split(G),u=p.length-1;if(u>0){i.textContent=He?He.emptyScript:"";for(let m=0;m<u;m++)i.append(p[m],we()),se.nextNode(),r.push({type:2,index:++a});i.append(p[u],we())}}}else if(i.nodeType===8)if(i.data===Ps)r.push({type:2,index:a});else{let p=-1;for(;(p=i.data.indexOf(G,p+1))!==-1;)r.push({type:7,index:a}),p+=G.length-1}a++}}static createElement(e,s){const n=ie.createElement("template");return n.innerHTML=e,n}}function ue(t,e,s=t,n){if(e===de)return e;let i=n!==void 0?s._$Co?.[n]:s._$Cl;const a=ve(e)?void 0:e._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(false),a===void 0?i=void 0:(i=new a(t),i._$AT(t,s,n)),n!==void 0?(s._$Co??=[])[n]=i:s._$Cl=i),i!==void 0&&(e=ue(t,i._$AS(t,e.values),i,n)),e}class Un{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:n}=this._$AD,i=(e?.creationScope??ie).importNode(s,true);se.currentNode=i;let a=se.nextNode(),o=0,l=0,r=n[0];for(;r!==void 0;){if(o===r.index){let d;r.type===2?d=new Te(a,a.nextSibling,this,e):r.type===1?d=new r.ctor(a,r.name,r.strings,this,e):r.type===6&&(d=new Zn(a,this,e)),this._$AV.push(d),r=n[++l]}o!==r?.index&&(a=se.nextNode(),o++)}return se.currentNode=ie,i}p(e){let s=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,s),s+=n.strings.length-2):n._$AI(e[s])),s++}}class Te{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,n,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??true}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=ue(this,e,s),ve(e)?e===f||e==null||e===""?(this._$AH!==f&&this._$AR(),this._$AH=f):e!==this._$AH&&e!==de&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):jn(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==f&&ve(this._$AH)?this._$AA.nextSibling.data=e:this.T(ie.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=$e.createElement(Us(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(s);else{const a=new Un(i,this),o=a.u(this.options);a.p(s),this.T(o),this._$AH=a}}_$AC(e){let s=ts.get(e.strings);return s===void 0&&ts.set(e.strings,s=new $e(e)),s}k(e){Dt(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let n,i=0;for(const a of e)i===s.length?s.push(n=new Te(this.O(we()),this.O(we()),this,this.options)):n=s[i],n._$AI(a),i++;i<s.length&&(this._$AR(n&&n._$AB.nextSibling,i),s.length=i)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);e!==this._$AB;){const n=Yt(e).nextSibling;Yt(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Ge{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,n,i,a){this.type=1,this._$AH=f,this._$AN=void 0,this.element=e,this.name=s,this._$AM=i,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=f}_$AI(e,s=this,n,i){const a=this.strings;let o=false;if(a===void 0)e=ue(this,e,s,0),o=!ve(e)||e!==this._$AH&&e!==de,o&&(this._$AH=e);else{const l=e;let r,d;for(e=a[0],r=0;r<a.length-1;r++)d=ue(this,l[n+r],s,r),d===de&&(d=this._$AH[r]),o||=!ve(d)||d!==this._$AH[r],d===f?e=f:e!==f&&(e+=(d??"")+a[r+1]),this._$AH[r]=d}o&&!i&&this.j(e)}j(e){e===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Bn extends Ge{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===f?void 0:e}}class Kn extends Ge{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==f)}}class qn extends Ge{constructor(e,s,n,i,a){super(e,s,n,i,a),this.type=5}_$AI(e,s=this){if((e=ue(this,e,s,0)??f)===de)return;const n=this._$AH,i=e===f&&n!==f||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,a=e!==f&&(n===f||i);i&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Zn{constructor(e,s,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ue(this,e)}}const Gn=Tt.litHtmlPolyfillSupport;Gn?.($e,Te),(Tt.litHtmlVersions??=[]).push("3.3.3");const Yn=(t,e,s)=>{const n=s?.renderBefore??e;let i=n._$litPart$;if(i===void 0){const a=s?.renderBefore??null;n._$litPart$=i=new Te(e.insertBefore(we(),a),a,void 0,s??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ct=globalThis;class re extends oe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Yn(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return de}}re._$litElement$=true,re.finalized=true,Ct.litElementHydrateSupport?.({LitElement:re});const Vn=Ct.litElementPolyfillSupport;Vn?.({LitElement:re});(Ct.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Bs=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jn={attribute:true,type:String,converter:Pe,reflect:false,hasChanged:zt},Xn=(t=Jn,e,s)=>{const{kind:n,metadata:i}=s;let a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),n==="setter"&&((t=Object.create(t)).wrapped=true),a.set(s.name,t),n==="accessor"){const{name:o}=s;return{set(l){const r=e.get.call(this);e.set.call(this,l),this.requestUpdate(o,r,t,true,l)},init(l){return l!==void 0&&this.C(o,void 0,t,l),l}}}if(n==="setter"){const{name:o}=s;return function(l){const r=this[o];e.call(this,l),this.requestUpdate(o,r,t,true,l)}}throw Error("Unsupported decorator location: "+n)};function Mt(t){return(e,s)=>typeof s=="object"?Xn(t,e,s):((n,i,a)=>{const o=i.hasOwnProperty(a);return i.constructor.createProperty(a,n),o?Object.getOwnPropertyDescriptor(i,a):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function x(t){return Mt({...t,state:true,attribute:false})}const Ks="0.7.11",Rt="multizone-climate-scheduler-card",qs="Multi-Zone Climate Scheduler Card",Zs=`${Rt}-editor`;function P(t){return(t??[]).map(e=>typeof e=="string"?{entity:e}:e).filter(e=>!!e&&typeof e.entity=="string"&&e.entity!=="").map(e=>{const s=e.last_seen;if(!("last_seen"in e))return e;if(typeof s=="string"&&s.trim()&&s.length<=255){const a=s.trim();return a===s?e:{...e,last_seen:a}}const{last_seen:n,...i}=e;return i})}function mt(t){const e={entity:t.entity};return t.name?.trim()&&(e.name=t.name),typeof t.last_seen=="string"&&t.last_seen.trim()&&(e.last_seen=t.last_seen),e.name||e.last_seen?e:t.entity}const Ot=3,Gs=45;function le(t){const e=t?.last_seen,s=Number(t?.ageing_minutes),n=Number(t?.stale_hours);return{lastSeen:e==="off"||e==="ageing"||e==="always"?e:"always",ageingMs:Number.isFinite(s)&&s>0?s*6e4:Gs*6e4,staleMs:Number.isFinite(n)&&n>0?n*36e5:Ot*36e5}}function ss(t){return t?.units==="C"?"C":"F"}function Qn(t){return typeof t=="string"&&/c/i.test(t)}function pe(t){const e=t?.eco_preset;return e===false?null:typeof e=="string"&&e.trim()?e.trim():"eco"}function j(t){const e=t?.off_peak_entity;if(typeof e!="string"||!e.trim())return null;const s=t?.off_peak_offset,n=typeof s=="number"&&Number.isFinite(s)?Math.round(Math.min(10,Math.max(0,s))):2;return{entity:e.trim(),offsetSeed:n}}function Ye(t){if(!t||!Array.isArray(t.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const e=t.zones??[];if(e.length>4)throw new Error("A maximum of 4 zones is supported.");if(t.seasons!==void 0&&!Array.isArray(t.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(t.seasons)&&t.seasons.some(a=>!a||typeof a!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');e.forEach((a,o)=>{if(!a||typeof a!="object")throw new Error(`Zone ${o+1} must be a { entity, name } item.`);if(a.room_sensors!==void 0&&!Array.isArray(a.room_sensors))throw new Error(`Zone ${o+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`)});const s=e.map(a=>({...a,name:typeof a.name=="string"&&a.name.trim()?a.name:a.entity?a.entity.split(".")[1].replace(/_/g," "):"Zone"})),n=t.features?.fan_timer,i=t.features?{...t.features,fan_timer:Array.isArray(n)?n:typeof n=="number"?[n]:void 0}:void 0;return{...t,zones:s,...i?{features:i}:{}}}const Nt={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},It={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},ft=new Set([...Object.values(Nt).map(t=>t.suffix),...Object.values(It).map(t=>t.suffix)]);function D(t){return t.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function v(t,e,s){const n=Nt[t];return`${n.domain}.${e}_${s}_${n.suffix}`}function ne(t,e,s){return`schedule.${t}_${e}_${s}`}const _t="_holiday";function Y(t,e,s){return`${ne(t,e,s)}${_t}`}function ei(t,e){const s=t?.find(n=>n?.name===e);return s?String(s.key):D(e)}function S(t,e){const s=It[t];return`${s.domain}.${e}_${s.suffix}`}function L(t,e){return`${t}_mzcs_${e}`}function ti(t,e,s){return`automation.${U(t,e,s).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function U(t,e,s){const n=t.charAt(0).toUpperCase()+t.slice(1);return{engine:`${n}: schedule engine`,fan_timer:`${n}: ${s??"?"} fan timer finished`,season_recommender:`${n}: season recommender`,runtime_alert:`${n}: runtime anomaly alert`,runtime_learning:`${n}: runtime learning`,watchdog:`${n}: engine watchdog`,steering:`${n}: comfort steering`}[e]??`${n}: ${e}`}const si=Object.entries(It),ni=Object.entries(Nt);function xe(t,e,s,n){const i=t.indexOf(".");if(i<0)return null;const a=t.slice(0,i),o=t.slice(i+1);if(o!==e&&!o.startsWith(`${e}_`))return null;const l=o.slice(e.length+1);for(const[d,c]of si)if(a===c.domain&&l===c.suffix)return{cls:d};const r=[...s].sort((d,c)=>c.length-d.length);for(const d of r){if(l!==d&&!l.startsWith(`${d}_`))continue;const c=l.slice(d.length+1);for(const[p,u]of ni)if(a===u.domain&&c===u.suffix)return{cls:p,zone:d};if(a==="schedule"&&n.includes(c))return{cls:"zone_schedule",zone:d,season:c};if(a==="schedule"&&c.endsWith(_t)){const p=c.slice(0,-_t.length);if(n.includes(p))return{cls:"zone_holiday_schedule",zone:d,season:p}}}return null}function ii(t,e,s){if(!s)return false;const n=`schedule.${e}_`,i=`_${s}`;for(const a of t)if(a.startsWith(n)&&a.endsWith(i)&&a.length>n.length+i.length)return true;return false}const N=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ys=["monday","tuesday","wednesday","thursday","friday"],ai=["saturday","sunday"];function oi(t){const e=[];t.length===0&&e.push("A day needs at least one block.");const s=new Set;for(const n of t)/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)||e.push(`Bad time "${n.time}".`),s.has(n.time)&&e.push(`Duplicate block time ${n.time}.`),s.add(n.time),n.mode==="cool"&&n.cool_temp==null&&e.push(`${n.name}: cool needs cool_temp.`),n.mode==="heat"&&n.heat_temp==null&&e.push(`${n.name}: heat needs heat_temp.`),n.mode==="heat_cool"&&(n.cool_temp==null||n.heat_temp==null)&&e.push(`${n.name}: heat_cool needs both cool_temp and heat_temp.`),n.cool_temp!=null&&n.heat_temp!=null&&n.heat_temp>=n.cool_temp&&e.push(`${n.name}: heat_temp must be below cool_temp.`);return e}function et(t){return{block:t.name,mode:t.mode,...t.cool_temp!=null?{cool_temp:t.cool_temp}:{},...t.heat_temp!=null?{heat_temp:t.heat_temp}:{}}}function ri(t){const e=oi(t);if(e.length>0)throw new Error(e.join(" "));const s=[...t].sort((o,l)=>o.time.localeCompare(l.time)),n=s[0],i=s[s.length-1];if(s.length===1)return[{from:"00:00:00",to:"24:00:00",data:et(n)}];const a=[];n.time!=="00:00"&&a.push({from:"00:00:00",to:`${n.time}:00`,data:et(i)});for(let o=0;o<s.length;o++){const l=s[o],r=s[o+1];a.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:et(l)})}return a}function Vs(t,e){if(t==="all"&&e==="all")return N;if(t==="wdwe"&&e==="wd")return Ys;if(t==="wdwe"&&e==="we")return ai;if(t==="days"&&N.includes(e.toLowerCase()))return[e.toLowerCase()];throw new Error(`Unknown set "${e}" for granularity "${t}".`)}function li(t,e){const s={};for(const[n,i]of Object.entries(e)){const a=ri(i);for(const o of Vs(t,n))s[o]=a}for(const n of N)if(!s[n])throw new Error(`No block set covers ${n}.`);return s}function ci(t,e,s){if(t===e)return s;const n=i=>{const a=s[i];if(!a)throw new Error(`Missing set "${i}" for transition ${t}\u2192${e}.`);return a.map(o=>({...o}))};if(t==="all"&&e==="wdwe")return{wd:n("all"),we:n("all")};if(t==="all"&&e==="days")return Object.fromEntries(N.map(i=>[i,n("all")]));if(t==="wdwe"&&e==="days")return Object.fromEntries(N.map(i=>[i,Ys.includes(i)?n("wd"):n("we")]));if(t==="wdwe"&&e==="all")return{all:n("wd")};if(t==="days"&&e==="wdwe")return{wd:n("monday"),we:n("saturday")};if(t==="days"&&e==="all")return{all:n("monday")};throw new Error(`Unsupported transition ${t}\u2192${e}.`)}const he="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function Lt(t){return`{${t.map(e=>`${di(e.name)}: '${e.key}'`).join(", ")}}`}function di(t){return t.includes("'")?`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`:`'${t}'`}function ke(t){if(Array.isArray(t))return`[${t.map(ke).join(",")}]`;if(t!==null&&typeof t=="object"){const e=t;return`{${Object.keys(e).sort().map(s=>`${JSON.stringify(s)}:${ke(e[s])}`).join(",")}}`}return JSON.stringify(t)}function ui(t){const e=ke(t);let s=5381;for(let n=0;n<e.length;n++)s=(s<<5)+s+e.charCodeAt(n)>>>0;return s.toString(16).padStart(8,"0")}const Js=/\[mzcs-sig:([0-9a-f]{8})\]/;function Se(t){const e=typeof t=="string"?t.match(Js):null;return e?e[1]:null}function Ee(t){const e=String(t.description??"").replace(Js,"").trimEnd();return ui({...t,description:e})}function me(t){const e=Ee(t);return{...t,description:`${String(t.description??"")} [mzcs-sig:${e}]`}}function pi(t,e,s,n,i="eco",a=null,o=false,l="F"){const r=c=>Se(c.description),d={[L(t,"engine")]:r(en(t,e,s,i,a,o)),[L(t,"watchdog")]:r(an(t)),[L(t,"runtime_learning")]:r(nn(t,e,l)),[L(t,"runtime_alert")]:r(on(t,e))};o&&(d[L(t,"steering")]=r(sn(t,e,s,i,a,l)));for(const c of e)d[L(t,`fan_timer_${c.slug}`)]=r(tn(t,c,n));return d}const Xs="season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",hi=`{{ ${Xs} }}`,Ue=t=>`'schedule.${t}_' ~ repeat.item.zone ~ '_' ~ season`;function Be(t){return t===null?"":t.replace(/['"\\]/g,"").trim()}function Qs(t,e,s){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${e}', 'on') and ((states('${s}') | as_datetime) is none or (states('${s}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${Ue(t)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${Ue(t)} }}`}}}function mi(t,e){const s={resolve:null,schedExpr:Ue(t),step:{alias:"Compute the applied-block marker",variables:{mark:hi}},coolExpr:"{{ blk_cool }}",heatExpr:"{{ blk_heat }}",singleExpr:"{{ blk_heat if blk_mode == 'heat' else (blk_cool if blk_cool is not none else blk_heat) }}",markerExpr:"mark"},n=Be(e);if(!n)return s;const i=S("off_peak_offset",t),a=S("off_peak_paused_on",t);return{resolve:Qs(t,n,a),schedExpr:"sched",step:{alias:"Compute the applied setpoints (off-peak comfort)",variables:{adj:`{{ (states('${i}') | float(0)) if op_day and not hol else 0 }}`,hc_adj:"{{ [ adj, [ ((blk_cool | float(0)) - (blk_heat | float(0)) - 2) / 2, 0 ] | max ] | min if blk_cool is not none and blk_heat is not none else adj }}",app_cool:"{{ (blk_cool | float(0)) - adj if blk_cool is not none else none }}",app_heat:"{{ (blk_heat | float(0)) + adj if blk_heat is not none else none }}",app_hi:"{{ (blk_cool | float(0)) - hc_adj if blk_cool is not none else none }}",app_lo:"{{ (blk_heat | float(0)) + hc_adj if blk_heat is not none else none }}",mark:`{{ ${Xs} ~ '|op' ~ adj }}`}},coolExpr:"{{ app_hi }}",heatExpr:"{{ app_lo }}",singleExpr:"{{ app_heat if blk_mode == 'heat' else (app_cool if blk_cool is not none else app_heat) }}",markerExpr:"mark"}}function fi(t,e,s){const n=s.map(i=>` and ${i}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${t} != states(repeat.item.marker)${e}${n} }}`}function en(t,e,s,n="eco",i=null,a=false){const o=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=o===null?"":o==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${o}' preset is active.`,r=o===null?"Skip when zone disabled, already applied, or no block data":o==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",d=o===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${o}'`,c=mi(t,i),p=e.flatMap(w=>s.map(M=>ne(t,w.slug,M.key))),u=c.resolve?e.flatMap(w=>s.map(M=>Y(t,w.slug,M.key))):[],m=e.map(w=>v("zone_enabled",t,w.slug)),y=Lt(s),A=c.step?" On off-peak days (per the configured entity) applied setpoints shift toward comfort by the off-peak offset helper."+(c.resolve?' A zone whose holiday-source select is not "Weekday rows" follows its holiday schedule as written instead, with no offset.':""):"",b=a?" Comfort steering owns a zone while its room-override timer is active; this engine skips it until the steering automation reverts.":"",E=e.some(w=>w.guard),_=E?" A zone stands down while its guard entity is on.":"";return me({id:L(t,"engine"),alias:U(t,"engine"),description:`${he} Applies the active season's schedule block to each ENABLED zone at block transitions. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${l} heat_cool blocks apply dual setpoints.${A}${b}${_}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...p,...u],alias:"Any zone schedule changed"},{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:S("season_select",t),alias:"Season changed"},{trigger:"state",entity_id:m,to:"on",alias:"Zone re-enabled"},...a?[{trigger:"state",entity_id:e.map(w=>v("applied_block_marker",t,w.slug)),to:"",alias:"Steering released a zone"}]:[]],conditions:[],actions:[{alias:"Resolve the active season key",variables:{season:`{{ ${y}.get(states('${S("season_select",t)}'), states('${S("season_select",t)}') | lower) }}`}},{alias:"Apply per zone",repeat:{for_each:e.map(w=>({zone:w.slug,climate:w.climate,marker:v("applied_block_marker",t,w.slug),enabled:v("zone_enabled",t,w.slug),...c.resolve?{holiday_source:v("holiday_source",t,w.slug)}:{},...a?{override_timer:v("room_override_timer",t,w.slug)}:{},...w.guard?{guard:w.guard}:{}})),sequence:[...c.resolve?[c.resolve]:[],{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${c.schedExpr}, 'block') }}`,blk_mode:`{{ state_attr(${c.schedExpr}, 'mode') }}`,blk_cool:`{{ state_attr(${c.schedExpr}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${c.schedExpr}, 'heat_temp') }}`}},...c.step?[c.step]:[],{alias:r,condition:"template",value_template:fi(c.markerExpr,d,[...a?["not (is_state(repeat.item.override_timer, 'active') and blk_mode == 'cool' and is_state(repeat.item.climate, 'cool'))"]:[],...c.resolve?["not (is_state(repeat.item.climate, 'off') and blk_mode != 'off' and states(repeat.item.marker).rsplit('|op', 1)[0] == mark.rsplit('|op', 1)[0])"]:[],...E?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[]])},{alias:"Apply the block (dual range, off, or single target)",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ blk_mode == 'heat_cool' }}"}],sequence:[{alias:"Apply heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:c.coolExpr,target_temp_low:c.heatExpr,hvac_mode:"heat_cool"}}]},{conditions:[{condition:"template",value_template:"{{ blk_mode == 'off' }}"}],sequence:[{alias:"Turn the zone off",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"off"}}]},{conditions:[{condition:"template",value_template:"{{ blk_cool is not none or blk_heat is not none }}"}],sequence:[{alias:"Set the mode first when the thermostat is not already in it",if:[{condition:"template",value_template:"{{ blk_mode is not none and not is_state(repeat.item.climate, blk_mode) }}"}],then:[{alias:"Switch the mode",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"{{ blk_mode }}"}},{alias:"Wait for the thermostat to report the new mode",wait_template:"{{ is_state(repeat.item.climate, blk_mode) }}",timeout:"00:00:15",continue_on_timeout:true}]},{alias:"Apply single target (temperature only)",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:c.singleExpr}}]}],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:`{{ ${c.markerExpr} }}`}}]}}]})}function tn(t,e,s){return me({id:L(t,`fan_timer_${e.slug}`),alias:U(t,"fan_timer",e.name),description:`${he} Turns the ${e.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:v("fan_timer",t,e.slug)},alias:`${e.name} fan timer finished`}],conditions:s?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:s,state:"off"}]:[],actions:[{alias:`Turn the ${e.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${Be(e.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:e.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${Be(e.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:e.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function sn(t,e,s,n="eco",i=null,a="F"){const o=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=a==="C"?{lo:10,hi:35,smin:20,smax:29,moff:3}:{lo:50,hi:95,smin:68,smax:85,moff:5},r=Be(i),d=r?Qs(t,r,S("off_peak_paused_on",t)):null,c=d?"sched":Ue(t),p=o===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${o}'`,u=_=>v("room_override_timer",t,_.slug),m=_=>`states(${_}) | float(-999) > -900 and states[${_}] is not none and now() - states[${_}].last_reported < timedelta(hours=3) and (repeat.item.seens.get(${_}) is none or ((states(repeat.item.seens.get(${_})) | as_datetime) is not none and now() - (states(repeat.item.seens.get(${_})) | as_datetime) < timedelta(hours=3)))`,y=e.filter(_=>(_.rooms??[]).length>0),A=[...new Set(y.flatMap(_=>(_.rooms??[]).map(w=>w.entity)))],b=`{${e.map(_=>`'${u(_)}': '${v("applied_block_marker",t,_.slug)}'`).join(", ")}}`,E=S("season_select",t);return me({id:L(t,"steering"),alias:U(t,"steering"),description:`${he} Drives a zone's thermostat so the SELECTED ROOM reaches the override target while the room-override timer runs (cool only). Commanded setpoint = thermostat reading minus how far the room is above target, clamped to the steering band and to the max offset from the scheduled block. When the timer ends or is cancelled, the applied-block marker is cleared so the schedule engine re-asserts the block on its next trigger.`,mode:"queued",max:25,triggers:[...A.length?[{trigger:"state",entity_id:A,alias:"A steered room reading changed"}]:[],...y.length?[{trigger:"state",entity_id:y.map(_=>v("sensor_schedule",t,_.slug)),alias:"A daypart boundary passed"}]:[],{trigger:"state",entity_id:e.map(_=>u(_)),to:"active",alias:"An override started"},...e.map(_=>({trigger:"event",event_type:"timer.finished",event_data:{entity_id:u(_)},alias:`${_.name} override timer finished`})),...e.map(_=>({trigger:"event",event_type:"timer.cancelled",event_data:{entity_id:u(_)},alias:`${_.name} override cancelled`})),{trigger:"time_pattern",minutes:"/5",alias:"Safety tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"Revert on a timer event, steer otherwise",choose:[{conditions:[{condition:"template",value_template:"{{ trigger.platform == 'event' }}"}],sequence:[{alias:"Resolve which zone's override ended",variables:{marker:`{{ ${b}.get(trigger.event.data.entity_id) }}`}},{alias:"Only timers this card manages",condition:"template",value_template:"{{ marker is not none }}"},{alias:"Clear the applied-block marker so the engine re-asserts the schedule",action:"input_text.set_value",target:{entity_id:"{{ marker }}"},data:{value:""}}]}],default:[{alias:"Resolve the active season key",variables:{season:`{{ ${Lt(s)}.get(states('${E}'), states('${E}') | lower) }}`}},{alias:"Steer each zone with an active override",repeat:{for_each:y.map(_=>({zone:_.slug,climate:_.climate,timer:u(_),select:v("target_room_select",t,_.slug),target:v("steer_target",t,_.slug),enabled:v("zone_enabled",t,_.slug),sensor_schedule:v("sensor_schedule",t,_.slug),...d?{holiday_source:v("holiday_source",t,_.slug)}:{},rooms:Object.fromEntries((_.rooms??[]).map(w=>[w.label,w.entity])),labels:Object.fromEntries((_.rooms??[]).map(w=>[w.entity,w.label])),seens:Object.fromEntries((_.rooms??[]).filter(w=>w.seen).map(w=>[w.entity,w.seen]))})),sequence:[...d?[d]:[],{alias:"Resolve this zone's steering inputs",variables:{room:"{{ repeat.item.rooms.get(states(repeat.item.select)) }}",blk_mode:`{{ state_attr(${c}, 'mode') }}`,blk_cool:`{{ state_attr(${c}, 'cool_temp') }}`,dp_label:"{{ repeat.item.labels.get(state_attr(repeat.item.sensor_schedule, 'sensor')) }}",dp_room:"{{ repeat.item.rooms.get(dp_label) }}",dp_fresh:`{{ dp_room is not none and ${m("dp_room")} }}`}},{alias:"Daypart pilot - start the scheduled steer when no override is running",choose:[{conditions:[{condition:"template",value_template:`{{ dp_label is not none and is_state(repeat.item.timer, 'idle') and is_state(repeat.item.enabled, 'on') and blk_mode == 'cool' and blk_cool is not none and blk_cool | float(0) >= ${l.lo} and blk_cool | float(0) <= ${l.hi} and dp_fresh${p} }}`}],sequence:[{alias:"Point the zone at the daypart room",continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ dp_label }}"}},{alias:"Target the scheduled setpoint at that room",continue_on_error:true,action:"input_number.set_value",target:{entity_id:"{{ repeat.item.target }}"},data:{value:"{{ blk_cool | float }}"}},{alias:"Run the override until the daypart ends",continue_on_error:true,action:"timer.start",target:{entity_id:"{{ repeat.item.timer }}"},data:{duration:"{{ [ ((state_attr(repeat.item.sensor_schedule, 'next_event') - now()).total_seconds() | int) if state_attr(repeat.item.sensor_schedule, 'next_event') is not none else 1800, 300 ] | max }}"}}]}],default:[]},{alias:"Cancel the override if its zone was disabled mid-override",choose:[{conditions:[{condition:"template",value_template:"{{ is_state(repeat.item.timer, 'active') and not is_state(repeat.item.enabled, 'on') }}"}],sequence:[{alias:"Cancel this override - the kill switch outranks steering",continue_on_error:true,action:"timer.cancel",target:{entity_id:"{{ repeat.item.timer }}"}}]}],default:[]},{alias:"Steer only an enabled zone with an active override on a cooling block",condition:"template",value_template:`{{ is_state(repeat.item.timer, 'active') and is_state(repeat.item.enabled, 'on') and room is not none and blk_mode == 'cool' and blk_cool is not none${p} }}`},{alias:"Read the room, the thermostat and the target",variables:{t_room:"{{ states(room) | float(-999) }}",room_fresh:`{{ ${m("room")} }}`,t_thermo:"{{ state_attr(repeat.item.climate, 'current_temperature') }}",t_target:"{{ states(repeat.item.target) | float(-999) }}"}},{alias:"Refuse stale or unreadable inputs - the last commanded value stands",condition:"template",value_template:"{{ room_fresh and t_target > -900 and t_thermo is not none and state_attr(repeat.item.climate, 'temperature') is not none }}"},{alias:"Compute the commanded setpoint, clamped to the band and the block offset",variables:{smin:`{{ states('${S("steer_min_setpoint",t)}') | float(${l.smin}) }}`,smax:`{{ states('${S("steer_max_setpoint",t)}') | float(${l.smax}) }}`,moff:`{{ states('${S("steer_max_offset",t)}') | float(${l.moff}) }}`,commanded:"{{ [ [ [ [ (t_thermo | float) - (t_room - t_target), (blk_cool | float) - moff ] | max, (blk_cool | float) + moff ] | min, smin ] | max, smax ] | min | round(1) }}"}},{alias:"Skip a write smaller than half a degree",condition:"template",value_template:"{{ (commanded - (state_attr(repeat.item.climate, 'temperature') | float(-999))) | abs >= 0.5 }}"},{alias:"Steer the zone toward the target room",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ commanded }}"}}]}}]}]})}function nn(t,e,s="F"){const n=s==="C"?24:75;return me({id:L(t,"runtime_learning"),alias:U(t,"runtime_learning"),description:`${he} Nightly EMA update of each zone's runtime-per-cooling-degree-day factor. Skips mild days; first valid day seeds directly.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Compute today's cooling degree-days",variables:{cdd:`{{ [ (states('sensor.${t}_outdoor_daily_mean') | float(0)) - (states('${S("cdd_base",t)}') | float(${n})), 0 ] | max }}`,alpha:`{{ 2 / ((states('${S("runtime_learn_days",t)}') | float(30)) + 1) }}`}},{alias:"Skip mild days",condition:"template",value_template:"{{ cdd > 0.5 }}"},{alias:"Update k per zone",repeat:{for_each:e.map(i=>({runtime:v("runtime_today",t,i.slug),k:v("k_factor",t,i.slug)})),sequence:[{alias:"Compute the EMA",variables:{runtime_h:"{{ states(repeat.item.runtime) | float(-1) }}",old_k:"{{ states(repeat.item.k) | float(0) }}"}},{alias:"Skip if unavailable",condition:"template",value_template:"{{ runtime_h >= 0 }}"},{alias:"Write the new k",continue_on_error:true,action:"input_number.set_value",target:{entity_id:"{{ repeat.item.k }}"},data:{value:"{{ [ ((runtime_h / cdd) if old_k == 0 else (alpha * (runtime_h / cdd) + (1 - alpha) * old_k)), 10 ] | min | round(2) }}"}}]}}]})}function an(t){const e="automation."+U(t,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return me({id:L(t,"watchdog"),alias:U(t,"watchdog"),description:`${he} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:e,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function on(t,e){return me({id:L(t,"runtime_alert"),alias:U(t,"runtime_alert"),description:`${he} Evening check: notifies when a zone's runtime is over the weather-normalized expectation by the alert margin. Uses learned k; silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"20:00:00",alias:"Evening check"}],conditions:[],actions:[{alias:"Check each zone",repeat:{for_each:e.map(s=>({name:s.name,runtime:v("runtime_today",t,s.slug),expected:v("expected_runtime",t,s.slug)})),sequence:[{alias:"Compute exceedance",variables:{run_h:"{{ states(repeat.item.runtime) | float(0) }}",exp_h:"{{ states(repeat.item.expected) | float(0) }}",margin:`{{ states('${S("runtime_alert_margin",t)}') | float(35) }}`}},{alias:"Only alert on a real, learned exceedance",condition:"template",value_template:"{{ exp_h > 0 and run_h > exp_h * (1 + margin / 100) and (run_h - exp_h) > 1 }}"},{alias:"Notify",action:"persistent_notification.create",data:{title:"HVAC running high",message:"{{ repeat.item.name }} has run {{ run_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected for this weather. Worth a look (filters, doors, refrigerant)."}}]}}]})}const Ft=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],Ae="Weekday rows",q="Custom";function rn(t){return typeof t=="string"&&Ft.includes(t)}function ln(t){return rn(t)&&t!==q}function tt(t){return rn(t)&&t!==Ae}const cn={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function _i(t,e){return t===q?null:t==="Weekend rows"?"saturday":cn[String(t??"")]??e}function gi(t,e){if(!ln(e))return null;const s=a=>(a??[]).map(o=>({...o,data:{...o.data}}));if(e===Ae){const a={};for(const o of N)a[o]=s(t[o]);return a}const n=e==="Weekend rows"?"saturday":cn[e],i={};for(const a of N)i[a]=s(t[n]);return i}function yi(t,e){const s=n=>JSON.stringify(N.map(i=>[...n[i]??[]].map(a=>({from:a.from,to:a.to,data:bi(a.data??{})})).sort((a,o)=>a.from.localeCompare(o.from))));return s(t)===s(e)}function bi(t){return Object.fromEntries(Object.keys(t).sort().map(e=>[e,t[e]]))}const gt="mzcs",ns="r1";function yt(t){const e=new Set(["thermostat"]),s=new Set,n=[];for(const i of P(t)){if(s.has(i.entity))continue;s.add(i.entity);let a=i.name??i.entity;e.has(a.trim().toLowerCase())&&(a=i.entity),e.add(a.trim().toLowerCase()),n.push({label:a,entity:i.entity,...i.last_seen?{seen:i.last_seen}:{}})}return n}function wi(t){const e=t==="C";return[{cls:"season_confirm_days",min:1,max:14,step:1,initial:3},{cls:"season_dwell_days",min:1,max:60,step:1,initial:14},e?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},e?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:35,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30},e?{cls:"cdd_base",min:15,max:27,step:1,initial:24,unit:"\xB0C"}:{cls:"cdd_base",min:60,max:80,step:1,initial:75,unit:"\xB0F"}]}function vi(t){const e=t==="C";return[{cls:"override_minutes",min:15,max:240,step:15,initial:60},e?{cls:"steer_min_setpoint",min:10,max:27,step:1,initial:20}:{cls:"steer_min_setpoint",min:50,max:80,step:1,initial:68},e?{cls:"steer_max_setpoint",min:21,max:35,step:1,initial:29}:{cls:"steer_max_setpoint",min:70,max:95,step:1,initial:85},e?{cls:"steer_max_offset",min:1,max:6,step:1,initial:3}:{cls:"steer_max_offset",min:1,max:10,step:1,initial:5}]}const $i=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function is(t){return li(t.granularity,t.sets)}function xi(t){t.forEach((e,s)=>{if(typeof e?.name=="string")return;const n=e?.key!=null?` (key: ${String(e.key)})`:"";throw new Error(`Season ${s+1}${n} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function ki(t,e){if(e===0)return;const s=new Map;t.forEach((n,i)=>{const a=String(n?.key),o=s.get(a)??[];o.push({s:n,i}),s.set(a,o)});for(const[n,i]of s){if(i.length<2)continue;if(i.every(({s:o})=>o?.key==null||String(o.key).trim()==="")){const[o]=i,l=typeof o.s?.name=="string"&&o.s.name.trim(),r=l?`"${o.s.name}"`:`at position ${o.i+1}`,d=(l?o.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${o.i+1}`;throw new Error(`${i.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${d}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${i.length} seasons share the key "${n}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function Si(t,e){if(e===0)return;const s=new Map;t.forEach((n,i)=>{if(typeof n?.name!="string")return;const a=s.get(n.name);if(a!==void 0)throw new Error(`Seasons ${a+1} and ${i+1} share the display name "${n.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);s.set(n.name,i)})}function Ei(t,e){const s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const n of t){if(n.id.startsWith("automation:")||s.test(n.id))continue;const i=e.seasons.find(o=>o?.key!=null&&!/^[a-z0-9_]+$/.test(String(o.key))),a=/^[a-z0-9_]+$/.test(e.prefix)?i?`The season key "${String(i.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${e.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${n.id}" is not an entity id Home Assistant can create. ${a}`)}}function ge(t){xi(t.seasons),ki(t.seasons,t.zones.length),Si(t.seasons,t.zones.length);const e=[],s=t.prefix,n=s.charAt(0).toUpperCase()+s.slice(1),i=j(t.features)!==null;for(const u of t.zones){t.features.fan_timer&&e.push({id:v("fan_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} fan`,restore:true}}),e.push({id:v("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:t.features.run_trend_minutes??Ke}:{}}}),u.power&&(e.push({id:v("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),e.push({id:v("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} room trend`},meta:{model:"statistics_change",minutes:t.features.run_trend_minutes??Ke}})),e.push({id:v("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} runtime today`},meta:{model:"history_stats"}}),e.push({id:v("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),e.push({id:v("expected_runtime",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} expected runtime`},meta:{model:"k_x_cdd"}}),e.push({id:v("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} applied block`,max:255}}),e.push({id:v("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} enabled`}}),e.push({id:v("k_factor",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} K`,min:0,max:10,step:.01}}),t.features.steering&&(e.push({id:v("target_room_select",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(m=>m.label)]}}),e.push({id:v("room_override_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room override`,restore:true}}),e.push({id:v("steer_target",s,u.slug),kind:"helper",spec:(t.units??"F")==="C"?{name:`${n} ${u.name} steer target`,min:10,max:35,step:1}:{name:`${n} ${u.name} steer target`,min:50,max:95,step:1}}),e.push({id:v("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${n} ${u.name} sensor schedule`}}));for(const m of t.seasons){const y=t.schedules[u.slug]?.[m.key];if(!y)throw new Error(`Missing schedule for ${u.slug}/${m.key}.`);e.push({id:ne(s,u.slug,m.key),kind:"schedule",spec:{name:`${n} ${u.name} ${m.name}`},meta:{week:is(y)}}),i&&e.push({id:Y(s,u.slug,m.key),kind:"schedule",spec:{name:`${n} ${u.name} ${m.name} holiday`},meta:{week:is(y)}})}i&&e.push({id:v("holiday_source",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} holiday source`,options:[...Ft]}})}e.push({id:S("season_select",s),kind:"helper",spec:{name:`${n} season`,options:t.seasons.map(u=>u.name)}}),e.push({id:S("season_mode",s),kind:"helper",spec:{name:`${n} season mode`,options:["Manual","Semi-auto","Full-auto"]}});for(const u of wi(t.units??"F"))e.push({id:S(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(t.features.steering)for(const u of vi(t.units??"F"))e.push({id:S(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(t.zones.some(u=>u.power))for(const u of $i)e.push({id:S(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const a=j(t.features);a&&(e.push({id:S("off_peak_offset",s),kind:"helper",spec:t.units==="C"?{name:`${n} off peak offset`,min:0,max:5,step:1,unit:"\xB0C"}:{name:`${n} off peak offset`,min:0,max:10,step:1,unit:"\xB0F"},meta:{seed:t.units==="C"?typeof t.features.off_peak_offset=="number"&&Number.isFinite(t.features.off_peak_offset)?Math.round(Math.min(5,Math.max(0,t.features.off_peak_offset))):1:a.offsetSeed}}),e.push({id:S("off_peak_paused_on",s),kind:"helper",spec:{name:`${n} off peak paused on`,max:255}})),e.push({id:S("next_block_sensor",s),kind:"template_sensor",spec:{name:`${n} next block`}});const o=t.weather_entity?{}:{conditional:true};e.push({id:S("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${n} outdoor temp`},meta:{source:"weather"},...o}),e.push({id:S("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${n} outdoor daily mean`},meta:{model:"statistics_mean"},...o}),e.push({id:S("theme",s),kind:"helper",spec:{name:`${n} theme`,max:255}});const l=t.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),r=pi(s,l,t.seasons,t.features.fan_guard,pe(t.features),a?.entity??null,t.features.steering,t.units??"F"),d=(u,m)=>{const y=L(s,u);return{id:`automation:${y}`,kind:"automation",spec:{alias:U(s,u,m),sig:r[y]??ns}}};if(e.push(d("engine")),e.push(d("watchdog")),e.push(d("runtime_learning")),t.features.anomaly_alerts&&e.push(d("runtime_alert")),t.features.fan_timer)for(const u of t.zones){const m=L(s,`fan_timer_${u.slug}`);e.push({id:`automation:${m}`,kind:"automation",spec:{alias:U(s,"fan_timer",u.name),sig:r[m]??ns}})}t.features.steering&&e.push(d("steering"));const c=new Set,p=t.seasons.find(u=>ft.has(String(u?.key)));for(const u of e){if(c.has(u.id)){if(p&&u.id.endsWith(`_${String(p.key)}`)){const m=String(p.key),y=typeof p.name=="string"&&p.name?p.name:m;throw new Error(`Season "${y}" uses the key "${m}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${m}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}c.add(u.id)}return Ei(e,t),e}function Ai(t,e){return ke(t)===ke(e)}function ae(t,e){const s={create:[],adopt:[],update:[],delete:[],noop:[]},n=new Map(e.map(a=>[a.id,a])),i=new Set(t.map(a=>a.id));for(const a of t){const o=n.get(a.id);if(o)o.managed?Ai(o.spec,a.spec)?s.noop.push({op:"noop",id:a.id,kind:a.kind}):s.update.push({op:"update",id:a.id,kind:a.kind,spec:a.spec,from:o.spec}):s.adopt.push({op:"adopt",id:a.id,kind:a.kind,spec:a.spec});else{if(a.conditional)continue;s.create.push({op:"create",id:a.id,kind:a.kind,spec:a.spec,...a.meta?{meta:a.meta}:{}})}}for(const a of n.values())a.managed&&!i.has(a.id)&&(a.foreignEntry?s.noop.push({op:"noop",id:a.id,kind:a.kind,kept:"foreign integration"}):s.delete.push({op:"delete",id:a.id,kind:a.kind}));return s}function zi(t){return[...t.create,...t.adopt,...t.update,...t.delete]}function Me(t){return JSON.stringify([t.create.map(e=>e.id).sort(),t.adopt.map(e=>e.id).sort(),t.update.map(e=>e.id).sort(),t.delete.map(e=>e.id).sort()])}const Ti=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function V(){return Ti.map(t=>({...t}))}function Di(t,e,s){const n=t.features?.steering===true;return{prefix:t.prefix??"climate",units:t.units==="C"?"C":"F",zones:t.zones.map(i=>{const a=typeof i.power_entity=="string"&&i.power_entity.trim()?i.power_entity.trim():void 0,o=a?Wt(i.running):null;return{slug:s(i.name),name:i.name,climate:i.entity,...n?{rooms:yt(i.room_sensors)}:{},...a?{power:a}:{},...o?{running:o}:{},...typeof i.guard_entity=="string"&&i.guard_entity.replace(/['"\\]/g,"").trim()?{guard:i.guard_entity.replace(/['"\\]/g,"").trim()}:{}}}),seasons:t.seasons??V(),schedules:e,features:{fan_timer:(t.features?.fan_timer?.length??3)>0,anomaly_alerts:t.features?.anomaly_alerts??true,steering:n,fan_guard:t.features?.fan_guard,eco_preset:t.features?.eco_preset,off_peak_entity:t.features?.off_peak_entity,off_peak_offset:t.features?.off_peak_offset,...ze(t.features?.run_trend_minutes)!==null?{run_trend_minutes:ze(t.features?.run_trend_minutes)}:{}},weather_entity:t.weather_entity}}function Wt(t){if(!t||typeof t!="object")return null;const e=t,s={};for(const n of["power_w","delta_deg","trend_rate"]){const i=e[n];if(i==null||i==="")continue;const a=Number(i);Number.isFinite(a)&&a>=0&&(s[n]=a)}return Object.keys(s).length?s:null}function ze(t){const e=Number(t);return t==null||t===""||!Number.isFinite(e)?null:Math.round(Math.min(240,Math.max(1,e)))}const Ke=15,bt="climate",Ci=["cool","heat","heat_cool","off"],Mi=["manual","semi","full"];function as(t,e){return typeof t=="string"&&e.includes(t)?t:"<invalid>"}function Ri(t){if(!t)return"unknown";const e=a=>a.test(t),s=e(/\bEdg\//)?"Edge":e(/\bOPR\//)?"Opera":e(/\bFirefox\//)?"Firefox":e(/\bChrome\//)?"Chrome":e(/\bSafari\//)?"Safari":"other browser",n=e(/Android/)?"Android":e(/iPhone|iPad|iPod/)?"iOS":e(/Windows/)?"Windows":e(/Macintosh|Mac OS/)?"macOS":e(/Linux/)?"Linux":"unknown platform",i=e(/HomeAssistant/)?" (HA companion app)":"";return s+" on "+n+i}function Oi(t){const e={};for(const s of t)e[s]=(e[s]??0)+1;return e}function Ni(t,e){return e?t:t===bt?bt:"<custom>"}function Ii(t,e){return t?t==="unknown"||t==="unavailable"||t==="none"||e?t:"set":"not read"}function Li(t,e){if(t.eco_preset===false)return"disabled";const s=pe(t)??"eco";return e?s:s==="eco"?"eco (default)":"<custom>"}function Fi(t){const e=t.identifiers===true;let s=t.config,n;try{s=Ye(t.config)}catch(c){n=c instanceof Error?c.message:String(c)}const i=typeof s.prefix=="string"&&s.prefix.trim()||bt,a=Array.isArray(s.seasons)?s.seasons:s.seasons==null?V():[],o=s.features??{},l=(s.zones??[]).map((c,p)=>{const u=P(c.room_sensors);return{name:e?c.name:`Zone ${p+1}`,climate:e?c.entity:`climate.<zone_${p+1}>`,room_sensors:e?u.map(m=>({entity:m.entity,...m.name?{name:m.name}:{},...m.last_seen?{last_seen:m.last_seen}:{}})):u.map((m,y)=>({entity:`sensor.<zone_${p+1}_room_${y+1}>`,...m.last_seen?{last_seen:`sensor.<zone_${p+1}_room_${y+1}_last_seen>`}:{}})),room_sensor_count:u.length,room_sensors_labelled:u.filter(m=>!!m.name?.trim()).length,room_sensors_with_last_seen:u.filter(m=>!!m.last_seen).length}}),r=(t.zoneEnabled??[]).map((c,p)=>({zone:e?c.zone:`Zone ${(c.index??p)+1}`,scheduling:c.state})),d={card_version:t.cardVersion,ha_version:t.haVersion??"unknown",identifiers_included:e,user_agent:Ri(t.userAgent),...n?{config_rejected:n}:{},config:{prefix:Ni(i,e),zone_count:l.length,zones:l,seasons_defaulted:s.seasons==null,seasons:a.filter(c=>c!=null).map((c,p)=>{const u=typeof c.name=="string"?c.name:"";return{name:e?u:`Season ${p+1}`,key_matches_name_slug:c.key===u.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:as(c.default_mode,Ci)}}),active_season:Ii(t.activeSeason,e),weather_entity:e?s.weather_entity??null:s.weather_entity?"set":null,season_switch:s.season_switch===void 0?"manual":as(s.season_switch,Mi),features:{fan_timer:Array.isArray(o.fan_timer)?o.fan_timer.filter(c=>typeof c=="number"&&Number.isFinite(c)):null,anomaly_alerts:o.anomaly_alerts!==false,fan_guard:e?o.fan_guard??null:o.fan_guard?"set":null,eco_preset:Li(o,e)},display:{configured:s.display!=null,...le(s.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:t.plan?{kind:t.planKind??"setup",create:t.plan.create,adopt:t.plan.adopt,update:t.plan.update,delete:t.plan.delete,unchanged:t.plan.noop,settled:t.plan.create+t.plan.adopt+t.plan.update+t.plan.delete===0,...s.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, CDD learning off"}}:"not run",managed_objects:t.objectStatuses?{total:t.objectStatuses.length,by_status:Oi(t.objectStatuses)}:"not loaded"};return JSON.stringify(d,null,2)}function st(t){if(!Number.isFinite(t)||t<0)return"";const e=Math.floor(t/1e3);if(e<60)return"now";const s=Math.floor(e/60);if(s<60)return`${s}m`;const n=Math.floor(s/60);return n<24?`${n}h`:`${Math.floor(n/24)}d`}function Wi(t,e,s){return e===void 0||t==="off"?false:t==="always"?true:e>=s}function ji(t,e){return t!==void 0&&t>=e}function Pi(t){return/_temperature$/.test(t)?t.replace(/_temperature$/,"_last_seen"):null}function dn(t,e){const s=Pi(e);if(!s)return null;const n=t.states[s];return!n||n.attributes.device_class!=="timestamp"||n.state==="unavailable"||n.state==="unknown"||!n.state?null:s}function un(t,e,s=new Set){const n=[];return t.forEach((i,a)=>{for(const o of P(i.room_sensors)){if(o.last_seen||s.has(o.entity))continue;const l=dn(e,o.entity);l&&n.push({zoneIndex:a,sensorEntity:o.entity,lastSeen:l})}}),n}function Hi(t,e,s,n=new Set){const i=new Set(e.map(o=>`${o.sensorEntity}|${o.lastSeen}`)),a=un(t,s,n).filter(o=>i.has(`${o.sensorEntity}|${o.lastSeen}`));return a.length===0?t:t.map((o,l)=>{const r=a.filter(c=>c.zoneIndex===l);if(r.length===0)return o;let d=o.room_sensors;for(const c of r)d=pn(d,c.sensorEntity,c.lastSeen);return{...o,room_sensors:d}})}function pn(t,e,s){return(t??[]).map(n=>{if(n==null||typeof n!="string"&&typeof n.entity!="string")return n;const i=typeof n=="string"?{entity:n}:n;return i.entity!==e?n:mt({...i,last_seen:s??void 0})})}function os(t,e){return{prefix:t.prefix,zones:t.zones.map(s=>({...s,climate:s.climate??`climate.${s.slug}`})),seasons:t.seasons,fanGuard:t.features.fan_guard,ecoPreset:pe(t.features),offPeakEntity:j(t.features)?.entity??null,steering:t.features.steering===true,weatherEntity:t.weather_entity,units:t.units??"F",log:e}}const Ui=new Set(["template","history_stats","statistics"]);async function nt(t,e){const{objectId:s}=ce(e);try{const i=(await t.callWS({type:"config/entity_registry/get_entries",entity_ids:[e]}))?.[e]?.unique_id;if(typeof i=="string"&&i)return i}catch{}return s}async function Bi(t,e){try{const s=await t.callWS({type:"config_entries/get_single",entry_id:e}),n=s?.config_entry?.domain??s?.domain;if(typeof n=="string"&&n)return n}catch{}try{const s=await t.callWS({type:"config_entries/get"}),n=Array.isArray(s)?s.find(i=>i?.entry_id===e):void 0;if(typeof n?.domain=="string"&&n.domain)return n.domain}catch{}return null}const hn=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function De(t){return t instanceof Error?t.message:t&&typeof t=="object"?JSON.stringify(t):String(t)}function mn(t){const e=t;return e&&(e.status_code===404||e.status===404)?true:/\b404\b|not.found/i.test(De(t))}function Ki(t){if(!mn(t))return false;const e=t?.body,s=`${De(t)} ${typeof e=="string"?e:e?JSON.stringify(e):""}`;return/invalid entry/i.test(s)}async function qi(t,e){if(!t.callApi)return true;try{return await t.callApi("GET",`states/${e}`),true}catch(s){return!Zi(s)}}function Zi(t){const e=t;if(!(e&&(e.status_code===404||e.status===404)))return false;const s=t?.body,n=`${De(t)} ${typeof s=="string"?s:s?JSON.stringify(s):""}`;return/entity not found/i.test(n)}function ce(t){const e=t.indexOf(".");return{domain:t.slice(0,e),objectId:t.slice(e+1)}}function fn(t){return t.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function We(t,e){const s=xe(t,e.prefix,e.zones.map(n=>n.slug),e.seasons.map(n=>n.key));return s?.zone?e.zones.find(n=>n.slug===s.zone)??null:null}async function Re(t,e,s,n){const i=`${e}.${fn(s)}`,a=[i,...[2,3,4,5].map(o=>`${i}_${o}`)];for(let o=0;o<3;o++){try{const l=await t.callWS({type:"config/entity_registry/get_entries",entity_ids:a});for(const r of a)if(l?.[r]?.config_entry_id===n)return r}catch{}await new Promise(l=>setTimeout(l,400*(o+1)))}throw new Error(`Could not locate the entity created by flow entry ${n} (expected around ${i})`)}async function Oe(t,e,s,n){if(e===s)return;let i;for(let a=0;a<3;a++)try{await t.callWS({type:"config/entity_registry/update",entity_id:e,new_entity_id:s}),n.log(`Renamed ${e} -> ${s}`);return}catch(o){i=o,await new Promise(l=>setTimeout(l,400*(a+1)))}throw new Error(`Could not rename ${e} to its contract id ${s} (${i instanceof Error?i.message:"registry error"})`)}async function Gi(t,e){try{await t.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),e.log("Created label mzcs")}catch{}}async function wt(t,e){try{const n=(await t.callWS({type:"config/entity_registry/get_entries",entity_ids:[e]}))?.[e]?.labels??[];n.includes("mzcs")||await t.callWS({type:"config/entity_registry/update",entity_id:e,labels:[...n,"mzcs"]})}catch{}}async function rs(t,e,s,n){const i=`automation.${fn(s)}`,a=[i,...[2,3,4,5].map(o=>`${i}_${o}`)];for(let o=0;o<3;o++){try{const l=await t.callWS({type:"config/entity_registry/get_entries",entity_ids:a});for(const r of a)if(l?.[r]?.unique_id===e){await wt(t,r);return}}catch{}await new Promise(l=>setTimeout(l,400*(o+1)))}n.log(`NOTE: could not resolve the entity for automation ${e} to label it - the next Apply adopts it`)}function Yi(t,e){for(const s in t.states)if(s.startsWith("automation.")&&t.states[s]?.attributes.id===e)return s;return null}async function Ne(t,e,s,n){if(!t.callApi)throw new Error("callApi unavailable");let i=await t.callApi("POST","config/config_entries/flow",{handler:e,show_advanced_options:true});const a={...n};for(let o=0;o<8;o++){if(i.type==="create_entry"){const l=i.result?.entry_id;if(!l)throw new Error(`Flow ${e}: created an entry but returned no entry_id`);return l}if(i.type==="menu"){if(!s)throw new Error(`Flow ${e}: unexpected menu`);i=await t.callApi("POST",`config/config_entries/flow/${i.flow_id}`,{next_step_id:s});continue}if(i.type==="form"){const l=(i.data_schema??[]).map(d=>d.name),r={};for(const d of l)d in a&&(r[d]=a[d],delete a[d]);i=await t.callApi("POST",`config/config_entries/flow/${i.flow_id}`,r);continue}throw new Error(`Flow ${e}: unhandled step type ${i.type}`)}throw new Error(`Flow ${e}: did not complete`)}function Vi(t,e,s,n){const{objectId:i}=ce(t),a=String(e.name??i),o=s.prefix;if(t.startsWith("sensor.")&&e.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:a,state:`{{ state_attr('${String(e.source)}', 'current_temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(t.startsWith("binary_sensor.")&&e.source==="hvac_action"){const l=We(t,s);if(!l)return null;const r=typeof e.power=="string"&&e.power?e.power:null,d=e.running??{},c=_=>typeof _=="number"&&Number.isFinite(_)?String(_):null,p=c(d.power_w)??`states('${S("run_power_w",o)}') | float(100)`,u=c(d.delta_deg)??`states('${S("run_delta_deg",o)}') | float(1)`,m=c(d.trend_rate)??`states('${S("run_trend_rate",o)}') | float(0.5)`,y=r?String(n?.states[r]?.attributes.unit_of_measurement??""):"",A=/^kw$/i.test(y.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,b=typeof e.trend_minutes=="number"&&e.trend_minutes>0?Math.round(e.trend_minutes):15,E=`(states('${v("room_trend",o,l.slug)}') | float(0)) * ${60/b}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:a,state:r?`{{ ${A} > (${p}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${u}) and ${E} <= -(${m})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${u}) and ${E} >= (${m})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(t.startsWith("sensor.")&&e.model==="runtime_mirror"){const l=We(t,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:a,state:`{{ states('sensor.${o}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(t.startsWith("sensor.")&&e.model==="k_x_cdd"){const l=We(t,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:a,state:`{{ (states('input_number.${o}_${l.slug}_k') | float(0)) * ([ (states('sensor.${o}_outdoor_daily_mean') | float(0)) - (states('input_number.${o}_cdd_base') | float(${s.units==="C"?24:75})), 0 ] | max) | round(2) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(t===`sensor.${o}_next_block`){const l=`input_select.${o}_season`,r=`[${s.seasons.map(d=>`'${String(d.key)}'`).join(", ")}]`;return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:a,state:`{% set season = ${Lt(s.seasons)}.get(states('${l}'), states('${l}') | lower) %}{% set others = ${r} | reject('eq', season) | select('search', '_' ~ season ~ '$') | list %}{% set ns = namespace(ids=states.schedule | selectattr('entity_id', 'search', '^schedule\\.${o}_[a-z0-9_]+_' ~ season ~ '$') | list) %}{% if others %}{% set ns.ids = ns.ids | rejectattr('entity_id', 'search', '_(' ~ (others | join('|')) ~ ')$') | list %}{% endif %}{% set evs = ns.ids | map(attribute='attributes.next_event') | reject('none') | list %}{{ evs | min if evs | count > 0 else 'unknown' }}`}}}return t===`sensor.${o}_outdoor_temp`&&e.source==="weather"&&s.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:a,state:`{{ state_attr('${s.weatherEntity}', 'temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function _n(t,e){const s=e.prefix;if(t===`${s}_mzcs_engine`)return en(s,e.zones,e.seasons,e.ecoPreset===void 0?"eco":e.ecoPreset,e.offPeakEntity??null,e.steering??false);if(t===`${s}_mzcs_steering`)return sn(s,e.zones,e.seasons,e.ecoPreset===void 0?"eco":e.ecoPreset,e.offPeakEntity??null,e.units??"F");if(t===`${s}_mzcs_watchdog`)return an(s);if(t===`${s}_mzcs_runtime_learning`)return nn(s,e.zones,e.units??"F");if(t===`${s}_mzcs_runtime_alert`)return on(s,e.zones);const n=t.match(new RegExp(`^${s}_mzcs_fan_timer_(.+)$`));if(n){const i=e.zones.find(a=>a.slug===n[1]);return i?tn(s,i,e.fanGuard):null}return null}async function Ji(t,e,s,n=()=>{}){const i=r=>{const d={kind:"config_entry",entryId:r,registered:true};return n(d),d},a={...e.spec,...e.meta??{}};if(e.id.startsWith("automation:")){const r=e.id.slice(11),d=_n(r,s);if(!d)return s.log(`SKIP ${e.id} - no payload generator`),null;let c=null;try{c=await t.callApi("GET",`config/automation/config/${r}`)}catch(p){if(!mn(p))throw new Error(`Could not verify whether ${e.id} already exists: ${De(p)}`);c=null}if(c){const p=Se(c.description);return p&&Ee(c)===p?(await t.callApi("POST",`config/automation/config/${r}`,d),await rs(t,r,String(d.alias),s),s.log(`Recreated ${e.id} (existed in storage, pristine)`),{kind:"automation",automationId:r,preexisted:true}):(s.log(`KEEP ${e.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return await t.callApi("POST",`config/automation/config/${r}`,d),await rs(t,r,String(d.alias),s),{kind:"automation",automationId:r}}const{domain:o,objectId:l}=ce(e.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(o)){const r=String(a.name??l),d={};if(o==="timer"&&Object.assign(d,{restore:a.restore??true,duration:"0:30:00"}),o==="input_select"&&Object.assign(d,{options:a.options??["-"]}),o==="input_text"&&Object.assign(d,{max:typeof a.max=="number"?a.max:255}),o==="input_number"&&Object.assign(d,{min:a.min??0,max:a.max??100,step:a.step??1,...a.unit?{unit_of_measurement:a.unit}:{}}),o==="schedule"){const u=a.week;for(const m of hn)d[m]=u?.[m]??[]}const p=(await t.callWS({type:`${o}/create`,...d,name:l}))?.id??l;if(p!==l){try{await t.callWS({type:`${o}/delete`,[`${o}_id`]:p})}catch{s.log(`WARN: could not remove stray ${o} item ${p}`)}throw new Error(`HA assigned id "${p}" instead of "${l}" for ${e.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(r!==p)try{await t.callWS({type:`${o}/update`,[`${o}_id`]:p,...d,name:r})}catch{s.log(`NOTE: created ${e.id} but could not set its display name to "${r}"`)}if(o==="input_number"&&typeof a.seed=="number")try{await t.callService("input_number","set_value",{entity_id:e.id,value:a.seed})}catch{s.log(`NOTE: created ${e.id} but could not seed its default value ${a.seed}`)}if(o==="input_boolean")try{await t.callService("input_boolean","turn_off",{entity_id:e.id})}catch{s.log(`NOTE: created ${e.id} but could not confirm it starts OFF - check the zone switch before enabling`)}return{kind:"collection",domain:o,itemId:p}}if(e.kind==="template_sensor"||e.kind==="stats_sensor"){if(e.kind==="stats_sensor"){const p=String(a.name??l);if(a.model==="statistics_mean"){if(!s.weatherEntity)return s.log(`SKIP ${e.id} - no weather entity configured (CDD learning stays off)`),null;const A=await Ne(t,"statistics",null,{name:p,entity_id:`sensor.${s.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),b=i(A);return await Oe(t,await Re(t,"sensor",p,A),e.id,s),b}const u=We(e.id,s);if(!u)return s.log(`SKIP ${e.id} - no zone match`),null;if(a.model==="statistics_change"){const A=typeof a.minutes=="number"&&a.minutes>0?Math.round(a.minutes):15,b=await Ne(t,"statistics",null,{name:p,entity_id:v("room_temp",s.prefix,u.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(A/60),minutes:A%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),E=i(b);return await Oe(t,await Re(t,"sensor",p,b),e.id,s),E}const m=await Ne(t,"history_stats",null,{name:p,entity_id:`binary_sensor.${s.prefix}_${u.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),y=i(m);return await Oe(t,await Re(t,"sensor",p,m),e.id,s),y}const r=Vi(e.id,a,s,t);if(!r)return a.source==="weather"&&!s.weatherEntity?s.log(`SKIP ${e.id} - no weather entity configured`):s.log(`SKIP ${e.id} - not flow-creatable`),null;const d=await Ne(t,r.handler,r.menu,r.fields),c=i(d);return await Oe(t,await Re(t,r.domain,String(r.fields.name),d),e.id,s),c}return s.log(`SKIP ${e.id} - unsupported kind ${e.kind}`),null}async function Xi(t,e,s){for(const n of[...e].reverse())try{n.kind==="collection"?await t.callWS({type:`${n.domain}/delete`,[`${n.domain}_id`]:n.itemId}):n.kind==="automation"?await t.callApi("DELETE",`config/automation/config/${n.automationId}`):n.kind==="config_entry"&&n.entryId&&await t.callApi("DELETE",`config/config_entries/entry/${n.entryId}`),s.log(`Rolled back ${n.itemId??n.automationId??n.entryId}`)}catch{s.log(`ROLLBACK FAILED for ${n.itemId??n.automationId??n.entryId} - remove manually`)}}async function Qi(t,e,s,n){const i=Array.isArray(e.spec.options)?e.spec.options.map(String):null,a=Array.isArray(e.from?.options)?e.from.options.map(String):null,o=t.states[e.id]?.state;if(!i||typeof o!="string"||i.includes(o))return;const l=a?a.indexOf(o):-1,r=a?a.filter((d,c)=>d!==i[c]).length:1/0;if(a&&a.length===i.length&&l>=0&&r===1&&n)try{await t.callService("input_select","select_option",{entity_id:e.id,option:i[l]}),s.log(`Re-selected "${i[l]}" on ${e.id} (was "${o}") so the active season survives its rename`);return}catch{}s.log(`NOTE: ${e.id} was set to "${o}", which is no longer an option - Home Assistant falls back to "${i[0]}". Re-select the intended season.`)}async function ls(t,e,s){const n={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},i=[];let a="create";await Gi(t,s);try{for(const o of e.create){const l=await Ji(t,o,s,r=>i.push(r));l?(!l.preexisted&&!l.registered&&i.push(l),n.created++,s.log(`Created ${o.id}`),o.id.startsWith("automation:")||await wt(t,o.id)):n.skipped++}a="adopt";for(const o of e.adopt){const l=o.id.startsWith("automation:")?Yi(t,o.id.slice(11)):o.id;l&&await wt(t,l),n.adopted++,s.log(`Adopted ${o.id}`)}a="update";for(const o of e.update)if(o.kind==="helper"){const{domain:l}=ce(o.id),{unit:r,...d}=o.spec,c={...d,...r?{unit_of_measurement:r}:{}};try{const p=await nt(t,o.id);if(await t.callWS({type:`${l}/update`,[`${l}_id`]:p,...c}),n.updated++,s.log(`Updated ${o.id}`),l==="input_select"){const u=![...e.create,...e.delete].some(m=>m.id.startsWith("schedule."));await Qi(t,o,s,u)}}catch{n.skipped++,s.log(`SKIP update ${o.id} - not updatable`)}}else if(o.kind==="automation"&&t.callApi){const l=o.id.slice(11),r=_n(l,s);if(!r)n.skipped++,s.log(`KEEP ${o.id} - no generator for this automation`);else try{const d=await t.callApi("GET",`config/automation/config/${l}`),c=Se(d?.description);c&&Ee(d)===c?(await t.callApi("POST",`config/automation/config/${l}`,r),n.updated++,s.log(`Regenerated ${o.id} (config changed; automation was untouched)`)):(n.skipped++,s.log(`KEEP ${o.id} - customized since generation; review it manually`))}catch{n.skipped++,s.log(`KEEP ${o.id} - could not read its config to verify`)}}else if((o.kind==="template_sensor"||o.kind==="stats_sensor")&&t.callWS)try{await t.callWS({type:"config/entity_registry/update",entity_id:o.id,name:String(o.spec.name??"")}),n.updated++,s.log(`Renamed ${o.id} to "${String(o.spec.name)}"`)}catch{n.skipped++,s.log(`SKIP update ${o.id} - could not set its display name`)}else if(o.kind==="schedule"&&t.callWS){const{objectId:l}=ce(o.id);try{const r=await nt(t,o.id),c=(await t.callWS({type:"schedule/list"})).find(u=>u.id===r);if(!c)throw new Error(`no storage item "${r}"`);const p={};for(const u of hn)p[u]=c[u]??[];await t.callWS({type:"schedule/update",schedule_id:r,name:String(o.spec.name??l),...p}),n.updated++,s.log(`Renamed ${o.id} to "${String(o.spec.name)}" (blocks preserved)`)}catch(r){n.skipped++,s.log(`SKIP update ${o.id} - could not rename without touching its blocks (${De(r)})`)}}else n.skipped++,s.log(`KEEP ${o.id} - ${o.kind} updates never overwrite existing content`);a="delete";for(const o of e.delete){if(o.id.startsWith("automation:")){const l=o.id.slice(11);let r=null;try{r=await t.callApi("GET",`config/automation/config/${l}`)}catch{r=null}if(!r){n.skipped++,s.log(`SKIP delete ${o.id} - config not readable`);continue}const d=Se(r.description);if(!(d&&Ee(r)===d)){n.skipped++,s.log(`KEEP ${o.id} - customized or unsigned; delete it manually if intended`);continue}s.log(`snapshot ${l}: ${JSON.stringify(r)}`),await t.callApi("DELETE",`config/automation/config/${l}`)}else if(o.kind==="template_sensor"||o.kind==="stats_sensor"){let l,r=false;try{l=(await t.callWS({type:"config/entity_registry/get_entries",entity_ids:[o.id]}))?.[o.id]?.config_entry_id,r=true}catch{l=void 0}if(!l){if(r&&!await qi(t,o.id)){n.deleted++,s.log(`Already removed ${o.id} - Home Assistant deleted it together with its source helper`);continue}n.skipped++,s.log(`SKIP delete ${o.id} - no owning config entry found; remove it manually`);continue}const d=await Bi(t,l);if(!d||!Ui.has(d)){n.skipped++,s.log(`KEEP ${o.id} - its config entry ${l} belongs to "${d??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}s.log(`snapshot ${o.id}: config entry ${l} (${d})`);try{await t.callApi("DELETE",`config/config_entries/entry/${l}`)}catch(c){if(!Ki(c))throw c;n.deleted++,s.log(`Already removed ${o.id} - config entry ${l} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:l}=ce(o.id),r=await nt(t,o.id),d=xe(o.id,s.prefix,s.zones.map(c=>c.slug),s.seasons.map(c=>c.key));if(d?.cls==="room_override_timer"&&d.zone){try{await t.callService("timer","cancel",{entity_id:o.id})}catch{}try{await t.callService("input_text","set_value",{entity_id:v("applied_block_marker",s.prefix,d.zone),value:""}),s.log(`Released steering override for ${d.zone} before deleting its timer`)}catch{s.log(`NOTE: could not clear ${d.zone}'s applied-block marker before deleting its timer`)}}if(l==="schedule")try{const p=(await t.callWS({type:"schedule/list"})).find(u=>u.id===r);p&&s.log(`snapshot ${r}: ${JSON.stringify(p)}`)}catch{s.log(`NOTE: could not snapshot ${o.id} before delete`)}else{const c=t.states[o.id];s.log(`snapshot ${o.id}: state=${JSON.stringify(c?.state??null)} attributes=${JSON.stringify(c?.attributes??{})}`)}await t.callWS({type:`${l}/delete`,[`${l}_id`]:r})}n.deleted++,s.log(`Deleted ${o.id}`)}}catch(o){n.ok=false,s.log(`ERROR during ${a}: ${o instanceof Error?o.message:String(o)} - rolling back this run's creates. Already-applied updates/deletes from this run are NOT reverted; see the log above for what landed.`),await Xi(t,i,s)}return n}function gn(t,e,s,n="on",i=6e4){const a=[...t].sort((c,p)=>c.t-p.t),o=[];let l="off";for(const c of a)if(c.t<=e)l=c.state;else break;let r=l===n?e:null;for(const c of a){if(c.t<=e||c.t>=s)continue;const p=c.state===n;p&&r==null&&(r=c.t),!p&&r!=null&&(o.push({start:r,end:c.t}),r=null)}r!=null&&o.push({start:r,end:s});const d=[];for(const c of o){const p=d[d.length-1];p&&c.start-p.end<=i?p.end=c.end:d.push({...c})}return d}function ea(t){return t.reduce((e,s)=>e+(s.end-s.start),0)}function ta(t){const e=[...t].sort((n,i)=>n.t-i.t),s=[];for(const n of e){const i=Number(n.state);if(!Number.isFinite(i))continue;const a=s[s.length-1];(!a||a.value!==i)&&s.push({t:n.t,value:i})}return s}function K(t){if(!Number.isFinite(t)||t<0)return"\u2013";const e=Math.round(t*4)/4,s=Math.floor(e),n=e-s,i=n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":"";return s===0&&i?`${i} hr`:`${s}${i} hr`}function sa(t,e,s){const n=s-e;return{left:(t.start-e)/n*100,width:(t.end-t.start)/n*100}}function na(t,e,s,n="on",i){const a=t.length?Math.min(...t.map(r=>r.t)):1/0,o=[],l=[];if(i)for(const r of i)l.push({...r,tagged:true});else for(let r=e-1;r>=0;r--){const d=new Date(s);d.setHours(0,0,0,0),d.setDate(d.getDate()-r);const c=d.getTime();d.setDate(d.getDate()+1),l.push({day:c,start:c,end:d.getTime(),tagged:false})}for(const r of l){const d=Math.min(r.end,s);if(d<=r.start)continue;const c=r.tagged?{start:r.start,end:r.end}:{};if(a>=d){o.push({day:r.day,...c,hours:0,coverage:"none"});continue}const p=ea(gn(t,r.start,d,n))/36e5;o.push({day:r.day,...c,hours:p,coverage:a>r.start?"partial":"complete"})}return o}function ia(t,e){const s=new Date(t);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(e-1)),s.getTime()}function cs(t){if(typeof t=="number"&&Number.isFinite(t))return t;if(typeof t=="string"){const e=Date.parse(t);return Number.isFinite(e)?e:void 0}}const aa=36e5;function yn(t){const e={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let s;try{s=new Intl.DateTimeFormat("en-US",{...e,timeZone:t})}catch{s=new Intl.DateTimeFormat("en-US",e)}return n=>{const i={};for(const o of s.formatToParts(n))i[o.type]=o.value;const a=Number(i.hour)%24;return{date:`${i.year}-${i.month}-${i.day}`,y:Number(i.year),m:Number(i.month),d:Number(i.day),hour:a,minute:Number(i.minute)}}}function ds(t,e,s,n){const i=`${t}-${String(e).padStart(2,"0")}-${String(s).padStart(2,"0")}`;let a=Date.UTC(t,e-1,s);for(let l=0;l<3;l++){const r=n(a),d=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(t,e-1,s))/6e4+r.hour*60+r.minute;if(d===0)return a;a-=d*6e4}const o=15*6e4;for(let l=0;l<12&&n(a).date<i;l++)a+=o;for(let l=0;l<12&&n(a-o).date>=i;l++)a-=o;return a}function oa(t,e,s){let n,i=true;try{s?new Intl.DateTimeFormat("en-US",{timeZone:s}):i=false}catch{i=false}if(!i){const l=[];for(let r=e-1;r>=0;r--){const d=new Date(t);d.setHours(0,0,0,0),d.setDate(d.getDate()-r);const c=d.getTime();d.setDate(d.getDate()+1),l.push({day:c,start:c,end:d.getTime()})}return l}n=yn(s);const a=n(t),o=[];for(let l=e-1;l>=0;l--){const r=new Date(Date.UTC(a.y,a.m-1,a.d-l)),d=r.getUTCFullYear(),c=r.getUTCMonth()+1,p=r.getUTCDate(),u=new Date(Date.UTC(d,c-1,p+1));o.push({day:new Date(d,c-1,p).getTime(),start:ds(d,c,p,n),end:ds(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),n)})}return o}function ra(t,e,s){const n=yn(s),i=n(e).date,a=new Map;for(const l of t??[]){const r=cs(l?.start);if(r===void 0)continue;const d=cs(l?.end)??r+aa;if(d<=r||d>e)continue;const c=l?.max;if(typeof c!="number"||!Number.isFinite(c)||c<0)continue;const p=n(r);if(p.date>=i)continue;let u=a.get(p.date);u||(u={key:new Date(p.y,p.m-1,p.d,0,0,0,0).getTime(),buckets:[]},a.set(p.date,u)),u.buckets.push({start:r,hour:p.hour,max:c})}const o=[];for(const{key:l,buckets:r}of a.values()){const d=Math.min(...r.map(u=>u.start)),c=r.some(u=>u.start===d&&u.hour<=1)?d:void 0;let p;for(const u of r)u.start!==c&&(p===void 0||u.max>p)&&(p=u.max);p!==void 0&&o.push({day:l,hours:p})}return o.sort((l,r)=>l.day-r.day)}function la(t){if(!(t>0))return 1;for(const e of[1,2,4,6,8,12,16,24])if(t<=e)return e;return Math.ceil(t/12)*12}function ca(t){if(!t.length)return null;let e=0,s=0;for(const n of t)e+=n.hours,n.hours>s&&(s=n.hours);return{count:t.length,avg:e/t.length,max:s,first:t[0].day,last:t[t.length-1].day}}const da=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),ua=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),pa="(templated service)";function jt(t){return t.includes("{{")||t.includes("{%")}function ha(t){const e=typeof t.action=="string"?t.action:typeof t.service=="string"?t.service:typeof t.service_template=="string"?t.service_template:null;if(e==null)return null;if("service_template"in t||jt(e)){const n=e.slice(0,e.search(/\{[{%]/)>=0?e.search(/\{[{%]/):e.length);return{service:null,templated:true,domain:(n.includes(".")?n.slice(0,n.indexOf(".")).trim().toLowerCase():null)||null}}const s=e.trim().toLowerCase();return s?{service:s,templated:false,domain:s.split(".")[0]??null}:null}function ma(t){return typeof t.device_id!="string"||typeof t.domain!="string"||typeof t.type!="string"||typeof t.platform=="string"||typeof t.condition=="string"||typeof t.trigger=="string"?null:`${t.domain}.${t.type}`.trim().toLowerCase()}function te(t,e,s){if(typeof t=="string"){if(jt(t)){s.templated=true;return}if(t.includes(",")){for(const i of t.split(","))te(i,e,s);return}const n=t.trim();if(!n||n==="none")return;if(n==="all"){s.all=true;return}e.push(n);return}if(Array.isArray(t))for(const n of t)te(n,e,s)}function us(t){const e={all:false,templated:false},s=[],n=[],i=[],a=[],o=[],l=[t.target,t.data,t.data_template,t];for(const r of l){if(typeof r=="string"&&jt(r)){e.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const d=r;te(d.entity_id,s,e),te(d.area_id,n,e),te(d.device_id,i,e),te(d.label_id,a,e),te(d.floor_id,o,e)}return{entityIds:[...new Set(s)],areaIds:[...new Set(n)],deviceIds:[...new Set(i)],labelIds:[...new Set(a)],floorIds:[...new Set(o)],all:e.all,templated:e.templated}}const bn=100;function vt(t,e=0,s=[]){if(e>bn||t==null||typeof t!="object")return s;if(Array.isArray(t)){for(const a of t)vt(a,e+1,s);return s}const n=t,i=ha(n);if(i)s.push({service:i.service,serviceTemplated:i.templated,serviceDomain:i.domain,target:us(n)});else{const a=ma(n);a&&s.push({service:a,serviceTemplated:false,serviceDomain:a.split(".")[0]??null,target:us(n)})}for(const a in n)vt(n[a],e+1,s);return s}function fa(t,e,s,n){return typeof t=="string"&&t.startsWith(`${s}_mzcs_`)&&e.includes(n)}const _a=new Set(["climate","homeassistant"]);function ga(t){if(t.service==null){const e=t.serviceDomain;return e==null||_a.has(e)?"conflict":null}return da.has(t.service)?"conflict":ua.has(t.service)?"note":null}function ya(t,e){return t.entityIds.includes(e.entityId)||e.registryId&&t.entityIds.includes(e.registryId)?"entity":t.all?"all":e.areaId&&t.areaIds.includes(e.areaId)?"area":e.deviceId&&t.deviceIds.includes(e.deviceId)?"device":(e.labels??[]).some(s=>t.labelIds.includes(s))?"label":null}function ba(t,e){const s=t.target,n=[];for(const i of e){const a=ya(s,i);a&&n.push({zone:i,via:a,confidence:"certain"})}return n.length===0&&(s.templated?n.push({zone:null,via:"template",confidence:"possible"}):s.floorIds.length>0?n.push({zone:null,via:"floor",confidence:"possible"}):s.entityIds.some(i=>i.startsWith("group."))?n.push({zone:null,via:"group",confidence:"possible"}):t.serviceTemplated&&n.push({zone:null,via:"template",confidence:"possible"})),n}function wn(t){return t!=null&&typeof t=="object"&&!Array.isArray(t)&&"use_blueprint"in t}function $t(t,e=[],s=0){if(s>bn||t==null)return e;if(typeof t=="string")return e.push(t),e;if(Array.isArray(t)){for(const n of t)$t(n,e,s+1);return e}if(typeof t=="object"){const n=t;for(const i in n)$t(n[i],e,s+1)}return e}function wa(t,e){const s=[],n=new Set,i=a=>{const o=a.sourceId+"|"+a.service+"|"+a.zoneEntityId+"|"+a.via;n.has(o)||(n.add(o),s.push(a))};for(const a of t){if(wn(a.config)){const o=$t(a.config.use_blueprint);for(const l of e)(o.includes(l.entityId)||l.registryId!=null&&o.includes(l.registryId))&&i({sourceId:a.id,sourceName:a.name,sourceKind:a.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:a.enabled});continue}for(const o of vt(a.config)){const l=ga(o);if(l)for(const r of ba(o,e)){const d=o.serviceTemplated||r.confidence==="possible"?"possible":"certain";i({sourceId:a.id,sourceName:a.name,sourceKind:a.kind,service:o.service??pa,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:d,via:r.via,sourceEnabled:a.enabled})}}}return s}function va(t,e,s){const n=wa(t,e),i=t.filter(a=>wn(a.config)).length;return{...s,scanned:t.length-i,blueprints:i,conflicts:n.filter(a=>a.severity==="conflict"),notes:n.filter(a=>a.severity==="note")}}function ps(t,e){const s=t.states[e];if(!s||s.state==="unavailable"||s.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const n=s.attributes,i=a=>typeof a=="number"?a:null;return{available:true,mode:s.state,action:typeof n.hvac_action=="string"?n.hvac_action:"",setpoint:i(n.temperature),targetLow:i(n.target_temp_low),targetHigh:i(n.target_temp_high),inside:i(n.current_temperature),humidity:i(n.current_humidity)}}function $a(t,e){const s=e.nowMs??Date.now(),n=t.states[e.running]?.state==="on",i=t.states[e.climate],a=e.power?t.states[e.power]:void 0;let o=null;if(a){const u=Number(a.state);Number.isFinite(u)&&(o=/^kw$/i.test(String(a.attributes.unit_of_measurement??"").trim())?u*1e3:u)}let l=null;if(a&&i&&i.state!=="off"&&i.state!=="unavailable"){const u=Date.parse(String(a.last_reported??a.last_updated??""));if(Number.isFinite(u)){const m=(s-u)/6e4;m>e.windowMinutes&&(l=Math.floor(m))}}if(!n||!i)return{reason:null,watts:o,staleMinutes:l};if(!e.power)return{reason:"hvac_action",watts:o,staleMinutes:l};if(o!==null&&o>e.thresholds.powerW)return{reason:"power",watts:o,staleMinutes:l};const r=Number(i.attributes.current_temperature),d=Number(i.attributes.temperature),c=e.trend?Number(t.states[e.trend]?.state):NaN,p=(Number.isFinite(c)?c:0)*(60/(e.windowMinutesForRate??e.windowMinutes));return i.state==="cool"&&Number.isFinite(r)&&Number.isFinite(d)&&r-d>=e.thresholds.deltaDeg&&p<=-e.thresholds.trendRate?{reason:"cooling",watts:o,staleMinutes:l}:i.state==="heat"&&Number.isFinite(r)&&Number.isFinite(d)&&d-r>=e.thresholds.deltaDeg&&p>=e.thresholds.trendRate?{reason:"heating",watts:o,staleMinutes:l}:{reason:null,watts:o,staleMinutes:l}}function xa(t,e){return t.states[e]?.state==="active"}function O(t,e){return t.states[e]!==void 0}function ka(t,e){const s=t.states[e]?.attributes.hvac_modes;return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}function Sa(t,e,s="eco"){const n=t.states[e]?.attributes.preset_modes;return Array.isArray(n)&&n.includes(s)}function hs(t,e,s="eco"){return t.states[e]?.attributes.preset_mode===s}function it(t,e){const s=t.states[e];if(!s)return null;const n=Number(s.state);return Number.isFinite(n)?n:null}const Ea=Ot*60*60*1e3;function Aa(t,e){let s=0;for(const n of e){const i=t.states[n],a=i?.last_reported??i?.last_updated,o=a?Date.parse(a):NaN;Number.isFinite(o)&&o>s&&(s=o)}return s>0?s:Date.now()}const za=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,Ta=300*1e3;function Da(t,e,s=Date.now(),n){const i=t.states[e],a=typeof i?.attributes.friendly_name=="string"?i.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):e.split(".")[1]??e,o=i?Number(i.state):NaN,l=n?.staleMs??Ea,r=n?.lastSeenEntity?t.states[n.lastSeenEntity]:void 0,d=r?.state&&za.test(r.state)?Date.parse(r.state):NaN,c=Number.isFinite(d)&&d-s<=Ta?d:NaN;let p;Number.isFinite(c)&&(p=Math.max(0,s-c));const u=i?.last_reported??i?.last_updated,m=u?Date.parse(u):NaN,y=Number.isFinite(c)&&s-c>l||Number.isFinite(m)&&s-m>l;return{entityId:e,name:a,temp:Number.isFinite(o)?o:null,stale:y,...p!==void 0?{ageMs:p}:{}}}function Ca(t,e,s){return t.callService("climate","set_hvac_mode",{entity_id:e,hvac_mode:s})}function Ma(t,e,s,n="eco"){return t.callService("climate","set_preset_mode",{entity_id:e,preset_mode:s?n:"none"})}function Ra(t,e){const s=t.states[e]?.attributes.fan_modes;return Array.isArray(s)&&s.includes("on")}async function Oa(t,e,s,n){Ra(t,e)&&await t.callService("climate","set_fan_mode",{entity_id:e,fan_mode:"on"});const i=String(n%60).padStart(2,"0"),a=String(Math.floor(n/60)).padStart(2,"0");await t.callService("timer","start",{entity_id:s,duration:`${a}:${i}:00`})}function Na(t,e,s,n){const i=typeof s=="number"?s:null,a=typeof n=="number"?n:null;return i!=null&&a!=null&&i<a&&e!=null&&e>=i&&e<=a?Math.min(a,Math.max(i,t)):t}const vn=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function at(t,e){if(!t.callWS)return null;const s=e.split(".")[1];try{const i=(await t.callWS({type:"schedule/list"})).find(o=>o.id===s);if(!i)return null;const a={};for(const o of vn)i[o]&&(a[o]=i[o]);return{id:String(i.id),name:typeof i.name=="string"?i.name:void 0,week:a}}catch{return null}}function ms(t,e,s,n){if(!t.callWS)return Promise.reject(new Error("callWS unavailable"));const a={type:"schedule/update",schedule_id:e.split(".")[1],name:n};for(const o of vn)a[o]=s[o]??[];return t.callWS(a)}function Ia(t,e,s){return t.callService("input_number","set_value",{entity_id:e,value:s})}function fs(t,e,s){return t.callService("input_select","select_option",{entity_id:e,option:s})}async function _s(t,e,s,n){if(n)try{await t.callService("input_text","set_value",{entity_id:s,value:""})}catch{}await t.callService("input_boolean",n?"turn_on":"turn_off",{entity_id:e})}function $n(t,e){const s=[];for(const n of t){if(typeof n.lu!="number")continue;const i=n.lu*1e3;if(e){const a=n.a?.[e];if(a==null)continue;s.push({t:i,state:String(a)})}else typeof n.s=="string"&&s.push({t:i,state:n.s})}return s}async function gs(t,e,s,n,i){if(!t.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const a=await t.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[e],minimal_response:!i,no_attributes:!i,significant_changes_only:false});return{ok:true,rows:$n(a?.[e]??[],i)}}catch(a){return{ok:false,error:W(a)}}}async function La(t,e,s,n=Date.now()){if(!t.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const i=oa(n,s,t.config?.time_zone),a=i[0].start;try{const o=await t.callWS({type:"history/history_during_period",start_time:new Date(a).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[e],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=$n(o?.[e]??[]);return{ok:true,rows:na(l,s,n,"on",i)}}catch(o){return{ok:false,error:W(o)}}}async function Fa(t,e,s,n=Date.now()){if(!t.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let i,a=false;try{const o=await t.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[e]});a=Array.isArray(o)&&o.length>0}catch(o){i=W(o)}try{const o=await t.callWS({type:"recorder/statistics_during_period",start_time:new Date(ia(n,s+2)).toISOString(),statistic_ids:[e],period:"hour",types:["max"]}),l=ra(o?.[e]??[],n,t.config?.time_zone).slice(-s);return l.length>0&&(a=true),i!==void 0&&l.length===0?{ok:false,error:i}:{ok:true,rows:l,statsKnown:a}}catch(o){return{ok:false,error:W(o)}}}function W(t){try{return Wa(t)}catch{return"Home Assistant gave no reason."}}function Wa(t){if(t instanceof Error&&t.message)return t.message;if(t&&typeof t=="object"){const e=t;if(typeof e.message=="string"&&e.message)return e.message;if(e.message!=null&&String(e.message))return String(e.message);if(e.code!=null)return ys(e.code)}return(typeof t=="number"||typeof t=="string")&&String(t)?ys(t):"Home Assistant gave no reason."}function ys(t){const e=String(t);return/connection|closed|lost|3/i.test(e)?`The connection to Home Assistant dropped (${e}).`:`Home Assistant reported error ${e}.`}async function ja(t,e,s){await t.callService("input_text","set_value",{entity_id:e,value:""}),await t.callService("automation","trigger",{entity_id:s})}function Pa(t,e,s){return t.callService("climate","set_temperature",{entity_id:e,temperature:s})}const bs=500,Ha=6;async function Ua(t,e,s){const n=new Array(t.length);let i=0;const a=async()=>{for(;;){const o=i++;if(o>=t.length)return;n[o]=await s(t[o])}};return await Promise.all(Array.from({length:Math.min(e,t.length)},a)),n}async function Ba(t,e){const s=new Map;if(e.length===0)return s;if(!t.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const n=await t.callWS({type:"config/entity_registry/get_entries",entity_ids:e});for(const[i,a]of Object.entries(n??{}))a&&s.set(i,a);return s}async function Ka(t,e,s){const n=e.some(l=>{const r=s.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let i=false,a=new Map;if(n&&t.callWS)try{const l=await t.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&a.set(r.id,r.area_id??null)}catch{a=new Map,i=true}return{refs:e.map(l=>{const r=s.get(l.entity),d=r?.area_id??(r?.device_id?a.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:d,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:i}}async function qa(t,e,s,n){if(!t.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const i=[],a=new Map;for(const b in t.states){const E=t.states[b];if(!E)continue;const _=String(E.attributes.friendly_name??b);if(b.startsWith("automation.")){const w=E.attributes.id;a.set(b,w),i.push({entityId:b,name:_,kind:"automation",path:typeof w=="string"&&w?`config/automation/config/${w}`:null})}else if(b.startsWith("script.")){const w=b.slice(7);i.push({entityId:b,name:_,kind:"script",path:w?`config/script/config/${w}`:null})}}const o=await Ba(t,[...n.map(b=>b.entity),...i.filter(b=>b.kind==="automation").map(b=>b.entityId)]),{refs:l,degraded:r}=await Ka(t,n,o);let d=0;const c=[];for(const b of i){if(b.kind==="automation"&&fa(a.get(b.entityId),o.get(b.entityId)?.labels??[],e,s)){d++;continue}c.push(b)}const p=c.length>bs,u=p?c.slice(0,bs):c;let m=0;const y=await Ua(u,Ha,async b=>{if(!b.path)return null;try{const E=await t.callApi("GET",b.path),_=t.states[b.entityId]?.state,w=b.kind==="automation"?_==="on"?true:_==="off"?false:void 0:void 0;return{id:b.entityId,name:b.name,kind:b.kind,enabled:w,config:E}}catch{return null}}),A=[];for(const b of y)b?A.push(b):m++;return va(A,l,{unreadable:m,skippedOwn:d,capped:p,degraded:r})}function Za(t,e,s,n){if(!Number.isFinite(e)||e<=0)return{status:"learning",label:"learning"};if(n<6)return{status:"pending",label:""};const i=e*(Math.min(n,24)/24),a=i*(1+s/100);return t>a&&t-i>.5?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const ws=/^([01]\d|2[0-3]):[0-5]\d$/,X=1440;function ot(t){const[e,s]=t.split(":").map(Number);return e*60+s}function vs(t){if(t>=X)return"24:00:00";const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}:00`}function $s(t){const e=String(t??""),s=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(e);if(!s)return;const n=Number(s[1]),i=Number(s[2]);if(n===24&&i===0)return X;if(!(n>23||i>59))return n*60+i}function J(t){const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function xs(t,e){return`${J(t)}-${e>=X?"24:00":J(e)}`}function Ga(t){for(const i of t){if(!ws.test(i.from))throw new Error(`Bad start time "${i.from}".`);const a=(i.to??"").trim();if(a&&!ws.test(a))throw new Error(`Bad end time "${a}".`);if(a&&a===i.from)throw new Error(`A daypart starting at ${i.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const e=[...t].sort((i,a)=>i.from.localeCompare(a.from)),s=new Set;for(const i of e){if(s.has(i.from))throw new Error("Two dayparts start at the same time - give each its own start.");s.add(i.from)}const n=[];for(let i=0;i<e.length;i++){const a=e[i],o=ot(a.from),l=(a.to??"").trim();if(!l){const d=e[i+1],c=d?ot(d.from):X;n.push({start:o,end:c,sensor:a.sensor,row:xs(o,c)});continue}const r=l==="00:00"?X:ot(l);if(r>o)n.push({start:o,end:r,sensor:a.sensor,row:xs(o,r)});else{const d=`${J(o)}-${J(r)}`;n.push({start:o,end:X,sensor:a.sensor,row:d}),n.push({start:0,end:r,sensor:a.sensor,row:d})}}n.sort((i,a)=>i.start-a.start||i.end-a.end);for(let i=1;i<n.length;i++){const a=n[i-1],o=n[i];if(o.start<a.end)throw new Error(`Dayparts overlap: ${a.row} and ${o.row}. Shorten one of them so no minute belongs to two dayparts.`)}return n.map(i=>({from:vs(i.start),to:vs(i.end),data:{sensor:i.sensor}}))}function Ya(t){const e=[];for(const o of t??[]){const l=$s(o?.from),r=$s(o?.to);l===void 0||r===void 0||r<=l||e.push({start:l,end:r,sensor:String(o?.data?.sensor??"thermostat")})}e.sort((o,l)=>o.start-l.start);const s=e.find(o=>o.start===0),n=e.find(o=>o.end===X),i=[];let a;s&&n&&s!==n&&s.sensor===n.sensor&&s.end<n.start&&(i.push({from:J(n.start),to:J(s.end),sensor:s.sensor}),a=s);for(const o of e)a&&(o===s||o===n)||i.push({from:J(o.start),...o.end>=X?{}:{to:J(o.end)},sensor:o.sensor});return i.sort((o,l)=>o.from.localeCompare(l.from))}const Va=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Ja(t){const e={};for(const s of Va)e[s]=t;return e}const Pt={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},xt={cobalt:{label:"Cobalt",tokens:Pt},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},rt="cobalt",kt=/^#[0-9a-f]{6}$/i,qe=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function ks(t){return`custom:${qe.map(e=>t[e]).join(",")}`}function Xa(t){return qe.every(s=>kt.test(t[s]))?{...t}:{...Pt}}function Ss(t){const e={presetKey:rt,tokens:xt[rt].tokens};if(!t)return e;const s=t==="nest-blue"?rt:t,n=xt[s];if(n)return{presetKey:s,tokens:n.tokens};if(t.startsWith("custom:")){const i=t.slice(7).split(",");if(i.length===5&&i.every(a=>kt.test(a.trim()))){const[a,o,l,r,d]=i.map(c=>c.trim().toLowerCase());return{presetKey:"custom",tokens:{...Pt,accent:a,accentBright:o,good:l,warn:r,bad:d}}}if(i.length===qe.length&&i.every(a=>kt.test(a.trim())))return{presetKey:"custom",tokens:Object.fromEntries(qe.map((o,l)=>[o,i[l].trim().toLowerCase()]))}}return e}const je=t=>Q(t);function Q(t){const e=t.data;return{time:t.from.slice(0,5),name:e.block??"?",mode:e.mode??"cool",cool_temp:e.cool_temp??null,heat_temp:e.heat_temp??null}}function xn(t,e){const s=Q(t),n=Q(e);return s.name===n.name&&s.mode===n.mode&&s.cool_temp===n.cool_temp&&s.heat_temp===n.heat_temp}function lt(t){if(t.length===0)return[];const e=[...t].sort((o,l)=>o.from.localeCompare(l.from)),s=e[0],n=e[e.length-1];return(e.length>1&&s.from==="00:00:00"&&xn(s,n)?e.slice(1):e).map(Q)}function Qa(t){return JSON.stringify([...t].sort((e,s)=>e.from.localeCompare(s.from)).map(e=>[e.from,e.to,Q(e)]))}const Es=["monday","tuesday","wednesday","thursday","friday"],As=["saturday","sunday"];function zs(t){const e=N.map(o=>Qa(t[o]??[])),s=o=>e[N.indexOf(o)];if(e.every(o=>o===e[0]))return{granularity:"all",sets:{all:[...N]}};const i=Es.every(o=>s(o)===s("monday")),a=As.every(o=>s(o)===s("saturday"));return i&&a?{granularity:"wdwe",sets:{wd:[...Es],we:[...As]}}:{granularity:"days",sets:Object.fromEntries(N.map(o=>[o,[o]]))}}const St=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function kn(t){return`${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`}function eo(t,e){const s=St[e.getDay()],n=t[s]??[],i=`${kn(e)}:00`;for(const a of n)if(a.from<=i&&i<a.to)return{...Q(a),day:s};return null}function to(t,e){return t.name===e.name&&t.mode===e.mode&&t.cool_temp===e.cool_temp&&t.heat_temp===e.heat_temp}function so(t,e){const s=e.getDay(),n=e.getHours()*60+e.getMinutes(),i=`${kn(e)}:00`,a=new Map,o=r=>{const d=((s+r)%7+7)%7;let c=a.get(d);return c||(c=[...t[St[d]]??[]].sort((p,u)=>p.from.localeCompare(u.from)),a.set(d,c)),c},l=r=>{for(let d=1;d<=7;d++){const c=o(r-d);if(c.length)return je(c[c.length-1])}return null};for(let r=0;r<=7;r++){const d=o(r);for(let c=0;c<d.length;c++){const p=d[c];if(r===0&&p.from<=i)continue;if(r===7&&p.from>i)break;const u=c>0?je(d[c-1]):l(r),m=je(p);if(u&&to(u,m))continue;const[y,A]=p.from.slice(0,5).split(":").map(Number),b=r*1440+(y*60+A)-n;if(b<=0)continue;const E=St[(s+r)%7];return{...m,day:E,minutesUntil:b}}}return null}function no(t){for(const e of N){const s=[...t[e]??[]].sort((n,i)=>n.from.localeCompare(i.from));if(s.length===0||s[0].from!=="00:00:00")return true;for(let n=1;n<s.length;n++)if(s[n].from!==s[n-1].to)return true;if(s[s.length-1].to!=="24:00:00")return true}return false}function io(t){const e=[...t].sort((i,a)=>i.from.localeCompare(a.from)),s=[];let n=0;for(const i of e){const a=H(i.from.slice(0,5)),o=i.to==="24:00:00"?1440:H(i.to.slice(0,5));a>n&&s.push({block:null,fromMin:n,toMin:a}),s.push({block:je(i),fromMin:a,toMin:o}),n=o}return n<1440&&s.push({block:null,fromMin:n,toMin:1440}),s}function Sn(t,e,s){const n={};for(const i of N){const a=t[i];a&&(n[i]=e.includes(i)?oo(s):a)}return n}function H(t){const[e,s]=t.split(":").map(Number);return(e??0)*60+(s??0)}function Ts(t){const e=Math.max(0,Math.min(1425,t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function ao(t){if(t.length===0)return[];const e=[...t].sort((i,a)=>i.time.localeCompare(a.time)),s=[],n=H(e[0].time);return n>0&&s.push({block:e[e.length-1],fromMin:0,toMin:n,wrap:true}),e.forEach((i,a)=>{s.push({block:i,fromMin:H(i.time),toMin:a<e.length-1?H(e[a+1].time):1440,wrap:false})}),s}function oo(t){const e=[...t].sort((o,l)=>o.time.localeCompare(l.time));if(e.length===0)return[];const s=e[0],n=e[e.length-1],i=o=>({block:o.name,mode:o.mode,...o.cool_temp!=null?{cool_temp:o.cool_temp}:{},...o.heat_temp!=null?{heat_temp:o.heat_temp}:{}});if(e.length===1)return[{from:"00:00:00",to:"24:00:00",data:i(s)}];const a=[];s.time!=="00:00"&&a.push({from:"00:00:00",to:`${s.time}:00`,data:i(n)});for(let o=0;o<e.length;o++){const l=e[o],r=e[o+1];a.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:i(l)})}return a}function ye(t,e,s,n=[]){if(s.size===0)return false;const i=new Set(n);let a=t;const o=new Set;for(const[l,r]of Object.entries(e.sets)){const d=s.get(l);if(d&&(a=Sn(a,r,d)),i.has(l))for(const c of r)o.add(c)}for(const l of N){const r=Ds(a[l]??[]),d=Ds(t[l]??[]),c=o.has(l);if(!ro(c?r:Cs(r),c?d:Cs(d)))return true}return false}function Ds(t){return[...t].sort((e,s)=>e.from.localeCompare(s.from))}function Cs(t){const e=[];for(const s of t){const n=e[e.length-1];n&&n.to===s.from&&xn(n,s)?e[e.length-1]={...n,to:s.to}:e.push(s)}return e}function ro(t,e){if(t.length!==e.length)return false;for(let s=0;s<t.length;s++){const n=t[s],i=e[s];if(n.from!==i.from||n.to!==i.to)return false;const a=Q(n),o=Q(i);if(a.time!==o.time||(a.name??"")!==(o.name??"")||(a.mode??null)!==(o.mode??null)||(a.cool_temp??null)!==(o.cool_temp??null)||(a.heat_temp??null)!==(o.heat_temp??null))return false}return true}const En=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Ms(t){const e={};for(const s of En)Array.isArray(t[s])&&(e[s]=t[s]);return e}async function lo(t,e,s,n,i){const a=Y(e,s,n),o=ne(e,s,n);if(!ln(i))return{status:"custom",id:a};if(!t.callWS)return{status:"error",id:a,error:"Home Assistant connection unavailable."};try{const l=await t.callWS({type:"schedule/list"}),r=l.find(u=>u.id===o.split(".")[1]),d=l.find(u=>u.id===a.split(".")[1]);if(!d)return{status:"absent",id:a};if(!r)throw new Error(`the season schedule (${o}) could not be read`);const c=gi(Ms(r),i);if(!c)return{status:"custom",id:a};if(yi(c,Ms(d)))return{status:"unchanged",id:a};const p={type:"schedule/update",schedule_id:String(d.id),name:String(d.name??a.split(".")[1])};for(const u of En)p[u]=c[u]??[];return await t.callWS(p),{status:"written",id:a}}catch(l){return{status:"error",id:a,error:l instanceof Error?l.message:String(l)}}}async function ct(t,e,s){const n=[];for(const{zone:i,season:a}of s){const o=t.states[v("holiday_source",e,i)]?.state??Ae;n.push(await lo(t,e,i,a,o))}return n}function dt(t){const e=t.filter(o=>o.status==="written").length,s=t.filter(o=>o.status==="unchanged").length,n=t.filter(o=>o.status==="custom").length,i=t.filter(o=>o.status==="error");if(!e&&!s&&!n&&!i.length)return null;const a=[];return e&&a.push(`${e} holiday schedule${e===1?"":"s"} updated`),s&&a.push(`${s} unchanged`),n&&a.push(`${n} ${q.toLowerCase()} (left as edited)`),i.length&&a.push(`${i.length} could not be synced: ${i.map(o=>o.error).join("; ")}`),a.join(", ")}const An=2,zn=4;function co(t,e=An,s=zn){const n=Math.abs(t);return n<=e?"green":n<=s?"amber":"red"}function ut(t){const e=Math.round(t*10)/10;return Number.isInteger(e)?String(e):e.toFixed(1)}function uo(t){const e=Math.round(t);return`${e>0?"+":""}${e}\xB0`}function po(t,e){let s=t!=null&&t>0?t:An,n=e!=null&&e>0?e:zn;return n<=s&&(n=s+1),{greenMax:s,amberMax:n}}function ho(t){const e=t.default_mode;return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:e,cool_temp:e==="heat"?null:e==="heat_cool"?84:78,heat_temp:e==="heat"?68:e==="heat_cool"?66:null}]}}}function mo(t,e){const s={};for(const n of t){s[n]={};for(const i of e)s[n][i.key]=ho(i)}return s}const Rs=t=>t?"On":"Off";function fo(t){let e;try{e=Ye(t)}catch{e=t}const s=(e.zones??[]).map(u=>{const m=P(u.room_sensors),y=m.length===0?"no room sensors":m.map(w=>`${w.name??w.entity}${w.last_seen?" (last-seen \u2713)":""}`).join(", "),A=typeof u.power_entity=="string"?u.power_entity.trim():"",b=typeof u.guard_entity=="string"?u.guard_entity.trim():"",E=A?Wt(u.running):null,_=E?` \xB7 running: ${[E.power_w!=null?`${E.power_w} W`:null,E.delta_deg!=null?`${E.delta_deg}\xB0`:null,E.trend_rate!=null?`${E.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:u.name,value:u.entity,detail:`${y}${A?` \xB7 power: ${A}`:""}${_}${b?` \xB7 guard: ${b}`:""}`}}),n=e.seasons??V(),i=e.seasons===void 0,a=n.map(u=>({label:`${u.name||"(unnamed)"}${i?" (default)":""}`,value:u.default_mode,detail:`key: ${String(u.key)}`}));a.push({label:"Season switching",value:e.season_switch??"manual",detail:"Only Manual does anything today; the auto modes are the planned recommender."});const o=e.features??{},l=pe(o),r=j(o),d=[{label:"Fan timer presets",value:o.fan_timer===void 0?"15 / 30 / 60 min (default)":o.fan_timer.length>0?`${o.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:Rs(o.anomaly_alerts??true)},{label:"Fan guard helper",value:o.fan_guard??"none"},{label:"Standby preset stand-down",value:l===null?"Off - HA owns standby":`'${l}'${o.eco_preset===void 0?" (default)":""}`},{label:"Off-peak comfort",value:r?r.entity:"Off",...r?{detail:`offset seed ${r.offsetSeed}\xB0 - the LIVE offset is on the Tuning tab`}:{}},{label:"Comfort steering",value:Rs(o.steering===true)},{label:"Room-trend window (power zones)",value:ze(o.run_trend_minutes)!==null?`${ze(o.run_trend_minutes)} min`:`${Ke} min (default)`}],c=le(e.display),p=[{label:"Last-seen age on room rows",value:c.lastSeen},{label:"Ageing threshold",value:`${c.ageingMs/6e4} min${c.ageingMs===Gs*6e4&&e.display?.ageing_minutes===void 0?" (default)":""}`},{label:"Stale after",value:`${c.staleMs/36e5} h${c.staleMs===Ot*36e5&&e.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:e.prefix??"climate"},{label:"Temperature units",value:e.units==="C"||e.units==="F"?`\xB0${e.units}`:"Home Assistant's (default)"},{label:"Weather entity",value:e.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:s},{key:"seasons",label:"Seasons",rows:a},{key:"features",label:"Features",rows:d},{key:"display",label:"Display & Advanced",rows:p}]}const Os={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function Ie(t,e){if(!t.callWS)return[];try{const s=await t.callWS({type:`${e}/list`});return Array.isArray(s)?s:[]}catch(s){throw new Error(`Could not read the ${e} list from Home Assistant: ${s instanceof Error?s.message:String(s)}`)}}const _o=new Set(["template","history_stats","statistics"]);async function go(t,e){const s=new Map;if(!t.callWS||e.size===0)return s;try{const n=await t.callWS({type:"config_entries/get"});if(!Array.isArray(n))return s;for(const i of n)typeof i?.entry_id=="string"&&e.has(i.entry_id)&&typeof i.domain=="string"&&i.domain&&s.set(i.entry_id,i.domain)}catch{}return s}async function Ns(t,e){const s=new Map;if(!t.callWS||e.length===0)return s;try{const n=await t.callWS({type:"config/entity_registry/get_entries",entity_ids:e});for(const[i,a]of Object.entries(n??{}))a&&s.set(i,{labels:a.labels??[],...typeof a.unique_id=="string"&&a.unique_id?{uniqueId:a.unique_id}:{},...typeof a.config_entry_id=="string"&&a.config_entry_id?{configEntryId:a.config_entry_id}:{}})}catch{}return s}async function yo(t,e){const s={read:false,zones:[],schedules:new Set};if(!t.callApi)return s;try{const n=await t.callApi("GET",`config/automation/config/${e}_mzcs_engine`),i=new Set,a=new Set,o=new Set,l=c=>{if(Array.isArray(c)){c.forEach(l);return}if(c&&typeof c=="object"){const p=c,u=p.repeat;if(u&&Array.isArray(u.for_each))for(const y of u.for_each){const A=y?.zone;typeof A=="string"&&/^[a-z0-9_]+$/.test(A)&&i.add(A)}const m=p.variables?.season;if(typeof m=="string"&&m.includes(".get("))for(const y of m.matchAll(/: '([a-z0-9_]+)'/g))a.add(y[1]);if(p.trigger==="state"&&Array.isArray(p.entity_id))for(const y of p.entity_id)typeof y=="string"&&y.startsWith(`schedule.${e}_`)&&o.add(y);Object.values(p).forEach(l)}};l(n);const r=new Set;for(const c of i)for(const p of a)r.add(`schedule.${e}_${c}_${p}`),r.add(`schedule.${e}_${c}_${p}_holiday`);const d=new Set([...o].filter(c=>r.has(c)));return{read:true,zones:[...i],schedules:d}}catch{return s}}async function bo(t,e,s,n){const i=[],a=new Set;for(const g in t.states){const z=xe(g,e,s,n);if(!z)continue;const T=Os[z.cls];T&&(i.push({id:g,kind:T}),a.add(g))}const o=(g,z)=>{a.has(g)||(i.push({id:g,kind:z}),a.add(g))},l=await yo(t,e);for(const g of l.schedules)t.states[g]&&o(g,"schedule");const r=l.zones.filter(g=>!s.includes(g));if(r.length)for(const g in t.states){const z=xe(g,e,r,n);z?.zone&&o(g,Os[z.cls])}const[d,c,p,u,m]=await Promise.all([Ie(t,"timer"),Ie(t,"input_select"),Ie(t,"input_number"),Ie(t,"schedule"),Ns(t,i.map(g=>g.id))]),y=(g,z)=>{const T=new Map;for(const C of g)C.id&&T.set(`${z}.${C.id}`,C);return T},A=new Map([...y(d,"timer"),...y(c,"input_select"),...y(p,"input_number"),...y(u,"schedule")]),b=[];for(const g of i){const z=m.get(g.id)?.uniqueId,T=g.id.slice(0,g.id.indexOf(".")),C=z?A.get(`${T}.${z}`):A.get(g.id),F=t.states[g.id];let B={};if(g.id.startsWith("input_number.")&&C){const R=C.unit_of_measurement;B={name:C.name,min:C.min,max:C.max,step:C.step,...R!=null?{unit:R}:{}}}else if(g.id.startsWith("input_select.")&&C)B={name:C.name,options:C.options};else if(g.id.startsWith("timer.")&&C)B={name:C.name,restore:C.restore??false};else if(g.id.startsWith("schedule.")&&C)B={name:C.name};else if(g.id.startsWith("input_text.")&&F){const R=F.attributes.max;B={name:F.attributes.friendly_name??g.id,...typeof R=="number"&&Number.isFinite(R)?{max:R}:{}}}else F&&(B={name:F.attributes.friendly_name??g.id});b.push({id:g.id,kind:g.kind,spec:B,managed:(m.get(g.id)?.labels??[]).includes(gt)})}const E=new Set;for(const g of b)if((g.kind==="template_sensor"||g.kind==="stats_sensor")&&g.managed){const z=m.get(g.id)?.configEntryId;z&&E.add(z)}const _=await go(t,E);for(const g of b){if(g.kind!=="template_sensor"&&g.kind!=="stats_sensor")continue;const z=m.get(g.id)?.configEntryId,T=z?_.get(z):void 0;T!==void 0&&(g.foreignEntry=!_o.has(T))}const w=[];for(const g in t.states){if(!g.startsWith("automation."))continue;const z=t.states[g];if(!z)continue;const T=z.attributes.id;typeof T=="string"&&T.startsWith(`${e}_mzcs_`)&&w.push({cfgId:T,entityId:g,alias:String(z.attributes.friendly_name??T)})}const[M,I]=await Promise.all([Promise.all(w.map(async({cfgId:g})=>{if(!t.callApi)return{sig:"unknown",pristine:void 0};try{const z=await t.callApi("GET",`config/automation/config/${g}`),T=Se(z?.description);return{sig:T??"unknown",pristine:T?Ee(z)===T:false}}catch{return{sig:"unknown",pristine:void 0}}})),Ns(t,w.map(g=>g.entityId))]);return w.forEach(({cfgId:g,entityId:z,alias:T},C)=>{b.push({id:`automation:${g}`,kind:"automation",spec:{alias:T,sig:M[C].sig},managed:(I.get(z)?.labels??[]).includes(gt),pristine:M[C].pristine})}),b}var wo=Object.defineProperty,vo=Object.getOwnPropertyDescriptor,k=(t,e,s,n)=>{for(var i=n>1?void 0:n?vo(e,s):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=(n?o(e,s,i):o(i))||i);return n&&i&&wo(e,s,i),i};const $o=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],xo=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / season / high)"},{key:"bad",label:"Alert (out of range)"}];function ko(t,e,s){return!s.some(n=>n.name&&O(t,v("zone_enabled",e,D(n.name))))}const So=["fan_timer","running_sensor","runtime_today","expected_runtime","runtime_mirror","applied_block_marker","zone_enabled","room_trend","room_override_timer","target_room_select","steer_target","sensor_schedule","holiday_source"],Eo=["season_select","theme","off_peak_paused_on"],pt=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"cdd_base",label:"Cooling degree-day base (\xB0)"},{cls:"off_peak_offset",label:"Off-peak comfort offset (\xB0)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"override_minutes",label:"Steering override duration (min)"},{cls:"steer_min_setpoint",label:"Steering lowest setpoint (\xB0)"},{cls:"steer_max_setpoint",label:"Steering highest setpoint (\xB0)"},{cls:"steer_max_offset",label:"Steering max offset from block (\xB0)"}];function Le(t,e,s){const n=s>e?Math.max(0,Math.min(1,(t-e)/(s-e))):.5,i=[41,121,230],a=[226,122,49];return`rgb(${i.map((o,l)=>Math.round(o+(a[l]-o)*n)).join(",")})`}function Is(t){const[e,s]=t.split(":");let n=Number(e);const i=n>=12?"PM":"AM";return n=n%12===0?12:n%12,`${n}:${s} ${i}`}const Ls={all:"Every day",wd:"Weekdays",we:"Weekend"},Ao={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function zo(t){const e=Ao[t];if(e)return e;const s=t.replace(/_/g," ").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):t}console.info(`%c ${qs} %c v${Ks}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");let $=class extends re{constructor(){super(...arguments),this._zoneIndex=0,this._ctrlOpen=false,this._setupOpen=false,this._schedOpen=false,this._schedName="",this._schedBusy=false,this._schedDrafts=new Map,this._schedEdited=new Set,this._schedTarget="season",this._holidayAckTick=0,this._rtOpen=false,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._steerTemp=76,this._steerMins=60,this._dpSaving=false,this._dpNonUniform=false}setConfig(t){const e=Ye(t);this._config=e,this._zoneIndex>=Math.max(e.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>Mo),document.createElement(Zs)}static getStubConfig(){return{prefix:"climate",zones:[]}}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){return this._config?.zones[this._zoneIndex]}_nudge(t){const e=this._zone();if(!e||!this.hass)return;const s=ps(this.hass,e.entity);if(s.setpoint==null)return;const n=this.hass.states[e.entity]?.attributes,i=Na(s.setpoint+t,s.setpoint,n?.min_temp,n?.max_temp);i!==s.setpoint&&Pa(this.hass,e.entity,i)}_provisionInput(){const t=this._config,e=t.seasons??V(),s=mo(t.zones.map(n=>D(n.name)),e);return Di({...t,prefix:this._prefix,seasons:e,units:ss(t)},s,D)}_units(){return ss(this._config)}_metricHint(){return this._config?.units===void 0&&Qn(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(t){return bo(this.hass,t.prefix,t.zones.map(e=>e.slug),t.seasons.map(e=>String(e.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const t=this._provisionInput(),e=await this._fetchExistingFor(t);this._dryRun=ae(ge(t),e),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(t){this._dryRunError=t instanceof Error?t.message:String(t)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const t=(this._config?.zones??[]).filter(e=>e.entity);return t.length===0?null:`${this._prefix}|${t.map(e=>e.entity).join(",")}`}async _runCompetingScan(t=false){if(!this.hass||!this._config||this._cwScanning)return;const e=this._config.zones.filter(i=>i.entity),s=this._cwKey();if(!s||!t&&this._cwScannedFor===s&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let n=false;try{const i=await qa(this.hass,this._prefix,gt,e);this._cwKey()===s?(this._cwScan=i,this._cwScannedFor=s):n=true}catch(i){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===s?this._cwError=i instanceof Error?i.message:String(i):n=true}finally{this._cwScanning=false}n&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const t=this._provisionInput(),e=await this._fetchExistingFor(t),s=ae([],e),n={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(s.delete.sort((i,a)=>(n[i.kind]??9)-(n[a.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=s,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(t){this._dryRunError=t instanceof Error?t.message:String(t)}finally{this._dryRunning=false}}}async _runTeardown(){const t=this.hass,e=this._config,s=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!t||!e||!s||this._tdRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!t.callWS||!t.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==e||this._dryRun!==s){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const a=ae([],i),o={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(a.delete.sort((d,c)=>(o[d.kind]??9)-(o[c.kind]??9)),Me(a)!==Me(s)){this._dryRun=a,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const d of n.zones){const c=v("zone_enabled",n.prefix,d.slug);if(O(t,c))try{await t.callService("input_boolean","turn_off",{entity_id:c}),this._execLog=[...this._execLog,`Disabled scheduling for ${d.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${c}`]}}const l=await ls(t,a,os(n,d=>{this._execLog=[...this._execLog,d]}));this._execResult=l;const r=await this._fetchExistingFor(n);this._dryRun=ae(ge(n),r),this._dryRunKind="setup"}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._tdRunning=false}}}async _runApply(){const t=this.hass,e=this._config,s=this._dryRun;if(!(!t||!e||!s||this._execRunning)){if(!t.callWS||!t.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==e||this._dryRun!==s){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const a=ae(ge(n),i);if(Me(a)!==Me(s)){this._dryRun=a,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}const o=await ls(t,a,os(n,r=>{this._execLog=[...this._execLog,r]}));if(this._execResult=o,o.ok){const r=await this._syncAllHolidays("Holiday schedules");r&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${r}`])}const l=await this._fetchExistingFor(n);this._dryRun=ae(ge(n),l)}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(t){t!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=t,t==="objects"&&this._loadObjects(),t==="zones"&&this._syncAllHolidays("Drift check"))}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(t=false){if(!this.hass||this._objectsLoading)return;const e=`${this._prefix}|${(this._config?.zones??[]).map(s=>s.name).join(",")}`;if(!(!t&&this._objectsLoadedFor===e&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const s=this._provisionInput(),n=await this._fetchExistingFor(s),i=ge(s),a=new Map(n.map(r=>[r.id,r])),o=new Set(i.map(r=>r.id)),l=i.map(r=>{const d=a.get(r.id),c=d?d.managed?d.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:c}});for(const r of n)r.managed&&!o.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=e}catch(s){this._objectsError=s instanceof Error?s.message:String(s)}finally{this._objectsLoading=false}}}_renderSetup(){const t=[{key:"zones",label:"Zones"},{key:"tuning",label:"Tuning"},{key:"objects",label:"Objects"},{key:"setup",label:"Setup"},{key:"config",label:"Config"},{key:"appearance",label:"Theme"},{key:"danger",label:"Danger"}],e=this._setupTab;return h`
      <div class="setup">
        <div class="setuphead">
          <p class="setup-title" style="margin:0;">Settings</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        <div class="settabs">
          ${t.map(s=>h`
              <button
                class=${s.key===e?s.key==="danger"?"settab on danger":"settab on":s.key==="danger"?"settab dangertab":"settab"}
                @click=${()=>this._setSetupTab(s.key)}
              >
                ${s.label}
              </button>
            `)}
        </div>
        ${e==="zones"?this._renderZonesTab():f}
        ${e==="tuning"?this._renderTuningTab():f}
        ${e==="objects"?this._renderObjectsTab():f}
        ${e==="setup"?this._renderSetupTab():f}
        ${e==="config"?this._renderConfigTab():f}
        ${e==="appearance"?this._renderThemePicker():f}
        ${e==="danger"?this._renderTeardown():f}
      </div>
    `}_renderConfigTab(){if(!this._config)return f;const t=fo(this._config),e=t.find(s=>s.key===this._configTab)??t[0];return h`
      <div>
        <p class="cfgcallout">
          These settings are <b>read-only here</b>. To change any of them, edit the dashboard,
          then use the edit wizard on this card (the pencil icon on the card itself).
        </p>
        <div class="cfgtabs">
          ${t.map(s=>h`
              <button
                class=${s.key===e.key?"cfgtab on":"cfgtab"}
                @click=${()=>this._configTab=s.key}
              >
                ${s.label}
              </button>
            `)}
        </div>
        ${e.rows.map(s=>h`
            <div class="cfgrow">
              <div class="cfgmain">
                <span class="cfglabel">${s.label}</span>
                <span class="cfgvalue">${s.value}</span>
              </div>
              ${s.detail?h`<p class="cfgdetail">${s.detail}</p>`:f}
            </div>
          `)}
      </div>
    `}_renderSetupTab(){const t=this._dryRunKind==="setup"?this._dryRun:void 0;return h`
      <div>
        <p class="setup-sub">
          Preview first, then apply. Nothing is written until you confirm; existing schedules and
          customized automations are never overwritten.
        </p>
        <button
          class="chip"
          .disabled=${this._dryRunning||this._execRunning||this._execConfirm}
          @click=${()=>void this._runDryRun()}
        >
          ${this._dryRunning?"Reading registry\u2026":"Run dry-run preview"}
        </button>
        ${this._dryRunError?h`<p class="setup-err">${this._dryRunError}</p>`:f}
        ${this._renderCompetingWriters()}
        ${t?h`
              <div class="planwrap">
                ${[["Create",t.create,""],["Adopt",t.adopt,""],["Update",t.update,""],["Delete",t.delete,"del"],["Unchanged",t.noop,"quiet"]].map(([e,s,n])=>h`
                    <p class="plan-h ${n}">${e} (${s.length})</p>
                    ${s.length>0&&e!=="Unchanged"?h`<ul class="plan-list ${n}">
                          ${s.map(i=>h`<li>${i.id}</li>`)}
                        </ul>`:e==="Unchanged"&&s.some(i=>"kept"in i&&i.kept)?h`<ul class="plan-list ${n}">
                            ${s.filter(i=>"kept"in i&&i.kept).map(i=>h`<li>${i.id} · kept (${"kept"in i?i.kept:""})</li>`)}
                          </ul>`:f}
                  `)}
              </div>
              ${this._renderApply(t)}
            `:f}
      </div>
    `}_cwRow(t){const e=t.zoneName??"a scheduled zone",s=t.via==="area"?` on ${e} (targets its area)`:t.via==="device"?` on ${e} (targets its device)`:t.via==="label"?` on ${e} (targets a label it carries)`:t.via==="all"?` on every entity, including ${e}`:t.via==="template"?" on a templated target that may be a scheduled zone":t.via==="floor"?" on a floor target that may include a scheduled zone":t.via==="group"?" on a group that may contain a scheduled zone":t.via==="blueprint"?` - ${e} is one of its configured inputs`:` on ${e}`,n=t.service==="(templated service)"?"a templated service":t.service==="(blueprint)"?"a blueprint automation":t.service,i=t.sourceEnabled===false?" - currently off":"";return h`
      <li>
        <span class="cw-src">${t.sourceName}</span>
        <span class="cw-det">${n}${s}${i}</span>
      </li>
    `}_renderCompetingWriters(){if(this._cwScanning)return h`<p class="setup-sub">Checking for other automations that control these thermostats…</p>`;if(this._cwError)return h`
        <p class="setup-err">
          Could not check for competing automations: ${this._cwError} Apply is not blocked by this
          check.
        </p>
      `;const t=this._cwScan;if(!t)return f;const e=h`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,s=[`Scanned ${t.scanned} automation${t.scanned===1?"":"s"} and scripts`,t.skippedOwn>0?`, excluding ${t.skippedOwn} of this card's own`:"",t.blueprints>0?`. ${t.blueprints} blueprint automation${t.blueprints===1?" was":"s were"} checked by ${t.blueprints===1?"its":"their"} configured inputs only`:"",t.unreadable>0?`. ${t.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",t.capped?". Coverage was capped, so some were not scanned":"",t.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),n=t.conflicts.length===0&&t.notes.length===0,i=n&&!t.capped&&t.unreadable===0&&!t.degraded&&t.blueprints===0;return h`
      <div class="cwwrap">
        ${i?h`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:f}
        ${n&&!i?h`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:f}
        ${t.conflicts.length>0?h`
              <p class="cw-h bad">Something else also writes to these thermostats (${t.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${t.conflicts.map(a=>this._cwRow(a))}</ul>
            `:f}
        ${t.notes.length>0?h`
              <p class="cw-h warn">Also worth knowing (${t.notes.length})</p>
              <p class="setup-sub">
                These do not fight the setpoint, but they change how the engine behaves. Something
                else writing the standby preset can make the schedule quietly stop applying, because
                the engine stands down while that preset is on.
              </p>
              <ul class="cw-list">${t.notes.map(a=>this._cwRow(a))}</ul>
            `:f}
        <p class="cw-foot">${s} This check is advisory and never blocks Apply.</p>
        ${e}
      </div>
    `}_renderTeardown(){const t=this._dryRunKind==="teardown"?this._dryRun:void 0,e=this._prefix,s=this._tdConfirm.trim()===e,n=this._dryRunning||this._execRunning;return h`
      <p class="setup-sub danger-lead">
        This removes every helper, schedule, sensor and automation this card created. Your
        thermostats keep working - they fall back to their own app schedules. Do this
        <em>before</em> deleting the card or uninstalling from HACS, because these objects
        keep running without it.
      </p>
      ${!this._tdAsk&&!this._tdArmed&&!this._tdRunning?h`
            <button class="chip danger" .disabled=${n} @click=${()=>this._tdAsk=true}>
              Remove everything this card manages…
            </button>
          `:f}
      ${this._tdAsk&&!this._tdArmed?h`
            <p class="setup-sub"><strong>Are you sure?</strong> Nothing is deleted yet - the next
            step shows you the exact list first.</p>
            <div class="applyrow">
              <button class="chip danger" .disabled=${n} @click=${()=>void this._armTeardown()}>
                Yes, show me what will be deleted
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:f}
      ${this._tdArmed&&t?h`
            <div class="planwrap">
              <p class="plan-h del">Will be deleted (${t.delete.length})</p>
              <ul class="plan-list del">
                ${t.delete.map(i=>h`<li>${i.id}</li>`)}
              </ul>
            </div>
            <p class="setup-sub">
              Zone scheduling is turned off first, so your thermostats' own app schedules take
              over before anything is removed. Automations you have customized are kept and
              listed for manual review.
            </p>
            <label class="confirmrow">
              <span>Type <code>${e}</code> to confirm</span>
              <input
                .value=${this._tdConfirm}
                placeholder=${e}
                autocomplete="off"
                @input=${i=>this._tdConfirm=i.target.value}
              />
            </label>
            <div class="applyrow">
              <button
                class=${s?"chip danger":"chip"}
                .disabled=${!s||n}
                @click=${()=>void this._runTeardown()}
              >
                Permanently delete ${t.delete.length} objects
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:f}
      ${this._tdRunning?h`<p class="setup-sub">Removing…</p>`:f}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?h`<ul class="plan-list exec-log">
            ${this._execLog.map(i=>h`<li>${i}</li>`)}
          </ul>`:f}
    `}_buildDiag(){const t=this.hass,e=this._config;if(!t||!e)return;const s=(e.zones??[]).map((i,a)=>{const o=v("zone_enabled",this._prefix,D(i.name));return{zone:i.name,index:a,state:O(t,o)?t.states[o]?.state??"unknown":"not provisioned"}}),n=this._dryRun;this._diagText=Fi({cardVersion:Ks,haVersion:t.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:e,plan:n?{create:n.create.length,adopt:n.adopt.length,update:n.update.length,delete:n.delete.length,noop:n.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(i=>i.status):null,zoneEnabled:s,activeSeason:t.states[S("season_select",this._prefix)]?.state,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(t){const e=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(e),this._diagStatus="copied";return}}catch{}t.readOnly=false,t.focus(),t.setSelectionRange(0,e.length),t.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const t=this._objects,e=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],s={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply on the Setup tab."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return h`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?h`<p class="setup-err">${this._objectsError}</p>`:f}
      ${t?h`
            ${e.map(n=>{const i=t.filter(a=>n.kinds.includes(a.kind));return i.length===0?f:h`
                <p class="plan-h">${n.label} (${i.length})</p>
                ${i.map(a=>{const o=s[a.status];return h`
                    <div class="objrow" title=${o.hint} @click=${()=>this._moreInfo(a.id)}>
                      <span class="objname">${a.name}</span>
                      <span class="objid">${a.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${o.cls}">${o.label}</span>
                    </div>
                  `})}
              `})}
          `:this._objectsLoading?f:h`<p class="setup-sub">Nothing loaded yet.</p>`}
      ${this._renderDiagnostics()}
    `}_renderDiagnostics(){return h`
      <p class="plan-h">Diagnostics</p>
      <p class="setup-sub">
        A summary of this card's version, configuration and last preview, for a bug report.
        <b>Entity ids and the names you gave your zones and rooms are left out</b> - the report is
        still useful without them. Tick the box only if a maintainer asks for them.
      </p>
      <label class="diagopt">
        <input
          type="checkbox"
          .checked=${this._diagIds}
          @change=${t=>{this._diagIds=t.target.checked,this._diagText&&this._buildDiag()}}
        />
        Include entity ids and names
      </label>
      <button class="chip" @click=${()=>this._buildDiag()}>
        ${this._diagText?"Rebuild":"Build report"}
      </button>
      ${this._diagText?h`
            <textarea class="diagbox" readonly .value=${this._diagText} @focus=${t=>t.target.select()}></textarea>
            <button
              class="chip"
              @click=${()=>{const t=this.renderRoot.querySelector(".diagbox");t&&this._copyDiag(t)}}
            >
              ${this._diagStatus==="copied"?"Copied":"Copy"}
            </button>
            ${this._diagStatus==="selected"?h`<p class="setup-sub">
                  This browser will not let a page write to the clipboard, which is normal when
                  Home Assistant is served over plain http. The report is selected above - copy it
                  yourself.
                </p>`:f}
            ${this._diagTextHasIds?h`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:f}
          `:f}
    `}_moreInfo(t){if(t.startsWith("automation:")){const e=t.slice(11),s=this.hass;let n;if(s){for(const i in s.states)if(i.startsWith("automation.")&&s.states[i]?.attributes.id===e){n=i;break}}if(!n)return;t=n}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:true,composed:true}))}_renderApply(t){const e=zi(t).length,s=this._execResult;return h`
      ${e>0&&!this._execRunning&&!s&&!this._tdArmed&&!this._tdRunning?this._execConfirm?h`
              <div class="applyrow">
                <button class="chip danger" @click=${()=>void this._runApply()}>
                  Confirm: apply ${e} change${e===1?"":"s"}
                </button>
                <button class="chip" @click=${()=>this._execConfirm=false}>Cancel</button>
              </div>
            `:h`
              <button class="chip" .disabled=${this._dryRunning} @click=${()=>this._execConfirm=true}>
                Apply ${e} change${e===1?"":"s"}…
              </button>
            `:f}
      ${this._execRunning?h`<p class="setup-sub">Applying…</p>`:f}
      ${this._execLog.length>0?h`<ul class="plan-list exec-log">
            ${this._execLog.map(n=>h`<li>${n}</li>`)}
          </ul>`:f}
      ${s?h`<p class="setup-sub ${s.ok?"":"setup-err"}">
            ${s.ok?`Done - ${s.created} created, ${s.adopted} adopted, ${s.updated} updated, ${s.deleted} deleted${s.skipped?`, ${s.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:"Apply failed - created objects from this run were rolled back. See the log above."}
          </p>`:f}
    `}_renderZonesTab(){const t=this.hass;if(!t)return f;const e=S("season_select",this._prefix),s=t.states[e],n=Array.isArray(s?.attributes.options)?s.attributes.options:[];if(pt.map(l=>({...l,id:S(l.cls,this._prefix)})).filter(l=>O(t,l.id)),!s&&ko(t,this._prefix,this._config?.zones??[]))return h`<p class="setup-sub">Zone switches appear here once the card is provisioned.</p>`;const i=(this._config?.zones??[]).map(l=>{const r=D(l.name);return{name:l.name,enableId:v("zone_enabled",this._prefix,r),markerId:v("applied_block_marker",this._prefix,r)}}).filter(l=>O(t,l.enableId)),a=i.length>0&&i.every(l=>t.states[l.enableId]?.state==="on"),o=i.some(l=>t.states[l.enableId]?.state==="on");return h`
      ${i.length>0?h`
            <div class="managerow master">
              <span>Scheduling · all zones</span>
              <button
                class=${a?"chip togg on":"chip togg"}
                @click=${()=>{for(const l of i)_s(t,l.enableId,l.markerId,!o)}}
              >
                ${a?"On":o?"Mixed":"Off"}
              </button>
            </div>
            ${i.map(l=>{const r=t.states[l.enableId]?.state==="on";return h`
                <div class="managerow">
                  <span>${l.name} scheduling</span>
                  <button
                    class=${r?"chip togg on":"chip togg"}
                    @click=${()=>void _s(t,l.enableId,l.markerId,!r)}
                  >
                    ${r?"On":"Off"}
                  </button>
                </div>
              `})}
            <p class="muted" style="font-size:11px;margin:2px 0 6px;">
              Off = the engine stands down and the thermostat's own app schedule takes over.
              Turn a zone On only once its schedule is complete and you have disabled the
              schedule in the thermostat's own app - otherwise the two will fight.
            </p>
            <p class="muted" style="font-size:11px;margin:6px 0 2px;">
              Adding or removing zones, room sensors and their labels is done in the dashboard
              card editor - edit the dashboard, then the pencil on this card. It is not on this
              screen.
            </p>
          `:f}
      ${s?h`
            <div class="managerow">
              <span>Active season</span>
              <select
                @change=${l=>void fs(t,e,l.target.value)}
              >
                ${n.map(l=>h`<option .value=${l} ?selected=${l===s.state}>${l}</option>`)}
              </select>
            </div>
          `:f}
      ${this._metricHint()?h`<p class="muted" style="font-size:11px;margin:6px 0 2px;">
            Your Home Assistant is set to °C, but this card provisions in °F (the default). To
            get Celsius helpers, set Temperature units to °C in the card editor (Advanced) and
            re-apply; the degree-valued helpers are re-ranged and their current values clamped.
          </p>`:f}
      ${this._renderHolidaySection()}
      ${this._renderDaypartsSection()}
    `}_holidayAckKey(){return`mzcs:${this._prefix}:holiday_ack_season`}_seasonReminder(){const t=this.hass,e=this._config;if(!t||!e||!j(e.features))return null;const s=t.states[S("season_select",this._prefix)]?.state;if(!s||s==="unknown"||s==="unavailable")return null;this._holidayAckTick;let n=null;try{if(n=localStorage.getItem(this._holidayAckKey()),n===null)return localStorage.setItem(this._holidayAckKey(),s),null}catch{return null}if(n===s)return null;const i=e.zones.filter(a=>a.name).map(a=>({name:a.name,source:this._holidaySource(a)??""})).filter(a=>a.source);return i.length?{season:s,zones:i}:null}_dismissSeasonReminder(){const t=this.hass?.states[S("season_select",this._prefix)]?.state;try{t&&localStorage.setItem(this._holidayAckKey(),t)}catch{}this._holidayAckTick++}async _setHolidaySource(t,e){const s=this.hass;if(!s||!t.name)return;const n=v("holiday_source",this._prefix,D(t.name));if(s.states[n]?.state===q&&e!==q&&!this._confirmLeaveCustom(t,e)){this.requestUpdate();return}try{await fs(s,n,e)}catch(c){this._holidayNotice=`Could not change ${t.name}: ${W(c)}`;return}const i=(this._config?.seasons??V()).map(c=>String(c.key)),a=D(t.name),o={...s,states:{...s.states,[n]:{state:e,attributes:s.states[n]?.attributes??{}}}},l=await ct(o,this._prefix,i.map(c=>({zone:a,season:c}))),r=dt(l.filter(c=>c.status!=="unchanged"));this._holidayNotice=r?`${t.name} now follows ${e}: ${r}.`:`${t.name} now follows ${e}.`,e!==q&&this._schedTarget==="holiday"&&(this._schedTarget="season");const d=this._zone();d&&D(d.name)===a&&this._loadWeek(d)}_renderHolidaySection(){const t=this.hass,e=this._config;if(!t||!e||!j(e.features))return f;const s=e.zones.filter(i=>i.name).map(i=>({z:i,id:v("holiday_source",this._prefix,D(i.name))})).filter(i=>O(t,i.id));if(s.length===0)return f;const n=this._seasonReminder();return h`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${n?h`<div class="reminder">
            The season changed to <b>${n.season}</b>. Double-check what each zone follows on
            an off-peak holiday:
            ${n.zones.map(i=>h`<span class="remzone">${i.name} · ${i.source}</span>`)}
            <button class="chip" @click=${()=>this._dismissSeasonReminder()}>Got it</button>
          </div>`:f}
      ${s.map(({z:i,id:a})=>{const o=t.states[a]?.state??Ae;return h`
          <div class="managerow">
            <span>${i.name}</span>
            <select
              class="holsel"
              .value=${o}
              @change=${l=>void this._setHolidaySource(i,l.target.value)}
            >
              ${Ft.map(l=>h`<option .value=${l} ?selected=${l===o}>${l}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?h`<p class="unsavedhint">${this._holidayNotice}</p>`:f}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${Ae} = the rows of the weekday the holiday falls on, plus the comfort
        offset (as before). Any other choice runs those rows exactly as written on a holiday,
        with no offset. ${q} gives the zone its own holiday rows, edited from the
        schedule drawer.
      </p>
    `}_renderTuningTab(){const t=this.hass;if(!t)return f;const e=pt.map(n=>({...n,id:S(n.cls,this._prefix)})).filter(n=>O(t,n.id));if(e.length===0)return h`<p class="setup-sub">Tuning helpers appear here once the card is provisioned.</p>`;const s=e.some(n=>n.cls==="run_power_w");return h`
      ${s?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:f}
      ${e.map(n=>h`
          <div class="managerow">
            <span>${n.label}</span>
            <input
              type="number"
              .value=${t.states[n.id]?.state??""}
              @change=${i=>{const a=i.target,o=a.value.trim(),l=Number(o);if(o===""||!Number.isFinite(l)){a.value=t.states[n.id]?.state??"";return}Ia(t,n.id,l).catch(()=>{a.value=t.states[n.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see the Config tab.
      </p>
    `}_renderThemePicker(){const t=this.hass;if(!t)return f;const e=S("theme",this._prefix);if(!O(t,e))return f;const{presetKey:s,tokens:n}=Ss(t.states[e]?.state),i=a=>{this._themeError=void 0,t.callService("input_text","set_value",{entity_id:e,value:a}).catch(o=>{const l=Number(t.states[e]?.attributes.max),r=a.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${a.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${e}).`:"";this._themeError=`Could not save the theme: ${W(o)}.${r}`})};return h`
      <div class="chips">
        ${Object.entries(xt).map(([a,o])=>h`
            <button
              class=${s===a?"chip mode-on":"chip"}
              @click=${()=>i(a)}
            >
              <span class="swatch" style="background:${o.tokens.accent}"></span>${o.label}
            </button>
          `)}
        <button
          class=${s==="custom"?"chip mode-on":"chip"}
          @click=${()=>i(ks(Xa(n)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?h`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:f}
      ${s==="custom"?h`
            ${xo.map(a=>h`
                <div class="managerow">
                  <span>${a.label}</span>
                  <input
                    type="color"
                    .value=${n[a.key]}
                    @change=${o=>{const l={...n,[a.key]:o.target.value};i(ks(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:f}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0}_applyTheme(){const t=this.hass?.states[S("theme",this._prefix)]?.state,e=`${this._prefix}|${t??""}`;if(e===this._appliedTheme)return;this._appliedTheme=e;const{tokens:s}=Ss(t);for(const[n,i]of $o)this.style.setProperty(i,s[n])}_watchedEntities(){const t=this._config;if(!t)return[];const e=`${this._prefix}|${this._activeSeasonKey()??""}|${JSON.stringify(t.zones)}|${JSON.stringify(t.seasons)}|${j(t.features)?.entity??""}`;if(this._watchedIds?.key===e)return this._watchedIds.ids;const s=this._prefix,n=[];for(const a of t.zones??[]){a.entity&&n.push(a.entity);for(const r of P(a.room_sensors))n.push(r.entity),r.last_seen&&n.push(r.last_seen);if(!a.name)continue;const o=D(a.name);for(const r of So)n.push(v(r,s,o));for(const r of t.seasons??[])n.push(ne(s,o,r.key)),n.push(Y(s,o,r.key));const l=this._activeSeasonKey();l&&(n.push(ne(s,o,l)),n.push(Y(s,o,l)))}for(const a of Eo)n.push(S(a,s));for(const a of pt)n.push(S(a.cls,s));const i=j(t.features);return i&&n.push(i.entity),this._watchedIds={key:e,ids:n},n}willUpdate(t){if(!t.has("hass")||!this.hass)return;const e=t.get("hass"),s=this._schedLoadedFor;if(!e||!s||this._schedBusy||this._schedDrafts.size>0||e.states[s]===this.hass.states[s])return;const n=this._zone();n&&this._scheduleEntityId(n)===s&&queueMicrotask(()=>void this._loadWeek(n))}shouldUpdate(t){if(t.size>1||!t.has("hass"))return true;const e=t.get("hass"),s=this.hass;if(!e||!s)return true;const n=Math.floor(Date.now()/6e4);if(n!==this._renderedMinute)return this._renderedMinute=n,true;for(const i of this._watchedEntities())if(e.states[i]!==s.states[i])return true;return false}render(){if(!this._config||!this.hass)return f;this._applyTheme();const t=this._zone();if(!t||!t.entity||!t.entity.startsWith("climate."))return h`<ha-card>
        <div class="wrap"><p class="muted pad">Pick a thermostat for each zone in the card editor to get started.</p></div>
      </ha-card>`;if(this._setupOpen)return h`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`;const e=ps(this.hass,t.entity),s=xa(this.hass,v("fan_timer",this._prefix,D(t.name))),n=e.action==="cooling",i=e.action==="heating",a=this.hass.states[t.entity]?.attributes??{},o=a.target_temp_low!=null&&a.target_temp_high!=null?`${a.target_temp_low}\u2013${a.target_temp_high}`:null,l=e.setpoint??o??"\u2013",r=e.available?n?`Cooling to ${l}`:i?`Heating to ${l}`:e.mode==="off"?"Off":`Idle \xB7 set ${l}`:"Unavailable";return h`
      <ha-card>
        <div class="wrap">
          <div class="tabs" role="tablist">
            ${this._config.zones.map((d,c)=>h`
                <button
                  role="tab"
                  aria-selected=${c===this._zoneIndex}
                  class=${c===this._zoneIndex?"tab on":"tab"}
                  @click=${()=>{this._zoneIndex!==c&&(this._zoneIndex=c,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)}}
                >
                  ${d.name}
                </button>
              `)}
            <button
              class="tab gear"
              aria-label="Setup"
              @click=${()=>{this._setupOpen=true,this._setupTab==="zones"&&this._syncAllHolidays("Drift check")}}
            >
              ⚙
            </button>
          </div>

          <div class="hero">
            <span
              class="dot ${n?"cool":i?"heat":""}"
              aria-hidden="true"
            ></span>
            <div class="mid">
              <p class="name">${t.name}</p>
              <p class="status">
                ${r}${e.inside!=null?` \xB7 inside ${e.inside}\xB0`:""}${e.humidity!=null?` \xB7 ${e.humidity}% RH`:""}${s?h`<span class="fan"> · fan on</span>`:""}
              </p>
            </div>
            <button
              class="nudge"
              aria-label="Lower setpoint"
              .disabled=${e.setpoint==null}
              @click=${()=>this._nudge(-1)}
            >
              −
            </button>
            <span class="set">${e.setpoint??"\u2013"}</span>
            <button
              class="nudge"
              aria-label="Raise setpoint"
              .disabled=${e.setpoint==null}
              @click=${()=>this._nudge(1)}
            >
              +
            </button>
          </div>

          ${this._renderControls(t.entity)} ${this._renderRooms(t,e.setpoint)}
          ${this._renderSchedule(t)} ${this._renderRuntime(t)}
        </div>
      </ha-card>
    `}_renderRuntime(t){if(!this.hass)return f;const e=this.hass,s=D(t.name),n=v("runtime_today",this._prefix,s);if(!O(e,n))return f;const i=Number(e.states[n]?.state),a=Number.isFinite(i)?K(i):"\u2013",o=v("running_sensor",this._prefix,s),l=new Date;l.setHours(0,0,0,0);const r=l.getTime();(this._rtLoadedFor!==o||this._rtLoadedDay!==r)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==r&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=o,this._rtLoadedDay=r,this._rtDays=void 0,queueMicrotask(()=>void La(e,o,10).then(g=>{this._rtLoadedFor===o&&(this._rtDays=g)})));const d=new Date;d.setHours(0,0,0,0);const c=this._rtDays?.ok?this._rtDays.rows:[],p=g=>{if(g.end!==void 0)return g.end;const z=new Date(g.day);return z.setDate(z.getDate()+1),z.getTime()},u=Date.now(),m=c.filter(g=>p(g)<=u&&g.coverage!=="none").sort((g,z)=>z.day-g.day),y=c.filter(g=>p(g)<=u&&g.coverage==="none").length,b=c.find(g=>p(g)>u)?.start??d.getTime(),E=Number(e.states[v("expected_runtime",this._prefix,s)]?.state),_=it(e,S("runtime_alert_margin",this._prefix))??35,w=(Date.now()-b)/36e5,M=Za(Number.isFinite(i)?i:0,E,_,w),I=this._runningExplain(t);return h`
      <button class="schedrow" @click=${()=>this._rtOpen=!this._rtOpen}>
        <span
          >Runtime · Today <b class="rt-b">${a}</b>${M.label?h` <span class="verdict ${M.status}">· ${M.label}</span>`:f}${I?.reason?h` <span class="runchip" title=${I.title}>· ${I.label}</span>`:f}${I?.stale?h` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${I.stale}</span>`:f}</span
        >
        <span aria-hidden="true">${this._rtOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${this._rtOpen?h`
            <div class="schedbody">
              <div class="chips" style="margin-bottom:6px;">
                <button class=${this._rtRange===10?"chip mode-on":"chip"} @click=${()=>this._rtRange=10}>
                  10 days
                </button>
                <button class=${this._rtRange===30?"chip mode-on":"chip"} @click=${()=>this._rtRange=30}>
                  30 days
                </button>
              </div>
              ${this._rtRange===30?this._render30(t,r):h`
              ${this._renderPill(t,"Today",Number.isFinite(i)?i:0,b,true)}
              ${m.map(g=>this._renderPill(t,new Date(g.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),g.hours,g.day,false,g.coverage==="partial"))}
              ${this._rtDays&&!this._rtDays.ok?h`<p class="rt-fail">
                    Could not read history from Home Assistant, so this is not "no
                    runtime yet" - it is unknown. ${this._rtDays.error}
                  </p>`:this._rtDays&&m.length===0?h`<p class="muted" style="font-size:11px;margin:6px 0;">
                      No recorded history for this zone yet - past days appear as the
                      recorder collects them.
                    </p>`:f}
              ${y>0&&m.length>0?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                    Recorded history covers the last ${m.length+1} days - older days
                    are gone once the recorder purges them.
                  </p>`:m.some(g=>g.coverage==="partial")?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                      The oldest day shows ≥ because the recorder has already trimmed
                      its start.
                    </p>`:f}
              <p class="muted" style="font-size:10px;margin:6px 0 0;">
                Tap a day for its run segments and setpoint changes.
              </p>
                  `}
            </div>
          `:f}
    `}_render30(t,e){const s=this.hass;if(!s)return f;const n=v("runtime_mirror",this._prefix,D(t.name));if(!O(s,n))return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==n||this._rt30LoadedDay!==e)&&(this._rt30LoadedFor=n,this._rt30LoadedDay=e,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void Fa(s,n,30).then(m=>{this._rt30LoadedFor===n&&this._rt30LoadedDay===e&&(this._rt30=m)})));const i=this._rt30;if(!i)return h`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!i.ok)return h`<p class="rt-fail">
        Could not read long-term statistics, so the 30-day view is unknown rather than empty.
        ${i.error}
        <button
          class="chip"
          style="margin-left:6px;"
          @click=${()=>{this._rt30LoadedFor=void 0,this._rt30=void 0}}
        >
          Retry
        </button>
      </p>`;if(!i.statsKnown)return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        Home Assistant holds no long-term statistics for this zone's runtime mirror yet. It
        writes them hourly once the sensor exists with <code>state_class: measurement</code>;
        if this persists past a day, check the sensor under Developer tools.
      </p>`;const a=ca(i.rows);if(!a)return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const o=la(a.max),l=m=>Math.max(0,Math.min(100,m/o*100)),r=m=>new Date(m).toLocaleDateString(void 0,{month:"short",day:"numeric"}),d=i.rows.length,c=this._rt30Sel===void 0?-1:i.rows.findIndex(m=>m.day===this._rt30Sel),p=c>=0?i.rows[c]:void 0,u=c<0?"":c<4?"left":c>d-5?"right":"center";return h`
      <div class="chart30">
        ${p?h`<div
              class="bubble30 ${u}"
              style="left: calc((100% - 30px) * ${((c+.5)/Math.max(d,1)).toFixed(4)})"
              role="status"
            >
              ${r(p.day)} · ${K(p.hours)}
            </div>`:f}
        <div class="cols" role="group" aria-label="Daily runtime, last ${a.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${K(o)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${K(o/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(a.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${i.rows.map(m=>h`<button
              class="col ${this._rt30Sel===m.day?"sel":""}"
              title="${r(m.day)}: ${K(m.hours)}"
              aria-label="${r(m.day)}: ${K(m.hours)}"
              aria-pressed=${this._rt30Sel===m.day?"true":"false"}
              style="height: ${Math.max(6,l(m.hours)/100*64).toFixed(0)}px"
              @click=${()=>this._rt30Sel=this._rt30Sel===m.day?void 0:m.day}
            ></button>`)}
        </div>
      </div>
      <div class="axis axis30">
        <span>${r(a.first)}</span>
        <span>${r(a.last)}</span>
      </div>
      <p class="muted" style="font-size:11px;margin:6px 0 0;">
        ${a.count} of 30 days · Avg <b class="rt-b">${K(a.avg)}</b> ·
        Max <b class="rt-b">${K(a.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${a.count<30?h` · statistics begin ${r(a.first)}`:f}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(t,e){if(this._rtDaysOpen.has(e)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(o=>o!==e)),this._rtDayErr.has(e)){const o=new Map(this._rtDayErr);o.delete(e),this._rtDayErr=o}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(e);const s=this._rtDays?.ok?this._rtDays.rows.find(o=>o.day===e):void 0,n=new Date(e);n.setDate(n.getDate()+1);const i=s?.start??e,a=s?.end??n.getTime();if(!(this._rtDayCache.has(e)&&a<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(e);try{const o=D(t.name),l=v("running_sensor",this._prefix,o),r=Math.min(a,Date.now()),[d,c]=await Promise.all([gs(this.hass,l,i,r),gs(this.hass,t.entity,i,r,"temperature")]),p=i;if(!d.ok){this._rtDaysOpen.has(e)&&(this._rtDayErr=new Map(this._rtDayErr).set(e,d.error));return}const u=d.rows,m=c.ok?c.rows:[],y={segs:gn(u,p,r),bubs:ta(m),start:p,end:a};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(e,y)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(o=>o!==e))}}}_renderPill(t,e,s,n,i,a=false){const o=Math.min(100,Math.max(0,s/24*100)),l=this._rtDaysOpen.has(n);return h`
      <button
        class="pillrow"
        title=${a?"The recorder has trimmed the start of this day; its total is at least this much.":f}
        @click=${()=>void this._openDay(t,n)}
      >
        <span class="pill-label">${e}</span>
        <span class="pill-track">
          <span
            class="pill-fill ${i||l?"today-fill":""}"
            style="width: ${o.toFixed(1)}%"
          ></span>
        </span>
        <span class="pill-hours">${a?"\u2265 ":""}${K(s)}</span>
      </button>
      ${l?this._renderDayDetail(n):f}
    `}_renderDayDetail(t){if(this._rtDayLoading.has(t))return h`<p class="muted" style="font-size:11px;">Loading day…</p>`;const e=this._rtDayErr.get(t);if(e!==void 0)return h`<p class="rt-fail">
        Could not read this day's history, so it is unknown rather than a day with no
        runs. ${e}
      </p>`;const s=this._rtDayCache.get(t);return s?h`
      <div class="daydetail">
        <div class="bubblerow">
          ${s.bubs.slice(0,12).map(n=>{const i=(n.t-s.start)/(s.end-s.start)*100;return h`<span class="bubble" style="left: ${i.toFixed(1)}%"
              >${Math.round(n.value)}</span
            >`})}
        </div>
        <div class="segtrack">
          ${s.segs.map(n=>{const{left:i,width:a}=sa(n,s.start,s.end);return h`<span
              class="seg"
              style="left: ${i.toFixed(2)}%; width: ${Math.max(.4,a).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:f}_activeSeasonKey(){const t=this.hass?.states[S("season_select",this._prefix)];return!t||t.state==="unknown"?null:ei(this._config?.seasons,t.state)}_scheduleEntityId(t){const e=this._activeSeasonKey();if(!e||!t.name)return null;const s=D(t.name);return this._schedTarget==="holiday"&&this._holidayEditable(t)?Y(this._prefix,s,e):ne(this._prefix,s,e)}static _describeSource(t){return t===q?"its custom holiday rows":t.endsWith(" rows")?`the ${t.toLowerCase()}`:`${t}'s rows`}_holidaySource(t){if(!this.hass||!t.name)return;const e=v("holiday_source",this._prefix,D(t.name)),s=this.hass.states[e]?.state;return typeof s=="string"?s:void 0}_holidayEditable(t){const e=this._activeSeasonKey();return!this.hass||!e||!t.name?false:this._holidaySource(t)===q&&O(this.hass,Y(this._prefix,D(t.name),e))}_holidayInUse(t){if(!this._offPeakState()?.adjusting||!tt(this._holidaySource(t)))return false;const s=this._holidayWeek;return!!s&&eo(s,new Date)!==null}async _loadWeek(t){if(!this.hass)return;const e=this._scheduleEntityId(t);if(!e||!O(this.hass,e)){this._schedWeek=void 0;return}this._schedBusy=true;try{const s=await at(this.hass,e);if(this._schedLoadedFor!==e)return;this._schedWeek=s?.week??void 0,this._schedName=s?.name??"",this._schedError=s?void 0:"Could not load schedule config.";const n=this._activeSeasonKey(),i=n&&t.name?Y(this._prefix,D(t.name),n):null;if(i&&e!==i&&O(this.hass,i)){const a=await at(this.hass,i);if(this._schedLoadedFor!==e)return;this._holidayWeek=a?.week??void 0}else this._holidayWeek=e===i?s?.week:void 0}catch(s){this._schedLoadedFor===e&&(this._schedError=W(s))}finally{this._schedBusy=false}}_setBlocks(t,e,s){return this._schedDrafts.get(e)??lt(t[s[0]]??[])}_mutateDraft(t,e,s){if(!this._schedWeek)return;const n=this._schedDrafts.get(t)??lt(this._schedWeek[e[0]]??[]).map(a=>({...a}));s(n);const i=new Map(this._schedDrafts);i.set(t,n),this._schedDrafts=i,this._schedEdited.add(t),this._schedNotice=void 0}_clearSchedEdit(){this._schedDrafts=new Map,this._schedEdited=new Set,this._schedSel=void 0,this._schedGran=void 0,this._schedNotice=void 0}_activeDet(t){if(!this._schedGran)return zs(t);const e=this._schedGran,s=e==="all"?["all"]:e==="wdwe"?["wd","we"]:[...N];return{granularity:e,sets:Object.fromEntries(s.map(n=>[n,Vs(e,n)]))}}_switchGranularity(t){const e=this._schedWeek;if(!e||this._activeDet(e).granularity===t)return;const s=zs(e);if(this._activeDet(e).granularity!==s.granularity&&this._schedEdited.size>0){if(ye(e,this._activeDet(e),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching how days are grouped.";return}this._schedEdited=new Set([...this._schedEdited].filter(l=>l in s.sets))}const n={};for(const[o,l]of Object.entries(s.sets)){const r=this._schedEdited.has(o)?this._schedDrafts.get(o):void 0;n[o]=(r??lt(e[l[0]]??[])).map(d=>({...d}))}const i=ci(s.granularity,t,n),a=new Map;for(const[o,l]of Object.entries(i))a.set(o,l.map(r=>({...r})));this._schedDrafts=a,this._schedGran=t,this._schedSel=void 0,this._schedNotice=void 0}async _saveSchedDrafts(){const t=this._schedLoadedFor;if(!this.hass||!this._schedWeek||this._schedDrafts.size===0||!t)return;const e=this._activeDet(this._schedWeek);this._schedBusy=true;try{const s=await at(this.hass,t);let n=s?.week??this._schedWeek;for(const[i,a]of this._schedDrafts){const o=e.sets[i];o&&(n=Sn(n,o,a))}await ms(this.hass,t,n,s?.name??this._schedName),this._schedLoadedFor===t&&(this._schedWeek=n,this._clearSchedEdit(),this._schedError=void 0),await this._syncHolidayFor(t)}catch(s){this._schedError=W(s)}finally{this._schedBusy=false}}async _syncHolidayFor(t){const e=this._config;if(!this.hass||!e||!j(e.features))return;const s=xe(t,this._prefix,e.zones.map(a=>D(a.name)),(e.seasons??V()).map(a=>String(a.key)));if(s?.cls!=="zone_schedule"||!s.zone||!s.season)return;const n=await ct(this.hass,this._prefix,[{zone:s.zone,season:s.season}]),i=dt(n.filter(a=>a.status!=="unchanged"));i&&this._schedLoadedFor===t&&(this._schedNotice=`Off-peak holiday rows: ${i}.`),this._schedLoadedFor===t&&await this._loadWeek(this._zone())}_holidayPairs(){const t=this._config;if(!t||!j(t.features))return[];const e=(t.seasons??V()).map(s=>String(s.key));return t.zones.filter(s=>s.name).flatMap(s=>e.map(n=>({zone:D(s.name),season:n})))}async _syncAllHolidays(t){if(!this.hass)return null;const e=this._holidayPairs();if(e.length===0)return null;const s=await ct(this.hass,this._prefix,e),n=dt(s.filter(i=>i.status!=="unchanged"&&i.status!=="custom"));return this._holidayNotice=n?`${t}: ${n}.`:void 0,n}_offPeakState(){const t=j(this._config?.features);if(!t||!this.hass)return null;const e=this.hass.states[t.entity]?.state==="on",s=Date.parse(this.hass.states[S("off_peak_paused_on",this._prefix)]?.state??""),n=Number.isFinite(s)&&new Date(s).toDateString()===new Date().toDateString(),i=Number(this.hass.states[S("off_peak_offset",this._prefix)]?.state),a=Number.isFinite(i)?i:t.offsetSeed;return{on:e,paused:n,adjusting:e&&!n,offset:a}}async _toggleOffPeakPause(t){if(!this.hass)return;const e=S("off_peak_paused_on",this._prefix);if(O(this.hass,e)&&!(!t&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:e,value:t?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(t,e){const s=`Replace ${t.name}'s custom holiday rows?

Switching to ${e} rewrites its holiday schedule from the season rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(s)}catch{return true}}_confirmPause(){const e=(this._config?.zones??[]).filter(a=>a.name&&tt(this._holidaySource(a))).map(a=>`${a.name} (following ${$._describeSource(this._holidaySource(a)??"")})`),s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=e.length===0?".":e.length===1?`, and ${e[0]} goes back to its normal ${s} rows.`:`, and ${e.join(", ")} go back to their normal ${s} rows.`,i=`Treat today as a normal ${s}?

Off-peak comfort pauses for every zone until midnight: the comfort offset is not applied${n}

Tap the chip again to resume.`;try{return window.confirm(i)}catch{return true}}_steeringFor(t){if(this._config?.features?.steering!==true||!this.hass||!t.name)return null;const e=D(t.name),s=v("room_override_timer",this._prefix,e);if(!O(this.hass,s))return null;const n=this.hass.states[s],i=v("target_room_select",this._prefix,e),a=n?.attributes.finishes_at;return{slug:e,timerId:s,selectId:i,targetId:v("steer_target",this._prefix,e),active:n?.state==="active",label:this.hass.states[i]?.state??"Thermostat",...typeof a=="string"?{finishesAt:a}:{}}}_steerLabels(t){return new Map(yt(t.room_sensors).map(e=>[e.entity,e.label]))}_steerBounds(){return this._units()==="C"?{lo:10,hi:35,dflt:24}:{lo:50,hi:95,dflt:76}}_openSteerSheet(t,e,s,n){const i=Number(this.hass?.states[S("override_minutes",this._prefix)]?.state);this._steerMins=Number.isFinite(i)&&i>0?Math.min(480,Math.max(15,Math.round(i))):60;const a=this._steerBounds();this._steerTemp=Math.min(a.hi,Math.max(a.lo,n!=null?Math.round(n):a.dflt)),this._steerError=void 0,this._steerSheet={zone:D(t.name),room:e,label:s}}async _startSteer(t,e){const s=this._steeringFor(t);if(!s||!this.hass)return;const n=this.hass,i=Math.min(480,Math.max(5,Math.round(this._steerMins))),a=`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}:00`,o=this._steerBounds(),l=Math.min(o.hi,Math.max(o.lo,Math.round(this._steerTemp))),r=Number(n.states[s.targetId]?.state),d=n.states[s.selectId]?.state;try{await n.callService("input_number","set_value",{entity_id:s.targetId,value:l}),await n.callService("input_select","select_option",{entity_id:s.selectId,option:e}),await n.callService("timer","start",{entity_id:s.timerId,duration:a}),this._steerSheet=void 0}catch(c){this._steerError=W(c);try{Number.isFinite(r)&&await n.callService("input_number","set_value",{entity_id:s.targetId,value:r}),typeof d=="string"&&d&&await n.callService("input_select","select_option",{entity_id:s.selectId,option:d})}catch{}}}async _cancelSteer(t){const e=this._steeringFor(t);if(!(!e||!this.hass))try{await this.hass.callService("timer","cancel",{entity_id:e.timerId})}catch{}}async _fetchDaypartItem(t){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const e=v("sensor_schedule",this._prefix,t).split(".")[1],n=(await this.hass.callWS({type:"schedule/list"})).find(i=>i.id===e);if(!n)throw new Error(`The sensor schedule (${e}) could not be read - not saving anything.`);return n}async _toggleDayparts(t){if(this._dpZone===t){this._dpZone=void 0,this._dpRows=void 0,this._dpError=void 0;return}this._dpZone=t,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false;try{const e=await this._fetchDaypartItem(t),s=i=>JSON.stringify(e[i]??[]),n=Ya(e.monday??[]);if(this._dpZone!==t)return;this._dpRows=n,this._dpNonUniform=["tuesday","wednesday","thursday","friday","saturday","sunday"].some(i=>s(i)!==s("monday"))}catch(e){this._dpZone===t&&(this._dpError=W(e))}}async _saveDayparts(t){if(!this.hass||!this._dpRows)return;let e;try{e=Ja(Ga(this._dpRows))}catch(s){this._dpError=W(s);return}this._dpSaving=true,this._dpError=void 0;try{const s=await this._fetchDaypartItem(t),n=v("sensor_schedule",this._prefix,t);await ms(this.hass,n,e,String(s.name??n.split(".")[1])),this._dpNonUniform=false}catch(s){this._dpError=W(s)}finally{this._dpSaving=false}}_renderDaypartsSection(){const t=this.hass;if(!t||this._config?.features?.steering!==true)return f;const e=(this._config?.zones??[]).filter(s=>s.name).map(s=>({z:s,slug:D(s.name),schedId:v("sensor_schedule",this._prefix,D(s.name)),rooms:yt(s.room_sensors)})).filter(s=>s.rooms.length>0&&O(t,s.schedId));return e.length===0?f:h`
      <p class="setup-sub" style="margin-top:12px;">
        Room by time of day - long-term steering. During a daypart mapped to a room, the zone
        steers its scheduled setpoint to THAT room; a manual override from the main screen
        wins until it expires.
      </p>
      ${e.map(({z:s,slug:n,rooms:i})=>{const a=this._dpZone===n;return h`
          <div class="managerow">
            <span>${s.name} · sensor schedule</span>
            <button class="chip" @click=${()=>void this._toggleDayparts(n)}>
              ${a?"Close":"Edit"}
            </button>
          </div>
          ${a?this._dpError&&!this._dpRows?h`<p class="steerrefusal">${this._dpError}</p>`:this._dpRows?h`
                  <div class="dprows">
                    ${this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:f}
                    ${this._dpNonUniform?h`<p class="steerrefusal">
                          This schedule currently differs between days (edited outside the card).
                          Saving applies the rows below to EVERY day.
                        </p>`:f}
                    ${this._dpRows.map((o,l)=>h`
                        <div class="dprow">
                          <span class="dptimes">
                            <input
                              type="time"
                              class="dpfrom"
                              title="From"
                              .value=${o.from}
                              @change=${r=>{const d=[...this._dpRows];d[l]={...d[l],from:r.target.value||"00:00"},this._dpRows=d}}
                            />
                            <span class="dparrow" aria-hidden="true">→</span>
                            <input
                              type="time"
                              class="dpto"
                              title="To - leave blank to run until the next daypart"
                              .value=${o.to??""}
                              @change=${r=>{const d=[...this._dpRows],c=r.target.value,{to:p,...u}=d[l];d[l]=c?{...u,to:c}:u,this._dpRows=d}}
                            />
                          </span>
                          <select
                            @change=${r=>{const d=[...this._dpRows];d[l]={...d[l],sensor:r.target.value},this._dpRows=d}}
                          >
                            <option value="thermostat" ?selected=${o.sensor==="thermostat"}>Thermostat</option>
                            ${i.map(r=>h`<option .value=${r.entity} ?selected=${o.sensor===r.entity}>
                                ${r.label}
                              </option>`)}
                          </select>
                          <button
                            class="steercancel"
                            title="Remove this daypart"
                            @click=${()=>this._dpRows=this._dpRows.filter((r,d)=>d!==l)}
                          >
                            ✕
                          </button>
                        </div>
                      `)}
                    <div class="steerrow">
                      <button
                        class="chip"
                        @click=${()=>this._dpRows=[...this._dpRows??[],{from:"06:00",sensor:"thermostat"}]}
                      >
                        Add daypart
                      </button>
                      <button
                        class="steerstart"
                        ?disabled=${this._dpSaving}
                        @click=${()=>void this._saveDayparts(n)}
                      >
                        ${this._dpSaving?"Saving\u2026":"Save"}
                      </button>
                    </div>
                    <p class="muted" style="font-size:10px;margin:6px 0 0;">
                      Each row is from → to → room. Leave "to" blank and the daypart runs until
                      the next one starts (the last runs to midnight). A "to" earlier than its
                      "from" runs overnight, past midnight - one row covers 19:00 → 06:00 (a "to"
                      of exactly 00:00 means until midnight, same as leaving it blank). Any
                      stretch of the day with no daypart is normal scheduling, and so is a row
                      set to "Thermostat". Two dayparts cannot cover the same minute; Save says so
                      and writes nothing. The same rows apply to every day of the week. Takes
                      effect within a few minutes of saving.
                    </p>
                  </div>
                `:h`<p class="muted pad">Loading…</p>`:f}
        `})}
    `}_runningExplain(t){const e=this.hass,s=typeof t.power_entity=="string"&&t.power_entity.trim()?t.power_entity.trim():void 0;if(!e||!s||!t.name)return null;const n=D(t.name),i=(u,m)=>{const y=Number(e.states[u]?.state);return Number.isFinite(y)?y:m},a=Wt(t.running)??{},o=ze(this._config?.features?.run_trend_minutes)??Ke,l=$a(e,{running:v("running_sensor",this._prefix,n),climate:t.entity,power:s,trend:v("room_trend",this._prefix,n),windowMinutesForRate:o,thresholds:{powerW:a.power_w??i(S("run_power_w",this._prefix),100),deltaDeg:a.delta_deg??i(S("run_delta_deg",this._prefix),1),trendRate:a.trend_rate??i(S("run_trend_rate",this._prefix),.5)},windowMinutes:o}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",d=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",c=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",p=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:d,title:c,stale:p}}_steerRemaining(t){if(!t)return null;const e=Date.parse(t)-Date.now();if(!Number.isFinite(e)||e<=0)return null;const s=Math.ceil(e/6e4);return s>=60?`${Math.floor(s/60)}h ${s%60}m`:`${s}m`}_renderSchedule(t){if(!this.hass)return f;const e=this._scheduleEntityId(t);if(!e||!O(this.hass,e))return f;this._schedLoadedFor!==e&&(this._schedNotice=this._schedWeek&&ye(this._schedWeek,this._activeDet(this._schedWeek),this._schedDrafts,this._schedEdited)?"Unsaved schedule edits were discarded (zone or season changed).":void 0,this._schedLoadedFor=e,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(t)));const s=(this.hass.states[S("season_select",this._prefix)]?.state??"")+(this._schedTarget==="holiday"&&this._holidayEditable(t)?" \xB7 holiday rows":""),n=this._schedTarget==="holiday"&&this._holidayEditable(t),i=!n&&this._holidayInUse(t),a=this._holidaySource(t),o=i||n,l=i?this._holidayWeek:this._schedWeek,r=l?so(l,new Date):null,d=r?r.cool_temp??r.heat_temp:null,c=this._offPeakState(),p=new Date,u=r?.minutesUntil!=null&&r.minutesUntil<1440-(p.getHours()*60+p.getMinutes()),m=r&&c&&r.cool_temp!=null&&r.heat_temp!=null?Math.max(0,Math.min(c.offset,(r.cool_temp-r.heat_temp-2)/2)):c?.offset??0,y=r&&d!=null&&c?.adjusting&&u&&!o?r.cool_temp!=null?d-m:d+m:d,A=r?`Next \xB7 ${Is(r.time)} ${r.name}${y!=null?` \u2192 ${y}\xB0`:""}`:"Schedule",b=this._schedWeek,E=b?ye(b,this._activeDet(b),this._schedDrafts,this._schedEdited):false;return h`
      <button
        class="schedrow ${E?"unsaved":""}"
        @click=${()=>{this._schedOpen=!this._schedOpen,this._schedWeek||this._loadWeek(t)}}
      >
        <span class="schedrow-main">
          <span class="schedrow-next">${A} <span class="season">· ${s}</span></span>
          <span class="schedrow-chips">
          ${c?.on?h`<span
                class="opchip ${c.paused?"paused":""}"
                role="button"
                title=${c.paused?"Off-peak is paused for today - tap to resume":i?`Off-peak day: following ${$._describeSource(a??"")} - tap to run today as a normal day`:`Off-peak day: comfort offset ${c.offset}\xB0 is applied - tap to pause for today`}
                @click=${_=>{_.stopPropagation(),this._toggleOffPeakPause(c.paused)}}
                >${c.paused?"Off-peak paused":i?`Off-peak \xB7 ${a}`:"Off-peak"}</span
              >`:f}
          ${E?h`<span class="unsavedchip">unsaved</span>`:f}
          </span>
        </span>
        <span aria-hidden="true">${this._schedOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${!this._schedOpen&&this._schedNotice?h`<p class="unsavedhint">${this._schedNotice}</p>`:f}
      ${!this._schedOpen&&E?h`<p class="unsavedhint">
            This schedule has changes you have not saved. They are not running - open the
            schedule to save or discard them.
          </p>`:f}
      ${this._schedOpen?this._renderScheduleBody(t):f}
    `}_renderScheduleBody(t){if(this._schedBusy&&!this._schedWeek)return h`<p class="muted pad">Loading…</p>`;const e=this._schedWeek;if(!e)return this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:h`<p class="muted pad">No schedule data.</p>`;const s=this._activeDet(e),n=Object.entries(s.sets),i=new Date().getDay(),a=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][i],o=this._schedTarget==="season"&&this._holidayInUse(t),l=this._holidaySource(t),r=o?_i(l,a):a,d=o?"today \xB7 holiday":"today",c=[];for(const[_,w]of n)for(const M of this._setBlocks(e,_,w))M.cool_temp!=null&&c.push(M.cool_temp),M.heat_temp!=null&&c.push(M.heat_temp);let p=c.length?Math.min(...c):70,u=c.length?Math.max(...c):80;if(u-p<6){const _=(u+p)/2;p=_-3,u=_+3}const m=s.granularity==="days",y=ye(e,this._activeDet(e),this._schedDrafts,this._schedEdited);if(no(e))return h`
        <div class="schedbody">
          ${n.map(([_,w],M)=>{const I=io(e[w[0]]??[]),g=r!=null&&w.includes(r),z=Ls[_]??_.charAt(0).toUpperCase()+_.slice(1);return h`
              <p class="sethead">${z}${g?h` <span class="today">${d}</span>`:f}</p>
              <div class="sstrip ${m?"small":""}">
                ${I.map(T=>{const C=(T.toMin-T.fromMin)/1440*100,F=T.block?T.block.cool_temp??T.block.heat_temp:null;return h`<span
                    class="sseg ro"
                    style="width:${C}%;background:${T.block&&F!=null?Le(F,p,u):"var(--mzcs-track)"}"
                  >
                    <span class="segt">${T.block?`${F??"\u2013"}\xB0`:"Off"}</span>
                  </span>`})}
              </div>
              ${!m||M===n.length-1?h`<div class="saxis">
                    <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                  </div>`:f}
            `})}
          <p class="muted pad">
            This schedule has inactive (off) periods set in Home Assistant's own editor. Edit it
            there - the card leaves it untouched to preserve those periods.
          </p>
        </div>
      `;const b=this._holidayEditable(t),E=this._holidaySource(t);return h`
      <div class="schedbody">
        ${b?h`<div class="chips granchips holtarget">
              <span class="muted" style="font-size:11px;">Editing</span>
              ${[["season","Season rows"],["holiday","Off-peak holiday rows"]].map(([_,w])=>h`
                  <button
                    class=${this._schedTarget===_?"chip mode-on":"chip"}
                    .disabled=${this._schedBusy}
                    @click=${()=>this._switchSchedTarget(_)}
                  >
                    ${w}
                  </button>
                `)}
            </div>`:E&&tt(E)?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
                ${this._holidayInUse(t)?h`Today is an off-peak holiday, so this zone is running its
                      <b>${E}</b> below, as written (no offset) - not the rows for
                      ${new Date().toLocaleDateString(void 0,{weekday:"long"})}.`:h`On off-peak holidays this zone follows its ${E}, as written
                      (no offset).`}
              </p>`:f}
        <div class="chips granchips">
          ${[["all","Every day"],["wdwe","Weekday \xB7 Weekend"],["days","Individual days"]].map(([_,w])=>h`
              <button
                class=${s.granularity===_?"chip mode-on":"chip"}
                .disabled=${this._schedBusy}
                @click=${()=>this._switchGranularity(_)}
              >
                ${w}
              </button>
            `)}
        </div>
        ${n.map(([_,w],M)=>{const I=this._setBlocks(e,_,w),g=ao(I),z=r!=null&&w.includes(r),T=I.some(R=>R.mode==="heat_cool"),C=Ls[_]??_.charAt(0).toUpperCase()+_.slice(1),F=h`
            <div class="sstrip ${m?"small":""} ${T?"hc":""}">
              ${g.map(R=>{const Ht=I.indexOf(R.block),Ut=!R.wrap&&this._schedSel?.setKey===_&&this._schedSel?.idx===Ht,Ce=(R.toMin-R.fromMin)/1440*100,Bt=()=>{this._schedSel={setKey:_,idx:Ht}};if(T){const Je=R.block.cool_temp,Xe=R.block.heat_temp;return h`
                    <button class="sseg hcseg ${Ut?"sel":""}" style="width:${Ce}%" @click=${Bt}>
                      <span class="hchalf" style="background:${Je!=null?Le(Je,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${Je??"\u2013"}°</span>
                        ${Ce>15&&!m?h`<span class="segn">${R.block.name}</span>`:f}
                      </span>
                      <span class="hchalf" style="background:${Xe!=null?Le(Xe,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${Xe??"\u2013"}°</span>
                      </span>
                    </button>
                  `}const Ve=R.block.cool_temp??R.block.heat_temp;return h`
                  <button
                    class="sseg ${Ut?"sel":""}"
                    style="width:${Ce}%;background:${Ve!=null?Le(Ve,p,u):"var(--mzcs-track)"}"
                    @click=${Bt}
                  >
                    <span class="segt">${Ve??"\u2013"}°</span>
                    ${Ce>9&&!m?h`<span class="segn">${R.block.name}</span>`:f}
                  </button>
                `})}
            </div>
          `,B=!m||M===n.length-1;return h`
            <p class="sethead">
              ${C}${z?h` <span class="today">${d}</span>`:f}
            </p>
            ${T?h`<div class="hcwrap">
                  <div class="hcgutter"><span class="gc">Cool</span><span class="gh">Heat</span></div>
                  ${F}
                </div>`:F}
            ${B?h`<div class="saxis ${T?"indent":""}">
                  <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                </div>`:f}
          `})}
        ${this._renderBlockEditor(s)}
        ${this._schedNotice?h`<p class="muted pad">${this._schedNotice}</p>`:f}
        ${this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:f}
        <div class="schedactions">
          ${y?h`
                <button class="chip save" .disabled=${this._schedBusy}
                  @click=${()=>void this._saveSchedDrafts()}>
                  ${this._schedBusy?"Saving\u2026":"Save changes"}
                </button>
                <button class="chip" .disabled=${this._schedBusy} @click=${()=>this._clearSchedEdit()}>
                  Discard
                </button>
              `:h`
                <button
                  class="chip"
                  .disabled=${this._schedBusy}
                  @click=${()=>{const _=v("applied_block_marker",this._prefix,D(t.name));ja(this.hass,_,ti(this._prefix,"engine"))}}
                >
                  Apply now
                </button>
                <span class="muted">Tap a block to edit. Changes apply at the next block; Apply now re-asserts immediately.</span>
              `}
        </div>
      </div>
    `}_switchSchedTarget(t){if(t===this._schedTarget)return;const e=this._schedWeek;if(e&&ye(e,this._activeDet(e),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching between season and holiday rows.";return}this._schedTarget=t}_renderBlockEditor(t){const e=this._schedSel,s=this._schedWeek;if(!e||!s)return f;const n=t.sets[e.setKey];if(!n)return f;const i=this._setBlocks(s,e.setKey,n),a=i[e.idx];if(!a)return f;const o=c=>this._mutateDraft(e.setKey,n,c),l=c=>{o(p=>{const u=p[e.idx],m=H(u.time),y=m+c,A=e.idx>0?H(p[e.idx-1].time)+15:0,b=e.idx<p.length-1?H(p[e.idx+1].time)-15:Math.max(1425,m);u.time=Ts(Math.max(A,Math.min(b,y)))})},r=(c,p)=>{o(u=>{const m=u[e.idx],A=(m[c]??m.cool_temp??m.heat_temp??72)<45,b=(m[c]??(A?22:72))+p;let E=A?5:45,_=A?35:95;m.mode==="heat_cool"&&(c==="cool_temp"&&m.heat_temp!=null&&(E=m.heat_temp+2),c==="heat_temp"&&m.cool_temp!=null&&(_=m.cool_temp-2)),m[c]=Math.max(E,Math.min(_,b))})},d=(c,p,u,m)=>h`
      <div class="managerow">
        <span>${c}</span>
        <span class="stepgrp">
          <button class="stepbtn" @click=${u}>−</button>
          <span class="stepval">${p}</span>
          <button class="stepbtn" @click=${m}>+</button>
        </span>
      </div>
    `;return h`
      <div class="bedit">
        <div class="managerow">
          <span>Block name</span>
          <input
            class="bname-in"
            type="text"
            maxlength="40"
            .value=${a.name}
            @change=${c=>o(p=>{p[e.idx].name=c.target.value.slice(0,40)})}
          />
        </div>
        ${d("Starts",Is(a.time),()=>l(-15),()=>l(15))}
        ${a.mode==="heat_cool"?h`
              ${d("Cool to",`${a.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
              ${d("Heat to",`${a.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1))}
            `:a.mode==="heat"?d("Heat to",`${a.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1)):d("Cool to",`${a.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
        <div class="bedit-actions">
          <button
            class="chip danger"
            .disabled=${i.length<=1}
            @click=${()=>{o(c=>{c.splice(e.idx,1)}),this._schedSel=void 0}}
          >
            Remove
          </button>
          <button
            class="chip"
            @click=${()=>{const c=e.idx<i.length-1?H(i[e.idx+1].time):1440,p=H(a.time);if(c-p<45)return;const u=Ts(Math.round((p+Math.max(30,(c-p)/2))/15)*15);o(m=>{m.splice(e.idx+1,0,{time:u,name:"New block",mode:a.mode,cool_temp:a.cool_temp,heat_temp:a.heat_temp})}),this._schedSel={setKey:e.setKey,idx:e.idx+1}}}
          >
            Add block after
          </button>
          <button class="chip" @click=${()=>this._schedSel=void 0}>Close</button>
        </div>
      </div>
    `}_renderControls(t){if(!this.hass)return f;const e=this.hass,s=this._zone();if(!s)return f;const n=ka(e,t),i=e.states[t]?.state,a=pe(this._config?.features),o=a!==null&&Sa(e,t,a),l=a==="eco"?"Eco":(a??"").charAt(0).toUpperCase()+(a??"").slice(1),r=v("fan_timer",this._prefix,D(s.name)),d=this._config?.features?.fan_timer??[15,30,60],c=O(e,r);return h`
      <button class="expander" @click=${()=>this._ctrlOpen=!this._ctrlOpen}>
        <span>Mode</span>
        <span aria-hidden="true">${this._ctrlOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${this._ctrlOpen?h`
            <div class="ctrl">
              <div class="chips">
                ${n.map(p=>h`
                    <button
                      class=${i===p?"chip mode-on":"chip"}
                      @click=${()=>void Ca(e,t,p)}
                    >
                      ${zo(p)}
                    </button>
                  `)}
                ${o?h`
                      <button
                        class=${hs(e,t,a)?"chip eco eco-on":"chip eco"}
                        @click=${()=>void Ma(e,t,!hs(e,t,a),a)}
                      >
                        ${l}
                      </button>
                    `:f}
              </div>
              ${c?h`
                    <div class="chips fanrow">
                      <span class="fanlbl">Fan</span>
                      ${d.map(p=>h`
                          <button
                            class="chip"
                            @click=${()=>void Oa(e,t,r,p)}
                          >
                            ${p}m
                          </button>
                        `)}
                    </div>
                  `:f}
            </div>
          `:f}
    `}_renderRooms(t,e){if(!this.hass||!t.room_sensors||t.room_sensors.length===0)return f;const s=this.hass,{greenMax:n,amberMax:i}=po(it(s,S("dev_green_max",this._prefix)),it(s,S("dev_amber_max",this._prefix))),a=P(t.room_sensors),o=le(this._config?.display),l=Aa(s,[t.entity,...a.map(c=>c.entity),...a.flatMap(c=>c.last_seen?[c.last_seen]:[])]),r=this._steeringFor(t),d=r?this._steerLabels(t):void 0;return h`
      <div class="rooms">
        ${a.map(c=>{const p=Da(s,c.entity,l,{staleMs:o.staleMs,lastSeenEntity:c.last_seen}),u={...p,name:c.name?.trim()||p.name},m=Wi(o.lastSeen,u.ageMs,o.ageingMs)?h`<span
                class="agechip ${ji(u.ageMs,o.ageingMs)?"ageing":""}"
                title="Last seen ${st(u.ageMs)}${st(u.ageMs)==="now"?"":" ago"} - the device's own last report time."
                >${st(u.ageMs)}</span
              >`:f,y=d?.get(c.entity),A=!!(r?.active&&y!=null&&r.label===y),b=r&&this._steerSheet&&this._steerSheet.zone===r.slug&&this._steerSheet.room===c.entity,E=e!=null&&(this._units()==="C"?e<45:e>=45),_=!!(r&&y!=null&&!A&&!u.stale&&u.temp!=null&&E),w=()=>{_&&this._openSteerSheet(t,c.entity,y,e)},M=A?h`<span class="steerchip" title="Steering this room to the override target.">
                  steering${this._steerRemaining(r?.finishesAt)?` \xB7 ${this._steerRemaining(r?.finishesAt)}`:""}</span
                ><button
                  class="steercancel"
                  title="Cancel this override - the schedule takes the zone back."
                  @click=${g=>{g.stopPropagation(),this._cancelSteer(t)}}
                >
                  ✕
                </button>`:f,I=u.temp==null||e==null||u.stale?h`
                  <div
                    class="room ${A?"steering":""}"
                    title=${u.stale?"This sensor has not reported recently - the reading below may be out of date, so steering to it is refused.":f}
                  >
                    <span class="rname">${u.name}</span>
                    <span class="rtemp muted">
                      ${M}${m}${u.temp==null?"\u2014":u.stale?h`<span class="stalechip">stale</span>${ut(u.temp)}°`:`${ut(u.temp)}\xB0`}
                    </span>
                  </div>
                `:h`
                  <div
                    class="room ${A?"steering":""} ${_?"steerable":""}"
                    @click=${w}
                  >
                    <span class="rname">${u.name}</span>
                    <span>
                      ${M}${m}<span
                        class="badge ${co(Math.round(u.temp-e),n,i)}"
                        >${uo(Math.round(u.temp-e))}</span
                      >
                      <span class="rtemp">${ut(u.temp)}°</span>
                    </span>
                  </div>
                `;return h`${I}${b&&y!=null?this._renderSteerSheet(t,y):f}`})}
        ${r?.active&&![...d?.values()??[]].includes(r.label)?h`
              <!-- QA finding 8: a room renamed/removed mid-override must not
                   hide the only cancel affordance while the override keeps
                   driving the thermostat. -->
              <div class="room steering">
                <span class="rname">${r.label}</span>
                <span>
                  <span class="steerchip" title="An override is active for a room no longer in this zone's config.">
                    steering${this._steerRemaining(r.finishesAt)?` \xB7 ${this._steerRemaining(r.finishesAt)}`:""}</span
                  ><button
                    class="steercancel"
                    title="Cancel this override - the schedule takes the zone back."
                    @click=${c=>{c.stopPropagation(),this._cancelSteer(t)}}
                  >
                    ✕
                  </button>
                </span>
              </div>
            `:f}
      </div>
    `}_renderSteerSheet(t,e){const s=this.hass;if(!s)return f;const n=v("zone_enabled",this._prefix,D(t.name)),i=s.states[n]?.state!=="on",a=pe(this._config?.features),o=a!==null&&s.states[t.entity]?.attributes.preset_mode===a,l=s.states[t.entity]?.state!=="cool",r=i?"Zone scheduling is switched off - the kill switch outranks steering.":o?`The '${a}' standby preset is active - steering never overrides standby.`:null;return h`
      <div class="steersheet">
        <p class="steertitle">Steer this zone until ${e} reaches:</p>
        <div class="steerrow">
          <button class="ctl" @click=${()=>this._steerTemp=Math.max(this._steerBounds().lo,this._steerTemp-1)}>−</button>
          <span class="steerval">${this._steerTemp}°</span>
          <button class="ctl" @click=${()=>this._steerTemp=Math.min(this._steerBounds().hi,this._steerTemp+1)}>+</button>
          <span class="steergap"></span>
          <button class="ctl" @click=${()=>this._steerMins=Math.max(15,this._steerMins-15)}>−</button>
          <span class="steerval">${this._steerMins} min</span>
          <button class="ctl" @click=${()=>this._steerMins=Math.min(480,this._steerMins+15)}>+</button>
        </div>
        <p class="muted" style="font-size:10px;margin:4px 0 0;">
          The rest of the zone may overshoot while this room catches up - that is the point.
          It reverts to the schedule when the time is up.${l?" Note: steering only acts while the zone is on a cooling block.":""}
        </p>
        ${r?h`<p class="steerrefusal">${r}</p>`:f}
        ${this._steerError?h`<p class="steerrefusal">${this._steerError}</p>`:f}
        <div class="steerrow">
          <button
            class="steerstart"
            ?disabled=${!!r}
            @click=${()=>void this._startSteer(t,e)}
          >
            Start
          </button>
          <button class="steerclose" @click=${()=>this._steerSheet=void 0}>Close</button>
        </div>
      </div>
    `}};$.styles=Ws`
    :host {
      --mzcs-accent: #1e88e5;
      --mzcs-accent-bright: #42a5f5;
      --mzcs-good: #2bb673;
      --mzcs-warn: #f59e0b;
      --mzcs-bad: #e5484d;
      --mzcs-bg: #1c262e;
      --mzcs-surface: #243039;
      --mzcs-chip: #2b3844;
      --mzcs-track: #16202a;
      --mzcs-border: #3d4a55;
      --mzcs-text: #e8edf1;
      --mzcs-text-dim: #9fb0bd;
    }
    ha-card {
      background: var(--mzcs-bg);
    }
    .wrap {
      padding: 12px;
      color: var(--mzcs-text);
    }
    .tabs {
      display: flex;
      gap: 4px;
      background: var(--mzcs-track);
      border-radius: 10px;
      padding: 3px;
      margin-bottom: 12px;
    }
    .tab {
      flex: 1;
      padding: 8px 0;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--mzcs-text-dim);
      font-size: 12px;
      cursor: pointer;
    }
    .tab.on {
      background: var(--mzcs-chip);
      color: var(--mzcs-text);
      font-weight: 500;
    }
    .hero {
      display: flex;
      align-items: center;
      gap: 12px;
      background: var(--mzcs-surface);
      border-radius: 12px;
      padding: 12px 14px;
    }
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--mzcs-text-dim);
      flex: none;
    }
    .dot.cool {
      background: var(--mzcs-accent);
    }
    .dot.heat {
      background: var(--mzcs-warn);
    }
    .mid {
      flex: 1;
      min-width: 0;
    }
    .name {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
    }
    .status {
      margin: 0;
      font-size: 12px;
      color: var(--mzcs-text-dim);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .fan {
      color: var(--mzcs-accent);
    }
    .nudge {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 0.5px solid var(--mzcs-border);
      background: var(--mzcs-chip);
      color: var(--mzcs-text);
      font-size: 18px;
      cursor: pointer;
      flex: none;
    }
    .set {
      font-size: 24px;
      font-weight: 500;
      width: 36px;
      text-align: center;
      flex: none;
    }
    .expander {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: none;
      border: none;
      color: var(--mzcs-text-dim);
      font-size: 12px;
      padding: 10px 4px 6px;
      cursor: pointer;
    }
    .ctrl {
      padding: 2px 2px 8px;
    }
    .chips {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .chip {
      padding: 6px 12px;
      border-radius: 14px;
      background: var(--mzcs-chip);
      border: 0.5px solid var(--mzcs-border);
      color: var(--mzcs-text-dim);
      font-size: 12px;
      cursor: pointer;
    }
    .chip.mode-on {
      background: var(--mzcs-accent);
      border-color: var(--mzcs-accent);
      color: #fff;
    }
    .chip.eco {
      border-color: var(--mzcs-good);
      color: var(--mzcs-good);
    }
    .chip.eco-on {
      background: var(--mzcs-good);
      color: #fff;
    }
    .fanrow {
      margin-top: 8px;
      align-items: center;
    }
    .fanlbl {
      font-size: 12px;
      color: var(--mzcs-text-dim);
      padding: 6px 0;
    }
    .rooms {
      border-top: 0.5px solid var(--mzcs-border);
      margin-top: 6px;
    }
    .room {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 8px 2px;
      border-bottom: 0.5px solid var(--mzcs-border);
      font-size: 13px;
    }
    /* 300px discipline (items 36/31): the room NAME is what gives - it
       truncates - while the age chip + badge + reading stay on one line.
       Without min-width:0 a long single-word name refuses to shrink and
       pushes the row wider than the card; without nowrap the temperature
       wraps under its badge. */
    .room .rname {
      flex: 1 1 auto;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .room > span:last-child {
      flex: 0 0 auto;
      white-space: nowrap;
    }
    .room:last-child {
      border-bottom: none;
    }
    .rtemp {
      font-size: 14px;
    }
    .muted {
      color: var(--mzcs-text-dim);
    }
    .badge {
      font-size: 11px;
      border-radius: 9px;
      padding: 2px 7px;
      margin-right: 8px;
      color: #16202a;
    }
    .badge.green {
      background: var(--mzcs-good);
    }
    .badge.amber {
      background: var(--mzcs-warn);
    }
    .badge.red {
      background: var(--mzcs-bad);
    }
    .tab.gear {
      flex: 0 0 40px;
      font-size: 14px;
    }
    .setup {
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: flex-start;
    }
    .setup-title {
      margin: 0;
      font-size: 14px;
      font-weight: 500;
    }
    .setup-sub {
      margin: 0;
      font-size: 12px;
      color: var(--mzcs-text-dim);
    }
    .setup-err {
      color: var(--mzcs-bad);
      font-size: 12px;
    }
    .planwrap {
      width: 100%;
      max-height: 320px;
      overflow-y: auto;
      border: 0.5px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 8px 10px;
    }
    .plan-h {
      margin: 6px 0 2px;
      font-size: 13px;
      font-weight: 500;
    }
    .plan-h.del {
      color: var(--mzcs-bad);
    }
    .plan-h.quiet {
      color: var(--mzcs-text-dim);
      font-weight: 400;
    }
    .plan-list {
      margin: 0 0 4px;
      padding-left: 18px;
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .plan-list.del li {
      color: var(--mzcs-bad);
    }
    .cwwrap {
      width: 100%;
      border: 0.5px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 8px 10px;
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
    }
    .cw-h {
      margin: 2px 0 0;
      font-size: 13px;
      font-weight: 500;
    }
    .cw-h.bad {
      color: var(--mzcs-bad);
    }
    .cw-h.warn {
      color: var(--mzcs-warn);
    }
    .cw-h.ok {
      color: var(--mzcs-text-dim);
      font-weight: 400;
    }
    .cw-list {
      margin: 0;
      padding-left: 18px;
      font-size: 11px;
      width: 100%;
      box-sizing: border-box;
    }
    .cw-list li {
      margin-bottom: 3px;
    }
    .cw-src {
      display: block;
      color: var(--mzcs-text);
      word-break: break-word;
    }
    .cw-det {
      display: block;
      color: var(--mzcs-text-dim);
      word-break: break-word;
    }
    .cw-foot {
      margin: 2px 0 0;
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .applyrow {
      display: flex;
      gap: 8px;
      margin-top: 4px;
    }
    .granchips {
      margin: 6px 0 2px;
      flex-wrap: wrap;
      gap: 6px;
    }
    .chip.danger {
      background: var(--mzcs-bad);
      border-color: var(--mzcs-bad);
      color: #fff;
    }
    .plan-list.exec-log {
      max-height: 160px;
      overflow-y: auto;
      width: 100%;
      box-sizing: border-box;
    }
    .schedrow-main {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 3px;
      min-width: 0;
      text-align: left;
    }
    .schedrow-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .schedrow-chips:empty {
      display: none;
    }
    /* The chips sit on their own line, so no inline gap and no break inside a
       chip: "Off-peak · Weekend rows" wrapped mid-chip on a phone. */
    .schedrow-chips .opchip,
    .schedrow-chips .unsavedchip {
      margin-left: 0;
      white-space: nowrap;
    }
    .schedrow {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      background: var(--mzcs-surface);
      border: none;
      border-radius: 12px;
      color: var(--mzcs-text);
      font-size: 12px;
      padding: 10px 12px;
      margin-top: 10px;
      cursor: pointer;
    }
    .season {
      color: var(--mzcs-warn);
    }
    .schedbody {
      background: var(--mzcs-surface);
      border-radius: 0 0 12px 12px;
      padding: 4px 12px 10px;
      margin-top: -8px;
    }
    .sethead {
      margin: 8px 0 2px;
      font-size: 12px;
      font-weight: 500;
    }
    .today {
      font-size: 10px;
      color: var(--mzcs-accent);
      font-weight: 400;
    }
    .sstrip {
      display: flex;
      height: 46px;
      border-radius: 9px;
      overflow: hidden;
      border: 0.5px solid var(--mzcs-border);
      flex: 1;
    }
    .sstrip.small {
      height: 32px;
    }
    .sstrip.hc {
      height: 58px;
    }
    .sseg {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: #fff;
      min-width: 0;
      position: relative;
      border: none;
      border-right: 0.5px solid rgba(0, 0, 0, 0.35);
      padding: 0;
      cursor: pointer;
      font: inherit;
    }
    .sseg:last-child {
      border-right: none;
    }
    .sseg.ro {
      cursor: default;
    }
    .sseg.sel::after {
      content: '';
      position: absolute;
      inset: 0;
      border: 2px solid #fff;
      pointer-events: none;
    }
    .segt {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.1;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
    }
    .sstrip.small .segt {
      font-size: 11px;
    }
    .segn {
      font-size: 9px;
      opacity: 0.9;
      white-space: nowrap;
      overflow: hidden;
      max-width: 94%;
      text-overflow: ellipsis;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
    }
    .hcseg {
      background: transparent;
    }
    .hchalf {
      flex: 1;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      min-height: 0;
    }
    .hchalf .segt {
      font-size: 11.5px;
    }
    .hcwrap {
      display: flex;
      align-items: stretch;
      gap: 5px;
    }
    .hcgutter {
      width: 34px;
      display: flex;
      flex-direction: column;
      border-radius: 7px;
      overflow: hidden;
    }
    .hcgutter span {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      background: var(--mzcs-chip);
    }
    .hcgutter .gc {
      color: #6fb1ff;
    }
    .hcgutter .gh {
      color: #e8843c;
    }
    .saxis {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: var(--mzcs-text-dim);
      margin-top: 2px;
      padding: 0 1px;
    }
    .saxis.indent {
      margin-left: 39px;
    }
    .bedit {
      background: var(--mzcs-chip);
      border: 0.5px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 8px 10px;
      margin-top: 10px;
    }
    .bedit .managerow {
      padding: 4px 0;
    }
    .bname-in {
      background: var(--mzcs-track);
      border: 0.5px solid var(--mzcs-border);
      border-radius: 6px;
      color: var(--mzcs-text);
      padding: 5px 8px;
      font-size: 12px;
      width: 130px;
    }
    .stepgrp {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .stepbtn {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 0.5px solid var(--mzcs-border);
      background: var(--mzcs-track);
      color: var(--mzcs-text);
      font-size: 15px;
      cursor: pointer;
      line-height: 1;
    }
    .stepval {
      min-width: 62px;
      text-align: center;
      font-size: 12.5px;
      font-weight: 600;
    }
    .bedit-actions {
      display: flex;
      gap: 8px;
      margin-top: 8px;
      flex-wrap: wrap;
    }
    .chip.save {
      background: var(--mzcs-accent);
      border-color: var(--mzcs-accent);
      color: #fff;
    }
    .schedactions {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 8px;
      font-size: 11px;
    }
    .pad {
      padding: 8px 12px;
    }
    .schederr {
      color: var(--mzcs-bad);
      font-size: 12px;
    }
    .managerow {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 12px;
      padding: 3px 0;
    }
    .rt-b {
      color: var(--mzcs-text);
      font-weight: 500;
    }
    .verdict.normal {
      color: var(--mzcs-good);
    }
    .verdict.high {
      color: var(--mzcs-warn);
    }
    .verdict.learning {
      color: var(--mzcs-text-dim);
    }
    .cols {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 64px;
    }
    .col {
      flex: 1;
      border-radius: 2px 2px 0 0;
      background: var(--mzcs-accent);
      display: block;
    }
    /* Backlog 60: the 30-day chart's axis, average line and value bubble. */
    .chart30 {
      position: relative;
      padding-top: 20px;
    }
    .chart30 .cols {
      position: relative;
      padding-right: 30px;
      min-width: 0;
    }
    .chart30 button.col {
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 2px;
      cursor: pointer;
      font: inherit;
    }
    .chart30 button.col.sel {
      background: var(--mzcs-text);
    }
    .chart30 .gl {
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1px dashed var(--mzcs-border);
      pointer-events: none;
    }
    .chart30 .gl.base {
      border-top-style: solid;
    }
    .chart30 .gl i {
      position: absolute;
      right: 0;
      top: -6px;
      font-style: normal;
      font-size: 9px;
      line-height: 12px;
      color: var(--mzcs-text-dim);
      white-space: nowrap;
    }
    .chart30 .avg30 {
      position: absolute;
      left: 0;
      right: 30px;
      border-top: 2px dashed var(--mzcs-text-dim);
      opacity: 0.9;
      pointer-events: none;
    }
    .bubble30 {
      position: absolute;
      top: 0;
      font-size: 11px;
      line-height: 16px;
      padding: 0 6px;
      border-radius: 8px;
      background: var(--mzcs-text);
      color: var(--mzcs-bg);
      white-space: nowrap;
      pointer-events: none;
    }
    .bubble30.center {
      transform: translateX(-50%);
    }
    .bubble30.right {
      transform: translateX(-100%);
    }
    .axis30 {
      padding-right: 30px;
    }
    .pillrow {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 0;
      font-size: 12px;
    }
    .pill-label {
      width: 56px;
      flex: none;
    }
    .pill-track {
      flex: 1;
      height: 12px;
      border-radius: 6px;
      background: var(--mzcs-track);
      overflow: hidden;
      display: block;
    }
    .pill-fill {
      display: block;
      height: 12px;
      border-radius: 6px;
      background: var(--mzcs-accent);
    }
    .pill-fill.today-fill {
      background: var(--mzcs-accent-bright);
    }
    .pill-hours {
      width: 48px;
      text-align: right;
      flex: none;
    }
    button.pillrow {
      width: 100%;
      background: none;
      border: none;
      color: inherit;
      cursor: pointer;
      text-align: left;
    }
    .daydetail {
      padding: 14px 2px 6px;
    }
    .bubblerow {
      position: relative;
      height: 14px;
    }
    .bubble {
      position: absolute;
      top: -10px;
      width: 20px;
      height: 20px;
      margin-left: -10px;
      border-radius: 50%;
      background: var(--mzcs-accent);
      color: #fff;
      font-size: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .segtrack {
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--mzcs-track);
      overflow: hidden;
    }
    .seg {
      position: absolute;
      top: 0;
      height: 12px;
      background: var(--mzcs-accent);
      display: block;
    }
    .axis {
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: var(--mzcs-text-dim);
      margin-top: 2px;
    }
    .managerow.master {
      font-weight: 500;
    }
    .swatch {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 6px;
      vertical-align: -1px;
    }
    .managerow input[type='color'] {
      width: 44px;
      height: 26px;
      padding: 1px;
    }
    .chip.togg {
      min-width: 44px;
    }
    .chip.togg.on {
      background: var(--mzcs-good);
      border-color: var(--mzcs-good);
      color: #fff;
    }
    .setuphead {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .settabs {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      background: var(--mzcs-track);
      border-radius: 10px;
      padding: 3px;
      margin-bottom: 10px;
    }
    .settab {
      flex: 1 1 auto;
      background: transparent;
      border: 0;
      border-radius: 8px;
      color: var(--mzcs-muted);
      font-size: 12px;
      padding: 6px 8px;
      cursor: pointer;
    }
    .settab.on {
      background: var(--mzcs-surface);
      color: var(--mzcs-text);
    }
    /* The danger tab is visually set apart at rest, not just when selected. */
    .settab.dangertab {
      color: var(--mzcs-bad);
    }
    .settab.on.danger {
      background: var(--mzcs-bad);
      color: #fff;
    }
    .danger-lead {
      border-left: 2px solid var(--mzcs-bad);
      padding-left: 8px;
    }
    .confirmrow {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin: 8px 0;
      font-size: 12px;
      color: var(--mzcs-muted);
    }
    .confirmrow code {
      color: var(--mzcs-text);
      background: var(--mzcs-track);
      border-radius: 4px;
      padding: 1px 4px;
    }
    .confirmrow input {
      background: var(--mzcs-track);
      border: 1px solid var(--mzcs-bad);
      border-radius: 6px;
      color: var(--mzcs-text);
      padding: 6px 8px;
      font-size: 13px;
    }
    .objrow {
      display: grid;
      width: 100%;
      box-sizing: border-box;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0 8px;
      align-items: center;
      padding: 6px 0;
      border-bottom: 0.5px solid var(--mzcs-border);
      cursor: pointer;
    }
    .objname {
      font-size: 13px;
      color: var(--mzcs-text);
    }
    .objid {
      grid-column: 1;
      font-size: 10px;
      color: var(--mzcs-muted);
      word-break: break-all;
    }
    .objstat {
      grid-row: 1 / span 2;
      grid-column: 2;
      justify-self: end;
      align-self: center;
      font-size: 10px;
      border-radius: 999px;
      padding: 2px 7px;
      white-space: nowrap;
    }
    .objstat.ok {
      background: var(--mzcs-good);
      color: #16202a;
    }
    .objstat.warn {
      background: var(--mzcs-warn);
      color: #16202a;
    }
    .objstat.del {
      background: var(--mzcs-bad);
      color: #fff;
    }
    .schedrow.unsaved {
      border-left: 2px solid var(--mzcs-warn);
    }
    .unsavedchip {
      font-size: 10px;
      border-radius: 999px;
      padding: 1px 6px;
      margin-left: 6px;
      background: var(--mzcs-warn);
      color: #16202a;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .opchip {
      font-size: 10px;
      border-radius: 999px;
      padding: 1px 6px;
      margin-left: 6px;
      background: var(--mzcs-accent);
      color: #16202a;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      cursor: pointer;
    }
    .opchip.paused {
      background: transparent;
      color: var(--mzcs-muted);
      border: 1px solid var(--mzcs-muted);
    }
    .runchip {
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .runchip.stale {
      color: var(--mzcs-warn);
    }
    .reminder {
      border: 1px solid var(--mzcs-warn);
      border-radius: 8px;
      padding: 6px 8px;
      font-size: 11px;
      margin: 2px 0 8px;
      line-height: 1.5;
    }
    .reminder .remzone {
      display: inline-block;
      margin: 2px 6px 2px 0;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--mzcs-track);
    }
    .reminder .chip {
      margin-left: 4px;
    }
    .managerow select.holsel {
      width: auto;
      max-width: 60%;
    }
    .holtarget {
      align-items: center;
      gap: 6px;
    }
    .room.steerable {
      cursor: pointer;
    }
    .room.steering {
      background: rgba(30, 136, 229, 0.14);
      border-radius: 8px;
    }
    .steerchip {
      font-size: 10px;
      border-radius: 999px;
      padding: 1px 6px;
      margin-right: 6px;
      background: var(--mzcs-accent);
      color: #16202a;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .steercancel {
      background: none;
      border: none;
      color: var(--mzcs-text-dim);
      cursor: pointer;
      font-size: 12px;
      padding: 0 4px;
    }
    .steersheet {
      background: var(--mzcs-surface);
      border: 1px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 10px;
      margin: 4px 0 8px;
    }
    .steertitle {
      margin: 0 0 6px;
      font-size: 12px;
      color: var(--mzcs-text);
    }
    .steerrow {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }
    .steerval {
      min-width: 52px;
      text-align: center;
      font-weight: 600;
    }
    .steergap {
      flex: 1;
    }
    .ctl {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid var(--mzcs-border);
      background: var(--mzcs-chip);
      color: var(--mzcs-text);
      cursor: pointer;
      font-size: 14px;
    }
    .steerrefusal {
      margin: 6px 0 0;
      font-size: 11px;
      color: var(--mzcs-warn);
    }
    .steerstart {
      background: var(--mzcs-accent);
      color: #16202a;
      border: none;
      border-radius: 8px;
      padding: 6px 16px;
      font-weight: 600;
      cursor: pointer;
    }
    .steerstart:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .steerclose {
      background: var(--mzcs-chip);
      color: var(--mzcs-text);
      border: 1px solid var(--mzcs-border);
      border-radius: 8px;
      padding: 6px 12px;
      cursor: pointer;
    }
    .dprows {
      background: var(--mzcs-surface);
      border: 1px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 10px;
      margin: 4px 0 8px;
    }
    .dprow {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 4px 0;
    }
    .dprow input,
    .dprow select {
      background: var(--mzcs-track);
      color: var(--mzcs-text);
      border: 1px solid var(--mzcs-border);
      border-radius: 6px;
      padding: 4px 6px;
      min-width: 0;
    }
    /* Backlog 61: from -> to -> room. The two times stay on one line; the room
       select (with its remove button) wraps under them at 300 px. */
    .dprow {
      flex-wrap: wrap;
    }
    .dptimes {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
    }
    .dprow select {
      flex: 1 1 120px;
    }
    .dparrow {
      color: var(--mzcs-text-dim);
      font-size: 12px;
    }
    .cfgcallout {
      background: var(--mzcs-surface);
      border: 1px solid var(--mzcs-accent);
      border-radius: 10px;
      padding: 8px 10px;
      font-size: 12px;
      color: var(--mzcs-text);
      margin: 0 0 8px;
    }
    .cfgtabs {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 0 0 8px;
    }
    .cfgtab {
      background: var(--mzcs-chip);
      color: var(--mzcs-text-dim);
      border: 1px solid var(--mzcs-border);
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 11px;
      cursor: pointer;
    }
    .cfgtab.on {
      background: var(--mzcs-accent);
      color: #16202a;
      border-color: var(--mzcs-accent);
    }
    .cfgrow {
      padding: 6px 2px;
      border-bottom: 1px solid var(--mzcs-track);
    }
    .cfgmain {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      align-items: baseline;
    }
    .cfglabel {
      color: var(--mzcs-text);
      font-size: 13px;
    }
    .cfgvalue {
      color: var(--mzcs-text-dim);
      font-size: 12px;
      text-align: right;
      overflow-wrap: anywhere;
    }
    .cfgdetail {
      margin: 2px 0 0;
      font-size: 11px;
      color: var(--mzcs-text-dim);
      overflow-wrap: anywhere;
    }
    .unsavedhint {
      font-size: 11px;
      margin: 4px 2px 0;
      color: var(--mzcs-warn);
    }
    .rt-fail {
      font-size: 11px;
      margin: 6px 0;
      color: var(--mzcs-warn);
    }
    .diagopt {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12.5px;
      color: var(--mzcs-text-dim);
      margin: 6px 0;
    }
    .diagbox {
      width: 100%;
      min-height: 150px;
      margin-top: 8px;
      background: var(--mzcs-track);
      color: var(--mzcs-text);
      border: 0.5px solid var(--mzcs-border);
      border-radius: 6px;
      padding: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 11px;
      line-height: 1.45;
      resize: vertical;
      white-space: pre;
    }
    .stalechip {
      font-size: 10px;
      border-radius: 999px;
      padding: 1px 6px;
      margin-right: 6px;
      background: var(--mzcs-track);
      border: 0.5px solid var(--mzcs-border);
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    /* Item 36: last-seen age. Muted so a healthy row stays quiet; amber once
       past the ageing threshold. Sized like the stale chip so the two never
       fight for the row's height. */
    .agechip {
      font-size: 10px;
      border-radius: 999px;
      padding: 1px 6px;
      margin-right: 6px;
      color: var(--mzcs-text-dim);
      background: var(--mzcs-track);
      border: 0.5px solid var(--mzcs-border);
      letter-spacing: 0.03em;
    }
    .agechip.ageing {
      color: var(--mzcs-warn);
      border-color: var(--mzcs-warn);
    }
    .managerow input,
    .managerow select {
      width: 90px;
      background: var(--mzcs-track);
      border: 0.5px solid var(--mzcs-border);
      border-radius: 6px;
      color: var(--mzcs-text);
      padding: 4px 6px;
      font-size: 12px;
    }
  `;k([Mt({attribute:false})],$.prototype,"hass",2);k([x()],$.prototype,"_config",2);k([x()],$.prototype,"_zoneIndex",2);k([x()],$.prototype,"_ctrlOpen",2);k([x()],$.prototype,"_setupOpen",2);k([x()],$.prototype,"_schedOpen",2);k([x()],$.prototype,"_schedWeek",2);k([x()],$.prototype,"_schedError",2);k([x()],$.prototype,"_schedBusy",2);k([x()],$.prototype,"_schedSel",2);k([x()],$.prototype,"_schedDrafts",2);k([x()],$.prototype,"_schedNotice",2);k([x()],$.prototype,"_schedGran",2);k([x()],$.prototype,"_schedTarget",2);k([x()],$.prototype,"_holidayWeek",2);k([x()],$.prototype,"_holidayNotice",2);k([x()],$.prototype,"_holidayAckTick",2);k([x()],$.prototype,"_rtOpen",2);k([x()],$.prototype,"_rtRange",2);k([x()],$.prototype,"_rt30",2);k([x()],$.prototype,"_rt30Sel",2);k([x()],$.prototype,"_rtDays",2);k([x()],$.prototype,"_rtDayErr",2);k([x()],$.prototype,"_rtDaysOpen",2);k([x()],$.prototype,"_rtDayLoading",2);k([x()],$.prototype,"_dryRun",2);k([x()],$.prototype,"_dryRunError",2);k([x()],$.prototype,"_dryRunning",2);k([x()],$.prototype,"_cwScan",2);k([x()],$.prototype,"_cwScanning",2);k([x()],$.prototype,"_cwError",2);k([x()],$.prototype,"_execConfirm",2);k([x()],$.prototype,"_execRunning",2);k([x()],$.prototype,"_execLog",2);k([x()],$.prototype,"_execResult",2);k([x()],$.prototype,"_tdArmed",2);k([x()],$.prototype,"_tdRunning",2);k([x()],$.prototype,"_setupTab",2);k([x()],$.prototype,"_tdAsk",2);k([x()],$.prototype,"_tdConfirm",2);k([x()],$.prototype,"_diagText",2);k([x()],$.prototype,"_diagTextHasIds",2);k([x()],$.prototype,"_diagIds",2);k([x()],$.prototype,"_diagStatus",2);k([x()],$.prototype,"_objects",2);k([x()],$.prototype,"_objectsLoading",2);k([x()],$.prototype,"_objectsError",2);k([x()],$.prototype,"_configTab",2);k([x()],$.prototype,"_themeError",2);k([x()],$.prototype,"_steerSheet",2);k([x()],$.prototype,"_steerTemp",2);k([x()],$.prototype,"_steerMins",2);k([x()],$.prototype,"_steerError",2);k([x()],$.prototype,"_dpZone",2);k([x()],$.prototype,"_dpRows",2);k([x()],$.prototype,"_dpSaving",2);k([x()],$.prototype,"_dpError",2);k([x()],$.prototype,"_dpNonUniform",2);$=k([Bs(Rt)],$);window.customCards=window.customCards??[];window.customCards.push({type:Rt,name:qs,description:"Multi-zone climate view for 1-4 zones with seasonal scheduling, fan timers, and runtime history."});var To=Object.defineProperty,Do=Object.getOwnPropertyDescriptor,fe=(t,e,s,n)=>{for(var i=n>1?void 0:n?Do(e,s):e,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=(n?o(e,s,i):o(i))||i);return n&&i&&To(e,s,i),i};let ht=null;function Co(){return ht||(ht=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),ht}let Z=class extends re{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(t){let e;try{e=Ye(t)}catch{e=t}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...e,type:t.type,prefix:e.prefix??"climate",zones:e.zones??[],seasons:e.seasons??V(),season_switch:e.season_switch??"manual",weather_entity:e.weather_entity,features:{...e.features,fan_timer:e.features?.fan_timer??[15,30,60],anomaly_alerts:e.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),Co().then(()=>{this._ready=true})}_seasonProvisioned(t){const e=this.hass,s=this._config;if(!e||!s)return true;const n=s.prefix??"climate";return ii(Object.keys(e.states),n,t)}_emit(t){this._config&&(this._config={...this._config,...t},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_setZone(t,e){const s=(this._config?.zones??[]).map((n,i)=>i===t?{...n,...e}:n);this._emit({zones:s})}_selector(t,e,s,n){if(!this._ready||!customElements.get("ha-selector")){const i=!!t.entity?.multiple;return h`<input
        .value=${Array.isArray(e)?e.join(", "):typeof e=="string"?e:""}
        placeholder=${n??""}
        @change=${a=>{const o=a.target.value;s(i?o.split(",").map(l=>l.trim()).filter(Boolean):o)}}
      />`}return h`<ha-selector
      .hass=${this.hass}
      .selector=${t}
      .value=${e}
      .label=${n}
      @value-changed=${i=>s(i.detail.value)}
    ></ha-selector>`}_applyLastSeen(t,e,s){const n=this._config?.zones?.[t];n&&(s?this._clearedLastSeen.delete(e):this._clearedLastSeen.add(e),this._setZone(t,{room_sensors:pn(n.room_sensors,e,s)}))}_renderLastSeenField(t,e,s){const n=!s&&this.hass?dn(this.hass,e):null;return h`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},s??"",i=>this._applyLastSeen(t,e,String(i??"").trim()||null),"Last-seen entity (optional)")}
        ${n?h`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(t,e,n)}
            >
              Use ${n}
            </button>`:f}
      </div>
    `}_renderBulkLastSeen(t){const e=this.hass;return!e||t.every(s=>P(s.room_sensors).length===0)?f:this._bulkLastSeen===null?h`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=un(t,e,this._clearedLastSeen)}}
      >
        Find last-seen entities
      </button>`:this._bulkLastSeen.length===0?h`<p class="muted">
        No matching last-seen entities for the unassigned room sensors.
        <button class="link" @click=${()=>this._bulkLastSeen=null}>Close</button>
      </p>`:h`
      <div class="bulkpreview">
        <p class="muted">Applying will set:</p>
        ${this._bulkLastSeen.map(s=>h`<p class="bulkrow">${s.sensorEntity} &rarr; ${s.lastSeen}</p>`)}
        <span>
          <button class="link" @click=${()=>this._applyBulkLastSeen()}>Apply</button>
          <button class="link danger" @click=${()=>this._bulkLastSeen=null}>Cancel</button>
        </span>
      </div>
    `}_applyBulkLastSeen(){const t=this._bulkLastSeen??[],e=this.hass;this._bulkLastSeen=null,!(!e||t.length===0)&&this._emit({zones:Hi(this._config?.zones??[],t,e,this._clearedLastSeen)})}render(){const t=this._config;if(!t)return f;const e=t.zones??[],s=t.seasons??[];return h`
      <div class="ed">
        <h4>Zones (1-4)</h4>
        ${e.map((n,i)=>h`
            <div class="zone">
              <div class="zonehead">
                <span>Zone ${i+1}</span>
                <button
                  class="link danger"
                  @click=${()=>{this._zoneNameErr=new Map,this._emit({zones:(this._config?.zones??[]).filter((a,o)=>o!==i)})}}
                >
                  Remove
                </button>
              </div>
              ${this._selector({entity:{domain:"climate"}},n.entity,a=>this._setZone(i,{entity:String(a??"")}),"Thermostat")}
              <input
                class="namefield"
                .value=${n.name??""}
                placeholder="Display name"
                @change=${a=>{const o=a.target,l=o.value;if(ft.has(D(l))){o.value=this._config?.zones?.[i]?.name??"";const r=new Map(this._zoneNameErr);r.set(i,`"${l}" is reserved for the card's own entities - pick another name.`),this._zoneNameErr=r;return}if(this._zoneNameErr.has(i)){const r=new Map(this._zoneNameErr);r.delete(i),this._zoneNameErr=r}this._setZone(i,{name:l})}}
              />
              ${this._zoneNameErr.has(i)?h`<p class="bad">${this._zoneNameErr.get(i)}</p>`:f}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},P(n.room_sensors).map(a=>a.entity),a=>{const o=(a??[]).filter(Boolean),l=new Map(P(this._config?.zones?.[i]?.room_sensors).map(r=>[r.entity,r]));this._setZone(i,{room_sensors:o.map(r=>mt(l.get(r)??{entity:r}))})},"Room sensors")}
              ${P(n.room_sensors).map(a=>h`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[a.entity]?.attributes.friendly_name??a.entity}</span
                    >
                    <input
                      .value=${a.name??""}
                      placeholder="Label on card (optional)"
                      @change=${o=>{const l=o.target.value.trim();this._setZone(i,{room_sensors:P(this._config?.zones?.[i]?.room_sensors).map(r=>mt(r.entity===a.entity?{...r,name:l||void 0}:r))})}}
                    />
                  </label>
                  ${this._renderLastSeenField(i,a.entity,a.last_seen)}
                `)}
              ${this._selector({entity:{domain:"sensor",device_class:"power"}},n.power_entity??"",a=>{const o=typeof a=="string"?a.trim():"";this._setZone(i,{power_entity:o||void 0})},"Power sensor (optional)")}
              ${this._selector({entity:{domain:["input_boolean","binary_sensor"]}},n.guard_entity??"",a=>{const o=typeof a=="string"?a.trim():"";this._setZone(i,{guard_entity:o||void 0})},"Guard entity (optional)")}
              ${n.guard_entity?.trim()?h`<p class="muted">
                    While the guard entity is on, the schedule engine stands down for this zone
                    and leaves the thermostat as it is - for an external writer that is not a
                    thermostat preset (a demand-response bump, a presence flag). It resumes at
                    its next trigger once the guard is off.
                  </p>`:f}
              ${n.power_entity?.trim()?h`<p class="muted">
                    With a power sensor, the provisioned "running" detection turns on when the
                    sensor reads above the running power threshold (W or kW, read at creation) or
                    when hvac is active with the room past setpoint AND moving toward it (a
                    provisioned trend helper; heat_cool relies on the power reading alone) -
                    instead of hvac_action, for brands that never report it (some mini-splits).
                    The thresholds are live helpers on the settings Tuning tab; the fields below
                    override them for this zone only, at creation. Applies when the running
                    sensor is created; an existing one keeps its detection until you delete it
                    and re-Apply.
                  </p>
                  <div class="fieldrow3">
                    ${[["power_w","Power above (W)",100],["delta_deg","Room past setpoint (\xB0)",1],["trend_rate","Moving at least (\xB0/h)",.5]].map(([a,o,l])=>h`
                        <label class="fieldrow">
                          <span>${o}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            placeholder=${String(l)}
                            .value=${n.running?.[a]!=null?String(n.running[a]):""}
                            @change=${r=>{const d=r.target.value.trim(),c=d===""?NaN:Number(d),p={...n.running??{}};Number.isFinite(c)&&c>=0?p[a]=c:delete p[a],this._setZone(i,{running:Object.keys(p).length?p:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:f}
            </div>
          `)}
        ${e.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.zones??[];this._emit({zones:[...n,{entity:"",name:`Zone ${n.length+1}`}]})}}
            >
              + Add zone
            </button>`:f}
        ${this._renderBulkLastSeen(e)}

        <h4>Seasons (1-4)</h4>
        ${s.map((n,i)=>h`
            <div class="seasonrow">
              <input
                .value=${n.name}
                @change=${a=>{const o=a.target.value,l=this._config?.seasons??[],r=l[i];if(!r)return;const d=o.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""),c=l.some((m,y)=>y!==i&&m.key===d)||ft.has(d),p=this._seasonProvisioned(r.key)||!d||c?r.key:d,u=l.map((m,y)=>y===i?{...m,name:o,key:p}:m);this._emit({seasons:u})}}
              />
              <select
                .value=${n.default_mode}
                @change=${a=>{const o=a.target.value;this._emit({seasons:(this._config?.seasons??[]).map((l,r)=>r===i?{...l,default_mode:o}:l)})}}
              >
                <option value="cool">Cool</option>
                <option value="heat">Heat</option>
                <option value="heat_cool">Heat+Cool</option>
              </select>
              <button
                class="link danger"
                @click=${()=>this._emit({seasons:(this._config?.seasons??[]).filter((a,o)=>o!==i)})}
              >
                Remove
              </button>
            </div>
          `)}
        ${s.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.seasons??[];let i=n.length+1;for(;n.some(a=>a.key===`season_${i}`);)i++;this._emit({seasons:[...n,{key:`season_${i}`,name:`Season ${i}`,default_mode:"cool"}]})}}
            >
              + Add season
            </button>`:f}

        <h4>Season switching</h4>
        <select
          .value=${t.season_switch??"manual"}
          @change=${n=>this._emit({season_switch:n.target.value})}
        >
          <option value="manual">Manual</option>
          <option value="semi" disabled>Semi-auto (coming in a future release)</option>
          <option value="full" disabled>Full-auto (coming in a future release)</option>
        </select>
        ${this._selector({entity:{domain:"weather"}},t.weather_entity,n=>this._emit({weather_entity:String(n??"")||void 0}),"Weather entity (outdoor temperature for runtime learning)")}

        <h4>Features</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${(t.features?.fan_timer?.length??0)>0}
            @change=${n=>this._emit({features:{...this._config?.features,fan_timer:n.target.checked?[15,30,60]:[]}})}
          />
          Fan timer buttons (15/30/60)
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${t.features?.anomaly_alerts??true}
            @change=${n=>this._emit({features:{...this._config?.features,anomaly_alerts:n.target.checked}})}
          />
          Runtime anomaly alerts
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${t.features?.eco_preset!==false}
            @change=${n=>{const i=n.target.checked,a={...this._config?.features};i?delete a.eco_preset:a.eco_preset=false,this._emit({features:a})}}
          />
          Stand down while a standby preset is active
        </label>
        ${t.features?.eco_preset!==false?h`
              <label class="fieldrow">
                Standby preset name
                <input
                  .value=${typeof t.features?.eco_preset=="string"?t.features.eco_preset:"eco"}
                  @change=${n=>{const i=n.target,a=i.value.replace(/['"\\]/g,"").trim()||"eco";i.value=a;const o={...this._config?.features};a==="eco"?delete o.eco_preset:o.eco_preset=a,this._emit({features:o})}}
                />
              </label>
              <p class="muted">
                The engine leaves a zone alone while its thermostat reports this preset.
                'eco' is the most common name; other brands may use 'away', 'sleep', or similar - check
                the thermostat's preset list in Home Assistant.
              </p>
            `:h`
              <p class="bad">
                With this off, the schedule keeps applying setpoints even while a thermostat
                is in its Eco/away mode - overriding, and likely fighting, the device's or
                its app's own standby behavior. Only turn this off if you have disabled
                Eco/away features on the device and want Home Assistant to own standby.
              </p>
            `}

        <h4>Comfort steering</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${t.features?.steering===true}
            @change=${n=>{const i=n.target.checked,a={...this._config?.features};i?a.steering=true:delete a.steering,this._emit({features:a})}}
          />
          Steer a zone toward a selected room (cool only)
        </label>
        <p class="muted">
          Tap a room on the card to drive the zone's thermostat until THAT room reaches a
          target, for a set time, then revert to the schedule. Needs room sensors on the
          zone. Turning this on adds per-zone helpers and a steering automation on the next
          Apply; the dry-run shows them first.
        </p>

        <h4>Off-peak comfort</h4>
        <label class="fieldrow">
          Off-peak day entity
          <input
            .value=${t.features?.off_peak_entity??""}
            placeholder="binary_sensor.off_peak_today"
            @change=${n=>{const i=n.target,a=i.value.trim();i.value=a;const o={...this._config?.features};a?o.off_peak_entity=a:(delete o.off_peak_entity,delete o.off_peak_offset),this._emit({features:o})}}
          />
        </label>
        <p class="muted">
          A switch or binary sensor that is ON when today is off-peak (weekends, utility
          holidays). Leave empty to keep the feature off. While it is on, the schedule
          applies each block moved toward comfort by the offset; the docs show a two-step
          recipe (a local calendar plus one template sensor).
        </p>
        ${t.features?.off_peak_entity?h`
              <label class="fieldrow">
                Comfort offset (°, initial value)
                <input
                  type="number"
                  min="0"
                  max="10"
                  .value=${String(t.features?.off_peak_offset??2)}
                  @change=${n=>{const i=n.target.value.trim(),a=i===""?NaN:Math.round(Math.min(10,Math.max(0,Number(i)))),o={...this._config?.features};Number.isFinite(a)&&a!==2?o.off_peak_offset=a:delete o.off_peak_offset,this._emit({features:o})}}
                />
              </label>
              <p class="muted">
                Seeds the provisioned offset helper on Apply. After provisioning, tune the
                live value on the settings panel's Tuning tab - this field does not change
                an existing install.
              </p>
            `:f}

        <label class="fieldrow">
          <span>Room-trend window (min)</span>
          <input
            type="number"
            min="1"
            max="240"
            placeholder="15"
            .value=${t.features?.run_trend_minutes!=null?String(t.features.run_trend_minutes):""}
            @change=${n=>{const i=n.target.value.trim(),a=i===""?NaN:Math.round(Math.min(240,Math.max(1,Number(i)))),o={...this._config?.features};Number.isFinite(a)&&a!==15?o.run_trend_minutes=a:delete o.run_trend_minutes,this._emit({features:o})}}
          />
        </label>
        <p class="muted">
          How many minutes of thermostat readings the running detection looks back over to
          decide the room is moving (power zones only; applies when the trend helper is
          created). Default 15.
        </p>

        <h4>Display</h4>
        <label class="fieldrow">
          Last-seen age on room rows
          <select
            .value=${le(t.display).lastSeen}
            @change=${n=>this._emit({display:{...this._config?.display,last_seen:n.target.value}})}
          >
            <option value="always">Always</option>
            <option value="ageing">Only when ageing</option>
            <option value="off">Off</option>
          </select>
        </label>
        <p class="muted">
          Shows how long since a room sensor's device actually reported, on rows whose
          last-seen entity is set and reporting. Rows without one are unaffected.
        </p>
        <label class="fieldrow">
          Ageing threshold (minutes)
          <input
            type="number"
            min="1"
            .value=${String(le(t.display).ageingMs/6e4)}
            @change=${n=>{const i=Number(n.target.value),a={...this._config?.display};Number.isFinite(i)&&i>0?a.ageing_minutes=i:delete a.ageing_minutes,this._emit({display:a})}}
          />
        </label>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(le(t.display).staleMs/36e5)}
            @change=${n=>{const i=Number(n.target.value),a={...this._config?.display};Number.isFinite(i)&&i>0?a.stale_hours=i:delete a.stale_hours,this._emit({display:a})}}
          />
        </label>
        <p class="muted">
          A reading older than this is greyed out and marked stale instead of trusted.
        </p>

        <h4>Advanced</h4>
        <label class="fieldrow">
          <span>Temperature units</span>
          <select
            .value=${t.units==="C"||t.units==="F"?t.units:""}
            @change=${n=>{const i=n.target.value;this._emit({units:i==="C"||i==="F"?i:void 0})}}
          >
            <option value="">°F (default)</option>
            <option value="F">°F</option>
            <option value="C">°C</option>
          </select>
        </label>
        <p class="muted">
          Decides the ranges, seeds and units of the degree-valued helpers (deviation
          thresholds, cooling degree-day base, steering band and target, off-peak offset), the
          outdoor and room-temperature sensors' unit and the learning fallback. Default °F.
          Changing it on a provisioned install plans Updates on those helpers, and Home
          Assistant clamps their current values into the new range - re-check them on the
          Tuning tab afterwards.
        </p>
        <label class="fieldrow">
          Entity prefix
          <input
            .value=${t.prefix??"climate"}
            @change=${n=>{const i=n.target,a=D(i.value)||"climate";i.value=a,this._emit({prefix:a})}}
          />
        </label>
      </div>
    `}};Z.styles=Ws`
    .lastseenrow {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin: 0 0 6px 12px;
    }
    .lastseenrow .suggest {
      align-self: flex-start;
      font-size: 12px;
    }
    .bulkpreview {
      border: 1px dashed var(--divider-color, #444);
      border-radius: 8px;
      padding: 8px;
    }
    .bulkpreview .bulkrow {
      margin: 2px 0;
      font-size: 12px;
      font-family: monospace;
    }
    .roomlabel {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
    }
    .roomlabel .rooment {
      flex: 1 1 auto;
      opacity: 0.75;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .roomlabel input {
      flex: 0 0 45%;
    }
    .ed {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 4px 0 12px;
    }
    h4 {
      margin: 10px 0 2px;
      font-size: 14px;
    }
    .zone {
      border: 1px solid var(--divider-color, #444);
      border-radius: 10px;
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .zonehead {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 500;
    }
    .seasonrow {
      display: grid;
      grid-template-columns: 1fr auto auto;
      gap: 8px;
      align-items: center;
    }
    .link {
      background: none;
      border: none;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      text-align: left;
      padding: 4px 0;
      font-size: 13px;
    }
    .link.danger {
      color: var(--error-color, #e5484d);
    }
    input,
    select {
      padding: 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #444);
      background: var(--card-background-color, transparent);
      color: var(--primary-text-color, inherit);
      font-size: 13px;
    }
    .checkrow,
    .fieldrow {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
    }
    .fieldrow input {
      width: 120px;
    }
    .ok {
      color: var(--success-color, #2bb673);
      font-size: 12px;
      margin: 0;
    }
    .bad {
      color: var(--error-color, #e5484d);
      font-size: 12px;
      margin: 0;
    }
  `;fe([Mt({attribute:false})],Z.prototype,"hass",2);fe([x()],Z.prototype,"_config",2);fe([x()],Z.prototype,"_ready",2);fe([x()],Z.prototype,"_bulkLastSeen",2);fe([x()],Z.prototype,"_zoneNameErr",2);Z=fe([Bs(Zs)],Z);const Mo=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return Z}},Symbol.toStringTag,{value:"Module"}));export{$ as MzcsCard};
