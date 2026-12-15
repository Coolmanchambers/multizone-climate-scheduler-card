"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Xe=globalThis,as=Xe.ShadowRoot&&(Xe.ShadyCSS===void 0||Xe.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,rs=Symbol(),Es=new WeakMap;let Cn=class{constructor(t,s,n){if(this._$cssResult$=true,n!==rs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(as&&t===void 0){const n=s!==void 0&&s.length===1;n&&(t=Es.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Es.set(s,t))}return t}toString(){return this.cssText}};const Wi=e=>new Cn(typeof e=="string"?e:e+"",void 0,rs),pt=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((n,i,o)=>n+(a=>{if(a._$cssResult$===true)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new Cn(s,e,rs)},Hi=(e,t)=>{if(as)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const n=document.createElement("style"),i=Xe.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=s.cssText,e.appendChild(n)}},As=as?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const n of t.cssRules)s+=n.cssText;return Wi(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ui,defineProperty:Bi,getOwnPropertyDescriptor:Ki,getOwnPropertyNames:qi,getOwnPropertySymbols:Zi,getPrototypeOf:Gi}=Object,ft=globalThis,zs=ft.trustedTypes,Yi=zs?zs.emptyScript:"",Vi=ft.reactiveElementPolyfillSupport,Oe=(e,t)=>e,ot={toAttribute(e,t){switch(t){case Boolean:e=e?Yi:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},ls=(e,t)=>!Ui(e,t),Ts={attribute:true,type:String,converter:ot,reflect:false,useDefault:false,hasChanged:ls};Symbol.metadata??=Symbol("metadata"),ft.litPropertyMetadata??=new WeakMap;let _e=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Ts){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,s);i!==void 0&&Bi(this.prototype,t,i)}}static getPropertyDescriptor(t,s,n){const{get:i,set:o}=Ki(this.prototype,t)??{get(){return this[s]},set(a){this[s]=a}};return{get:i,set(a){const l=i?.call(this);o?.call(this,a),this.requestUpdate(t,l,n)},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ts}static _$Ei(){if(this.hasOwnProperty(Oe("elementProperties")))return;const t=Gi(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Oe("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(Oe("properties"))){const s=this.properties,n=[...qi(s),...Zi(s)];for(const i of n)this.createProperty(i,s[i])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[n,i]of s)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[s,n]of this.elementProperties){const i=this._$Eu(s,n);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)s.unshift(As(i))}else t!==void 0&&s.push(As(t));return s}static _$Eu(t,s){const n=s.attribute;return n===false?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const n of s.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Hi(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,n){this._$AK(t,n)}_$ET(t,s){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===true){const o=(n.converter?.toAttribute!==void 0?n.converter:ot).toAttribute(s,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,s){const n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=n.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ot;this._$Em=i;const l=a.fromAttribute(s,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,s,n,i=false,o){if(t!==void 0){const a=this.constructor;if(i===false&&(o=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??ls)(o,s)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,s,n)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(t,s,{useDefault:n,reflect:i,wrapped:o},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??s??this[t]),o!==true||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(s=void 0),this._$AL.set(t,s)),i===true&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,o]of n){const{wrapped:a}=o,l=this[i];a!==true||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(s)):this._$EM()}catch(n){throw t=false,this._$EM(),n}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return true}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};_e.elementStyles=[],_e.shadowRootOptions={mode:"open"},_e[Oe("elementProperties")]=new Map,_e[Oe("finalized")]=new Map,Vi?.({ReactiveElement:_e}),(ft.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cs=globalThis,Ds=e=>e,at=cs.trustedTypes,Ms=at?at.createPolicy("lit-html",{createHTML:e=>e}):void 0,Nn="$lit$",Q=`lit$${Math.random().toFixed(9).slice(2)}$`,Ln="?"+Q,Ji=`<${Ln}>`,pe=document,Ne=()=>pe.createComment(""),Le=e=>e===null||typeof e!="object"&&typeof e!="function",ds=Array.isArray,Xi=e=>ds(e)||typeof e?.[Symbol.iterator]=="function",$t=`[ 	
\f\r]`,ze=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Os=/-->/g,Rs=/>/g,oe=RegExp(`>|${$t}(?:([^\\s"'>=/]+)(${$t}*=${$t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Cs=/'/g,Ns=/"/g,In=/^(?:script|style|textarea|title)$/i,Pn=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),h=Pn(1),ae=Pn(2),$e=Symbol.for("lit-noChange"),g=Symbol.for("lit-nothing"),Ls=new WeakMap,de=pe.createTreeWalker(pe,129);function Fn(e,t){if(!ds(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ms!==void 0?Ms.createHTML(t):t}const Qi=(e,t)=>{const s=e.length-1,n=[];let i,o=t===2?"<svg>":t===3?"<math>":"",a=ze;for(let l=0;l<s;l++){const r=e[l];let d,c,p=-1,u=0;for(;u<r.length&&(a.lastIndex=u,c=a.exec(r),c!==null);)u=a.lastIndex,a===ze?c[1]==="!--"?a=Os:c[1]!==void 0?a=Rs:c[2]!==void 0?(In.test(c[2])&&(i=RegExp("</"+c[2],"g")),a=oe):c[3]!==void 0&&(a=oe):a===oe?c[0]===">"?(a=i??ze,p=-1):c[1]===void 0?p=-2:(p=a.lastIndex-c[2].length,d=c[1],a=c[3]===void 0?oe:c[3]==='"'?Ns:Cs):a===Ns||a===Cs?a=oe:a===Os||a===Rs?a=ze:(a=oe,i=void 0);const f=a===oe&&e[l+1].startsWith("/>")?" ":"";o+=a===ze?r+Ji:p>=0?(n.push(d),r.slice(0,p)+Nn+r.slice(p)+Q+f):r+Q+(p===-2?l:f)}return[Fn(e,o+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class Ie{constructor({strings:t,_$litType$:s},n){let i;this.parts=[];let o=0,a=0;const l=t.length-1,r=this.parts,[d,c]=Qi(t,s);if(this.el=Ie.createElement(d,n),de.currentNode=this.el.content,s===2||s===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=de.nextNode())!==null&&r.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(Nn)){const u=c[a++],f=i.getAttribute(p).split(Q),y=/([.?@])?(.*)/.exec(u);r.push({type:1,index:o,name:y[2],strings:f,ctor:y[1]==="."?to:y[1]==="?"?so:y[1]==="@"?no:mt}),i.removeAttribute(p)}else p.startsWith(Q)&&(r.push({type:6,index:o}),i.removeAttribute(p));if(In.test(i.tagName)){const p=i.textContent.split(Q),u=p.length-1;if(u>0){i.textContent=at?at.emptyScript:"";for(let f=0;f<u;f++)i.append(p[f],Ne()),de.nextNode(),r.push({type:2,index:++o});i.append(p[u],Ne())}}}else if(i.nodeType===8)if(i.data===Ln)r.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(Q,p+1))!==-1;)r.push({type:7,index:o}),p+=Q.length-1}o++}}static createElement(t,s){const n=pe.createElement("template");return n.innerHTML=t,n}}function ve(e,t,s=e,n){if(t===$e)return t;let i=n!==void 0?s._$Co?.[n]:s._$Cl;const o=Le(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(false),o===void 0?i=void 0:(i=new o(e),i._$AT(e,s,n)),n!==void 0?(s._$Co??=[])[n]=i:s._$Cl=i),i!==void 0&&(t=ve(e,i._$AS(e,t.values),i,n)),t}class eo{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:n}=this._$AD,i=(t?.creationScope??pe).importNode(s,true);de.currentNode=i;let o=de.nextNode(),a=0,l=0,r=n[0];for(;r!==void 0;){if(a===r.index){let d;r.type===2?d=new He(o,o.nextSibling,this,t):r.type===1?d=new r.ctor(o,r.name,r.strings,this,t):r.type===6&&(d=new io(o,this,t)),this._$AV.push(d),r=n[++l]}a!==r?.index&&(o=de.nextNode(),a++)}return de.currentNode=pe,i}p(t){let s=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,s),s+=n.strings.length-2):n._$AI(t[s])),s++}}class He{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,n,i){this.type=2,this._$AH=g,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??true}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=ve(this,t,s),Le(t)?t===g||t==null||t===""?(this._$AH!==g&&this._$AR(),this._$AH=g):t!==this._$AH&&t!==$e&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Xi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==g&&Le(this._$AH)?this._$AA.nextSibling.data=t:this.T(pe.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Ie.createElement(Fn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(s);else{const o=new eo(i,this),a=o.u(this.options);o.p(s),this.T(a),this._$AH=o}}_$AC(t){let s=Ls.get(t.strings);return s===void 0&&Ls.set(t.strings,s=new Ie(t)),s}k(t){ds(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let n,i=0;for(const o of t)i===s.length?s.push(n=new He(this.O(Ne()),this.O(Ne()),this,this.options)):n=s[i],n._$AI(o),i++;i<s.length&&(this._$AR(n&&n._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const n=Ds(t).nextSibling;Ds(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class mt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,n,i,o){this.type=1,this._$AH=g,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=g}_$AI(t,s=this,n,i){const o=this.strings;let a=false;if(o===void 0)t=ve(this,t,s,0),a=!Le(t)||t!==this._$AH&&t!==$e,a&&(this._$AH=t);else{const l=t;let r,d;for(t=o[0],r=0;r<o.length-1;r++)d=ve(this,l[n+r],s,r),d===$e&&(d=this._$AH[r]),a||=!Le(d)||d!==this._$AH[r],d===g?t=g:t!==g&&(t+=(d??"")+o[r+1]),this._$AH[r]=d}a&&!i&&this.j(t)}j(t){t===g?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class to extends mt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===g?void 0:t}}class so extends mt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==g)}}class no extends mt{constructor(t,s,n,i,o){super(t,s,n,i,o),this.type=5}_$AI(t,s=this){if((t=ve(this,t,s,0)??g)===$e)return;const n=this._$AH,i=t===g&&n!==g||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==g&&(n===g||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class io{constructor(t,s,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ve(this,t)}}const oo=cs.litHtmlPolyfillSupport;oo?.(Ie,He),(cs.litHtmlVersions??=[]).push("3.3.3");const ao=(e,t,s)=>{const n=s?.renderBefore??t;let i=n._$litPart$;if(i===void 0){const o=s?.renderBefore??null;n._$litPart$=i=new He(t.insertBefore(Ne(),o),o,void 0,s??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const us=globalThis;class be extends _e{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ao(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return $e}}be._$litElement$=true,be.finalized=true,us.litElementHydrateSupport?.({LitElement:be});const ro=us.litElementPolyfillSupport;ro?.({LitElement:be});(us.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jn=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const lo={attribute:true,type:String,converter:ot,reflect:false,hasChanged:ls},co=(e=lo,t,s)=>{const{kind:n,metadata:i}=s;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),n==="setter"&&((e=Object.create(e)).wrapped=true),o.set(s.name,e),n==="accessor"){const{name:a}=s;return{set(l){const r=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,r,e,true,l)},init(l){return l!==void 0&&this.C(a,void 0,e,l),l}}}if(n==="setter"){const{name:a}=s;return function(l){const r=this[a];t.call(this,l),this.requestUpdate(a,r,e,true,l)}}throw Error("Unsupported decorator location: "+n)};function hs(e){return(t,s)=>typeof s=="object"?co(e,t,s):((n,i,o)=>{const a=i.hasOwnProperty(o);return i.constructor.createProperty(o,n),a?Object.getOwnPropertyDescriptor(i,o):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function z(e){return hs({...e,state:true,attribute:false})}const Wn="0.8.0-beta.6",ps="multizone-climate-scheduler-card",Hn="Multi-Zone Climate Scheduler Card",Un=`${ps}-editor`;function j(e){return(e??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t&&typeof t.entity=="string"&&t.entity!=="").map(t=>{const s=t.last_seen;if(!("last_seen"in t))return t;if(typeof s=="string"&&s.trim()&&s.length<=255){const o=s.trim();return o===s?t:{...t,last_seen:o}}const{last_seen:n,...i}=t;return i})}function Ut(e){const t={entity:e.entity};return e.name?.trim()&&(t.name=e.name),typeof e.last_seen=="string"&&e.last_seen.trim()&&(t.last_seen=e.last_seen),t.name||t.last_seen?t:e.entity}const fs=3,Bn=45;function he(e){const t=e?.last_seen,s=Number(e?.ageing_minutes),n=Number(e?.stale_hours);return{lastSeen:t==="off"||t==="ageing"||t==="always"?t:"always",ageingMs:Number.isFinite(s)&&s>0?s*6e4:Bn*6e4,staleMs:Number.isFinite(n)&&n>0?n*36e5:fs*36e5}}function Is(e){return e?.units==="C"?"C":"F"}function uo(e){return typeof e=="string"&&/c/i.test(e)}function xe(e){const t=e?.eco_preset;return t===false?null:typeof t=="string"&&t.trim()?t.trim():"eco"}function B(e){const t=e?.off_peak_entity;return typeof t!="string"||!t.trim()?null:{entity:t.trim()}}function gt(e){if(!e||!Array.isArray(e.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const t=e.zones??[];if(t.length>4)throw new Error("A maximum of 4 zones is supported.");if(e.seasons!==void 0&&!Array.isArray(e.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(e.seasons)&&e.seasons.some(o=>!o||typeof o!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');t.forEach((o,a)=>{if(!o||typeof o!="object")throw new Error(`Zone ${a+1} must be a { entity, name } item.`);if(o.room_sensors!==void 0&&!Array.isArray(o.room_sensors))throw new Error(`Zone ${a+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`)});const s=t.map(o=>({...o,name:typeof o.name=="string"&&o.name.trim()?o.name:o.entity?o.entity.split(".")[1].replace(/_/g," "):"Zone"})),n=e.features?.fan_timer,i=e.features?{...e.features,fan_timer:Array.isArray(n)?n:typeof n=="number"?[n]:void 0}:void 0;return{...e,zones:s,...i?{features:i}:{}}}const ms={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},runtime_expected:{domain:"sensor",suffix:"runtime_expected"},runtime_model:{domain:"input_text",suffix:"runtime_model"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},room_state:{domain:"input_text",suffix:"room_state"},room_hold:{domain:"input_text",suffix:"room_hold"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},gs={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},Bt=new Set([...Object.values(ms).map(e=>e.suffix),...Object.values(gs).map(e=>e.suffix)]);function R(e){return e.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function D(e,t,s){const n=ms[e];return`${n.domain}.${t}_${s}_${n.suffix}`}function Z(e,t,s){return`schedule.${e}_${t}_${s}`}const Kt="_holiday";function K(e,t,s){return`${Z(e,t,s)}${Kt}`}function ho(e,t){const s=e?.find(n=>n?.name===t);return s?String(s.key):R(t)}function O(e,t){const s=gs[e];return`${s.domain}.${t}_${s.suffix}`}function F(e,t){return`${e}_mzcs_${t}`}function po(e,t,s){return`automation.${q(e,t,s).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function q(e,t,s){const n=e.charAt(0).toUpperCase()+e.slice(1);return{engine:`${n}: schedule engine`,fan_timer:`${n}: ${s??"?"} fan timer finished`,season_recommender:`${n}: season recommender`,runtime_alert:`${n}: runtime anomaly alert`,runtime_learning:`${n}: runtime learning`,watchdog:`${n}: engine watchdog`,room_control:`${n}: ${s??"?"} room control`}[t]??`${n}: ${t}`}const fo=Object.entries(gs),mo=Object.entries(ms);function Pe(e,t,s,n){const i=e.indexOf(".");if(i<0)return null;const o=e.slice(0,i),a=e.slice(i+1);if(a!==t&&!a.startsWith(`${t}_`))return null;const l=a.slice(t.length+1);for(const[d,c]of fo)if(o===c.domain&&l===c.suffix)return{cls:d};const r=[...s].sort((d,c)=>c.length-d.length);for(const d of r){if(l!==d&&!l.startsWith(`${d}_`))continue;const c=l.slice(d.length+1);for(const[p,u]of mo)if(o===u.domain&&c===u.suffix)return{cls:p,zone:d};if(o==="schedule"&&n.includes(c))return{cls:"zone_schedule",zone:d,season:c};if(o==="schedule"&&c.endsWith(Kt)){const p=c.slice(0,-Kt.length);if(n.includes(p))return{cls:"zone_holiday_schedule",zone:d,season:p}}}return null}function go(e,t,s){if(!s)return false;const n=`schedule.${t}_`,i=`_${s}`;for(const o of e)if(o.startsWith(n)&&o.endsWith(i)&&o.length>n.length+i.length)return true;return false}const Fe={runningMin:15,idleMin:65},Ps=300,Fs=1;function ie(e){return e==="C"?{lo:4,hi:43,step:.5,gap:1.5,maxBias:3}:{lo:40,hi:110,step:1,gap:3,maxBias:5}}function _o(e,t,s){const n=ie(s);return e!==null&&e>=n.lo&&e<=n.hi&&t!==void 0&&t<=Fe.idleMin*6e4}const N=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Kn=["monday","tuesday","wednesday","thursday","friday"],yo=["saturday","sunday"];function bo(e){const t=[];e.length===0&&t.push("A day needs at least one block.");const s=new Set;for(const n of e)/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)||t.push(`Bad time "${n.time}".`),s.has(n.time)&&t.push(`Duplicate block time ${n.time}.`),s.add(n.time),n.mode==="cool"&&n.cool_temp==null&&t.push(`${n.name}: cool needs cool_temp.`),n.mode==="heat"&&n.heat_temp==null&&t.push(`${n.name}: heat needs heat_temp.`),n.mode==="heat_cool"&&(n.cool_temp==null||n.heat_temp==null)&&t.push(`${n.name}: heat_cool needs both cool_temp and heat_temp.`),n.cool_temp!=null&&n.heat_temp!=null&&n.heat_temp>=n.cool_temp&&t.push(`${n.name}: heat_temp must be below cool_temp.`);return t}function vt(e){return{block:e.name,mode:e.mode,...e.cool_temp!=null?{cool_temp:e.cool_temp}:{},...e.heat_temp!=null?{heat_temp:e.heat_temp}:{}}}function wo(e){const t=bo(e);if(t.length>0)throw new Error(t.join(" "));const s=[...e].sort((a,l)=>a.time.localeCompare(l.time)),n=s[0],i=s[s.length-1];if(s.length===1)return[{from:"00:00:00",to:"24:00:00",data:vt(n)}];const o=[];n.time!=="00:00"&&o.push({from:"00:00:00",to:`${n.time}:00`,data:vt(i)});for(let a=0;a<s.length;a++){const l=s[a],r=s[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:vt(l)})}return o}function qn(e,t){if(e==="all"&&t==="all")return N;if(e==="wdwe"&&t==="wd")return Kn;if(e==="wdwe"&&t==="we")return yo;if(e==="days"&&N.includes(t.toLowerCase()))return[t.toLowerCase()];throw new Error(`Unknown set "${t}" for granularity "${e}".`)}function $o(e,t){const s={};for(const[n,i]of Object.entries(t)){const o=wo(i);for(const a of qn(e,n))s[a]=o}for(const n of N)if(!s[n])throw new Error(`No block set covers ${n}.`);return s}function vo(e,t,s){if(e===t)return s;const n=i=>{const o=s[i];if(!o)throw new Error(`Missing set "${i}" for transition ${e}\u2192${t}.`);return o.map(a=>({...a}))};if(e==="all"&&t==="wdwe")return{wd:n("all"),we:n("all")};if(e==="all"&&t==="days")return Object.fromEntries(N.map(i=>[i,n("all")]));if(e==="wdwe"&&t==="days")return Object.fromEntries(N.map(i=>[i,Kn.includes(i)?n("wd"):n("we")]));if(e==="wdwe"&&t==="all")return{all:n("wd")};if(e==="days"&&t==="wdwe")return{wd:n("monday"),we:n("saturday")};if(e==="days"&&t==="all")return{all:n("monday")};throw new Error(`Unsupported transition ${e}\u2192${t}.`)}const Se="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function _s(e){return`{${e.map(t=>`${xo(t.name)}: '${t.key}'`).join(", ")}}`}function xo(e){return e.includes("'")?`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`:`'${e}'`}function je(e){if(Array.isArray(e))return`[${e.map(je).join(",")}]`;if(e!==null&&typeof e=="object"){const t=e;return`{${Object.keys(t).sort().map(s=>`${JSON.stringify(s)}:${je(t[s])}`).join(",")}}`}return JSON.stringify(e)}function ko(e){const t=je(e);let s=5381;for(let n=0;n<t.length;n++)s=(s<<5)+s+t.charCodeAt(n)>>>0;return s.toString(16).padStart(8,"0")}const Zn=/\[mzcs-sig:([0-9a-f]{8})\]/;function ee(e){const t=typeof e=="string"?e.match(Zn):null;return t?t[1]:null}function ke(e){const t=String(e.description??"").replace(Zn,"").trimEnd();return ko({...e,description:t})}function Ee(e){const t=ke(e);return{...e,description:`${String(e.description??"")} [mzcs-sig:${t}]`}}function So(e,t,s,n,i="eco",o=null,a=false,l="F"){const r=c=>ee(c.description),d={[F(e,"engine")]:r(Vn(e,t,s,i,o,a)),[F(e,"watchdog")]:r(ei(e)),[F(e,"runtime_learning")]:r(Qn(e,t,l)),[F(e,"runtime_alert")]:r(ti(e,t))};if(a)for(const c of t.filter(p=>p.rooms?.length))d[F(e,`room_${c.slug}`)]=r(Xn(e,c,s,i,o,l));for(const c of t)d[F(e,`fan_timer_${c.slug}`)]=r(Jn(e,c,n));return d}const Eo="season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",Gn=`{{ ${Eo} }}`,qt=e=>`'schedule.${e}_' ~ repeat.item.zone ~ '_' ~ season`;function Zt(e){return e===null?"":e.replace(/['"\\]/g,"").trim()}function Ao(e,t,s){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${t}', 'on') and ((states('${s}') | as_datetime) is none or (states('${s}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${qt(e)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${qt(e)} }}`}}}function Yn(e,t){const s={resolve:null,schedExpr:qt(e),step:{alias:"Compute the applied-block marker",variables:{mark:Gn}},coolExpr:"{{ blk_cool }}",heatExpr:"{{ blk_heat }}",singleExpr:"{{ blk_heat if blk_mode == 'heat' else (blk_cool if blk_cool is not none else blk_heat) }}",markerExpr:"mark"},n=Zt(t);if(!n)return s;const i=O("off_peak_paused_on",e);return{...s,resolve:Ao(e,n,i),schedExpr:"sched"}}function zo(e,t,s){const n=s.map(i=>` and ${i}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${e} != states(repeat.item.marker)${t}${n} }}`}function Vn(e,t,s,n="eco",i=null,o=false){const a=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=a===null?"":a==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${a}' preset is active.`,r=a===null?"Skip when zone disabled, already applied, or no block data":a==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",d=a===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${a}'`,c=Yn(e,i),p=t.flatMap(w=>s.map(k=>Z(e,w.slug,k.key))),u=c.resolve?t.flatMap(w=>s.map(k=>K(e,w.slug,k.key))):[],f=t.map(w=>D("zone_enabled",e,w.slug)),y=_s(s),x=c.resolve?' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule. Nothing is offset.':" On off-peak days (per the configured entity) applied setpoints shift toward comfort by the off-peak offset helper.",b=o?t.filter(w=>!w.rooms?.length):t,M=b.length<t.length?" Zones with room sensors are driven by their own room-control automation; this engine leaves them alone.":"",$=b.some(w=>w.guard),m=$?" A zone stands down while its guard entity is on.":"";return Ee({id:F(e,"engine"),alias:q(e,"engine"),description:`${Se} Applies the active season's schedule block to each ENABLED zone at block transitions. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${l} heat_cool blocks apply dual setpoints.${x}${M}${m}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...p,...u],alias:"Any zone schedule changed"},{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:O("season_select",e),alias:"Season changed"},{trigger:"state",entity_id:f,to:"on",alias:"Zone re-enabled"}],conditions:[],actions:[{alias:"Resolve the active season key",variables:{season:`{{ ${y}.get(states('${O("season_select",e)}'), states('${O("season_select",e)}') | lower) }}`}},{alias:"Apply per zone",repeat:{for_each:b.map(w=>({zone:w.slug,climate:w.climate,marker:D("applied_block_marker",e,w.slug),enabled:D("zone_enabled",e,w.slug),...c.resolve?{holiday_source:D("holiday_source",e,w.slug)}:{},...w.guard?{guard:w.guard}:{}})),sequence:[...c.resolve?[c.resolve]:[],{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${c.schedExpr}, 'block') }}`,blk_mode:`{{ state_attr(${c.schedExpr}, 'mode') }}`,blk_cool:`{{ state_attr(${c.schedExpr}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${c.schedExpr}, 'heat_temp') }}`}},...c.step?[c.step]:[],{alias:r,condition:"template",value_template:zo(c.markerExpr,d,[...$?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[]])},{alias:"Apply the block (dual range, off, or single target)",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ blk_mode == 'heat_cool' }}"}],sequence:[{alias:"Apply heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:c.coolExpr,target_temp_low:c.heatExpr,hvac_mode:"heat_cool"}}]},{conditions:[{condition:"template",value_template:"{{ blk_mode == 'off' }}"}],sequence:[{alias:"Turn the zone off",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"off"}}]},{conditions:[{condition:"template",value_template:"{{ blk_cool is not none or blk_heat is not none }}"}],sequence:[{alias:"Set the mode first when the thermostat is not already in it",if:[{condition:"template",value_template:"{{ blk_mode is not none and not is_state(repeat.item.climate, blk_mode) }}"}],then:[{alias:"Switch the mode",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"{{ blk_mode }}"}},{alias:"Wait for the thermostat to report the new mode",wait_template:"{{ is_state(repeat.item.climate, blk_mode) }}",timeout:"00:00:15",continue_on_timeout:true}]},{alias:"Apply single target (temperature only)",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:c.singleExpr}}]}],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:`{{ ${c.markerExpr} }}`}}]}}]})}function Jn(e,t,s){return Ee({id:F(e,`fan_timer_${t.slug}`),alias:q(e,"fan_timer",t.name),description:`${Se} Turns the ${t.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:D("fan_timer",e,t.slug)},alias:`${t.name} fan timer finished`}],conditions:s?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:s,state:"off"}]:[],actions:[{alias:`Turn the ${t.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${Zt(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${Zt(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function To(e="F"){const t=ie(e),s=t.step/2,n=a=>`((${a}) / ${t.step} + 0.5) | round(0, 'floor') * ${t.step}`,i=a=>`(((${a}) * 10 + 0.5) | round(0, 'floor')) / 10`;return["{% set s = inp.st %}","{% set running = inp.action in ['heating', 'cooling'] %}","{% set run = (s.get('run') or inp.now) if running else 0 %}","{% set same = s.get('s') == inp.sel %}","{% set seen = inp.seen or (s.get('seen', 0) if same else 0) %}","{% set fb = s.get('fb', 0) if same and s.get('p') == inp.period else 0 %}","{% set ctrl = false %}","{% set x = '' %}","{% if inp.sel >= 0 %}","{% set ref = [seen, run] | max %}",`{% if not seen or inp.now - seen > ${Fe.idleMin*60} or (running and inp.now - ref > ${Fe.runningMin*60}) %}`,"{% set x = 'silent' %}{% set fb = fb or inp.now %}","{% elif fb and seen <= fb %}{% set x = 'silent' %}","{% else %}{% set fb = 0 %}",`{% if inp.r is none %}{% set x = 'blip' %}{% elif inp.r < ${t.lo} or inp.r > ${t.hi} %}{% set x = 'range' %}{% else %}{% set ctrl = true %}{% endif %}`,"{% endif %}{% endif %}","{% set base = dict(s, p=inp.period, s=inp.sel, run=run, seen=(seen if inp.sel >= 0 else 0), fb=fb) %}","{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now else {} %}","{% set heat = hold.get('h') if hold.get('h') is not none else inp.blk_h %}","{% set cool = hold.get('c') if hold.get('c') is not none else inp.blk_c %}","{% set m = inp.live_mode %}","{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}","{% set live = [inp.lo, inp.hi] if m == 'heat_cool' else [inp.sp] %}",`{% set stop = 'off' if not t else ('nodata' if none in t or none in live or (ctrl and inp.t is none) else ('gap' if m == 'heat_cool' and cool - heat < ${t.gap} else '')) %}`,"{% set left = not s.get('ok') and s.get('k') and not s.get('k').startswith(m ~ '|') %}","{% set tk = namespace(n=[], s=[]) %}",`{% for v in t if v is not none %}{% set w = ${i("v")} %}{% set tk.n = tk.n + [w] %}{% set tk.s = tk.s + ['%g' % w] %}{% endfor %}`,"{% if stop %}{% set sb = dict(base, c=[], l=[]) if left else base %}{{ dict(write=false, cmd=[], hand=none, st=dict(sb, k=(s.get('k', '') if stop == 'nodata' and not s.get('ok') and not left else ''), x=stop)) }}","{% elif x == 'blip' and not inp.new and (s.get('k') or '').startswith(m ~ '|' ~ (tk.s | join('|')) ~ '|') %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}","{% else %}{% set t = tk.n %}","{% set key = m ~ '|' ~ (tk.s | join('|')) ~ '|' ~ (inp.sel if ctrl else -1) %}","{% set changed = inp.new or s.get('k') != key %}","{% set prev = s.get('c', []) %}","{% set acked = namespace(v=prev | length == live | length) %}",`{% if acked.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= ${s} %}{% set acked.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set unacked = not s.get('ok') and prev | length > 0 and not acked.v and (not s.get('k') or s.get('k').startswith(m ~ '|')) %}","{% set last = s.get('l', []) %}{% set late = namespace(v=last | length == live | length) %}",`{% if late.v %}{% for v in live %}{% if (v - last[loop.index0]) | abs >= ${s} %}{% set late.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set foreign = prev | length == live | length and not acked.v and not late.v %}","{% if foreign and ((s.get('k') and last) if unacked else (s.get('ok') and not changed)) %}",`{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}`,"{{ dict(write=false, cmd=[], hand=dict(h=(none if m == 'cool' else live[0]), c=(none if m == 'heat' else live[-1])), st=dict(base, k=key, c=seenat.v, ok=1, x='hand', l=[])) }}",`{% elif unacked and inp.now - s.get('at', 0) < ${Ps} %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}`,`{% elif unacked and s.get('n', 0) < ${Fs} and s.get('k') and prev | min >= inp.dmin and prev | max <= inp.dmax %}{{ dict(write=true, cmd=prev, hand=none, st=dict(base, at=inp.now, n=s.get('n', 0) + 1, x=x)) }}`,"{% else %}",`{% set cap = [inp.max_bias, ${t.maxBias}] | min %}`,"{% set low = [inp.dmin - (t | min), -cap] | max %}","{% set high = [inp.dmax - (t | max), cap] | min %}","{% if low > high %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, k='', x='limit')) }}","{% else %}","{% set raw = inp.t - inp.r if ctrl else 0 %}","{% set want = [-cap, [cap, raw] | min] | max %}","{% set b = 0 %}",`{% if ctrl and changed %}{% set b = ${n("want")} %}`,"{% elif ctrl %}{% set b = s.get('b', 0) %}",`{% if (want - b) | abs >= ${.75*t.step} and inp.now - s.get('at', 0) >= ${Ps} %}{% set b = b + (${t.step} if want > b else -${t.step}) %}{% endif %}{% endif %}`,`{% set b = ${i("[high, [low, b] | max] | min")} %}`,"{% set cmd = namespace(v=[], differs=false) %}",`{% for v in t %}{% set c = ${n("v + b")} %}`,`{% if c - v > cap + 0.000001 %}{% set c = c - ${t.step} %}{% elif v - c > cap + 0.000001 %}{% set c = c + ${t.step} %}{% endif %}`,`{% set c = ${i("[inp.dmax, [inp.dmin, c] | max] | min")} %}{% set cmd.v = cmd.v + [c] %}`,`{% if (live[loop.index0] - c) | abs >= ${s} %}{% set cmd.differs = true %}{% endif %}{% endfor %}`,`{% set given = namespace(v=unacked and s.get('n', 0) >= ${Fs} and cmd.v | length == prev | length) %}`,`{% if given.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${s} %}{% set given.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set n = s.get('n', 0) %}","{% set at = s.get('at', 0) %}","{% set ok = 0 %}","{% set write = false %}","{% if ctrl and raw | abs > cap %}{% set x = 'capped' %}{% endif %}","{% if given.v %}{% set x = 'error' %}","{% elif not cmd.differs %}{% set ok = 1 %}{% set n = 0 %}","{% else %}{% set write = true %}{% set at = inp.now %}{% set n = 0 %}{% endif %}","{% set l = last if s.get('ok') or x == 'error' else [] %}",`{% if write %}{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}{% set l = seenat.v %}{% elif unacked and x != 'error' %}{% set l = prev %}{% endif %}`,"{{ dict(write=write, cmd=cmd.v, hand=none, st=dict(base, k=key, b=b, c=cmd.v, ok=ok, at=at, n=n, x=x, l=l)) }}","{% endif %}{% endif %}{% endif %}"].join("")}const js=e=>`{{ states(${e}) | from_json(default={}) if states(${e})[:1] == '{' else {} }}`;function Xn(e,t,s,n="eco",i=null,o="F"){const a=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=ie(o),r=t.rooms??[],d=Yn(e,i),c=d.schedExpr,p=$=>D($,e,t.slug),u=O("season_select",e),f={zone:t.slug,climate:t.climate,marker:p("applied_block_marker"),enabled:p("zone_enabled"),state:p("room_state"),hold:p("room_hold"),select:p("target_room_select"),periods:p("sensor_schedule"),rooms:r.map($=>$.entity),names:r.map($=>$.label),seens:Object.fromEntries(r.filter($=>$.seen).map($=>[$.entity,$.seen])),...d.resolve?{holiday_source:p("holiday_source")}:{},...t.guard?{guard:t.guard}:{}},y=($,m)=>({alias:$,if:[{condition:"template",value_template:`{{ ${m} | to_json != states(repeat.item.state) }}`}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.state }}"},data:{value:`{{ ${m} | to_json }}`}}]}),x="repeat.item.climate",b=$=>`state_attr(${x}, '${$}')`,M="{% set e = repeat.item.rooms[idx] if idx >= 0 else none %}";return Ee({id:F(e,`room_${t.slug}`),alias:q(e,"room_control",t.name),description:`${Se} The only writer for ${t.name}: applies the scheduled temperatures (never the mode) and steers the thermostat so the selected room reaches the scheduled target (command = target + thermostat reading - room reading, capped). Falls back to the thermostat when the room sensor goes silent (${Fe.runningMin} min into a heating or cooling run, ${Fe.idleMin} min idle) and returns when it reports again. A change made at the thermostat holds until the next block.`,mode:"queued",max:10,max_exceeded:"silent",triggers:[{trigger:"state",entity_id:[t.climate,...r.map($=>$.entity),...new Set(Object.values(f.seens).filter($=>!f.rooms.includes($))),f.select,f.hold,f.periods,f.enabled,...t.guard?[t.guard]:[],u,...s.map($=>Z(e,t.slug,$.key)),...d.resolve?s.map($=>K(e,t.slug,$.key)):[]],alias:"A room, the thermostat, a schedule or a choice changed"},{trigger:"time_pattern",minutes:"/1",alias:"Silence and pacing tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"Resolve the active season key",variables:{season:`{{ ${_s(s)}.get(states('${u}'), states('${u}') | lower) }}`}},{alias:"This zone",repeat:{for_each:[f],sequence:[...d.resolve?[d.resolve]:[],{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${c}, 'block') }}`,blk_mode:`{{ state_attr(${c}, 'mode') }}`,blk_cool:`{{ state_attr(${c}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${c}, 'heat_temp') }}`,blk_next:`{{ (as_timestamp(state_attr(${c}, 'next_event')) | int) if state_attr(${c}, 'next_event') is not none else 0 }}`}},{alias:"Switching off forgets the command",if:[{condition:"template",value_template:"{{ trigger is defined and trigger.entity_id is defined and trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off' }}"}],then:[{variables:{was:js("repeat.item.state")}},y("Forget the command","dict(was, k='', c=[], l=[], n=0)")]},{alias:"Read the stored state and whether to stand down",variables:{mark:Gn,st:js("repeat.item.state"),stand_down:"{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ("+(t.guard?"'guard' if is_state(repeat.item.guard, 'on') else (":"")+`'offline' if states(${x}) in ['unavailable', 'unknown'] else (`+(a===null?"":`'eco' if ${b("preset_mode")} == '${a}' else (`)+"'noblock' if blk is none else ''"+")".repeat(2+(t.guard?1:0)+(a===null?0:1))+" }}"}},{alias:"Stand down or control",if:[{condition:"template",value_template:"{{ stand_down != '' }}"}],then:[y("Remember why nothing is being written","dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else dict(st, k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else ''), x=stand_down)")],else:[{alias:"Has the block changed",variables:{new_block:"{{ mark != states(repeat.item.marker) }}"}},{alias:"A new block ends the hold",if:[{condition:"template",value_template:"{{ new_block }}"}],then:[{alias:"A hold ends with its block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:""}},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]},{alias:"Read the sensor period",variables:{dp_entity:"{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",dp_idx:"{{ repeat.item.rooms.index(dp_entity) if dp_entity in repeat.item.rooms else -1 }}",period:"{{ ((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ dp_idx) if state_attr(repeat.item.periods, 'next_event') is not none else 'none' }}"}},{alias:"A new sensor period picks its room (no periods: a new block returns to the thermostat)",if:[{condition:"template",value_template:"{{ (period != 'none' and period != st.get('p')) or (period == 'none' and new_block) }}"}],then:[{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ repeat.item.names[dp_idx] if dp_idx >= 0 else 'Thermostat' }}"}}]},{alias:"Find the selected room",variables:{idx:"{{ repeat.item.names.index(states(repeat.item.select)) if states(repeat.item.select) in repeat.item.names else -1 }}"}},{alias:"Read the room",variables:{r:`${M}{{ (states(e) | float) if e and is_number(states(e)) else none }}`,seen:`${M}{% set c = repeat.item.seens.get(e) if e else none %}{% set d = (states(c) | as_datetime) if c else (states[e].last_reported if e and is_number(states(e)) else none) %}{{ (as_timestamp(d) | int) if d else 0 }}`}},{alias:"Gather the inputs",variables:{inp:`{{ dict(now=as_timestamp(now()) | int, live_mode=states(${x}), sp=${b("temperature")}, lo=${b("target_temp_low")}, hi=${b("target_temp_high")}, t=${b("current_temperature")}, action=${b("hvac_action")}, dmin=${b("min_temp")} | float(${l.lo}), dmax=${b("max_temp")} | float(${l.hi}), blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, hold=(states(repeat.item.hold) | from_json(default={})) if states(repeat.item.hold)[:1] == '{' else {}, sel=idx, r=r, seen=seen, period=period, max_bias=states('${O("steer_max_offset",e)}') | float(${l.maxBias}), st=st) }}`}},{alias:"Decide",variables:{out:To(o)}},{alias:"A change made at the thermostat holds until the next block",if:[{condition:"template",value_template:"{{ out.hand is not none }}"}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:"{{ dict(out.hand, until=blk_next) | to_json }}"}},{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"Thermostat"}}]},y("Store the state before writing","out.st"),{alias:"Write and confirm",if:[{condition:"template",value_template:"{{ out.write }}"},{condition:"template",value_template:"{{ is_state(repeat.item.enabled, 'on')"+(t.guard?" and not is_state(repeat.item.guard, 'on')":"")+(a===null?"":` and ${b("preset_mode")} != '${a}'`)+" and is_state(repeat.item.climate, inp.live_mode) }}"}],then:[{alias:"Write the command (temperature only)",choose:[{conditions:[{condition:"template",value_template:"{{ out.cmd | length == 2 }}"}],sequence:[{alias:"Write the range",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_low:"{{ out.cmd[0] }}",target_temp_high:"{{ out.cmd[1] }}"}}]}],default:[{alias:"Write the single target",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ out.cmd[0] }}"}}]},{alias:"Wait for the thermostat to report it",wait_template:`{{ (${b("temperature")} == out.cmd[0]) if out.cmd | length == 1 else (${b("target_temp_low")} == out.cmd[0] and ${b("target_temp_high")} == out.cmd[1]) }}`,timeout:"00:00:30",continue_on_timeout:true},y("Mark it confirmed","dict(out.st, ok=1, l=[]) if wait.completed else out.st")]}]}]}}]})}const Re="{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";function Qn(e,t,s="F"){const n=s==="C"?"((t_raw | float) - 24) / 5":"((t_raw | float) - 75) / 10",i=Re+`{% set season = states('${O("season_select",e)}') %}{% set reset = m.get('s', '') != '' and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ${n} %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}`;return Ee({id:F(e,"runtime_learning"),alias:q(e,"runtime_learning"),description:`${Se} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Read today's outdoor mean and the tuning helpers",variables:{t_raw:`{{ states('sensor.${e}_outdoor_daily_mean') }}`,lam:`{{ 1 - 2 / ((states('${O("runtime_learn_days",e)}') | float(30)) + 1) }}`,margin:`{{ states('${O("runtime_alert_margin",e)}') | float(20) }}`,today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Skip the night when the outdoor mean is unavailable",condition:"template",value_template:"{{ is_number(t_raw) }}"},{alias:"Score and update each zone",repeat:{for_each:t.map(o=>({name:o.name,model:D("runtime_model",e,o.slug),runtime:D("runtime_today",e,o.slug)})),sequence:[{alias:"Skip a day already learned, or a runtime that is unknown",condition:"template",value_template:Re+"{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}"},{alias:"Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",continue_on_error:true,action:"input_text.set_value",target:{entity_id:"{{ repeat.item.model }}"},data:{value:i}}]}}]})}function ei(e){const t="automation."+q(e,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return Ee({id:F(e,"watchdog"),alias:q(e,"watchdog"),description:`${Se} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:t,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function ti(e,t){const s=Re+"{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";return Ee({id:F(e,"runtime_alert"),alias:q(e,"runtime_alert"),description:`${Se} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:59:00",alias:"After the nightly close"}],conditions:[],actions:[{alias:"Today's date",variables:{today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Check each zone",repeat:{for_each:t.map(n=>({name:n.name,slug:n.slug,model:D("runtime_model",e,n.slug)})),sequence:[{alias:"Read the zone's verdict",variables:{verdict:Re+"{{ m.get('a', '') }}",learned:Re+"{{ m.get('d', '') }}"}},{alias:"Only tonight, and only when the close raised something",condition:"template",value_template:"{{ learned == today and verdict != '' }}"},{alias:"Notify",action:"persistent_notification.create",data:{notification_id:`${e}_runtime_{{ repeat.item.slug }}`,title:"{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",message:s+"{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}"}}]}}]})}const ys=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],ue="Weekday rows",Y="Custom";function si(e){return typeof e=="string"&&ys.includes(e)}function ni(e){return si(e)&&e!==Y}function ye(e){return si(e)&&e!==ue}const Ws=e=>{if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null},Hs=e=>e&&typeof e.block=="string"&&e.block!==""?e.block:null;function Do(e){const t=e.offPeakActive&&ye(e.source)&&Hs(e.holiday)!==null,s=(t?e.holiday:e.season)??{},n=Hs(s);if(n===null)return{holidayRows:t,block:null,setpoint:null};const i=typeof s.mode=="string"?s.mode:"cool";if(i==="off"||i==="heat_cool")return{holidayRows:t,block:n,setpoint:null};const o=Ws(s.cool_temp),a=Ws(s.heat_temp);return{holidayRows:t,block:n,setpoint:i==="heat"?a:o??a}}const ii={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function Mo(e,t){return e===Y?null:e==="Weekend rows"?"saturday":ii[String(e??"")]??t}function Oo(e,t){if(!ni(t))return null;const s=o=>(o??[]).map(a=>({...a,data:{...a.data}}));if(t===ue){const o={};for(const a of N)o[a]=s(e[a]);return o}const n=t==="Weekend rows"?"saturday":ii[t],i={};for(const o of N)i[o]=s(e[n]);return i}function Ro(e,t){const s=n=>JSON.stringify(N.map(i=>[...n[i]??[]].map(o=>({from:o.from,to:o.to,data:Co(o.data??{})})).sort((o,a)=>o.from.localeCompare(a.from))));return s(e)===s(t)}function Co(e){return Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]]))}const Gt="mzcs",xt="r1";function rt(e){const t=new Set(["thermostat"]),s=new Set,n=[];for(const i of j(e)){if(s.has(i.entity))continue;s.add(i.entity);let o=i.name??i.entity;t.has(o.trim().toLowerCase())&&(o=i.entity),t.add(o.trim().toLowerCase()),n.push({label:o,entity:i.entity,...i.last_seen?{seen:i.last_seen}:{}})}return n}function No(e){const t=e==="C";return[{cls:"season_confirm_days",min:1,max:14,step:1,initial:3},{cls:"season_dwell_days",min:1,max:60,step:1,initial:14},t?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},t?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:20,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30}]}function Lo(e){const t=ie(e).maxBias;return[{cls:"steer_max_offset",min:1,max:e==="C"?6:10,step:1,initial:t}]}const Io=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function Us(e){return $o(e.granularity,e.sets)}function Po(e){e.forEach((t,s)=>{if(typeof t?.name=="string")return;const n=t?.key!=null?` (key: ${String(t.key)})`:"";throw new Error(`Season ${s+1}${n} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function Fo(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{const o=String(n?.key),a=s.get(o)??[];a.push({s:n,i}),s.set(o,a)});for(const[n,i]of s){if(i.length<2)continue;if(i.every(({s:a})=>a?.key==null||String(a.key).trim()==="")){const[a]=i,l=typeof a.s?.name=="string"&&a.s.name.trim(),r=l?`"${a.s.name}"`:`at position ${a.i+1}`,d=(l?a.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${a.i+1}`;throw new Error(`${i.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${d}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${i.length} seasons share the key "${n}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function jo(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{if(typeof n?.name!="string")return;const o=s.get(n.name);if(o!==void 0)throw new Error(`Seasons ${o+1} and ${i+1} share the display name "${n.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);s.set(n.name,i)})}function Wo(e,t){const s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const n of e){if(n.id.startsWith("automation:")||s.test(n.id))continue;const i=t.seasons.find(a=>a?.key!=null&&!/^[a-z0-9_]+$/.test(String(a.key))),o=/^[a-z0-9_]+$/.test(t.prefix)?i?`The season key "${String(i.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${t.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${n.id}" is not an entity id Home Assistant can create. ${o}`)}}function Te(e){Po(e.seasons),Fo(e.seasons,e.zones.length),jo(e.seasons,e.zones.length);const t=[],s=e.prefix,n=s.charAt(0).toUpperCase()+s.slice(1),i=B(e.features)!==null;for(const u of e.zones){e.features.fan_timer&&t.push({id:D("fan_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} fan`,restore:true}}),t.push({id:D("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:e.features.run_trend_minutes??lt}:{}}}),u.power&&(t.push({id:D("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),t.push({id:D("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} room trend`},meta:{model:"statistics_change",minutes:e.features.run_trend_minutes??lt}})),t.push({id:D("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} runtime today`},meta:{model:"history_stats"}}),t.push({id:D("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),t.push({id:D("runtime_model",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} runtime model`,max:255}}),t.push({id:D("runtime_expected",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} expected runtime`},meta:{model:"runtime_expected"}}),t.push({id:D("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} applied block`,max:255}}),t.push({id:D("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} enabled`}}),e.features.steering&&(t.push({id:D("target_room_select",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(f=>f.label)]}}),t.push({id:D("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${n} ${u.name} sensor schedule`}}),u.rooms?.length&&(t.push({id:D("room_state",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room state`,max:255}}),t.push({id:D("room_hold",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room hold`,max:255}})));for(const f of e.seasons){const y=e.schedules[u.slug]?.[f.key];if(!y)throw new Error(`Missing schedule for ${u.slug}/${f.key}.`);t.push({id:Z(s,u.slug,f.key),kind:"schedule",spec:{name:`${n} ${u.name} ${f.name}`},meta:{week:Us(y)}}),i&&t.push({id:K(s,u.slug,f.key),kind:"schedule",spec:{name:`${n} ${u.name} ${f.name} holiday`},meta:{week:Us(y)}})}i&&t.push({id:D("holiday_source",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} holiday source`,options:[...ys]}})}t.push({id:O("season_select",s),kind:"helper",spec:{name:`${n} season`,options:e.seasons.map(u=>u.name)}}),t.push({id:O("season_mode",s),kind:"helper",spec:{name:`${n} season mode`,options:["Manual","Semi-auto","Full-auto"]}});for(const u of No(e.units??"F"))t.push({id:O(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(e.features.steering)for(const u of Lo(e.units??"F"))t.push({id:O(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(e.zones.some(u=>u.power))for(const u of Io)t.push({id:O(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const o=B(e.features);o&&t.push({id:O("off_peak_paused_on",s),kind:"helper",spec:{name:`${n} off peak paused on`,max:255}}),t.push({id:O("next_block_sensor",s),kind:"template_sensor",spec:{name:`${n} next block`}});const a=e.weather_entity?{}:{conditional:true};t.push({id:O("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${n} outdoor temp`},meta:{source:"weather"},...a}),t.push({id:O("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${n} outdoor daily mean`},meta:{model:"statistics_mean"},...a}),t.push({id:O("theme",s),kind:"helper",spec:{name:`${n} theme`,max:255}});const l=e.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),r=So(s,l,e.seasons,e.features.fan_guard,xe(e.features),o?.entity??null,e.features.steering,e.units??"F"),d=(u,f)=>{const y=F(s,u);return{id:`automation:${y}`,kind:"automation",spec:{alias:q(s,u,f),sig:r[y]??xt}}};if(t.push(d("engine")),t.push(d("watchdog")),t.push(d("runtime_learning")),e.features.anomaly_alerts&&t.push(d("runtime_alert")),e.features.fan_timer)for(const u of e.zones){const f=F(s,`fan_timer_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:q(s,"fan_timer",u.name),sig:r[f]??xt}})}if(e.features.steering)for(const u of e.zones.filter(f=>f.rooms?.length)){const f=F(s,`room_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:q(s,"room_control",u.name),sig:r[f]??xt}})}const c=new Set,p=e.seasons.find(u=>Bt.has(String(u?.key)));for(const u of t){if(c.has(u.id)){if(p&&u.id.endsWith(`_${String(p.key)}`)){const f=String(p.key),y=typeof p.name=="string"&&p.name?p.name:f;throw new Error(`Season "${y}" uses the key "${f}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${f}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}c.add(u.id)}return Wo(t,e),t}function Ho(e,t){return je(e)===je(t)}function me(e,t){const s={create:[],adopt:[],update:[],delete:[],noop:[]},n=new Map(t.map(o=>[o.id,o])),i=new Set(e.map(o=>o.id));for(const o of e){const a=n.get(o.id);if(a)a.managed?Ho(a.spec,o.spec)?s.noop.push({op:"noop",id:o.id,kind:o.kind}):s.update.push({op:"update",id:o.id,kind:o.kind,spec:o.spec,from:a.spec}):s.adopt.push({op:"adopt",id:o.id,kind:o.kind,spec:o.spec});else{if(o.conditional)continue;s.create.push({op:"create",id:o.id,kind:o.kind,spec:o.spec,...o.meta?{meta:o.meta}:{}})}}for(const o of n.values())o.managed&&!i.has(o.id)&&(o.foreignEntry?s.noop.push({op:"noop",id:o.id,kind:o.kind,kept:"foreign integration"}):s.delete.push({op:"delete",id:o.id,kind:o.kind}));return s}function Uo(e){return[...e.create,...e.adopt,...e.update,...e.delete]}function Be(e){return JSON.stringify([e.create.map(t=>t.id).sort(),e.adopt.map(t=>t.id).sort(),e.update.map(t=>t.id).sort(),e.delete.map(t=>t.id).sort()])}const Bo=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function te(){return Bo.map(e=>({...e}))}function Ko(e,t,s){const n=e.features?.steering===true;return{prefix:e.prefix??"climate",units:e.units==="C"?"C":"F",zones:e.zones.map(i=>{const o=typeof i.power_entity=="string"&&i.power_entity.trim()?i.power_entity.trim():void 0,a=o?bs(i.running):null;return{slug:s(i.name),name:i.name,climate:i.entity,...n?{rooms:rt(i.room_sensors)}:{},...o?{power:o}:{},...a?{running:a}:{},...typeof i.guard_entity=="string"&&i.guard_entity.replace(/['"\\]/g,"").trim()?{guard:i.guard_entity.replace(/['"\\]/g,"").trim()}:{}}}),seasons:e.seasons??te(),schedules:t,features:{fan_timer:(e.features?.fan_timer?.length??3)>0,anomaly_alerts:e.features?.anomaly_alerts??true,steering:n,fan_guard:e.features?.fan_guard,eco_preset:e.features?.eco_preset,off_peak_entity:e.features?.off_peak_entity,...We(e.features?.run_trend_minutes)!==null?{run_trend_minutes:We(e.features?.run_trend_minutes)}:{}},weather_entity:e.weather_entity}}function bs(e){if(!e||typeof e!="object")return null;const t=e,s={};for(const n of["power_w","delta_deg","trend_rate"]){const i=t[n];if(i==null||i==="")continue;const o=Number(i);Number.isFinite(o)&&o>=0&&(s[n]=o)}return Object.keys(s).length?s:null}function We(e){const t=Number(e);return e==null||e===""||!Number.isFinite(t)?null:Math.round(Math.min(240,Math.max(1,t)))}const lt=15,Yt="climate",qo=["cool","heat","heat_cool","off"],Zo=["manual","semi","full"];function Bs(e,t){return typeof e=="string"&&t.includes(e)?e:"<invalid>"}function Go(e){if(!e)return"unknown";const t=o=>o.test(e),s=t(/\bEdg\//)?"Edge":t(/\bOPR\//)?"Opera":t(/\bFirefox\//)?"Firefox":t(/\bChrome\//)?"Chrome":t(/\bSafari\//)?"Safari":"other browser",n=t(/Android/)?"Android":t(/iPhone|iPad|iPod/)?"iOS":t(/Windows/)?"Windows":t(/Macintosh|Mac OS/)?"macOS":t(/Linux/)?"Linux":"unknown platform",i=t(/HomeAssistant/)?" (HA companion app)":"";return s+" on "+n+i}function Yo(e){const t={};for(const s of e)t[s]=(t[s]??0)+1;return t}function Vo(e,t){return t?e:e===Yt?Yt:"<custom>"}function Jo(e,t){return e?e==="unknown"||e==="unavailable"||e==="none"||t?e:"set":"not read"}function Xo(e,t){if(e.eco_preset===false)return"disabled";const s=xe(e)??"eco";return t?s:s==="eco"?"eco (default)":"<custom>"}function Qo(e){const t=e.identifiers===true;let s=e.config,n;try{s=gt(e.config)}catch(c){n=c instanceof Error?c.message:String(c)}const i=typeof s.prefix=="string"&&s.prefix.trim()||Yt,o=Array.isArray(s.seasons)?s.seasons:s.seasons==null?te():[],a=s.features??{},l=(s.zones??[]).map((c,p)=>{const u=j(c.room_sensors);return{name:t?c.name:`Zone ${p+1}`,climate:t?c.entity:`climate.<zone_${p+1}>`,room_sensors:t?u.map(f=>({entity:f.entity,...f.name?{name:f.name}:{},...f.last_seen?{last_seen:f.last_seen}:{}})):u.map((f,y)=>({entity:`sensor.<zone_${p+1}_room_${y+1}>`,...f.last_seen?{last_seen:`sensor.<zone_${p+1}_room_${y+1}_last_seen>`}:{}})),room_sensor_count:u.length,room_sensors_labelled:u.filter(f=>!!f.name?.trim()).length,room_sensors_with_last_seen:u.filter(f=>!!f.last_seen).length}}),r=(e.zoneEnabled??[]).map((c,p)=>({zone:t?c.zone:`Zone ${(c.index??p)+1}`,scheduling:c.state})),d={card_version:e.cardVersion,ha_version:e.haVersion??"unknown",identifiers_included:t,user_agent:Go(e.userAgent),...n?{config_rejected:n}:{},config:{prefix:Vo(i,t),zone_count:l.length,zones:l,seasons_defaulted:s.seasons==null,seasons:o.filter(c=>c!=null).map((c,p)=>{const u=typeof c.name=="string"?c.name:"";return{name:t?u:`Season ${p+1}`,key_matches_name_slug:c.key===u.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:Bs(c.default_mode,qo)}}),active_season:Jo(e.activeSeason,t),weather_entity:t?s.weather_entity??null:s.weather_entity?"set":null,season_switch:s.season_switch===void 0?"manual":Bs(s.season_switch,Zo),features:{fan_timer:Array.isArray(a.fan_timer)?a.fan_timer.filter(c=>typeof c=="number"&&Number.isFinite(c)):null,anomaly_alerts:a.anomaly_alerts!==false,fan_guard:t?a.fan_guard??null:a.fan_guard?"set":null,eco_preset:Xo(a,t)},display:{configured:s.display!=null,...he(s.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:e.plan?{kind:e.planKind??"setup",create:e.plan.create,adopt:e.plan.adopt,update:e.plan.update,delete:e.plan.delete,unchanged:e.plan.noop,settled:e.plan.create+e.plan.adopt+e.plan.update+e.plan.delete===0,...s.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, runtime learning off"}}:"not run",managed_objects:e.objectStatuses?{total:e.objectStatuses.length,by_status:Yo(e.objectStatuses)}:"not loaded"};return JSON.stringify(d,null,2)}function kt(e){if(!Number.isFinite(e)||e<0)return"";const t=Math.floor(e/1e3);if(t<60)return"now";const s=Math.floor(t/60);if(s<60)return`${s}m`;const n=Math.floor(s/60);return n<24?`${n}h`:`${Math.floor(n/24)}d`}function ea(e,t,s){return t===void 0||e==="off"?false:e==="always"?true:t>=s}function ta(e,t){return e!==void 0&&e>=t}function sa(e){return/_temperature$/.test(e)?e.replace(/_temperature$/,"_last_seen"):null}function oi(e,t){const s=sa(t);if(!s)return null;const n=e.states[s];return!n||n.attributes.device_class!=="timestamp"||n.state==="unavailable"||n.state==="unknown"||!n.state?null:s}function ai(e,t,s=new Set){const n=[];return e.forEach((i,o)=>{for(const a of j(i.room_sensors)){if(a.last_seen||s.has(a.entity))continue;const l=oi(t,a.entity);l&&n.push({zoneIndex:o,sensorEntity:a.entity,lastSeen:l})}}),n}function na(e,t,s,n=new Set){const i=new Set(t.map(a=>`${a.sensorEntity}|${a.lastSeen}`)),o=ai(e,s,n).filter(a=>i.has(`${a.sensorEntity}|${a.lastSeen}`));return o.length===0?e:e.map((a,l)=>{const r=o.filter(c=>c.zoneIndex===l);if(r.length===0)return a;let d=a.room_sensors;for(const c of r)d=ri(d,c.sensorEntity,c.lastSeen);return{...a,room_sensors:d}})}function ri(e,t,s){return(e??[]).map(n=>{if(n==null||typeof n!="string"&&typeof n.entity!="string")return n;const i=typeof n=="string"?{entity:n}:n;return i.entity!==t?n:Ut({...i,last_seen:s??void 0})})}function li(e,t,s,n="on",i=6e4){const o=[...e].sort((c,p)=>c.t-p.t),a=[];let l="off";for(const c of o)if(c.t<=t)l=c.state;else break;let r=l===n?t:null;for(const c of o){if(c.t<=t||c.t>=s)continue;const p=c.state===n;p&&r==null&&(r=c.t),!p&&r!=null&&(a.push({start:r,end:c.t}),r=null)}r!=null&&a.push({start:r,end:s});const d=[];for(const c of a){const p=d[d.length-1];p&&c.start-p.end<=i?p.end=c.end:d.push({...c})}return d}function ia(e){return e.reduce((t,s)=>t+(s.end-s.start),0)}function oa(e){const t=[...e].sort((n,i)=>n.t-i.t),s=[];for(const n of t){const i=Number(n.state);if(!Number.isFinite(i))continue;const o=s[s.length-1];(!o||o.value!==i)&&s.push({t:n.t,value:i})}return s}function G(e){if(!Number.isFinite(e)||e<0)return"\u2013";const t=Math.round(e*4)/4,s=Math.floor(t),n=t-s,i=n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":"";return s===0&&i?`${i} hr`:`${s}${i} hr`}function aa(e,t,s){const n=s-t;return{left:(e.start-t)/n*100,width:(e.end-e.start)/n*100}}function ra(e,t,s,n="on",i){const o=e.length?Math.min(...e.map(r=>r.t)):1/0,a=[],l=[];if(i)for(const r of i)l.push({...r,tagged:true});else for(let r=t-1;r>=0;r--){const d=new Date(s);d.setHours(0,0,0,0),d.setDate(d.getDate()-r);const c=d.getTime();d.setDate(d.getDate()+1),l.push({day:c,start:c,end:d.getTime(),tagged:false})}for(const r of l){const d=Math.min(r.end,s);if(d<=r.start)continue;const c=r.tagged?{start:r.start,end:r.end}:{};if(o>=d){a.push({day:r.day,...c,hours:0,coverage:"none"});continue}const p=ia(li(e,r.start,d,n))/36e5;a.push({day:r.day,...c,hours:p,coverage:o>r.start?"partial":"complete"})}return a}function la(e,t){const s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(t-1)),s.getTime()}function Ks(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"){const t=Date.parse(e);return Number.isFinite(t)?t:void 0}}const ca=36e5;function ci(e){const t={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let s;try{s=new Intl.DateTimeFormat("en-US",{...t,timeZone:e})}catch{s=new Intl.DateTimeFormat("en-US",t)}return n=>{const i={};for(const a of s.formatToParts(n))i[a.type]=a.value;const o=Number(i.hour)%24;return{date:`${i.year}-${i.month}-${i.day}`,y:Number(i.year),m:Number(i.month),d:Number(i.day),hour:o,minute:Number(i.minute)}}}function qs(e,t,s,n){const i=`${e}-${String(t).padStart(2,"0")}-${String(s).padStart(2,"0")}`;let o=Date.UTC(e,t-1,s);for(let l=0;l<3;l++){const r=n(o),d=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(e,t-1,s))/6e4+r.hour*60+r.minute;if(d===0)return o;o-=d*6e4}const a=15*6e4;for(let l=0;l<12&&n(o).date<i;l++)o+=a;for(let l=0;l<12&&n(o-a).date>=i;l++)o-=a;return o}function da(e,t,s){let n,i=true;try{s?new Intl.DateTimeFormat("en-US",{timeZone:s}):i=false}catch{i=false}if(!i){const l=[];for(let r=t-1;r>=0;r--){const d=new Date(e);d.setHours(0,0,0,0),d.setDate(d.getDate()-r);const c=d.getTime();d.setDate(d.getDate()+1),l.push({day:c,start:c,end:d.getTime()})}return l}n=ci(s);const o=n(e),a=[];for(let l=t-1;l>=0;l--){const r=new Date(Date.UTC(o.y,o.m-1,o.d-l)),d=r.getUTCFullYear(),c=r.getUTCMonth()+1,p=r.getUTCDate(),u=new Date(Date.UTC(d,c-1,p+1));a.push({day:new Date(d,c-1,p).getTime(),start:qs(d,c,p,n),end:qs(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),n)})}return a}function ua(e,t,s){const n=ci(s),i=n(t).date,o=new Map;for(const l of e??[]){const r=Ks(l?.start);if(r===void 0)continue;const d=Ks(l?.end)??r+ca;if(d<=r||d>t)continue;const c=l?.max;if(typeof c!="number"||!Number.isFinite(c)||c<0)continue;const p=n(r);if(p.date>=i)continue;let u=o.get(p.date);u||(u={key:new Date(p.y,p.m-1,p.d,0,0,0,0).getTime(),buckets:[]},o.set(p.date,u)),u.buckets.push({start:r,hour:p.hour,max:c})}const a=[];for(const{key:l,buckets:r}of o.values()){const d=Math.min(...r.map(u=>u.start)),c=r.some(u=>u.start===d&&u.hour<=1)?d:void 0;let p;for(const u of r)u.start!==c&&(p===void 0||u.max>p)&&(p=u.max);p!==void 0&&a.push({day:l,hours:p})}return a.sort((l,r)=>l.day-r.day)}function ha(e){if(!(e>0))return 1;for(const t of[1,2,4,6,8,12,16,24])if(e<=t)return t;return Math.ceil(e/12)*12}function pa(e){if(!e.length)return null;let t=0,s=0;for(const n of e)t+=n.hours,n.hours>s&&(s=n.hours);return{count:e.length,avg:t/e.length,max:s,first:e[0].day,last:e[e.length-1].day}}const fa=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),ma=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),ga="(templated service)";function ws(e){return e.includes("{{")||e.includes("{%")}function _a(e){const t=typeof e.action=="string"?e.action:typeof e.service=="string"?e.service:typeof e.service_template=="string"?e.service_template:null;if(t==null)return null;if("service_template"in e||ws(t)){const n=t.slice(0,t.search(/\{[{%]/)>=0?t.search(/\{[{%]/):t.length);return{service:null,templated:true,domain:(n.includes(".")?n.slice(0,n.indexOf(".")).trim().toLowerCase():null)||null}}const s=t.trim().toLowerCase();return s?{service:s,templated:false,domain:s.split(".")[0]??null}:null}function ya(e){return typeof e.device_id!="string"||typeof e.domain!="string"||typeof e.type!="string"||typeof e.platform=="string"||typeof e.condition=="string"||typeof e.trigger=="string"?null:`${e.domain}.${e.type}`.trim().toLowerCase()}function re(e,t,s){if(typeof e=="string"){if(ws(e)){s.templated=true;return}if(e.includes(",")){for(const i of e.split(","))re(i,t,s);return}const n=e.trim();if(!n||n==="none")return;if(n==="all"){s.all=true;return}t.push(n);return}if(Array.isArray(e))for(const n of e)re(n,t,s)}function Zs(e){const t={all:false,templated:false},s=[],n=[],i=[],o=[],a=[],l=[e.target,e.data,e.data_template,e];for(const r of l){if(typeof r=="string"&&ws(r)){t.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const d=r;re(d.entity_id,s,t),re(d.area_id,n,t),re(d.device_id,i,t),re(d.label_id,o,t),re(d.floor_id,a,t)}return{entityIds:[...new Set(s)],areaIds:[...new Set(n)],deviceIds:[...new Set(i)],labelIds:[...new Set(o)],floorIds:[...new Set(a)],all:t.all,templated:t.templated}}const di=100;function Vt(e,t=0,s=[]){if(t>di||e==null||typeof e!="object")return s;if(Array.isArray(e)){for(const o of e)Vt(o,t+1,s);return s}const n=e,i=_a(n);if(i)s.push({service:i.service,serviceTemplated:i.templated,serviceDomain:i.domain,target:Zs(n)});else{const o=ya(n);o&&s.push({service:o,serviceTemplated:false,serviceDomain:o.split(".")[0]??null,target:Zs(n)})}for(const o in n)Vt(n[o],t+1,s);return s}function ba(e,t,s,n){return typeof e=="string"&&e.startsWith(`${s}_mzcs_`)&&t.includes(n)}const wa=new Set(["climate","homeassistant"]);function $a(e){if(e.service==null){const t=e.serviceDomain;return t==null||wa.has(t)?"conflict":null}return fa.has(e.service)?"conflict":ma.has(e.service)?"note":null}function va(e,t){return e.entityIds.includes(t.entityId)||t.registryId&&e.entityIds.includes(t.registryId)?"entity":e.all?"all":t.areaId&&e.areaIds.includes(t.areaId)?"area":t.deviceId&&e.deviceIds.includes(t.deviceId)?"device":(t.labels??[]).some(s=>e.labelIds.includes(s))?"label":null}function xa(e,t){const s=e.target,n=[];for(const i of t){const o=va(s,i);o&&n.push({zone:i,via:o,confidence:"certain"})}return n.length===0&&(s.templated?n.push({zone:null,via:"template",confidence:"possible"}):s.floorIds.length>0?n.push({zone:null,via:"floor",confidence:"possible"}):s.entityIds.some(i=>i.startsWith("group."))?n.push({zone:null,via:"group",confidence:"possible"}):e.serviceTemplated&&n.push({zone:null,via:"template",confidence:"possible"})),n}function ui(e){return e!=null&&typeof e=="object"&&!Array.isArray(e)&&"use_blueprint"in e}function Jt(e,t=[],s=0){if(s>di||e==null)return t;if(typeof e=="string")return t.push(e),t;if(Array.isArray(e)){for(const n of e)Jt(n,t,s+1);return t}if(typeof e=="object"){const n=e;for(const i in n)Jt(n[i],t,s+1)}return t}function ka(e,t){const s=[],n=new Set,i=o=>{const a=o.sourceId+"|"+o.service+"|"+o.zoneEntityId+"|"+o.via;n.has(a)||(n.add(a),s.push(o))};for(const o of e){if(ui(o.config)){const a=Jt(o.config.use_blueprint);for(const l of t)(a.includes(l.entityId)||l.registryId!=null&&a.includes(l.registryId))&&i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:o.enabled});continue}for(const a of Vt(o.config)){const l=$a(a);if(l)for(const r of xa(a,t)){const d=a.serviceTemplated||r.confidence==="possible"?"possible":"certain";i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:a.service??ga,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:d,via:r.via,sourceEnabled:o.enabled})}}}return s}function Sa(e,t,s){const n=ka(e,t),i=e.filter(o=>ui(o.config)).length;return{...s,scanned:e.length-i,blueprints:i,conflicts:n.filter(o=>o.severity==="conflict"),notes:n.filter(o=>o.severity==="note")}}function St(e,t){const s=e.states[t];if(!s||s.state==="unavailable"||s.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const n=s.attributes,i=o=>typeof o=="number"?o:null;return{available:true,mode:s.state,action:typeof n.hvac_action=="string"?n.hvac_action:"",setpoint:i(n.temperature),targetLow:i(n.target_temp_low),targetHigh:i(n.target_temp_high),inside:i(n.current_temperature),humidity:i(n.current_humidity)}}function Ea(e,t){const s=t.nowMs??Date.now(),n=e.states[t.running]?.state==="on",i=e.states[t.climate],o=t.power?e.states[t.power]:void 0;let a=null;if(o){const u=Number(o.state);Number.isFinite(u)&&(a=/^kw$/i.test(String(o.attributes.unit_of_measurement??"").trim())?u*1e3:u)}let l=null;if(o&&i&&i.state!=="off"&&i.state!=="unavailable"){const u=Date.parse(String(o.last_reported??o.last_updated??""));if(Number.isFinite(u)){const f=(s-u)/6e4;f>t.windowMinutes&&(l=Math.floor(f))}}if(!n||!i)return{reason:null,watts:a,staleMinutes:l};if(!t.power)return{reason:"hvac_action",watts:a,staleMinutes:l};if(a!==null&&a>t.thresholds.powerW)return{reason:"power",watts:a,staleMinutes:l};const r=Number(i.attributes.current_temperature),d=Number(i.attributes.temperature),c=t.trend?Number(e.states[t.trend]?.state):NaN,p=(Number.isFinite(c)?c:0)*(60/(t.windowMinutesForRate??t.windowMinutes));return i.state==="cool"&&Number.isFinite(r)&&Number.isFinite(d)&&r-d>=t.thresholds.deltaDeg&&p<=-t.thresholds.trendRate?{reason:"cooling",watts:a,staleMinutes:l}:i.state==="heat"&&Number.isFinite(r)&&Number.isFinite(d)&&d-r>=t.thresholds.deltaDeg&&p>=t.thresholds.trendRate?{reason:"heating",watts:a,staleMinutes:l}:{reason:null,watts:a,staleMinutes:l}}function hi(e,t){return e.states[t]?.state==="active"}function L(e,t){return e.states[t]!==void 0}function pi(e,t){const s=e.states[t]?.attributes.hvac_modes;return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}function Aa(e,t,s="eco"){const n=e.states[t]?.attributes.preset_modes;return Array.isArray(n)&&n.includes(s)}function Ce(e,t,s="eco"){return e.states[t]?.attributes.preset_mode===s}function Et(e,t){const s=e.states[t];if(!s)return null;const n=Number(s.state);return Number.isFinite(n)?n:null}const za=fs*60*60*1e3;function At(e,t){let s=0;for(const n of t){const i=e.states[n],o=i?.last_reported??i?.last_updated,a=o?Date.parse(o):NaN;Number.isFinite(a)&&a>s&&(s=a)}return s>0?s:Date.now()}const Ta=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,Da=300*1e3;function zt(e,t,s=Date.now(),n){const i=e.states[t],o=typeof i?.attributes.friendly_name=="string"?i.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):t.split(".")[1]??t,a=i?Number(i.state):NaN,l=n?.staleMs??za,r=n?.lastSeenEntity?e.states[n.lastSeenEntity]:void 0,d=r?.state&&Ta.test(r.state)?Date.parse(r.state):NaN,c=Number.isFinite(d)&&d-s<=Da?d:NaN;let p;Number.isFinite(c)&&(p=Math.max(0,s-c));const u=i?.last_reported??i?.last_updated,f=u?Date.parse(u):NaN,y=Number.isFinite(c)&&s-c>l||Number.isFinite(f)&&s-f>l;return{entityId:t,name:o,temp:Number.isFinite(a)?a:null,stale:y,...p!==void 0?{ageMs:p}:{}}}function fi(e,t,s){return e.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:s})}function Qe(e,t,s,n="eco"){return e.callService("climate","set_preset_mode",{entity_id:t,preset_mode:s?n:"none"})}function Ma(e,t){const s=e.states[t]?.attributes.fan_modes;return Array.isArray(s)&&s.includes("on")}async function mi(e,t,s,n){Ma(e,t)&&await e.callService("climate","set_fan_mode",{entity_id:t,fan_mode:"on"});const i=String(n%60).padStart(2,"0"),o=String(Math.floor(n/60)).padStart(2,"0");await e.callService("timer","start",{entity_id:s,duration:`${o}:${i}:00`})}function Oa(e,t,s,n){const i=typeof s=="number"?s:null,o=typeof n=="number"?n:null;return i!=null&&o!=null&&i<o&&t!=null&&t>=i&&t<=o?Math.min(o,Math.max(i,e)):e}const gi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function Tt(e,t){if(!e.callWS)return null;const s=t.split(".")[1];try{const i=(await e.callWS({type:"schedule/list"})).find(a=>a.id===s);if(!i)return null;const o={};for(const a of gi)i[a]&&(o[a]=i[a]);return{id:String(i.id),name:typeof i.name=="string"?i.name:void 0,week:o}}catch{return null}}function Gs(e,t,s,n){if(!e.callWS)return Promise.reject(new Error("callWS unavailable"));const o={type:"schedule/update",schedule_id:t.split(".")[1],name:n};for(const a of gi)o[a]=s[a]??[];return e.callWS(o)}function Ra(e,t,s){return e.callService("input_number","set_value",{entity_id:t,value:s})}function Ys(e,t,s){return e.callService("input_select","select_option",{entity_id:t,option:s})}async function Vs(e,t,s,n){if(n)try{await e.callService("input_text","set_value",{entity_id:s,value:""})}catch{}await e.callService("input_boolean",n?"turn_on":"turn_off",{entity_id:t})}function _i(e,t){const s=[];for(const n of e){if(typeof n.lu!="number")continue;const i=n.lu*1e3;if(t){const o=n.a?.[t];if(o==null)continue;s.push({t:i,state:String(o)})}else typeof n.s=="string"&&s.push({t:i,state:n.s})}return s}async function Js(e,t,s,n,i){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const o=await e.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:!i,no_attributes:!i,significant_changes_only:false});return{ok:true,rows:_i(o?.[t]??[],i)}}catch(o){return{ok:false,error:H(o)}}}async function Xs(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const i=da(n,s,e.config?.time_zone),o=i[0].start;try{const a=await e.callWS({type:"history/history_during_period",start_time:new Date(o).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=_i(a?.[t]??[]);return{ok:true,rows:ra(l,s,n,"on",i)}}catch(a){return{ok:false,error:H(a)}}}async function Ca(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let i,o=false;try{const a=await e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]});o=Array.isArray(a)&&a.length>0}catch(a){i=H(a)}try{const a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(la(n,s+2)).toISOString(),statistic_ids:[t],period:"hour",types:["max"]}),l=ua(a?.[t]??[],n,e.config?.time_zone).slice(-s);return l.length>0&&(o=true),i!==void 0&&l.length===0?{ok:false,error:i}:{ok:true,rows:l,statsKnown:o}}catch(a){return{ok:false,error:H(a)}}}function H(e){try{return Na(e)}catch{return"Home Assistant gave no reason."}}function Na(e){if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const t=e;if(typeof t.message=="string"&&t.message)return t.message;if(t.message!=null&&String(t.message))return String(t.message);if(t.code!=null)return Qs(t.code)}return(typeof e=="number"||typeof e=="string")&&String(e)?Qs(e):"Home Assistant gave no reason."}function Qs(e){const t=String(e);return/connection|closed|lost|3/i.test(t)?`The connection to Home Assistant dropped (${t}).`:`Home Assistant reported error ${t}.`}async function La(e,t,s){await e.callService("input_text","set_value",{entity_id:t,value:""}),await e.callService("automation","trigger",{entity_id:s})}function Ia(e,t,s){return e.callService("climate","set_temperature",{entity_id:t,temperature:s})}const en=500,Pa=6;async function Fa(e,t,s){const n=new Array(e.length);let i=0;const o=async()=>{for(;;){const a=i++;if(a>=e.length)return;n[a]=await s(e[a])}};return await Promise.all(Array.from({length:Math.min(t,e.length)},o)),n}async function ja(e,t){const s=new Map;if(t.length===0)return s;if(!e.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,o);return s}async function Wa(e,t,s){const n=t.some(l=>{const r=s.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let i=false,o=new Map;if(n&&e.callWS)try{const l=await e.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&o.set(r.id,r.area_id??null)}catch{o=new Map,i=true}return{refs:t.map(l=>{const r=s.get(l.entity),d=r?.area_id??(r?.device_id?o.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:d,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:i}}async function Ha(e,t,s,n){if(!e.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const i=[],o=new Map;for(const b in e.states){const M=e.states[b];if(!M)continue;const $=String(M.attributes.friendly_name??b);if(b.startsWith("automation.")){const m=M.attributes.id;o.set(b,m),i.push({entityId:b,name:$,kind:"automation",path:typeof m=="string"&&m?`config/automation/config/${m}`:null})}else if(b.startsWith("script.")){const m=b.slice(7);i.push({entityId:b,name:$,kind:"script",path:m?`config/script/config/${m}`:null})}}const a=await ja(e,[...n.map(b=>b.entity),...i.filter(b=>b.kind==="automation").map(b=>b.entityId)]),{refs:l,degraded:r}=await Wa(e,n,a);let d=0;const c=[];for(const b of i){if(b.kind==="automation"&&ba(o.get(b.entityId),a.get(b.entityId)?.labels??[],t,s)){d++;continue}c.push(b)}const p=c.length>en,u=p?c.slice(0,en):c;let f=0;const y=await Fa(u,Pa,async b=>{if(!b.path)return null;try{const M=await e.callApi("GET",b.path),$=e.states[b.entityId]?.state,m=b.kind==="automation"?$==="on"?true:$==="off"?false:void 0:void 0;return{id:b.entityId,name:b.name,kind:b.kind,enabled:m,config:M}}catch{return null}}),x=[];for(const b of y)b?x.push(b):f++;return Sa(x,l,{unreadable:f,skippedOwn:d,capped:p,degraded:r})}const Xt=60,Ua=30;function Ba(e){if(e===void 0||!Number.isFinite(e)||e<0)return null;const t=Math.floor(e/6e4),s=t<1?"now":t<60?`${t}m`:`${Math.floor(t/60)}h`,n=t>=Xt?"stale":t>=Ua?"amber":"ok";return{label:s,level:n}}function Dt(e){return e==null?"\u2013":String(Math.round(e))}function Ka(e,t,s=e.inside){if(!e.available)return{now:"\u2013",set:"",kind:"unavailable",active:""};const n=s==null?"\u2013":`${Math.round(s)}\xB0`,i=e.action==="heating"?"heat":e.action==="cooling"?"cool":"";return e.mode==="off"?{now:n,set:"Off",kind:"off",active:""}:e.mode==="dry"?{now:n,set:"Dry",kind:"off",active:""}:e.mode==="fan_only"||e.mode==="fan"?{now:n,set:"Fan",kind:"off",active:""}:t?{now:n,set:"Eco",kind:"eco",active:i}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{now:n,set:`Set ${Dt(e.targetLow)} \xB7 ${Dt(e.targetHigh)}`,kind:"temp",active:i}:{now:n,set:e.setpoint==null?"":`Set ${Dt(e.setpoint)}`,kind:"temp",active:i}}function qa(e,t){return e.mode==="off"?{caption:"",numbers:[],word:"OFF"}:e.mode==="dry"?{caption:"",numbers:[],word:"DRY"}:e.mode==="fan_only"||e.mode==="fan"?{caption:"",numbers:[],word:"FAN ONLY"}:t?{caption:"ECO TEMPERATURES",numbers:[],word:"ECO"}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{caption:"HEAT \xB7 COOL",numbers:[e.targetLow,e.targetHigh],word:""}:{caption:e.mode==="heat"?"HEAT SET TO":e.mode==="cool"?"COOL SET TO":e.mode==="auto"?"AUTO SET TO":"SET TO",numbers:e.setpoint!=null?[e.setpoint]:[],word:""}}const Qt=-135,yi=135;function Ke(e,t,s){const n=Math.max(t,Math.min(s,e));return Qt+(n-t)/(s-t)*(yi-Qt)}function Za(e,t,s){const n=t??s,i=e?.min_temp,o=e?.max_temp;return typeof i=="number"&&typeof o=="number"&&i<o&&n!=null&&n>=i&&n<=o?{lo:i,hi:o}:n!=null&&n<45?{lo:10,hi:32}:{lo:50,hi:90}}function Ga(e){const t=["heat","cool","heat_cool","off"],s=["auto","dry","fan_only"],n=t.filter(a=>e.includes(a)),i=s.filter(a=>e.includes(a)),o=e.filter(a=>!t.includes(a)&&!s.includes(a));return{main:n,extra:[...i,...o]}}const Ya={heat:"Heat",cool:"Cool",heat_cool:"Heat \xB7 Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function bi(e,t){const s=e?.preset_modes;return t!==null&&Array.isArray(s)&&s.includes(t)}function wi(e,t){const s=e?.fan_modes;return Array.isArray(s)&&s.some(n=>typeof n=="string"&&n!=="auto"&&n!=="on"&&n!=="off")?"speed":t?"timer":"none"}function Va(e){const t=e?.fan_modes;return Array.isArray(t)?t.filter(s=>typeof s=="string"):[]}function tn(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function $i(e,t,s){const n=t.map(o=>{const a=Ba(o.ageMs);return{key:o.key,name:o.name,temp:o.temp,chip:a,...o.ageMs!==void 0?{ageMs:o.ageMs}:{},stale:a?.level==="stale",inUse:false}}),i=n.find(o=>o.key===s&&!o.stale);return i&&(i.inUse=true),[{key:"",name:e.name,temp:e.temp,chip:{label:"now",level:"ok"},stale:false,inUse:!i},...n]}function Ja(e){const t=e.find(s=>s.inUse&&s.key!=="");return t?`Using ${t.name}`:""}function Xa(e,t){const s=n=>{if(n.end!==void 0)return n.end;const i=new Date(n.day);return i.setDate(i.getDate()+1),i.getTime()};return e.filter(n=>n.coverage!=="none").map(n=>({day:n.day,label:new Date(n.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),hours:n.hours,partial:n.coverage==="partial",today:s(n)>t})).sort((n,i)=>i.day-n.day)}function Qa(e){if(!Number.isFinite(e)||e<=0)return"No usage";const t=Math.round(e*4)/4;if(t<1)return`${Math.max(1,Math.round(e*60))} min`;const s=Math.floor(t),n=t-s;return`${s}${n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":""} hr`}function sn(e){return e?.layout==="nest"}function er(e){const t=Math.max(0,Math.floor(e/6e4)),s=Math.floor(t/60),n=t%60;return s===0?`${n} min`:n===0?`${s} h`:`${s} h ${n} min`}const nn=[15,30,45,60,120,240,480,720];function ct(e,t){return D("fan_timer",e.prefix,R(t.name))}function vi(e,t){const s=ct(e,t);if(!hi(e.hass,s))return 0;const n=e.hass.states[s]?.attributes??{},i=typeof n.finishes_at=="string"?Date.parse(n.finishes_at):NaN;if(Number.isFinite(i))return Math.max(1,Math.ceil((i-Date.now())/6e4));const o=typeof n.remaining=="string"?/^(\d+):(\d+):(\d+)/.exec(n.remaining):null;return o?Math.max(1,Math.ceil((+o[1]*3600+ +o[2]*60+ +o[3])/60)):1}const tr=160,sr=160,V=(e,t)=>{const s=e*Math.PI/180;return[+(tr+t*Math.sin(s)).toFixed(1),+(sr-t*Math.cos(s)).toFixed(1)]},Mt=(e,t,s,n,i)=>{const o=V(e,t),a=V(e,s);return ae`<line x1=${o[0]} y1=${o[1]} x2=${a[0]} y2=${a[1]} stroke=${i} stroke-width=${n}></line>`},on=(e,t,s,n)=>{const i=V(e,n),o=V(t,n),a=V(t,s),l=V(e,s);return`M${i} A${n} ${n} 0 0 1 ${o} L${a} A${s} ${s} 0 0 0 ${l}Z`};function nr(e,t,s,n,i){const o=e.hass.states[t.entity]?.attributes,{lo:a,hi:l}=Za(o,s.inside,s.setpoint??s.targetLow),r=qa(s,n),d=r.numbers.length===0,c=s.setpoint==null&&s.targetLow!=null&&s.targetHigh!=null,u=i.find(k=>k.inUse)?.temp??s.inside,f=[];for(let k=Qt;k<=yi+.01;k+=2.25)f.push(Mt(k,120,150,1.3,"#ffffff55"));const y=d?[]:r.numbers,x=d||c&&!e.state.sel,b=V(201.5,135),M=V(158.5,135),$=u!=null?V(Ke(u,a,l)+(Ke(u,a,l)>0?-9:9),102):null,m=x?"chev dis":"chev",w=r.numbers.length===2;return h`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${f}
        ${u!=null&&!d?Mt(Ke(u,a,l),120,150,4,"#ffffff99"):g}
        ${$&&!d?ae`<text x=${$[0]} y=${$[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(u)}</text>`:g}
        ${y.map(k=>Mt(Ke(k,a,l),112,154,6,"#fff"))}
        <path class=${m} d=${on(181,222,116,154)} @click=${()=>!x&&e.nudge(-1)}></path>
        <path class=${m} d=${on(138,179,116,154)} @click=${()=>!x&&e.nudge(1)}></path>
        <path d="M${b[0]-9} ${b[1]-4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
        <path d="M${M[0]-9} ${M[1]+4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${r.caption}</div>
        ${r.word?h`<div class="n-big word ${n?"eco":""}">${r.word}</div>`:w?h`<div class="n-big pair">
                <button class=${e.state.sel==="low"?"on":""} aria-label="Heat target" @click=${()=>e.set({sel:e.state.sel==="low"?"":"low"})}>${r.numbers[0]}</button>·<button class=${e.state.sel==="high"?"on":""} aria-label="Cool target" @click=${()=>e.set({sel:e.state.sel==="high"?"":"high"})}>${r.numbers[1]}</button>
              </div>`:h`<div class="n-big">${r.numbers[0]??"\u2013"}</div>`}
        <div class="n-hint">${w?e.state.sel==="low"?"HEAT SELECTED":e.state.sel==="high"?"COOL SELECTED":"TAP TO SELECT":""}</div>
      </div>
    </div>
  `}function ir(e){return h`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${e.zones.map((t,s)=>{const n=e.summary(t),i=$i({name:t.name,temp:n.inside},e.rooms(t),e.using(t)).find(a=>a.inUse),o=Ka(n,e.ecoOn(t),i?.temp??n.inside);return h`<button class="n-tile" @click=${()=>{e.selectZone(s),e.set({view:"zone",sel:"",page:"",sheet:""})}}>
            <span class="n-c ${o.kind} ${o.active}"><span class="n-now">${o.now}</span><span class="n-set">${o.set}</span></span>
            <span class="n-name">${t.name}${o.active?h`<i class="n-act ${o.active}">${o.active==="heat"?"Heating":"Cooling"}</i>`:g}</span>
          </button>`})}
      </div>
    </div>
  `}function or(e){const t=e.zones[e.zoneIndex],s=e.summary(t),n=e.ecoOn(t),i=t.name,o=$i({name:i,temp:s.inside},e.rooms(t),e.using(t)),a=Ja(o),l=s.action==="heating"?"heat":s.action==="cooling"?"cool":"";return h`
    <div class="n-screen n-zone ${l}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${()=>e.set({view:"home",sel:"",page:"",sheet:""})}>‹</button>
        <h1>${t.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button>
      </div>
      ${nr(e,t,s,n,o)}
      <div class="n-using">${a}</div>
      ${ar(e,o)}
      ${rr(e,t)}
    </div>
  `}function ar(e,t){if(t.length<2)return g;const s=n=>h`
    <span class="t"><span class="n">${n.name}</span>${n.stale&&n.ageMs!==void 0?h`<span class="d">No reading for ${er(n.ageMs)}</span>`:g}</span>
    ${n.chip?h`<span class="n-age ${n.chip.level}">${n.chip.label}</span>`:g}
    <span class="v">${n.temp!=null?`${Math.round(n.temp)}\xB0`:"\u2013"}</span>
    <span class="n-radio ${n.inUse?"on":""}" aria-label=${n.inUse?"In use":""}></span>`;return h`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${t.map(n=>e.pick?h`<button class="n-row ${n.stale?"stale":""}" ?disabled=${!e.canPick.has(n.key)} @click=${()=>e.pick(n.key)}>${s(n)}</button>`:h`<div class="n-row ${n.stale?"stale":""}">${s(n)}</div>`)}
    </div>
    ${e.roomNotes.map(n=>h`<div class="n-note">${n}</div>`)}`}const De={mode:ae`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,eco:ae`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,fan:ae`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,sched:ae`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,hist:ae`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`};function rr(e,t){const s=e.hass.states[t.entity]?.attributes,n=bi(s,e.ecoPreset),i=wi(s,L(e.hass,ct(e,t))),o=vi(e,t),a=l=>()=>e.set({sheet:l});return h`<div class="n-bar">
    <button @click=${a("mode")}>${De.mode}MODE</button>
    <button class=${n?Ce(e.hass,t.entity,e.ecoPreset)?"on":"":"hide"} @click=${a("eco")}>${De.eco}ECO</button>
    <button class=${i==="none"?"hide":o>0?"on":""} @click=${a("fan")}>${De.fan}FAN</button>
    <button @click=${()=>e.set({page:"schedule"})}>${De.sched}SCHEDULE</button>
    ${e.hasHistory(t)?h`<button @click=${()=>e.set({page:"history"})}>${De.hist}HISTORY</button>`:g}
  </div>`}function lr(e,t){const s=e.state.sheet;if(!s)return g;const{hass:n}=e,i=n.states[t.entity]?.attributes,o=()=>e.set({sheet:""});let a=h``;if(s==="mode"){const l=n.states[t.entity]?.state,{main:r,extra:d}=Ga(pi(n,t.entity)),c=p=>h`<button class="opt" @click=${()=>{fi(n,t.entity,p),o()}}>${Ya[p]??tn(p)}${l===p?h`<span class="chk">✓</span>`:g}</button>`;a=h`<h2>Set thermostat to:</h2>${r.map(c)}${d.length?h`<div class="div"></div>${d.map(c)}`:g}`}else if(s==="eco"&&e.ecoPreset){const l=e.ecoPreset;if(Ce(n,t.entity,l))a=h`<h2>Eco Temperatures are on for ${t.name}.</h2><button class="opt go" @click=${()=>{Qe(n,t.entity,false,l),o()}}>Stop Eco</button>`;else{const d=e.zones.filter(p=>p!==t&&bi(n.states[p.entity]?.attributes,l)),c=()=>{for(const p of[t,...d])Qe(n,p.entity,true,l);o()};a=h`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${()=>{Qe(n,t.entity,true,l),o()}}>This one</button>
        ${d.length?h`<button class="opt" @click=${c}>All thermostats</button>`:g}`}}else if(s==="fan"){const l=wi(i,L(n,ct(e,t)));if(l==="speed"){const r=i?.fan_mode;a=h`<h2>Fan speed:</h2>${Va(i).map(d=>h`<button class="opt" @click=${()=>{n.callService("climate","set_fan_mode",{entity_id:t.entity,fan_mode:d}),o()}}>${tn(d)}${r===d?h`<span class="chk">✓</span>`:g}</button>`)}`}else if(l==="timer"){const r=vi(e,t),d=ct(e,t);if(r>0)a=h`<h2>Fan is running. Remaining time: ${r} min</h2><button class="opt go" @click=${()=>{n.callService("timer","finish",{entity_id:d}),o()}}>Stop</button>`;else{const c=e.fanDurations.length?[...new Set([...e.fanDurations,...nn])].sort((p,u)=>p-u):nn;a=h`<h2>Run fan for the next:</h2>
          <div class="durs">${c.map(p=>h`<button class=${e.state.fanDur===p?"on":""} @click=${()=>e.set({fanDur:p})}>${p<60?`${p} min`:`${p/60} hr`}</button>`)}</div>
          <button class="opt go" @click=${()=>{mi(n,t.entity,d,e.state.fanDur),o()}}>Start</button>`}}}return h`<div class="n-scrim" @click=${o}><div class="n-asheet" @click=${l=>l.stopPropagation()}>${a}<button class="opt cancel" @click=${o}>Cancel</button></div></div>`}function cr(e,t){const s=e.history(t);if(!s)return h`<p class="n-note">Loading…</p>`;if(s.error)return h`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${s.error}</p>`;const n=Xa(s.rows,Date.now());if(n.length===0)return h`<p class="n-note">No recorded history for this zone yet.</p>`;const i=Math.max(...n.map(a=>a.hours),1),o=new Date(n[0].day).toLocaleDateString(void 0,{month:"long"});return h`<div class="n-month">${o}</div>
    ${n.map(a=>h`<button class="n-hrow ${a.today?"today":""}" @click=${()=>e.toggleDay(t,a.day)}>
        <span class="dl">${a.today?"Today":a.label}</span>
        <span class="hb">${a.hours>0?h`<span class="hbar" style="width:${Math.max(8,a.hours/i*70).toFixed(1)}%"></span>`:g}${a.partial?"\u2265 ":""}${Qa(a.hours)}</span>
      </button>${e.isDayOpen(a.day)?e.renderDayDetail(a.day):g}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`}function dr(e,t){const s=e.state.page==="schedule"?"Schedule":"Energy History";return h`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${()=>e.set({page:""})}>‹</button><h2>${t.name} · ${s}</h2></div>
    <div class="n-pbody ${e.state.page}">${e.state.page==="schedule"?e.renderSchedule(t):cr(e,t)}</div>
  </div>`}function ur(e){const t=e.zones[e.zoneIndex],s=e.state.view==="zone"&&t,n=s?e.state.page?dr(e,t):or(e):ir(e);return h`<ha-card><div class="n-root">${n}${s&&!e.state.page?lr(e,t):g}</div></ha-card>`}const hr=pt`
  /* Slotted into ha-card, so inherit would read the slot (0px), not the card. */
  .n-root { color: #fff; font-family: -apple-system, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif; overflow: hidden; border-radius: calc(var(--ha-card-border-radius, 12px) - var(--ha-card-border-width, 1px)); }
  .n-root button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
  .n-screen { min-height: 520px; transition: background 0.5s; padding-bottom: 16px; }
  .n-home { background: linear-gradient(#141c2b, #27344a 60%, #34435a); display: flex; flex-direction: column; align-items: center; padding: 12px 16px 36px; }
  .n-top { width: 100%; display: flex; justify-content: space-between; align-items: center; height: 40px; }
  .n-icon { font-size: 24px; line-height: 1; min-width: 40px; height: 40px; }
  .n-tiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 36px 0; margin-top: 48px; width: 100%; max-width: 340px; }
  .n-tile { flex: 0 0 50%; display: flex; flex-direction: column; align-items: center; gap: 12px; font-size: 16px; }
  .n-c { width: 124px; height: 124px; box-sizing: border-box; border: 4px solid transparent; border-radius: 50%; background: linear-gradient(#4b525c, #262b33); background-origin: border-box; box-shadow: 0 2px 6px #0006; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; transition: border-color 0.4s; }
  .n-c.heat { border-color: #f58220; }
  .n-c.cool { border-color: #2d7bff; }
  .n-now { font-size: 40px; font-weight: 500; line-height: 1.1; }
  .n-set { font-size: 13px; color: #c3c8d1; min-height: 16px; }
  .n-c.eco .n-set { color: #6fe04a; }
  .n-c.unavailable { color: #aab; }
  .n-name { display: inline-flex; align-items: center; gap: 6px; }
  .n-act { font-style: normal; font-size: 12px; }
  .n-act.heat { color: #f2a46b; }
  .n-act.cool { color: #7fb0ff; }
  .n-zone { background: #39414b; }
  .n-zone.heat { background: #e8720f; }
  .n-zone.cool { background: #0b61dd; }
  .n-zhead { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 0; height: 52px; }
  .n-zhead h1 { font-size: 21px; font-weight: 400; margin: 0; }
  .n-dialwrap { position: relative; width: min(88%, 340px); margin: 6px auto 0; }
  .n-dialwrap svg { display: block; width: 100%; height: auto; }
  .n-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; padding-bottom: 6%; }
  .n-cap { font-size: 14px; letter-spacing: 0.4px; opacity: 0.85; min-height: 17px; }
  .n-big { font-size: 84px; font-weight: 600; line-height: 1; letter-spacing: -2px; margin-top: 2px; }
  .n-big.pair { font-size: 54px; font-weight: 300; letter-spacing: -1px; display: flex; align-items: center; gap: 6px; }
  .n-big.pair button { pointer-events: auto; font-weight: 300; padding: 6px 4px; opacity: 0.75; }
  .n-big.pair button.on { opacity: 1; font-weight: 600; }
  .n-big.word { font-size: 46px; font-weight: 400; letter-spacing: 0; }
  .n-big.eco { color: #7be552; }
  .n-hint { font-size: 12px; letter-spacing: 0.6px; opacity: 0.6; margin-top: 6px; height: 14px; }
  .chev { fill: #ffffff14; cursor: pointer; }
  .chev.dis { opacity: 0.35; cursor: default; }
  .n-using { font-size: 12.5px; text-align: center; opacity: 0.85; min-height: 18px; margin-top: 4px; }
  .n-zone { position: relative; padding-bottom: 84px; }
  .n-sect { font-size: 12.5px; letter-spacing: 0.5px; opacity: 0.6; text-align: center; margin: 18px 0 8px; }
  .n-row { display: flex; align-items: center; gap: 12px; padding: 13px 16px; border-top: 1px solid #ffffff1c; }
  .n-row:last-child { border-bottom: 1px solid #ffffff1c; }
  .n-root button.n-row { width: 100%; padding: 13px 16px; border-top: 1px solid #ffffff1c; text-align: left; }
  .n-root button.n-row:last-child { border-bottom: 1px solid #ffffff1c; }
  .n-root button.n-row:disabled { cursor: default; }
  .n-row .t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .n-row .n { font-size: 17px; }
  .n-row .d { font-size: 13px; color: #f0b429; }
  .n-row .v { font-size: 18px; }
  .n-age { font-size: 12px; line-height: 1; padding: 3px 8px; border-radius: 10px; border: 1px solid #ffffff55; opacity: 0.7; flex: none; }
  .n-age.amber, .n-age.stale { border-color: #f0b429; color: #f0b429; opacity: 1; }
  .n-row.stale .n, .n-row.stale .v { opacity: 0.4; }
  .n-radio { width: 15px; height: 15px; border-radius: 50%; border: 1.5px solid #ffffff55; flex: none; }
  .n-radio.on { background: #fff; border-color: #fff; }
  .n-row.stale .n-radio { opacity: 0.3; border-style: dashed; }
  .n-note { font-size: 12.5px; text-align: center; opacity: 0.7; margin-top: 8px; }
  .n-bar { position: sticky; bottom: 0; display: flex; justify-content: space-around; padding: 10px 4px 12px; background: inherit; z-index: 5; margin-top: 24px; }
  .n-bar button { display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 10.5px; letter-spacing: 0.4px; min-width: 56px; padding: 4px; }
  .n-bar button.hide { visibility: hidden; }
  .n-bar svg { width: 30px; height: 30px; fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .n-bar .on svg { stroke: #7be552; }
  .n-scrim { position: fixed; inset: 0; background: #0009; z-index: 50; display: flex; align-items: flex-end; justify-content: center; }
  .n-asheet { width: min(100%, 430px); background: #f4f4f2; color: #333; border-radius: 14px 14px 0 0; padding-bottom: env(safe-area-inset-bottom); }
  .n-asheet h2 { font-size: 14px; font-weight: 400; text-align: center; margin: 0; padding: 16px 20px; color: #555; line-height: 1.35; }
  .n-asheet .opt { display: flex; align-items: center; gap: 14px; width: 100%; padding: 15px 20px; border-top: 1px solid #ddd; font-size: 16px; color: #222; text-align: left; }
  .n-asheet .opt .chk { margin-left: auto; color: #1a66e8; font-size: 18px; }
  .n-asheet .opt.cancel { justify-content: center; color: #666; }
  .n-asheet .opt.go { justify-content: center; color: #1a66e8; font-weight: 600; }
  .n-asheet .div { height: 8px; background: #e6e6e4; border-top: 1px solid #ddd; }
  .n-asheet .durs { display: flex; gap: 8px; overflow-x: auto; padding: 4px 16px 16px; }
  .n-asheet .durs button { flex: none; padding: 9px 14px; border-radius: 18px; border: 1px solid #bbb; font-size: 14px; color: #333; }
  .n-asheet .durs button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
  .n-page { background: var(--mzcs-bg); min-height: 520px; }
  .n-phead { display: flex; align-items: center; height: 52px; padding: 0 8px; background: #73757a; }
  .n-phead h2 { flex: 1; text-align: center; font-size: 18px; font-weight: 400; margin: 0 40px 0 0; }
  .n-pbody { padding: 12px; }
  .n-pbody.schedule { padding: 0; }
  .n-pad { padding: 12px; }
  .n-root .reminder button.chip, .n-root .n-pad button.chip { padding: 6px 12px; border-radius: 14px; background: var(--mzcs-chip); border: 0.5px solid var(--mzcs-border); color: var(--mzcs-text-dim); font-size: 12px; }
  .n-root .n-pad button.chip.mode-on { background: var(--mzcs-accent); border-color: var(--mzcs-accent); color: #fff; }
  .n-sched { background: #f1f1ef; color: #444; }
  .n-stitle { margin: 0; padding: 8px 16px; background: #e0e0df; font-size: 13px; font-weight: 600; text-align: center; }
  .n-starget { display: flex; justify-content: center; gap: 8px; padding: 8px 12px 0; }
  .n-root .n-starget button { padding: 6px 12px; border-radius: 16px; border: 1px solid #bbb; font-size: 13px; color: #333; }
  .n-root .n-starget button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
  .n-swarn { margin: 0; padding: 8px 16px; font-size: 12px; color: #666; line-height: 1.4; }
  .n-swarn.err { color: #c0203a; font-weight: 600; }
  .n-month { background: #ffffff14; text-align: center; font-size: 13px; font-weight: 600; padding: 6px; margin: 0 -12px; }
  .n-hrow { display: flex; align-items: center; min-height: 54px; width: 100%; text-align: left; border-bottom: 1px solid #ffffff1c; }
  .n-hrow .dl { width: 74px; flex: none; font-size: 14px; }
  .n-hrow.today .dl { font-weight: 700; }
  .n-hrow .hb { flex: 1; display: flex; align-items: center; gap: 10px; font-size: 13px; opacity: 0.85; }
  .n-hrow .hbar { height: 20px; border-radius: 10px; background: #ec6a00; }
`,et=e=>fe(e);function fe(e){const t=e.data;return{time:e.from.slice(0,5),name:t.block??"?",mode:t.mode??"cool",cool_temp:t.cool_temp??null,heat_temp:t.heat_temp??null}}function xi(e,t){const s=fe(e),n=fe(t);return s.name===n.name&&s.mode===n.mode&&s.cool_temp===n.cool_temp&&s.heat_temp===n.heat_temp}function qe(e){if(e.length===0)return[];const t=[...e].sort((a,l)=>a.from.localeCompare(l.from)),s=t[0],n=t[t.length-1];return(t.length>1&&s.from==="00:00:00"&&xi(s,n)?t.slice(1):t).map(fe)}function pr(e){return JSON.stringify([...e].sort((t,s)=>t.from.localeCompare(s.from)).map(t=>[t.from,t.to,fe(t)]))}const an=["monday","tuesday","wednesday","thursday","friday"],rn=["saturday","sunday"];function ln(e){const t=N.map(a=>pr(e[a]??[])),s=a=>t[N.indexOf(a)];if(t.every(a=>a===t[0]))return{granularity:"all",sets:{all:[...N]}};const i=an.every(a=>s(a)===s("monday")),o=rn.every(a=>s(a)===s("saturday"));return i&&o?{granularity:"wdwe",sets:{wd:[...an],we:[...rn]}}:{granularity:"days",sets:Object.fromEntries(N.map(a=>[a,[a]]))}}const cn=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function fr(e){return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function mr(e,t){return e.name===t.name&&e.mode===t.mode&&e.cool_temp===t.cool_temp&&e.heat_temp===t.heat_temp}function gr(e,t){const s=t.getDay(),n=t.getHours()*60+t.getMinutes(),i=`${fr(t)}:00`,o=new Map,a=r=>{const d=((s+r)%7+7)%7;let c=o.get(d);return c||(c=[...e[cn[d]]??[]].sort((p,u)=>p.from.localeCompare(u.from)),o.set(d,c)),c},l=r=>{for(let d=1;d<=7;d++){const c=a(r-d);if(c.length)return et(c[c.length-1])}return null};for(let r=0;r<=7;r++){const d=a(r);for(let c=0;c<d.length;c++){const p=d[c];if(r===0&&p.from<=i)continue;if(r===7&&p.from>i)break;const u=c>0?et(d[c-1]):l(r),f=et(p);if(u&&mr(u,f))continue;const[y,x]=p.from.slice(0,5).split(":").map(Number),b=r*1440+(y*60+x)-n;if(b<=0)continue;const M=cn[(s+r)%7];return{...f,day:M,minutesUntil:b}}}return null}function dn(e){for(const t of N){const s=[...e[t]??[]].sort((n,i)=>n.from.localeCompare(i.from));if(s.length===0||s[0].from!=="00:00:00")return true;for(let n=1;n<s.length;n++)if(s[n].from!==s[n-1].to)return true;if(s[s.length-1].to!=="24:00:00")return true}return false}function _r(e){const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=[];let n=0;for(const i of t){const o=P(i.from.slice(0,5)),a=i.to==="24:00:00"?1440:P(i.to.slice(0,5));o>n&&s.push({block:null,fromMin:n,toMin:o}),s.push({block:et(i),fromMin:o,toMin:a}),n=a}return n<1440&&s.push({block:null,fromMin:n,toMin:1440}),s}function ki(e,t,s){const n={};for(const i of N){const o=e[i];o&&(n[i]=t.includes(i)?br(s):o)}return n}function P(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function es(e){const t=Math.max(0,Math.min(1425,e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function yr(e){if(e.length===0)return[];const t=[...e].sort((i,o)=>i.time.localeCompare(o.time)),s=[],n=P(t[0].time);return n>0&&s.push({block:t[t.length-1],fromMin:0,toMin:n,wrap:true}),t.forEach((i,o)=>{s.push({block:i,fromMin:P(i.time),toMin:o<t.length-1?P(t[o+1].time):1440,wrap:false})}),s}function br(e){const t=[...e].sort((a,l)=>a.time.localeCompare(l.time));if(t.length===0)return[];const s=t[0],n=t[t.length-1],i=a=>({block:a.name,mode:a.mode,...a.cool_temp!=null?{cool_temp:a.cool_temp}:{},...a.heat_temp!=null?{heat_temp:a.heat_temp}:{}});if(t.length===1)return[{from:"00:00:00",to:"24:00:00",data:i(s)}];const o=[];s.time!=="00:00"&&o.push({from:"00:00:00",to:`${s.time}:00`,data:i(n)});for(let a=0;a<t.length;a++){const l=t[a],r=t[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:i(l)})}return o}function ge(e,t,s,n=[]){if(s.size===0)return false;const i=new Set(n);let o=e;const a=new Set;for(const[l,r]of Object.entries(t.sets)){const d=s.get(l);if(d&&(o=ki(o,r,d)),i.has(l))for(const c of r)a.add(c)}for(const l of N){const r=un(o[l]??[]),d=un(e[l]??[]),c=a.has(l);if(!wr(c?r:hn(r),c?d:hn(d)))return true}return false}function un(e){return[...e].sort((t,s)=>t.from.localeCompare(s.from))}function hn(e){const t=[];for(const s of e){const n=t[t.length-1];n&&n.to===s.from&&xi(n,s)?t[t.length-1]={...n,to:s.to}:t.push(s)}return t}function wr(e,t){if(e.length!==t.length)return false;for(let s=0;s<e.length;s++){const n=e[s],i=t[s];if(n.from!==i.from||n.to!==i.to)return false;const o=fe(n),a=fe(i);if(o.time!==a.time||(o.name??"")!==(a.name??"")||(o.mode??null)!==(a.mode??null)||(o.cool_temp??null)!==(a.cool_temp??null)||(o.heat_temp??null)!==(a.heat_temp??null))return false}return true}const dt=15,Si=1425;function _t(e){return e.mode==="heat_cool"?["cool_temp","heat_temp"]:e.mode==="heat"?["heat_temp"]:e.mode==="cool"?["cool_temp"]:[]}function $r(e,t){const s=(i,o)=>typeof i=="number"&&Number.isFinite(i)?i:o,n=t==="C";return{lo:s(e?.min_temp,n?5:45),hi:s(e?.max_temp,n?35:95),gap:ie(t).gap}}function Ei(e){return Math.max(0,Math.min(Si,Math.round(e/dt)*dt))}function Ai(e,t,s){const n=e[t];if(!n||e.length<2)return e;const i=P(n.time),o=t>0?P(e[t-1].time)+dt:0,a=t<e.length-1?P(e[t+1].time)-dt:Math.max(Si,i);if(o>a)return e;const l=Math.max(o,Math.min(a,Ei(s))),r=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;return e.map((d,c)=>c===t?{...d,time:r}:d)}function zi(e,t,s,n){const i=e[t];if(i==null||s===0)return e;const o=Math.max(n.lo,Math.min(n.hi,i+s)),a={...e,[t]:o};return e.mode==="heat_cool"&&a.cool_temp!=null&&a.heat_temp!=null&&a.cool_temp-a.heat_temp<n.gap&&(t==="heat_temp"?(a.heat_temp=Math.min(o,n.hi-n.gap),a.cool_temp=a.heat_temp+n.gap):(a.cool_temp=Math.max(o,n.lo+n.gap),a.heat_temp=a.cool_temp-n.gap)),a}function vr(e,t){const s=Ei(t),n=es(s);if(e.length===0||e.some(r=>r.time===n))return null;const i=e.filter(r=>P(r.time)<s),a={...i[i.length-1]??e[e.length-1],time:n,name:"New block"},l=[...e,a].sort((r,d)=>r.time.localeCompare(d.time));return{blocks:l,idx:l.indexOf(a)}}function xr(e,t){return e.length<=1||!e[t]?null:e.filter((s,n)=>n!==t)}function kr(e,t){return N.filter(s=>s!==e).map(s=>[s,t.map(n=>({...n}))])}function Sr(e){const t=new Set(e.map(n=>n.mode));if(t.size!==1)return"Schedule";const[s]=t;return s==="heat_cool"?"Heat and cool schedule":s==="cool"?"Cool schedule":s==="heat"?"Heat schedule":"Schedule"}const Ti=e=>Date.now()-e.draggedAt<300,Ot={sel:null,adding:false,drag:null,draggedAt:0},Rt=46,Er=8,Ar=12,zr=["12A","4A","8A","12P","4P","8P","12A"],tt=e=>e.charAt(0).toUpperCase()+e.slice(1),st=e=>{const[t=0,s=0]=e.split(":").map(Number);return`${(t+11)%12+1}:${String(s).padStart(2,"0")} ${t<12?"AM":"PM"}`},Di=e=>`${P(e)/1440*100}%`,Mi=e=>e==="cool_temp"?"cc":"hc",le=e=>e.stopPropagation();function pn(e){const t=_t(e);return t.length===2?h`<i class="cc">${e.cool_temp??"\u2013"}</i><i class="hc">${e.heat_temp??"\u2013"}</i>`:h`<i class=${t[0]?Mi(t[0]):"oc"}>${t[0]?e[t[0]]??"\u2013":"Off"}</i>`}const Oi=(e,t)=>`${tt(e)} ${st(t.time)}${_t(t).map(s=>`, ${s==="cool_temp"?"cool":"heat"} ${t[s]??"unset"}`).join("")}`;function Tr(e,t,s,n){return e.day(t).map((i,o)=>o===s?n:i)}function ts(e,t,s,n,i){const o=e.day(t)[s],a=zi(o,n,i,e.lim);a!==o&&e.edit(t,Tr(e,t,s,a))}function fn(e,t,s,n){const i=e.day(t),o=Ai(i,s,P(i[s].time)+n);o[s].time!==i[s].time&&e.edit(t,o)}function Dr(e,t,s,n,i){const o=_t(i),a=o.length===2?168:84,l=Math.max(-s*Rt,Math.min(Rt/2-a/2,(N.length-s)*Rt-a)),r=(u,f)=>h`<button
    class="ar"
    aria-label="${u==="cool_temp"?"Cool":"Heat"} ${f>0?"up":"down"}"
    @click=${y=>{le(y),ts(e,t,n,u,f)}}
  ><svg viewBox="0 0 16 16"><polyline points=${f>0?"3,11 8,5 13,11":"3,5 8,11 13,5"}></polyline></svg></button>`,d=u=>{const f=u.target;if(f.closest(".ar"))return;const y=u.currentTarget,x=f.closest(".cir");y.setPointerCapture?.(u.pointerId);const b=e.day(t);e.set({drag:{x0:u.clientX,y0:u.clientY,width:y.parentElement.getBoundingClientRect().width,field:o.length===2?x?.dataset.f??null:o[0]??null,axis:null,base:b,preview:b}})},c=u=>{const f=e.state().drag;if(!f)return;const y=u.clientX-f.x0,x=u.clientY-f.y0;let b=f.axis;if(!b){if(Math.max(Math.abs(y),Math.abs(x))<Er)return;b=Math.abs(x)>Math.abs(y)&&f.field?"y":"x"}u.preventDefault();const M=f.base[n];let $=f.base;if(b==="x"){const m=y/f.width*1440;Math.round(m/15)!==0&&($=Ai(f.base,n,P(M.time)+m))}else{const m=zi(M,f.field,Math.round(-x/Ar),e.lim);$=f.base.map((w,k)=>k===n?m:w)}e.set({drag:{...f,axis:b,preview:$}})},p=()=>{const u=e.state().drag;if(!u)return;e.set({drag:null,...u.axis?{draggedAt:Date.now()}:{}});const f=u.base[n],y=u.preview[n];(f.time!==y.time||f.cool_temp!==y.cool_temp||f.heat_temp!==y.heat_temp)&&e.edit(t,u.preview,true)};return h`<div
    class="pill"
    role="group"
    aria-label=${Oi(t,i)}
    style="left:${Di(i.time)};top:${l}px"
    @pointerdown=${d}
    @pointermove=${c}
    @pointerup=${p}
    @pointercancel=${()=>e.set({drag:null})}
    @click=${u=>{le(u),Ti(e.state())||e.set({sel:null})}}
  >
    ${o.map((u,f)=>h`${f?h`<span class="gap"></span>`:g}${r(u,1)}<span class="cir ${Mi(u)}" data-f=${u}>${i[u]??"\u2013"}</span>${r(u,-1)}`)}
  </div>`}function Mr(e){const{sel:t,adding:s,drag:n}=e.state(),i=d=>n&&t?.day===d?n.preview:e.day(d),o=t?i(t.day)[t.idx]:void 0,a=d=>c=>{if(le(c),!s)return e.set({sel:null});const p=c.currentTarget.getBoundingClientRect(),u=vr(e.day(d),(c.clientX-p.left)/p.width*1440);u&&(e.edit(d,u.blocks),e.set({sel:{day:d,idx:u.idx},adding:false}))},l=d=>{if(le(d),!t)return;const c=xr(e.day(t.day),t.idx);c&&(e.edit(t.day,c),e.set({sel:null}))},r=(d,c,p,u)=>h`<div class="stp">
    <span>${d}</span>
    <div>
      <button aria-label="${d} down" @click=${p}>−</button>
      <b>${c}</b>
      <button aria-label="${d} up" @click=${u}>+</button>
    </div>
  </div>`;return h`<div class="ns" @click=${()=>{t&&!Ti(e.state())&&e.set({sel:null})}}>
    <div class="grid">
      ${N.map((d,c)=>h`<div class="drow ${d===e.today?"today":""} ${t?.day===d?"sel":""}">
        <span class="dl">${tt(d).slice(0,3)}</span>
        <div class="trk ${s?"adding":""}" data-day=${d} @click=${a(d)}>
          ${i(d).map((p,u)=>t?.day===d&&t.idx===u?Dr(e,d,c,u,p):h`<button class="bub" style="left:${Di(p.time)}" aria-label=${Oi(d,p)}
                  @click=${f=>{le(f),e.set({sel:{day:d,idx:u},adding:false})}}>${pn(p)}</button>`)}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${zr.map((d,c)=>h`<span style="left:calc(52px + (100% - 66px) * ${c/6})">${d}</span>`)}
      ${o?h`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${P(o.time)/1440})">${st(o.time)}</div>`:g}
    </div>
    <div class="tools" @click=${le}>
      ${t&&o?h`<span class="sx">
            <button class="a" @click=${()=>e.copyDay(t.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${pn(o)}</span>
            <span>${tt(t.day)} ${st(o.time)}</span>
          </span>`:h`<span></span>`}
      <span class="acts">
        <button class="a ${s?"act":""}" aria-pressed=${s} @click=${()=>e.set({adding:!s,sel:null})}>Add</button>
        <button class="r" ?disabled=${!t||e.day(t.day).length<=1} @click=${l}>Remove</button>
      </span>
    </div>
    <p class="note">${s?"Tap a day row where the new change should go.":"Tap a bubble to change its time or temperature."} The last bubble of a day also covers that day’s early hours.</p>
    ${t&&o?h`<div class="editor" @click=${le}>
          <h3>${tt(t.day)}</h3>
          ${r("Time",st(o.time),()=>fn(e,t.day,t.idx,-15),()=>fn(e,t.day,t.idx,15))}
          ${[..._t(o)].reverse().map(d=>r(d==="heat_temp"?"Heat to":"Cool to",`${o[d]??"\u2013"}\xB0`,()=>ts(e,t.day,t.idx,d,-1),()=>ts(e,t.day,t.idx,d,1)))}
          <button class="all" @click=${()=>e.copyDay(t.day)}>Copy this day to every day</button>
        </div>`:g}
  </div>`}const Or=pt`
  .n-root .ns { background: #f1f1ef; color: #444; }
  .ns .grid { background: #fff; position: relative; }
  .ns .drow { display: flex; align-items: center; height: 46px; border-bottom: 1px solid #dcdcdc; }
  .ns .dl { width: 52px; flex: none; padding-left: 10px; box-sizing: border-box; font-size: 13px; color: #666; }
  .ns .trk { flex: 1; height: 100%; position: relative; background: #efefee; margin-right: 14px; }
  .ns .trk.adding { cursor: copy; }
  .ns .drow.today .dl { font-weight: 700; color: #222; }
  .ns .drow.sel { background: #e6ebf4; }
  .ns .drow.sel .trk { background: #dde2ea; }
  .n-root .ns .bub { position: absolute; top: 50%; width: 30px; height: 30px; margin: -15px 0 0 -15px; border-radius: 50%; overflow: hidden; display: flex; flex-direction: column; font-size: 11.5px; font-weight: 600; color: #fff; text-align: center; line-height: 15px; z-index: 1; }
  .ns .bub i, .ns .mini i { font-style: normal; flex: 1; }
  .ns .bub i:only-child { line-height: 30px; font-size: 13px; }
  .ns .hc { background: #ec6a00; }
  .ns .cc { background: #0055ff; }
  .ns .oc { background: #8d9096; }
  .ns .axis { display: flex; height: 20px; align-items: center; position: relative; font-size: 9.5px; color: #777; font-weight: 600; }
  .ns .axis span { position: absolute; transform: translateX(-50%); }
  .ns .hdl { position: absolute; top: 50%; transform: translate(-50%, -50%); background: #555; color: #fff; border-radius: 10px; padding: 2px 8px; font-size: 11px; font-weight: 600; z-index: 2; white-space: nowrap; }
  .ns .tools { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 16px; font-size: 15px; }
  .ns .sx { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #333; min-width: 0; }
  .ns .mini { width: 24px; height: 24px; border-radius: 50%; overflow: hidden; flex: none; display: flex; flex-direction: column; font-size: 9.5px; font-weight: 600; color: #fff; text-align: center; line-height: 12px; }
  .ns .mini i:only-child { line-height: 24px; }
  .ns .acts { display: flex; gap: 18px; margin-left: auto; flex: none; }
  .n-root .ns .a { color: #1a66e8; }
  .n-root .ns .a.act { font-weight: 700; text-decoration: underline; }
  .n-root .ns .r { color: #e0526a; }
  .n-root .ns .r:disabled { opacity: 0.4; cursor: default; }
  .ns .note { font-size: 13px; color: #777; padding: 4px 16px 12px; margin: 0; line-height: 1.4; }
  .ns .pill { position: absolute; transform: translateX(-50%); width: 38px; border-radius: 19px; background: #8d9096; display: flex; flex-direction: column; align-items: center; padding: 3px 0; z-index: 6; touch-action: none; cursor: grab; box-shadow: 0 2px 6px #0004; user-select: none; -webkit-user-select: none; }
  .ns .pill .cir { width: 30px; height: 30px; border-radius: 50%; color: #fff; font-weight: 600; font-size: 14px; display: grid; place-items: center; }
  .ns .pill .gap { height: 6px; }
  .n-root .ns .ar { width: 34px; height: 24px; display: grid; place-items: center; touch-action: none; }
  .ns .ar svg { width: 16px; height: 16px; stroke: #fff; fill: none; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .ns .editor { background: #fff; border-top: 1px solid #ddd; padding: 12px 16px 18px; }
  .ns .editor h3 { margin: 0 0 10px; font-size: 15px; font-weight: 600; color: #222; }
  .ns .stp { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; font-size: 15px; color: #333; }
  .ns .stp div { display: flex; align-items: center; gap: 14px; }
  .ns .stp b { min-width: 74px; text-align: center; font-size: 17px; }
  .n-root .ns .stp button { width: 40px; height: 40px; border-radius: 50%; border: 1px solid #bbb; font-size: 20px; color: #333; }
  .n-root .ns .all { display: block; margin: 8px 0 0 auto; color: #1a66e8; font-size: 15px; }
`;function mn(e,t){return{prefix:e.prefix,zones:e.zones.map(s=>({...s,climate:s.climate??`climate.${s.slug}`})),seasons:e.seasons,fanGuard:e.features.fan_guard,ecoPreset:xe(e.features),offPeakEntity:B(e.features)?.entity??null,steering:e.features.steering===true,weatherEntity:e.weather_entity,units:e.units??"F",log:t}}const Rr=new Set(["template","history_stats","statistics"]);async function Ct(e,t){const{objectId:s}=we(t);try{const i=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.unique_id;if(typeof i=="string"&&i)return i}catch{}return s}async function Cr(e,t){try{const s=await e.callWS({type:"config_entries/get_single",entry_id:t}),n=s?.config_entry?.domain??s?.domain;if(typeof n=="string"&&n)return n}catch{}try{const s=await e.callWS({type:"config_entries/get"}),n=Array.isArray(s)?s.find(i=>i?.entry_id===t):void 0;if(typeof n?.domain=="string"&&n.domain)return n.domain}catch{}return null}const Ri=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function J(e){return e instanceof Error?e.message:e&&typeof e=="object"?JSON.stringify(e):String(e)}function $s(e){const t=e,s=t?.status_code??t?.status;return s!=null?Number(s)===404:/\b404\b|not.found/i.test(J(e))}function Nr(e){if(!$s(e))return false;const t=e?.body,s=`${J(e)} ${typeof t=="string"?t:t?JSON.stringify(t):""}`;return/invalid entry/i.test(s)}async function Lr(e,t){if(!e.callApi)return true;try{return await e.callApi("GET",`states/${t}`),true}catch(s){return!Ir(s)}}function Ir(e){const t=e;if(!(t&&(t.status_code===404||t.status===404)))return false;const s=e?.body,n=`${J(e)} ${typeof s=="string"?s:s?JSON.stringify(s):""}`;return/entity not found/i.test(n)}function we(e){const t=e.indexOf(".");return{domain:e.slice(0,t),objectId:e.slice(t+1)}}function Ci(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function nt(e,t){const s=Pe(e,t.prefix,t.zones.map(n=>n.slug),t.seasons.map(n=>n.key));return s?.zone?t.zones.find(n=>n.slug===s.zone)??null:null}async function Ze(e,t,s,n){const i=`${t}.${Ci(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.config_entry_id===n)return r}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}throw new Error(`Could not locate the entity created by flow entry ${n} (expected around ${i})`)}async function Ge(e,t,s,n){if(t===s)return;let i;for(let o=0;o<3;o++)try{await e.callWS({type:"config/entity_registry/update",entity_id:t,new_entity_id:s}),n.log(`Renamed ${t} -> ${s}`);return}catch(a){i=a,await new Promise(l=>setTimeout(l,400*(o+1)))}throw new Error(`Could not rename ${t} to its contract id ${s} (${i instanceof Error?i.message:"registry error"})`)}async function Pr(e,t){try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),t.log("Created label mzcs")}catch{}}async function ss(e,t){try{const n=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.labels??[];n.includes("mzcs")||await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...n,"mzcs"]})}catch{}}async function ns(e,t,s,n){const i=`automation.${Ci(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.unique_id===t){await ss(e,r);return}}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}n.log(`NOTE: could not resolve the entity for automation ${t} to label it - the next Apply adopts it`)}function Fr(e,t){for(const s in e.states)if(s.startsWith("automation.")&&e.states[s]?.attributes.id===t)return s;return null}async function Ye(e,t,s,n){if(!e.callApi)throw new Error("callApi unavailable");let i=await e.callApi("POST","config/config_entries/flow",{handler:t,show_advanced_options:true});const o={...n};for(let a=0;a<8;a++){if(i.type==="create_entry"){const l=i.result?.entry_id;if(!l)throw new Error(`Flow ${t}: created an entry but returned no entry_id`);return l}if(i.type==="menu"){if(!s)throw new Error(`Flow ${t}: unexpected menu`);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,{next_step_id:s});continue}if(i.type==="form"){const l=(i.data_schema??[]).map(d=>d.name),r={};for(const d of l)d in o&&(r[d]=o[d],delete o[d]);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,r);continue}throw new Error(`Flow ${t}: unhandled step type ${i.type}`)}throw new Error(`Flow ${t}: did not complete`)}function jr(e,t,s,n){const{objectId:i}=we(e),o=String(t.name??i),a=s.prefix;if(e.startsWith("sensor.")&&t.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${String(t.source)}', 'current_temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(e.startsWith("binary_sensor.")&&t.source==="hvac_action"){const l=nt(e,s);if(!l)return null;const r=typeof t.power=="string"&&t.power?t.power:null,d=t.running??{},c=$=>typeof $=="number"&&Number.isFinite($)?String($):null,p=c(d.power_w)??`states('${O("run_power_w",a)}') | float(100)`,u=c(d.delta_deg)??`states('${O("run_delta_deg",a)}') | float(1)`,f=c(d.trend_rate)??`states('${O("run_trend_rate",a)}') | float(0.5)`,y=r?String(n?.states[r]?.attributes.unit_of_measurement??""):"",x=/^kw$/i.test(y.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,b=typeof t.trend_minutes=="number"&&t.trend_minutes>0?Math.round(t.trend_minutes):15,M=`(states('${D("room_trend",a,l.slug)}') | float(0)) * ${60/b}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:o,state:r?`{{ ${x} > (${p}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${u}) and ${M} <= -(${f})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${u}) and ${M} >= (${f})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(e.startsWith("sensor.")&&t.model==="runtime_mirror"){const l=nt(e,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ states('sensor.${a}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(e.startsWith("sensor.")&&t.model==="runtime_expected"){const l=nt(e,s);if(!l)return null;const r=s.units==="C"?"((tr | float) - 24) / 5":"((tr | float) - 75) / 10";return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set raw = states('input_text.${a}_${l.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${a}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${r} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,unit_of_measurement:"h",state_class:"measurement"}}}if(e===`sensor.${a}_next_block`){const l=`input_select.${a}_season`,r=`[${s.seasons.map(d=>`'${String(d.key)}'`).join(", ")}]`;return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set season = ${_s(s.seasons)}.get(states('${l}'), states('${l}') | lower) %}{% set others = ${r} | reject('eq', season) | select('search', '_' ~ season ~ '$') | list %}{% set ns = namespace(ids=states.schedule | selectattr('entity_id', 'search', '^schedule\\.${a}_[a-z0-9_]+_' ~ season ~ '$') | list) %}{% if others %}{% set ns.ids = ns.ids | rejectattr('entity_id', 'search', '_(' ~ (others | join('|')) ~ ')$') | list %}{% endif %}{% set evs = ns.ids | map(attribute='attributes.next_event') | reject('none') | list %}{{ evs | min if evs | count > 0 else 'unknown' }}`}}}return e===`sensor.${a}_outdoor_temp`&&t.source==="weather"&&s.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${s.weatherEntity}', 'temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function it(e,t){const s=t.prefix;if(e===`${s}_mzcs_engine`)return Vn(s,t.zones,t.seasons,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.steering??false);const n=e.match(new RegExp(`^${s}_mzcs_room_(.+)$`));if(n){const o=t.zones.find(a=>a.slug===n[1]);return o?.rooms?.length?Xn(s,o,t.seasons,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.units??"F"):null}if(e===`${s}_mzcs_watchdog`)return ei(s);if(e===`${s}_mzcs_runtime_learning`)return Qn(s,t.zones,t.units??"F");if(e===`${s}_mzcs_runtime_alert`)return ti(s,t.zones);const i=e.match(new RegExp(`^${s}_mzcs_fan_timer_(.+)$`));if(i){const o=t.zones.find(a=>a.slug===i[1]);return o?Jn(s,o,t.fanGuard):null}return null}async function Wr(e,t,s,n=()=>{}){const i=r=>{const d={kind:"config_entry",entryId:r,registered:true};return n(d),d},o={...t.spec,...t.meta??{}};if(t.id.startsWith("automation:")){const r=t.id.slice(11),d=it(r,s);if(!d)return s.log(`SKIP ${t.id} - no payload generator`),null;let c=null;try{c=await e.callApi("GET",`config/automation/config/${r}`)}catch(p){if(!$s(p))throw new Error(`Could not verify whether ${t.id} already exists: ${J(p)}`);c=null}if(c){const p=ee(c.description);return p&&ke(c)===p?(await e.callApi("POST",`config/automation/config/${r}`,d),await ns(e,r,String(d.alias),s),s.log(`Recreated ${t.id} (existed in storage, pristine)`),{kind:"automation",automationId:r,preexisted:true}):(s.log(`KEEP ${t.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return n({kind:"automation",automationId:r,registered:true}),await e.callApi("POST",`config/automation/config/${r}`,d),await ns(e,r,String(d.alias),s),{kind:"automation",automationId:r,registered:true}}const{domain:a,objectId:l}=we(t.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(a)){const r=String(o.name??l),d={};if(a==="timer"&&Object.assign(d,{restore:o.restore??true,duration:"0:30:00"}),a==="input_select"&&Object.assign(d,{options:o.options??["-"]}),a==="input_text"&&Object.assign(d,{max:typeof o.max=="number"?o.max:255}),a==="input_number"&&Object.assign(d,{min:o.min??0,max:o.max??100,step:o.step??1,...o.unit?{unit_of_measurement:o.unit}:{}}),a==="schedule"){const u=o.week;for(const f of Ri)d[f]=u?.[f]??[]}const p=(await e.callWS({type:`${a}/create`,...d,name:l}))?.id??l;if(p!==l){try{await e.callWS({type:`${a}/delete`,[`${a}_id`]:p})}catch{s.log(`WARN: could not remove stray ${a} item ${p}`)}throw new Error(`HA assigned id "${p}" instead of "${l}" for ${t.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(r!==p)try{await e.callWS({type:`${a}/update`,[`${a}_id`]:p,...d,name:r})}catch{s.log(`NOTE: created ${t.id} but could not set its display name to "${r}"`)}if(a==="input_number"&&typeof o.seed=="number")try{await e.callService("input_number","set_value",{entity_id:t.id,value:o.seed})}catch{s.log(`NOTE: created ${t.id} but could not seed its default value ${o.seed}`)}if(a==="input_boolean")try{await e.callService("input_boolean","turn_off",{entity_id:t.id})}catch{s.log(`NOTE: created ${t.id} but could not confirm it starts OFF - check the zone switch before enabling`)}return{kind:"collection",domain:a,itemId:p}}if(t.kind==="template_sensor"||t.kind==="stats_sensor"){if(t.kind==="stats_sensor"){const p=String(o.name??l);if(o.model==="statistics_mean"){if(!s.weatherEntity)return s.log(`SKIP ${t.id} - no weather entity configured (CDD learning stays off)`),null;const x=await Ye(e,"statistics",null,{name:p,entity_id:`sensor.${s.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),b=i(x);return await Ge(e,await Ze(e,"sensor",p,x),t.id,s),b}const u=nt(t.id,s);if(!u)return s.log(`SKIP ${t.id} - no zone match`),null;if(o.model==="statistics_change"){const x=typeof o.minutes=="number"&&o.minutes>0?Math.round(o.minutes):15,b=await Ye(e,"statistics",null,{name:p,entity_id:D("room_temp",s.prefix,u.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(x/60),minutes:x%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),M=i(b);return await Ge(e,await Ze(e,"sensor",p,b),t.id,s),M}const f=await Ye(e,"history_stats",null,{name:p,entity_id:`binary_sensor.${s.prefix}_${u.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),y=i(f);return await Ge(e,await Ze(e,"sensor",p,f),t.id,s),y}const r=jr(t.id,o,s,e);if(!r)return o.source==="weather"&&!s.weatherEntity?s.log(`SKIP ${t.id} - no weather entity configured`):s.log(`SKIP ${t.id} - not flow-creatable`),null;const d=await Ye(e,r.handler,r.menu,r.fields),c=i(d);return await Ge(e,await Ze(e,r.domain,String(r.fields.name),d),t.id,s),c}return s.log(`SKIP ${t.id} - unsupported kind ${t.kind}`),null}async function Hr(e,t,s){for(const n of[...t].reverse())try{n.kind==="collection"?await e.callWS({type:`${n.domain}/delete`,[`${n.domain}_id`]:n.itemId}):n.kind==="automation"?await e.callApi("DELETE",`config/automation/config/${n.automationId}`):n.kind==="config_entry"&&n.entryId&&await e.callApi("DELETE",`config/config_entries/entry/${n.entryId}`),s.log(`Rolled back ${n.itemId??n.automationId??n.entryId}`)}catch{if(n.kind==="automation"&&await ce(e,n.automationId).catch(()=>{})===null)continue;s.log(`ROLLBACK FAILED for ${n.itemId??n.automationId??n.entryId} - remove manually`)}}async function Ur(e,t,s,n){const i=Array.isArray(t.spec.options)?t.spec.options.map(String):null,o=Array.isArray(t.from?.options)?t.from.options.map(String):null,a=e.states[t.id]?.state;if(!i||typeof a!="string"||i.includes(a))return;const l=o?o.indexOf(a):-1,r=o?o.filter((d,c)=>d!==i[c]).length:1/0;if(o&&o.length===i.length&&l>=0&&r===1&&n)try{await e.callService("input_select","select_option",{entity_id:t.id,option:i[l]}),s.log(`Re-selected "${i[l]}" on ${t.id} (was "${a}") so the active season survives its rename`);return}catch{}s.log(`NOTE: ${t.id} was set to "${a}", which is no longer an option - Home Assistant falls back to "${i[0]}". Re-select the intended season.`)}async function ce(e,t){try{return await e.callApi("GET",`config/automation/config/${t}`)}catch(s){if($s(s))return null;throw s}}function gn(e,t){const s=e.zones.map(n=>t.includes(n.slug)?{...n,rooms:n.rooms?.length?n.rooms:[{label:"",entity:""}]}:e.steering?n:{...n,rooms:void 0});return{...e,steering:true,zones:s}}async function Br(e,t,s,n){for(const[i,o]of[[`${n.prefix}_mzcs_engine`,false],[`${n.prefix}_mzcs_steering`,true],...s.map(a=>[a,false])]){let a;try{a=await ce(e,i)}catch(r){return`${i} could not be read (${J(r)})`}if(!a)continue;const l=ee(a.description);if(!(l&&ke(a)===l))return`${i} was customized and may write a thermostat that room control writes; restore or delete it, then run Apply again`;if(o&&!t.delete.some(r=>r.id===`automation:${i}`))return`${i} still exists and this plan does not remove it`}return null}async function ut(e,t,s,n=false){const i={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},o=[];let a=null,l=[];const r=`${s.prefix}_mzcs_engine`;let d=false;const c=async()=>{if(a)try{const m=[];for(const _ of s.zones)_.rooms?.length&&await ce(e,`${s.prefix}_mzcs_room_${_.slug}`).catch(()=>true)&&m.push(_.slug);const w=await ce(e,r).catch(()=>"unreadable");s.log(`snapshot before restore ${r}: ${JSON.stringify(w)}`);const k=m.length?it(r,gn({...s,steering:false},m)):a;await e.callApi("POST",`config/automation/config/${r}`,k),m.length?s.log(`LEFTOVER ROOM AUTOMATIONS for ${m.join(", ")}: they still exist, so ${r} does NOT schedule those zones. It schedules the others. Run Apply again, or delete those automations.`):(d&&i.updated--,s.log(`RESTORED ${r} to its previous config; it schedules these zones again. Run Apply again to retry room control.`))}catch(m){s.log(`RESTORE FAILED for ${r} (${J(m)}): check it, or zones with room sensors may have NO scheduled writes. Previous config: ${JSON.stringify(a)}`)}};let p="create";const u=m=>m.id.startsWith(`automation:${s.prefix}_mzcs_room_`),f=m=>`${s.prefix}_mzcs_room_${m}`;l=t.create.filter(u).map(m=>m.id.slice(11));const y=l.length>0||[...t.adopt,...t.update,...t.noop].some(u),x=[...t.create,...t.update].some(m=>m.id===`automation:${r}`),b=y||x||(n?t.delete.some(m=>!u(m)):t.delete.length>0),M=new Map;for(const m of b?s.zones:[])try{const w=await ce(e,f(m.slug));w&&M.set(m.slug,w)}catch(w){return s.log(`REFUSED: ${f(m.slug)} could not be read (${J(w)}), so it is unknown who writes that thermostat. Nothing was changed; run Apply again.`),{...i,ok:false}}await Pr(e,s);const $=async m=>(s.log(`REFUSED: ${m}. Two writers on one thermostat are never allowed; no room-control automation was created.`),await c(),{...i,ok:false});if(y){const m=await Br(e,t,l,s);if(m)return $(m)}if(b){const m=new Set([...t.delete.filter(u).map(v=>v.id.slice(`automation:${f("")}`.length)),...[...M.keys()].filter(v=>!(s.steering&&s.zones.find(S=>S.slug===v)?.rooms?.length))]),w=[];let k="",_=false;for(const v of m){let S=M.get(v);const A=t.delete.filter(C=>C.id===`automation:${f(v)}`);if(A.length){const C=await ut(e,{create:[],adopt:[],update:[],delete:A,noop:[]},s,true);i.deleted+=C.deleted,i.skipped+=C.skipped,i.ok&&=C.ok,t={...t,delete:t.delete.filter(U=>!A.includes(U))},S=await ce(e,f(v)).catch(()=>{})}S!==null&&(w.push(v),S?k+=JSON.stringify(S):_=true)}if(w.length){const v=t.delete.filter(S=>!S.id.startsWith("automation:")&&(_||new RegExp(`${S.id}(?![a-z0-9_])`).test(k)));for(const S of v)s.log(`KEEP ${S.id} - its room automation still exists`);i.skipped+=v.length,t={...t,delete:t.delete.filter(S=>!v.includes(S))},s.log(y||x?`LEFTOVER ROOM AUTOMATIONS for ${w.join(", ")}: the engine does NOT schedule those zones. Delete them, then run Apply again.`:`LEFTOVER ROOM AUTOMATIONS for ${w.join(", ")}: this Apply does not rewrite the engine, so the engine AND the room automation may both be writing those zones. Delete them, then run Apply again.`),s=gn(s,w),i.ok=false}}if(y){const m=`automation:${r}`,w=`automation:${s.prefix}_mzcs_steering`;try{const _=it(r,s),v=await ce(e,r);(!v||ee(v.description)!==ee(_.description))&&(v?(a=v,s.log(`snapshot ${r}: ${JSON.stringify(v)}`)):(s.log(`snapshot ${r}: no engine before`),o.push({kind:"automation",automationId:r})),await e.callApi("POST",`config/automation/config/${r}`,_),v?(d=true,i.updated++,s.log(`Regenerated ${m} (room-control zones move to their own automations)`)):(await ns(e,r,String(_.alias),s),i.created++,s.log(`Created ${m}`)))}catch(_){return $(`${r} could not be updated (${J(_)})`)}const k={create:[],adopt:[],update:[],delete:t.delete.filter(_=>_.id===w),noop:[]};if(k.delete.length){const _=await ut(e,k,s);if(i.deleted+=_.deleted,i.skipped+=_.skipped,!_.ok||_.deleted!==k.delete.length)return $("the old steering automation could not be removed")}t={...t,create:t.create.filter(_=>_.id!==m),update:t.update.filter(_=>_.id!==m),delete:t.delete.filter(_=>_.id!==w)}}try{for(const m of t.create){const w=await Wr(e,m,s,k=>o.push(k));if(w)!w.preexisted&&!w.registered&&o.push(w),i.created++,s.log(`Created ${m.id}`),m.id.startsWith("automation:")||await ss(e,m.id);else{if(l.includes(m.id.slice(11)))throw new Error(`${m.id} was not created`);i.skipped++}}p="adopt";for(const m of t.adopt){const w=m.id.startsWith("automation:")?Fr(e,m.id.slice(11)):m.id;w&&await ss(e,w),i.adopted++,s.log(`Adopted ${m.id}`)}p="update";for(const m of t.update)if(m.kind==="helper"){const{domain:w}=we(m.id),{unit:k,..._}=m.spec,v={..._,...k?{unit_of_measurement:k}:{}};try{const S=await Ct(e,m.id);if(await e.callWS({type:`${w}/update`,[`${w}_id`]:S,...v}),i.updated++,s.log(`Updated ${m.id}`),w==="input_select"){const A=![...t.create,...t.delete].some(C=>C.id.startsWith("schedule."));await Ur(e,m,s,A)}}catch{i.skipped++,s.log(`SKIP update ${m.id} - not updatable`)}}else if(m.kind==="automation"&&e.callApi){const w=m.id.slice(11),k=it(w,s);if(!k)i.skipped++,s.log(`KEEP ${m.id} - no generator for this automation`);else{let _=false;try{const v=await e.callApi("GET",`config/automation/config/${w}`),S=ee(v?.description);S&&ke(v)===S?(_=true,await e.callApi("POST",`config/automation/config/${w}`,k),i.updated++,s.log(`Regenerated ${m.id} (config changed; automation was untouched)`)):(i.skipped++,s.log(`KEEP ${m.id} - customized since generation; review it manually`))}catch{i.skipped++,_&&w===r&&(i.ok=false),s.log(`KEEP ${m.id} - could not read or write its config`)}}}else if((m.kind==="template_sensor"||m.kind==="stats_sensor")&&e.callWS)try{await e.callWS({type:"config/entity_registry/update",entity_id:m.id,name:String(m.spec.name??"")}),i.updated++,s.log(`Renamed ${m.id} to "${String(m.spec.name)}"`)}catch{i.skipped++,s.log(`SKIP update ${m.id} - could not set its display name`)}else if(m.kind==="schedule"&&e.callWS){const{objectId:w}=we(m.id);try{const k=await Ct(e,m.id),v=(await e.callWS({type:"schedule/list"})).find(A=>A.id===k);if(!v)throw new Error(`no storage item "${k}"`);const S={};for(const A of Ri)S[A]=v[A]??[];await e.callWS({type:"schedule/update",schedule_id:k,name:String(m.spec.name??w),...S}),i.updated++,s.log(`Renamed ${m.id} to "${String(m.spec.name)}" (blocks preserved)`)}catch(k){i.skipped++,s.log(`SKIP update ${m.id} - could not rename without touching its blocks (${J(k)})`)}}else i.skipped++,s.log(`KEEP ${m.id} - ${m.kind} updates never overwrite existing content`);p="delete";for(const m of t.delete){if(m.id.startsWith("automation:")){const w=m.id.slice(11);let k=null;try{k=await e.callApi("GET",`config/automation/config/${w}`)}catch{k=null}if(!k){i.skipped++,s.log(`SKIP delete ${m.id} - config not readable`);continue}const _=ee(k.description);if(!(_&&ke(k)===_)){i.skipped++,s.log(`KEEP ${m.id} - customized or unsigned; delete it manually if intended`);continue}s.log(`snapshot ${w}: ${JSON.stringify(k)}`),await e.callApi("DELETE",`config/automation/config/${w}`)}else if(m.kind==="template_sensor"||m.kind==="stats_sensor"){let w,k=false;try{w=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[m.id]}))?.[m.id]?.config_entry_id,k=true}catch{w=void 0}if(!w){if(k&&!await Lr(e,m.id)){i.deleted++,s.log(`Already removed ${m.id} - Home Assistant deleted it together with its source helper`);continue}i.skipped++,s.log(`SKIP delete ${m.id} - no owning config entry found; remove it manually`);continue}const _=await Cr(e,w);if(!_||!Rr.has(_)){i.skipped++,s.log(`KEEP ${m.id} - its config entry ${w} belongs to "${_??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}s.log(`snapshot ${m.id}: config entry ${w} (${_})`);try{await e.callApi("DELETE",`config/config_entries/entry/${w}`)}catch(v){if(!Nr(v))throw v;i.deleted++,s.log(`Already removed ${m.id} - config entry ${w} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:w}=we(m.id),k=await Ct(e,m.id),_=Pe(m.id,s.prefix,s.zones.map(v=>v.slug),s.seasons.map(v=>v.key));if(_?.cls==="room_override_timer"&&_.zone){try{await e.callService("timer","cancel",{entity_id:m.id})}catch{}try{await e.callService("input_text","set_value",{entity_id:D("applied_block_marker",s.prefix,_.zone),value:""}),s.log(`Released steering override for ${_.zone} before deleting its timer`)}catch{s.log(`NOTE: could not clear ${_.zone}'s applied-block marker before deleting its timer`)}}if(w==="schedule")try{const S=(await e.callWS({type:"schedule/list"})).find(A=>A.id===k);S&&s.log(`snapshot ${k}: ${JSON.stringify(S)}`)}catch{s.log(`NOTE: could not snapshot ${m.id} before delete`)}else{const v=e.states[m.id];s.log(`snapshot ${m.id}: state=${JSON.stringify(v?.state??null)} attributes=${JSON.stringify(v?.attributes??{})}`)}await e.callWS({type:`${w}/delete`,[`${w}_id`]:k})}i.deleted++,s.log(`Deleted ${m.id}`)}}catch(m){i.ok=false,s.log(`ERROR during ${p}: ${m instanceof Error?m.message:String(m)} - rolling back this run's creates. Already-applied updates/deletes from this run are NOT reverted; see the log above for what landed.`),await Hr(e,o,s),await c()}return i}const Kr=1e3,Ni=3e4,Nt=(e,t)=>e!==null&&t!==null&&Math.abs(e-t)<.05,qr=(e,t)=>t.setpoint!==null?Nt(e.setpoint,t.setpoint):Nt(e.targetLow,t.targetLow)&&Nt(e.targetHigh,t.targetHigh);function Li(e,t,s,n){return!!t&&t.entity===s&&t.mode===e.mode&&n-t.at<=Ni&&!qr(e,t)}function Zr(e,t,s,n){return Li(e,t,s,n)?t.setpoint!==null?{...e,setpoint:t.setpoint}:{...e,targetLow:t.targetLow,targetHigh:t.targetHigh}:e}const _n=5;function Gr(e,t,s,n,i,o=true){if(!o)return{status:"noweather",label:"no weather entity"};if(i.samples<_n||!Number.isFinite(t)||t<=0){const c=Math.max(0,_n-i.samples);return{status:"learning",label:c>0?`learning \xB7 ${c} more ${c===1?"day":"days"}`:"learning"}}if(!Number.isFinite(e)||n<6)return{status:"pending",label:""};const a=Math.min(n,24)/24,l=t*a,r=l*(1+s/100),d=Math.max(.5,3*(Number.isFinite(i.scale)?i.scale:0)*a);return e>r&&e-l>d?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const Ii=1,Lt={v:Ii,w:0,st:0,sy:0,stt:0,sty:0,n:0,sc:0,ch:0,cl:0,d:"",y:0,e:0,z:0,a:"",s:""};function W(e,t=0){const s=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(s)?s:t}function Yr(e){if(typeof e!="string"||!e.startsWith("{"))return{...Lt};let t;try{t=JSON.parse(e)}catch{return{...Lt}}if(!t||typeof t!="object")return{...Lt};const s=t.a;return{v:W(t.v,Ii),w:W(t.w),st:W(t.st),sy:W(t.sy),stt:W(t.stt),sty:W(t.sty),n:Math.max(0,Math.round(W(t.n))),sc:W(t.sc),ch:W(t.ch),cl:W(t.cl),d:typeof t.d=="string"?t.d:"",y:W(t.y),e:W(t.e),z:W(t.z),a:s==="spike"||s==="drift_up"||s==="drift_down"?s:"",s:typeof t.s=="string"?t.s:""}}const yn=/^([01]\d|2[0-3]):[0-5]\d$/,ne=1440;function It(e){const[t,s]=e.split(":").map(Number);return t*60+s}function bn(e){if(e>=ne)return"24:00:00";const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:00`}function wn(e){const t=String(e??""),s=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(t);if(!s)return;const n=Number(s[1]),i=Number(s[2]);if(n===24&&i===0)return ne;if(!(n>23||i>59))return n*60+i}function se(e){const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function $n(e,t){return`${se(e)}-${t>=ne?"24:00":se(t)}`}function Vr(e){for(const i of e){if(!yn.test(i.from))throw new Error(`Bad start time "${i.from}".`);const o=(i.to??"").trim();if(o&&!yn.test(o))throw new Error(`Bad end time "${o}".`);if(o&&o===i.from)throw new Error(`A daypart starting at ${i.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=new Set;for(const i of t){if(s.has(i.from))throw new Error("Two dayparts start at the same time - give each its own start.");s.add(i.from)}const n=[];for(let i=0;i<t.length;i++){const o=t[i],a=It(o.from),l=(o.to??"").trim();if(!l){const d=t[i+1],c=d?It(d.from):ne;n.push({start:a,end:c,sensor:o.sensor,row:$n(a,c)});continue}const r=l==="00:00"?ne:It(l);if(r>a)n.push({start:a,end:r,sensor:o.sensor,row:$n(a,r)});else{const d=`${se(a)}-${se(r)}`;n.push({start:a,end:ne,sensor:o.sensor,row:d}),n.push({start:0,end:r,sensor:o.sensor,row:d})}}n.sort((i,o)=>i.start-o.start||i.end-o.end);for(let i=1;i<n.length;i++){const o=n[i-1],a=n[i];if(a.start<o.end)throw new Error(`Dayparts overlap: ${o.row} and ${a.row}. Shorten one of them so no minute belongs to two dayparts.`)}return n.map(i=>({from:bn(i.start),to:bn(i.end),data:{sensor:i.sensor}}))}function Jr(e){const t=[];for(const a of e??[]){const l=wn(a?.from),r=wn(a?.to);l===void 0||r===void 0||r<=l||t.push({start:l,end:r,sensor:String(a?.data?.sensor??"thermostat")})}t.sort((a,l)=>a.start-l.start);const s=t.find(a=>a.start===0),n=t.find(a=>a.end===ne),i=[];let o;s&&n&&s!==n&&s.sensor===n.sensor&&s.end<n.start&&(i.push({from:se(n.start),to:se(s.end),sensor:s.sensor}),o=s);for(const a of t)o&&(a===s||a===n)||i.push({from:se(a.start),...a.end>=ne?{}:{to:se(a.end)},sensor:a.sensor});return i.sort((a,l)=>a.from.localeCompare(l.from))}const Xr=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Qr(e){const t={};for(const s of Xr)t[s]=e;return t}const vs={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},is={cobalt:{label:"Cobalt",tokens:vs},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},Pt="cobalt",os=/^#[0-9a-f]{6}$/i,ht=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function vn(e){return`custom:${ht.map(t=>e[t]).join(",")}`}function el(e){return ht.every(s=>os.test(e[s]))?{...e}:{...vs}}function xn(e){const t={presetKey:Pt,tokens:is[Pt].tokens};if(!e)return t;const s=e==="nest-blue"?Pt:e,n=is[s];if(n)return{presetKey:s,tokens:n.tokens};if(e.startsWith("custom:")){const i=e.slice(7).split(",");if(i.length===5&&i.every(o=>os.test(o.trim()))){const[o,a,l,r,d]=i.map(c=>c.trim().toLowerCase());return{presetKey:"custom",tokens:{...vs,accent:o,accentBright:a,good:l,warn:r,bad:d}}}if(i.length===ht.length&&i.every(o=>os.test(o.trim())))return{presetKey:"custom",tokens:Object.fromEntries(ht.map((a,l)=>[a,i[l].trim().toLowerCase()]))}}return t}const Pi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function kn(e){const t={};for(const s of Pi)Array.isArray(e[s])&&(t[s]=e[s]);return t}async function tl(e,t,s,n,i){const o=K(t,s,n),a=Z(t,s,n);if(!ni(i))return{status:"custom",id:o};if(!e.callWS)return{status:"error",id:o,error:"Home Assistant connection unavailable."};try{const l=await e.callWS({type:"schedule/list"}),r=l.find(u=>u.id===a.split(".")[1]),d=l.find(u=>u.id===o.split(".")[1]);if(!d)return{status:"absent",id:o};if(!r)throw new Error(`the season schedule (${a}) could not be read`);const c=Oo(kn(r),i);if(!c)return{status:"custom",id:o};if(Ro(c,kn(d)))return{status:"unchanged",id:o};const p={type:"schedule/update",schedule_id:String(d.id),name:String(d.name??o.split(".")[1])};for(const u of Pi)p[u]=c[u]??[];return await e.callWS(p),{status:"written",id:o}}catch(l){return{status:"error",id:o,error:l instanceof Error?l.message:String(l)}}}async function Ft(e,t,s){const n=[];for(const{zone:i,season:o}of s){const a=e.states[D("holiday_source",t,i)]?.state??ue;n.push(await tl(e,t,i,o,a))}return n}function jt(e){const t=e.filter(a=>a.status==="written").length,s=e.filter(a=>a.status==="unchanged").length,n=e.filter(a=>a.status==="custom").length,i=e.filter(a=>a.status==="error");if(!t&&!s&&!n&&!i.length)return null;const o=[];return t&&o.push(`${t} holiday schedule${t===1?"":"s"} updated`),s&&o.push(`${s} unchanged`),n&&o.push(`${n} ${Y.toLowerCase()} (left as edited)`),i.length&&o.push(`${i.length} could not be synced: ${i.map(a=>a.error).join("; ")}`),o.join(", ")}const Fi=2,ji=4;function sl(e,t=Fi,s=ji){const n=Math.abs(e);return n<=t?"green":n<=s?"amber":"red"}function Wt(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function nl(e){const t=Math.round(e);return`${t>0?"+":""}${t}\xB0`}function il(e,t){let s=e!=null&&e>0?e:Fi,n=t!=null&&t>0?t:ji;return n<=s&&(n=s+1),{greenMax:s,amberMax:n}}function ol(e){const t=e.default_mode;return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:t,cool_temp:t==="heat"?null:t==="heat_cool"?84:78,heat_temp:t==="heat"?68:t==="heat_cool"?66:null}]}}}function al(e,t){const s={};for(const n of e){s[n]={};for(const i of t)s[n][i.key]=ol(i)}return s}const Me="Thermostat";function Sn(e){try{const t=JSON.parse(e??"");return t&&typeof t=="object"?t:{}}catch{return{}}}function rl(e,t,s,n=Date.now()/1e3){const i=rt(s.room_sensors);if(!s.name)return null;const o=R(s.name),a=e.states[D("room_state",t,o)];if(!a)return null;const l=D("target_room_select",t,o),r=D("room_hold",t,o),d=Sn(a.state),c=Sn(e.states[r]?.state),p=(c.until??0)>n?c:{},u=String(d.k??"").split("|"),f=e.states[D("zone_enabled",t,o)]?.state==="on",y=f&&u.length>=3,x=e.states[s.entity],b=y?u[0]:String(x?.state??""),M=b==="heat_cool",$=x?.attributes??{},m=y?u.slice(1,-1).map(Number):(M?[$.target_temp_low,$.target_temp_high]:[$.temperature]).map(Number),w=f&&["heat","cool","heat_cool"].includes(b)&&!["off","eco","guard","noblock"].includes(d.x??"");return{selectId:l,holdId:r,selected:e.states[l]?.state??Me,labels:new Map(i.map(k=>[k.entity,k.label])),st:d,hold:p,enabled:f,controlled:y,holds:w,mode:b,heat:b==="cool"?null:(y?p.h:null)??m[0],cool:b==="heat"?null:(y?p.c:null)??m[m.length-1]}}function ll(e,t){if(!t?.controlled)return e;const s=t.mode==="heat_cool";return{...e,setpoint:s?null:t.mode==="heat"?t.heat:t.cool,targetLow:s?t.heat:null,targetHigh:s?t.cool:null}}function En(e){if(!e?.controlled||e.st.x==="silent"||e.st.x==="range")return"";for(const[t,s]of e.labels)if(s===e.selected)return t;return""}function cl(e,t,s,n,i){const o={h:e.hold.h??null,c:e.hold.c??null,[t]:s,until:n};if(e.mode==="heat_cool"){const a=t==="h"?s:e.heat;if((t==="c"?s:e.cool)-a<ie(i).gap)return null}return JSON.stringify(o)}function An(e){const t=[],s=e.selected,n=e.st.x;if(n==="gap"&&t.push("Heat and cool targets are too close together to apply."),n==="nodata"&&t.push("Nothing to write: the schedule block has no temperature for the thermostat's mode, or the thermostat's setpoint is unreadable."),n==="limit"&&t.push("The target is outside what the thermostat can reach."),e.enabled&&!e.holds){const l={off:"The schedule block or the thermostat is off",eco:"Eco is on",guard:"The guard entity is on",noblock:"No schedule block is in force"}[n??""]??"The thermostat is not in a mode that takes a target";l&&t.push(`${l}, so + and - are unavailable.`)}if(!e.controlled)return t;n==="silent"?t.push(`${s} has not reported. Using the thermostat until it does.`):n==="range"?t.push(`${s} reads out of range. Using the thermostat.`):n==="capped"?t.push("The adjustment for this room is at its limit."):n==="error"&&t.push("The thermostat did not confirm the last change.");const i=[e.heat,e.cool].filter(a=>a!==null),o=e.st.c??[];return o.length&&o.join()!==i.join()&&t.push(`Thermostat set to ${o.join(" \xB7 ")}\xB0.`),t}const zn=e=>e?"On":"Off";function dl(e){let t;try{t=gt(e)}catch{t=e}const s=(t.zones??[]).map(u=>{const f=j(u.room_sensors),y=f.length===0?"no room sensors":f.map(m=>`${m.name??m.entity}${m.last_seen?" (last-seen \u2713)":""}`).join(", "),x=typeof u.power_entity=="string"?u.power_entity.trim():"",b=typeof u.guard_entity=="string"?u.guard_entity.trim():"",M=x?bs(u.running):null,$=M?` \xB7 running: ${[M.power_w!=null?`${M.power_w} W`:null,M.delta_deg!=null?`${M.delta_deg}\xB0`:null,M.trend_rate!=null?`${M.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:u.name,value:u.entity,detail:`${y}${x?` \xB7 power: ${x}`:""}${$}${b?` \xB7 guard: ${b}`:""}`}}),n=t.seasons??te(),i=t.seasons===void 0,o=n.map(u=>({label:`${u.name||"(unnamed)"}${i?" (default)":""}`,value:u.default_mode,detail:`key: ${String(u.key)}`}));o.push({label:"Season switching",value:t.season_switch??"manual",detail:"Only Manual does anything today; the auto modes are the planned recommender."});const a=t.features??{},l=xe(a),r=B(a),d=[{label:"Fan timer presets",value:a.fan_timer===void 0?"15 / 30 / 60 min (default)":a.fan_timer.length>0?`${a.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:zn(a.anomaly_alerts??true)},{label:"Fan guard helper",value:a.fan_guard??"none"},{label:"Standby preset stand-down",value:l===null?"Off - HA owns standby":`'${l}'${a.eco_preset===void 0?" (default)":""}`},{label:"Off-peak holidays",value:r?r.entity:"Off",...r?{detail:"which rows each zone follows is in the gear settings"}:{}},{label:"Comfort steering",value:zn(a.steering===true)},{label:"Room-trend window (power zones)",value:We(a.run_trend_minutes)!==null?`${We(a.run_trend_minutes)} min`:`${lt} min (default)`}],c=he(t.display),p=[{label:"Last-seen age on room rows",value:c.lastSeen},{label:"Ageing threshold",value:`${c.ageingMs/6e4} min${c.ageingMs===Bn*6e4&&t.display?.ageing_minutes===void 0?" (default)":""}`},{label:"Stale after",value:`${c.staleMs/36e5} h${c.staleMs===fs*36e5&&t.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:t.prefix??"climate"},{label:"Temperature units",value:t.units==="C"||t.units==="F"?`\xB0${t.units}`:"Home Assistant's (default)"},{label:"Weather entity",value:t.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:s},{key:"seasons",label:"Seasons",rows:o},{key:"features",label:"Features",rows:d},{key:"display",label:"Display & Advanced",rows:p}]}const Tn={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",room_state:"helper",room_hold:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",runtime_expected:"template_sensor",runtime_model:"helper",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function Ve(e,t){if(!e.callWS)return[];try{const s=await e.callWS({type:`${t}/list`});return Array.isArray(s)?s:[]}catch(s){throw new Error(`Could not read the ${t} list from Home Assistant: ${s instanceof Error?s.message:String(s)}`)}}const ul=new Set(["template","history_stats","statistics"]);async function hl(e,t){const s=new Map;if(!e.callWS||t.size===0)return s;try{const n=await e.callWS({type:"config_entries/get"});if(!Array.isArray(n))return s;for(const i of n)typeof i?.entry_id=="string"&&t.has(i.entry_id)&&typeof i.domain=="string"&&i.domain&&s.set(i.entry_id,i.domain)}catch{}return s}async function Dn(e,t){const s=new Map;if(!e.callWS||t.length===0)return s;try{const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,{labels:o.labels??[],...typeof o.unique_id=="string"&&o.unique_id?{uniqueId:o.unique_id}:{},...typeof o.config_entry_id=="string"&&o.config_entry_id?{configEntryId:o.config_entry_id}:{}})}catch{}return s}async function pl(e,t){const s={read:false,zones:[],schedules:new Set};if(!e.callApi)return s;try{const n=await e.callApi("GET",`config/automation/config/${t}_mzcs_engine`),i=new Set,o=new Set,a=new Set,l=c=>{if(Array.isArray(c)){c.forEach(l);return}if(c&&typeof c=="object"){const p=c,u=p.repeat;if(u&&Array.isArray(u.for_each))for(const y of u.for_each){const x=y?.zone;typeof x=="string"&&/^[a-z0-9_]+$/.test(x)&&i.add(x)}const f=p.variables?.season;if(typeof f=="string"&&f.includes(".get("))for(const y of f.matchAll(/: '([a-z0-9_]+)'/g))o.add(y[1]);if(p.trigger==="state"&&Array.isArray(p.entity_id))for(const y of p.entity_id)typeof y=="string"&&y.startsWith(`schedule.${t}_`)&&a.add(y);Object.values(p).forEach(l)}};l(n);const r=new Set;for(const c of i)for(const p of o)r.add(`schedule.${t}_${c}_${p}`),r.add(`schedule.${t}_${c}_${p}_holiday`);const d=new Set([...a].filter(c=>r.has(c)));return{read:true,zones:[...i],schedules:d}}catch{return s}}async function fl(e,t,s,n){const i=[],o=new Set;for(const _ in e.states){const v=Pe(_,t,s,n);if(!v)continue;const S=Tn[v.cls];S&&(i.push({id:_,kind:S}),o.add(_))}const a=(_,v)=>{o.has(_)||(i.push({id:_,kind:v}),o.add(_))},l=await pl(e,t);for(const _ of l.schedules)e.states[_]&&a(_,"schedule");const r=l.zones.filter(_=>!s.includes(_));if(r.length)for(const _ in e.states){const v=Pe(_,t,r,n);v?.zone&&a(_,Tn[v.cls])}const[d,c,p,u,f]=await Promise.all([Ve(e,"timer"),Ve(e,"input_select"),Ve(e,"input_number"),Ve(e,"schedule"),Dn(e,i.map(_=>_.id))]),y=(_,v)=>{const S=new Map;for(const A of _)A.id&&S.set(`${v}.${A.id}`,A);return S},x=new Map([...y(d,"timer"),...y(c,"input_select"),...y(p,"input_number"),...y(u,"schedule")]),b=[];for(const _ of i){const v=f.get(_.id)?.uniqueId,S=_.id.slice(0,_.id.indexOf(".")),A=v?x.get(`${S}.${v}`):x.get(_.id),C=e.states[_.id];let U={};if(_.id.startsWith("input_number.")&&A){const I=A.unit_of_measurement;U={name:A.name,min:A.min,max:A.max,step:A.step,...I!=null?{unit:I}:{}}}else if(_.id.startsWith("input_select.")&&A)U={name:A.name,options:A.options};else if(_.id.startsWith("timer.")&&A)U={name:A.name,restore:A.restore??false};else if(_.id.startsWith("schedule.")&&A)U={name:A.name};else if(_.id.startsWith("input_text.")&&C){const I=C.attributes.max;U={name:C.attributes.friendly_name??_.id,...typeof I=="number"&&Number.isFinite(I)?{max:I}:{}}}else C&&(U={name:C.attributes.friendly_name??_.id});b.push({id:_.id,kind:_.kind,spec:U,managed:(f.get(_.id)?.labels??[]).includes(Gt)})}const M=new Set;for(const _ of b)if((_.kind==="template_sensor"||_.kind==="stats_sensor")&&_.managed){const v=f.get(_.id)?.configEntryId;v&&M.add(v)}const $=await hl(e,M);for(const _ of b){if(_.kind!=="template_sensor"&&_.kind!=="stats_sensor")continue;const v=f.get(_.id)?.configEntryId,S=v?$.get(v):void 0;S!==void 0&&(_.foreignEntry=!ul.has(S))}const m=[];for(const _ in e.states){if(!_.startsWith("automation."))continue;const v=e.states[_];if(!v)continue;const S=v.attributes.id;typeof S=="string"&&S.startsWith(`${t}_mzcs_`)&&m.push({cfgId:S,entityId:_,alias:String(v.attributes.friendly_name??S)})}const[w,k]=await Promise.all([Promise.all(m.map(async({cfgId:_})=>{if(!e.callApi)return{sig:"unknown",pristine:void 0};try{const v=await e.callApi("GET",`config/automation/config/${_}`),S=ee(v?.description);return{sig:S??"unknown",pristine:S?ke(v)===S:false}}catch{return{sig:"unknown",pristine:void 0}}})),Dn(e,m.map(_=>_.entityId))]);return m.forEach(({cfgId:_,entityId:v,alias:S},A)=>{b.push({id:`automation:${_}`,kind:"automation",spec:{alias:S,sig:w[A].sig},managed:(k.get(v)?.labels??[]).includes(Gt),pristine:w[A].pristine})}),b}var ml=Object.defineProperty,gl=Object.getOwnPropertyDescriptor,T=(e,t,s,n)=>{for(var i=n>1?void 0:n?gl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&ml(t,s,i),i};const _l=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],yl=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / season / high)"},{key:"bad",label:"Alert (out of range)"}];function bl(e,t,s){return!s.some(n=>n.name&&L(e,D("zone_enabled",t,R(n.name))))}const wl=["fan_timer","running_sensor","runtime_today","runtime_expected","runtime_model","runtime_mirror","applied_block_marker","zone_enabled","room_trend","target_room_select","room_state","room_hold","sensor_schedule","holiday_source"],$l=["season_select","theme","off_peak_paused_on","outdoor_daily_mean"],Mn=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"steer_max_offset",label:"Room control \xB7 largest correction (\xB0)"}];function Je(e,t,s){const n=s>t?Math.max(0,Math.min(1,(e-t)/(s-t))):.5,i=[41,121,230],o=[226,122,49];return`rgb(${i.map((a,l)=>Math.round(a+(o[l]-a)*n)).join(",")})`}function On(e){const[t,s]=e.split(":");let n=Number(t);const i=n>=12?"PM":"AM";return n=n%12===0?12:n%12,`${n}:${s} ${i}`}const Rn={all:"Every day",wd:"Weekdays",we:"Weekend"},vl={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function xl(e){const t=vl[e];if(t)return t;const s=e.replace(/_/g," ").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):e}console.info(`%c ${Hn} %c v${Wn}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");let E=class extends be{constructor(){super(...arguments),this._zoneIndex=0,this._nest={view:"home",sel:"",sheet:"",page:"",fanDur:15},this._ctrlOpen=false,this._setupOpen=false,this._schedOpen=false,this._schedName="",this._schedBusy=false,this._schedDrafts=new Map,this._schedEdited=new Set,this._schedTarget="season",this._holidayAckTick=0,this._rtOpen=false,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._schedTab="temp",this._ns=Ot,this._setPending=null,this._nsChain=Promise.resolve(),this._dpSaving=false,this._dpNonUniform=false,this._dpDirty=false}setConfig(e){const t=gt(e);this._config=t,this._zoneIndex>=Math.max(t.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>Al),document.createElement(Un)}static getStubConfig(){return{prefix:"climate",zones:[]}}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){return this._config?.zones[this._zoneIndex]}_roomControl(e){return this.hass?rl(this.hass,this._prefix,e):null}_summary(e){const t=this._roomControl(e),s=ll(St(this.hass,e.entity),t);return t?.enabled?s:Zr(s,this._setPending,e.entity,Date.now())}_queueSet(e,t,s){this._setPending&&!this._setPending.sent&&this._setPending.entity!==e&&this._sendSet(),this._setPending={entity:e,mode:t,...s,at:Date.now()},this.requestUpdate(),clearTimeout(this._setTimer),this._setTimer=setTimeout(()=>this._sendSet(),Kr)}_sendSet(){clearTimeout(this._setTimer);const e=this._setPending;if(!e||e.sent||!this.hass)return;const t=this._config?.zones.find(i=>i.entity===e.entity);if(!t||this._roomControl(t)?.enabled||St(this.hass,e.entity).mode!==e.mode){this._setPending=null,this.requestUpdate();return}const s={...e,at:Date.now(),sent:true};this._setPending=s,setTimeout(()=>this.requestUpdate(),Ni+100),(e.setpoint!=null?Ia(this.hass,e.entity,e.setpoint):this.hass.callService("climate","set_temperature",{entity_id:e.entity,target_temp_low:e.targetLow,target_temp_high:e.targetHigh})).catch(()=>{this._setPending===s&&(this._setPending=null,this.requestUpdate())})}_nudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint==null)return;const i=this.hass.states[t.entity]?.attributes,o=Oa(n.setpoint+e,n.setpoint,i?.min_temp,i?.max_temp);if(o!==n.setpoint){if(s?.enabled)return s.holds?this._hold(t,s,s.mode==="heat"?"h":"c",o):void 0;this._queueSet(t.entity,n.mode,{setpoint:o,targetLow:null,targetHigh:null})}}_hold(e,t,s,n){const i=cl(t,s,n,this._nextChange(e),this._units());i!==null&&this.hass.callService("input_text","set_value",{entity_id:t.holdId,value:i})}_nextChange(e){const t=this._activeSeasonKey()??"",s=R(e.name),n=this._inForce(e).holidayRows?K(this._prefix,s,t):Z(this._prefix,s,t),i=Date.parse(String(this.hass?.states[n]?.attributes.next_event??""));return Math.floor((Number.isFinite(i)?i:Date.now()+12*36e5)/1e3)}_pickRoom(e,t){this.hass?.callService("input_select","select_option",{entity_id:e.selectId,option:t})}_roomOk(e,t){const s=this.hass?.states[e.entityId],n=s?.last_reported??s?.last_updated,i=e.ageMs??(n?Math.max(0,t-Date.parse(n)):void 0);return!e.stale&&_o(e.temp,i,this._units())}_provisionInput(){const e=this._config,t=e.seasons??te(),s=al(e.zones.map(n=>R(n.name)),t);return Ko({...e,prefix:this._prefix,seasons:t,units:Is(e)},s,R)}_units(){return Is(this._config)}_metricHint(){return this._config?.units===void 0&&uo(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(e){return fl(this.hass,e.prefix,e.zones.map(t=>t.slug),e.seasons.map(t=>String(t.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e);this._dryRun=me(Te(e),t),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const e=(this._config?.zones??[]).filter(t=>t.entity);return e.length===0?null:`${this._prefix}|${e.map(t=>t.entity).join(",")}`}async _runCompetingScan(e=false){if(!this.hass||!this._config||this._cwScanning)return;const t=this._config.zones.filter(i=>i.entity),s=this._cwKey();if(!s||!e&&this._cwScannedFor===s&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let n=false;try{const i=await Ha(this.hass,this._prefix,Gt,t);this._cwKey()===s?(this._cwScan=i,this._cwScannedFor=s):n=true}catch(i){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===s?this._cwError=i instanceof Error?i.message:String(i):n=true}finally{this._cwScanning=false}n&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e),s=me([],t),n={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(s.delete.sort((i,o)=>(n[i.kind]??9)-(n[o.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=s,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}}}async _runTeardown(){const e=this.hass,t=this._config,s=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!e||!t||!s||this._tdRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==t||this._dryRun!==s){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const o=me([],i),a={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(o.delete.sort((d,c)=>(a[d.kind]??9)-(a[c.kind]??9)),Be(o)!==Be(s)){this._dryRun=o,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const d of n.zones){const c=D("zone_enabled",n.prefix,d.slug);if(L(e,c))try{await e.callService("input_boolean","turn_off",{entity_id:c}),this._execLog=[...this._execLog,`Disabled scheduling for ${d.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${c}`]}}const l=await ut(e,o,mn(n,d=>{this._execLog=[...this._execLog,d]}));this._execResult=l;const r=await this._fetchExistingFor(n);this._dryRun=me(Te(n),r),this._dryRunKind="setup"}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._tdRunning=false}}}async _runApply(){const e=this.hass,t=this._config,s=this._dryRun;if(!(!e||!t||!s||this._execRunning)){if(!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const o=me(Te(n),i);if(Be(o)!==Be(s)){this._dryRun=o,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}const a=await ut(e,o,mn(n,r=>{this._execLog=[...this._execLog,r]}));if(this._execResult=a,a.ok){const r=await this._syncAllHolidays("Holiday schedules");r&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${r}`])}const l=await this._fetchExistingFor(n);this._dryRun=me(Te(n),l)}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(e){e!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=e,e==="objects"&&this._loadObjects(),e==="zones"&&this._syncAllHolidays("Drift check"))}_openSetup(){this._setupOpen=true,this._setupTab="zones",this._syncAllHolidays("Drift check")}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(e=false){if(!this.hass||this._objectsLoading)return;const t=`${this._prefix}|${(this._config?.zones??[]).map(s=>s.name).join(",")}`;if(!(!e&&this._objectsLoadedFor===t&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const s=this._provisionInput(),n=await this._fetchExistingFor(s),i=Te(s),o=new Map(n.map(r=>[r.id,r])),a=new Set(i.map(r=>r.id)),l=i.map(r=>{const d=o.get(r.id),c=d?d.managed?d.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:c}});for(const r of n)r.managed&&!a.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=t}catch(s){this._objectsError=s instanceof Error?s.message:String(s)}finally{this._objectsLoading=false}}}_renderSetup(){const e=this._setupTab,t={zones:"Settings",appearance:"Appearance",advanced:"Advanced",setup:"Setup and health",objects:"Objects and diagnostics",config:"Card configuration",danger:"Remove everything"},s=e==="appearance"||e==="advanced"?"zones":"advanced",n=(i,o,a)=>h`
      <button class="setrow ${i==="danger"?"danger":""}" @click=${()=>this._setSetupTab(i)}>
        <span><span class="l">${o}</span><span class="d">${a}</span></span>
        <span aria-hidden="true">›</span>
      </button>
    `;return h`
      <div class="setup">
        <div class="setuphead">
          ${e==="zones"?g:h`<button class="chip" aria-label="Back" @click=${()=>this._setSetupTab(s)}>‹</button>`}
          <p class="setup-title">${t[e]}</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        ${e==="zones"?h`
              ${this._renderZonesTab()}
              ${this._config&&sn(this._config)?h`<p class="setline">Airwave: managed on the thermostat</p>`:g}
              ${n("appearance","Appearance","Theme presets and colours")}
              ${n("advanced","Advanced","Limits, setup and health, configuration, remove")}
            `:g}
        ${e==="advanced"?h`
              <p class="sethead">Limits</p>
              ${this._renderTuningTab()}
              ${n("setup","Setup and health","Preview, Apply, other automations")}
              ${n("objects","Objects and diagnostics","Everything the card manages, bug report")}
              ${n("config","Card configuration","Read-only view of the card editor settings")}
              ${n("danger","Remove everything","Deletes what this card created")}
            `:g}
        ${e==="objects"?this._renderObjectsTab():g}
        ${e==="setup"?this._renderSetupTab():g}
        ${e==="config"?this._renderConfigTab():g}
        ${e==="appearance"?this._renderThemePicker():g}
        ${e==="danger"?this._renderTeardown():g}
      </div>
    `}_renderConfigTab(){if(!this._config)return g;const e=dl(this._config),t=e.find(s=>s.key===this._configTab)??e[0];return h`
      <div>
        <p class="cfgcallout">
          These settings are <b>read-only here</b>. To change any of them, edit the dashboard,
          then use the edit wizard on this card (the pencil icon on the card itself).
        </p>
        <div class="cfgtabs">
          ${e.map(s=>h`
              <button
                class=${s.key===t.key?"cfgtab on":"cfgtab"}
                @click=${()=>this._configTab=s.key}
              >
                ${s.label}
              </button>
            `)}
        </div>
        ${t.rows.map(s=>h`
            <div class="cfgrow">
              <div class="cfgmain">
                <span class="cfglabel">${s.label}</span>
                <span class="cfgvalue">${s.value}</span>
              </div>
              ${s.detail?h`<p class="cfgdetail">${s.detail}</p>`:g}
            </div>
          `)}
      </div>
    `}_renderSetupTab(){const e=this._dryRunKind==="setup"?this._dryRun:void 0;return h`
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
        ${this._dryRunError?h`<p class="setup-err">${this._dryRunError}</p>`:g}
        ${this._renderCompetingWriters()}
        ${e?h`
              <div class="planwrap">
                ${[["Create",e.create,""],["Adopt",e.adopt,""],["Update",e.update,""],["Delete",e.delete,"del"],["Unchanged",e.noop,"quiet"]].map(([t,s,n])=>h`
                    <p class="plan-h ${n}">${t} (${s.length})</p>
                    ${s.length>0&&t!=="Unchanged"?h`<ul class="plan-list ${n}">
                          ${s.map(i=>h`<li>${i.id}</li>`)}
                        </ul>`:t==="Unchanged"&&s.some(i=>"kept"in i&&i.kept)?h`<ul class="plan-list ${n}">
                            ${s.filter(i=>"kept"in i&&i.kept).map(i=>h`<li>${i.id} · kept (${"kept"in i?i.kept:""})</li>`)}
                          </ul>`:g}
                  `)}
              </div>
              ${this._renderApply(e)}
            `:g}
      </div>
    `}_cwRow(e){const t=e.zoneName??"a scheduled zone",s=e.via==="area"?` on ${t} (targets its area)`:e.via==="device"?` on ${t} (targets its device)`:e.via==="label"?` on ${t} (targets a label it carries)`:e.via==="all"?` on every entity, including ${t}`:e.via==="template"?" on a templated target that may be a scheduled zone":e.via==="floor"?" on a floor target that may include a scheduled zone":e.via==="group"?" on a group that may contain a scheduled zone":e.via==="blueprint"?` - ${t} is one of its configured inputs`:` on ${t}`,n=e.service==="(templated service)"?"a templated service":e.service==="(blueprint)"?"a blueprint automation":e.service,i=e.sourceEnabled===false?" - currently off":"";return h`
      <li>
        <span class="cw-src">${e.sourceName}</span>
        <span class="cw-det">${n}${s}${i}</span>
      </li>
    `}_renderCompetingWriters(){if(this._cwScanning)return h`<p class="setup-sub">Checking for other automations that control these thermostats…</p>`;if(this._cwError)return h`
        <p class="setup-err">
          Could not check for competing automations: ${this._cwError} Apply is not blocked by this
          check.
        </p>
      `;const e=this._cwScan;if(!e)return g;const t=h`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,s=[`Scanned ${e.scanned} automation${e.scanned===1?"":"s"} and scripts`,e.skippedOwn>0?`, excluding ${e.skippedOwn} of this card's own`:"",e.blueprints>0?`. ${e.blueprints} blueprint automation${e.blueprints===1?" was":"s were"} checked by ${e.blueprints===1?"its":"their"} configured inputs only`:"",e.unreadable>0?`. ${e.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",e.capped?". Coverage was capped, so some were not scanned":"",e.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),n=e.conflicts.length===0&&e.notes.length===0,i=n&&!e.capped&&e.unreadable===0&&!e.degraded&&e.blueprints===0;return h`
      <div class="cwwrap">
        ${i?h`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:g}
        ${n&&!i?h`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:g}
        ${e.conflicts.length>0?h`
              <p class="cw-h bad">Something else also writes to these thermostats (${e.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${e.conflicts.map(o=>this._cwRow(o))}</ul>
            `:g}
        ${e.notes.length>0?h`
              <p class="cw-h warn">Also worth knowing (${e.notes.length})</p>
              <p class="setup-sub">
                These do not fight the setpoint, but they change how the engine behaves. Something
                else writing the standby preset can make the schedule quietly stop applying, because
                the engine stands down while that preset is on.
              </p>
              <ul class="cw-list">${e.notes.map(o=>this._cwRow(o))}</ul>
            `:g}
        <p class="cw-foot">${s} This check is advisory and never blocks Apply.</p>
        ${t}
      </div>
    `}_renderTeardown(){const e=this._dryRunKind==="teardown"?this._dryRun:void 0,t=this._prefix,s=this._tdConfirm.trim()===t,n=this._dryRunning||this._execRunning;return h`
      <p class="setup-sub danger-lead">
        This removes every helper, schedule, sensor and automation this card created. Your
        thermostats keep working and hold their last setting. Do this
        <em>before</em> deleting the card or uninstalling from HACS, because these objects
        keep running without it.
      </p>
      ${!this._tdAsk&&!this._tdArmed&&!this._tdRunning?h`
            <button class="chip danger" .disabled=${n} @click=${()=>this._tdAsk=true}>
              Remove everything this card manages…
            </button>
          `:g}
      ${this._tdAsk&&!this._tdArmed?h`
            <p class="setup-sub"><strong>Are you sure?</strong> Nothing is deleted yet - the next
            step shows you the exact list first.</p>
            <div class="applyrow">
              <button class="chip danger" .disabled=${n} @click=${()=>void this._armTeardown()}>
                Yes, show me what will be deleted
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:g}
      ${this._tdArmed&&e?h`
            <div class="planwrap">
              <p class="plan-h del">Will be deleted (${e.delete.length})</p>
              <ul class="plan-list del">
                ${e.delete.map(i=>h`<li>${i.id}</li>`)}
              </ul>
            </div>
            <p class="setup-sub">
              Card control is turned off first, so nothing writes to your thermostats while
              objects are removed; they hold their last setting. Automations you have customized
              are kept and listed for manual review.
            </p>
            <label class="confirmrow">
              <span>Type <code>${t}</code> to confirm</span>
              <input
                .value=${this._tdConfirm}
                placeholder=${t}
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
                Permanently delete ${e.delete.length} objects
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:g}
      ${this._tdRunning?h`<p class="setup-sub">Removing…</p>`:g}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?h`<ul class="plan-list exec-log">
            ${this._execLog.map(i=>h`<li>${i}</li>`)}
          </ul>`:g}
    `}_buildDiag(){const e=this.hass,t=this._config;if(!e||!t)return;const s=(t.zones??[]).map((i,o)=>{const a=D("zone_enabled",this._prefix,R(i.name));return{zone:i.name,index:o,state:L(e,a)?e.states[a]?.state??"unknown":"not provisioned"}}),n=this._dryRun;this._diagText=Qo({cardVersion:Wn,haVersion:e.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:t,plan:n?{create:n.create.length,adopt:n.adopt.length,update:n.update.length,delete:n.delete.length,noop:n.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(i=>i.status):null,zoneEnabled:s,activeSeason:e.states[O("season_select",this._prefix)]?.state,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(e){const t=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t),this._diagStatus="copied";return}}catch{}e.readOnly=false,e.focus(),e.setSelectionRange(0,t.length),e.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const e=this._objects,t=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],s={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply in Setup and health."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return h`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?h`<p class="setup-err">${this._objectsError}</p>`:g}
      ${e?h`
            ${t.map(n=>{const i=e.filter(o=>n.kinds.includes(o.kind));return i.length===0?g:h`
                <p class="plan-h">${n.label} (${i.length})</p>
                ${i.map(o=>{const a=s[o.status];return h`
                    <div class="objrow" title=${a.hint} @click=${()=>this._moreInfo(o.id)}>
                      <span class="objname">${o.name}</span>
                      <span class="objid">${o.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${a.cls}">${a.label}</span>
                    </div>
                  `})}
              `})}
          `:this._objectsLoading?g:h`<p class="setup-sub">Nothing loaded yet.</p>`}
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
          @change=${e=>{this._diagIds=e.target.checked,this._diagText&&this._buildDiag()}}
        />
        Include entity ids and names
      </label>
      <button class="chip" @click=${()=>this._buildDiag()}>
        ${this._diagText?"Rebuild":"Build report"}
      </button>
      ${this._diagText?h`
            <textarea class="diagbox" readonly .value=${this._diagText} @focus=${e=>e.target.select()}></textarea>
            <button
              class="chip"
              @click=${()=>{const e=this.renderRoot.querySelector(".diagbox");e&&this._copyDiag(e)}}
            >
              ${this._diagStatus==="copied"?"Copied":"Copy"}
            </button>
            ${this._diagStatus==="selected"?h`<p class="setup-sub">
                  This browser will not let a page write to the clipboard, which is normal when
                  Home Assistant is served over plain http. The report is selected above - copy it
                  yourself.
                </p>`:g}
            ${this._diagTextHasIds?h`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:g}
          `:g}
    `}_moreInfo(e){if(e.startsWith("automation:")){const t=e.slice(11),s=this.hass;let n;if(s){for(const i in s.states)if(i.startsWith("automation.")&&s.states[i]?.attributes.id===t){n=i;break}}if(!n)return;e=n}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:true,composed:true}))}_renderApply(e){const t=Uo(e).length,s=this._execResult;return h`
      ${t>0&&!this._execRunning&&!s&&!this._tdArmed&&!this._tdRunning?this._execConfirm?h`
              <div class="applyrow">
                <button class="chip danger" @click=${()=>void this._runApply()}>
                  Confirm: apply ${t} change${t===1?"":"s"}
                </button>
                <button class="chip" @click=${()=>this._execConfirm=false}>Cancel</button>
              </div>
            `:h`
              <button class="chip" .disabled=${this._dryRunning} @click=${()=>this._execConfirm=true}>
                Apply ${t} change${t===1?"":"s"}…
              </button>
            `:g}
      ${this._execRunning?h`<p class="setup-sub">Applying…</p>`:g}
      ${this._execLog.length>0?h`<ul class="plan-list exec-log">
            ${this._execLog.map(n=>h`<li>${n}</li>`)}
          </ul>`:g}
      ${s?h`<p class="setup-sub ${s.ok?"":"setup-err"}">
            ${s.ok?`Done - ${s.created} created, ${s.adopted} adopted, ${s.updated} updated, ${s.deleted} deleted${s.skipped?`, ${s.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:"Apply failed - created objects from this run were rolled back. See the log above."}
          </p>`:g}
    `}_renderZonesTab(){const e=this.hass;if(!e)return g;if(!e.states[O("season_select",this._prefix)]&&bl(e,this._prefix,this._config?.zones??[]))return h`<p class="setup-sub">Zone switches appear here once the card is provisioned.</p>`;const s=(this._config?.zones??[]).map(o=>{const a=R(o.name);return{name:o.name,enableId:D("zone_enabled",this._prefix,a),markerId:D("applied_block_marker",this._prefix,a),rooms:this._config?.features?.steering===true&&rt(o.room_sensors).length>0}}).filter(o=>L(e,o.enableId)),n=s.length>0&&s.every(o=>e.states[o.enableId]?.state==="on"),i=s.some(o=>e.states[o.enableId]?.state==="on");return h`
      ${s.length>0?h`
            <div class="managerow master">
              <span>Card control · all zones</span>
              <button
                class=${n?"chip togg on":"chip togg"}
                @click=${()=>{for(const o of s)Vs(e,o.enableId,o.markerId,!i)}}
              >
                ${n?"On":i?"Mixed":"Off"}
              </button>
            </div>
            ${s.map(o=>{const a=e.states[o.enableId]?.state==="on";return h`
                <div class="managerow zonerow">
                  <span>${o.name}</span>
                  <button
                    class=${a?"chip togg on":"chip togg"}
                    aria-label="${o.name} card control"
                    aria-pressed=${a?"true":"false"}
                    @click=${()=>void Vs(e,o.enableId,o.markerId,!a)}
                  >
                    ${a?"On":"Off"}
                  </button>
                </div>
                <p class="zstatus">
                  ${a?`The card is running this zone. Keep the thermostat's own schedule empty${o.rooms?" and its sensor on the thermostat itself":""}.`:"Off. The thermostat holds its last setting."}
                </p>
              `})}
            <p class="muted" style="font-size:11px;margin:6px 0 2px;">
              Turn a zone On only once its schedule here is complete and the thermostat's own
              schedule is empty - otherwise the two will fight. Zones, room sensors and their labels
              are added in the dashboard card editor (edit the dashboard, then the pencil on this
              card).
            </p>
          `:g}
      ${this._metricHint()?h`<p class="muted" style="font-size:11px;margin:6px 0 2px;">
            Your Home Assistant is set to °C, but this card provisions in °F (the default). To
            get Celsius helpers, set Temperature units to °C in the card editor (Advanced) and
            re-apply; the degree-valued helpers are re-ranged and their current values clamped.
          </p>`:g}
      ${this._renderHolidaySection()}
    `}_holidayAckKey(){return`mzcs:${this._prefix}:holiday_ack_season`}_seasonReminder(){const e=this.hass,t=this._config;if(!e||!t||!B(t.features))return null;const s=e.states[O("season_select",this._prefix)]?.state;if(!s||s==="unknown"||s==="unavailable")return null;this._holidayAckTick;let n=null;try{if(n=localStorage.getItem(this._holidayAckKey()),n===null)return localStorage.setItem(this._holidayAckKey(),s),null}catch{return null}if(n===s)return null;const i=t.zones.filter(o=>o.name).map(o=>({name:o.name,source:this._holidaySource(o)??""})).filter(o=>o.source);return i.length?{season:s,zones:i}:null}_dismissSeasonReminder(){const e=this.hass?.states[O("season_select",this._prefix)]?.state;try{e&&localStorage.setItem(this._holidayAckKey(),e)}catch{}this._holidayAckTick++}_renderSeasonReminder(){const e=this._seasonReminder();return e?h`<div class="reminder">
      The season changed to <b>${e.season}</b>. Double-check what each zone follows on
      an off-peak holiday:
      ${e.zones.map(t=>h`<span class="remzone">${t.name} · ${t.source}</span>`)}
      <button class="chip" @click=${()=>this._dismissSeasonReminder()}>Got it</button>
    </div>`:g}async _setHolidaySource(e,t){const s=this.hass;if(!s||!e.name)return;const n=D("holiday_source",this._prefix,R(e.name));if(s.states[n]?.state===Y&&t!==Y&&!this._confirmLeaveCustom(e,t)){this.requestUpdate();return}try{await Ys(s,n,t)}catch(c){this._holidayNotice=`Could not change ${e.name}: ${H(c)}`;return}const i=(this._config?.seasons??te()).map(c=>String(c.key)),o=R(e.name),a={...s,states:{...s.states,[n]:{state:t,attributes:s.states[n]?.attributes??{}}}},l=await Ft(a,this._prefix,i.map(c=>({zone:o,season:c}))),r=jt(l.filter(c=>c.status!=="unchanged"));this._holidayNotice=r?`${e.name} now follows ${t}: ${r}.`:`${e.name} now follows ${t}.`,t!==Y&&this._schedTarget==="holiday"&&(this._schedTarget="season");const d=this._zone();d&&R(d.name)===o&&this._loadWeek(d)}_renderHolidaySection(){const e=this.hass,t=this._config;if(!e||!t||!B(t.features))return g;const s=t.zones.filter(n=>n.name).map(n=>({z:n,id:D("holiday_source",this._prefix,R(n.name))})).filter(n=>L(e,n.id));return s.length===0?g:h`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${this._renderSeasonReminder()}
      ${s.map(({z:n,id:i})=>{const o=e.states[i]?.state??ue;return h`
          <div class="managerow">
            <span>${n.name}</span>
            <select
              class="holsel"
              .value=${o}
              @change=${a=>void this._setHolidaySource(n,a.target.value)}
            >
              ${ys.map(a=>h`<option .value=${a} ?selected=${a===o}>${a}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?h`<p class="unsavedhint">${this._holidayNotice}</p>`:g}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${ue} = the rows of the weekday the holiday falls on, unchanged. Any
        other choice runs those rows on a holiday instead. Either way the rows run exactly as
        written. ${Y} gives the zone its own holiday rows, edited from the
        schedule drawer.
      </p>
    `}_renderTuningTab(){const e=this.hass;if(!e)return g;const t=Mn.map(n=>({...n,id:O(n.cls,this._prefix)})).filter(n=>L(e,n.id));if(t.length===0)return h`<p class="setup-sub">Tuning helpers appear here once the card is provisioned.</p>`;const s=t.some(n=>n.cls==="run_power_w");return h`
      ${s?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:g}
      ${t.map(n=>h`
          <div class="managerow">
            <span>${n.label}</span>
            <input
              type="number"
              .value=${e.states[n.id]?.state??""}
              @change=${i=>{const o=i.target,a=o.value.trim(),l=Number(a);if(a===""||!Number.isFinite(l)){o.value=e.states[n.id]?.state??"";return}Ra(e,n.id,l).catch(()=>{o.value=e.states[n.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see Card configuration.
      </p>
    `}_renderThemePicker(){const e=this.hass;if(!e)return g;const t=O("theme",this._prefix);if(!L(e,t))return g;const{presetKey:s,tokens:n}=xn(e.states[t]?.state),i=o=>{this._themeError=void 0,e.callService("input_text","set_value",{entity_id:t,value:o}).catch(a=>{const l=Number(e.states[t]?.attributes.max),r=o.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${o.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${t}).`:"";this._themeError=`Could not save the theme: ${H(a)}.${r}`})};return h`
      <div class="chips">
        ${Object.entries(is).map(([o,a])=>h`
            <button
              class=${s===o?"chip mode-on":"chip"}
              @click=${()=>i(o)}
            >
              <span class="swatch" style="background:${a.tokens.accent}"></span>${a.label}
            </button>
          `)}
        <button
          class=${s==="custom"?"chip mode-on":"chip"}
          @click=${()=>i(vn(el(n)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?h`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:g}
      ${s==="custom"?h`
            ${yl.map(o=>h`
                <div class="managerow">
                  <span>${o.label}</span>
                  <input
                    type="color"
                    .value=${n[o.key]}
                    @change=${a=>{const l={...n,[o.key]:a.target.value};i(vn(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:g}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0,this._nsFlush(),this._sendSet()}_applyTheme(){const e=this.hass?.states[O("theme",this._prefix)]?.state,t=`${this._prefix}|${e??""}`;if(t===this._appliedTheme)return;this._appliedTheme=t;const{tokens:s}=xn(e);for(const[n,i]of _l)this.style.setProperty(i,s[n])}_watchedEntities(){const e=this._config;if(!e)return[];const t=`${this._prefix}|${this._activeSeasonKey()??""}|${JSON.stringify(e.zones)}|${JSON.stringify(e.seasons)}|${B(e.features)?.entity??""}`;if(this._watchedIds?.key===t)return this._watchedIds.ids;const s=this._prefix,n=[];for(const o of e.zones??[]){o.entity&&n.push(o.entity);for(const r of j(o.room_sensors))n.push(r.entity),r.last_seen&&n.push(r.last_seen);if(!o.name)continue;const a=R(o.name);for(const r of wl)n.push(D(r,s,a));for(const r of e.seasons??[])n.push(Z(s,a,r.key)),n.push(K(s,a,r.key));const l=this._activeSeasonKey();l&&(n.push(Z(s,a,l)),n.push(K(s,a,l)))}for(const o of $l)n.push(O(o,s));for(const o of Mn)n.push(O(o.cls,s));const i=B(e.features);return i&&n.push(i.entity),this._watchedIds={key:t,ids:n},n}willUpdate(e){const t=this._setPending;if(t?.sent&&this.hass&&!Li(St(this.hass,t.entity),t,t.entity,Date.now())&&(this._setPending=null),!e.has("hass")||!this.hass)return;const s=e.get("hass"),n=this._schedLoadedFor;if(!s||!n||this._schedBusy||this._schedDrafts.size>0||s.states[n]===this.hass.states[n])return;const i=this._zone();i&&this._scheduleEntityId(i)===n&&queueMicrotask(()=>void this._loadWeek(i))}shouldUpdate(e){if(e.size>1||!e.has("hass"))return true;const t=e.get("hass"),s=this.hass;if(!t||!s)return true;const n=Math.floor(Date.now()/6e4);if(n!==this._renderedMinute)return this._renderedMinute=n,true;for(const i of this._watchedEntities())if(t.states[i]!==s.states[i])return true;return false}render(){if(!this._config||!this.hass)return g;this._applyTheme();const e=this._zone();if(!e||!e.entity||!e.entity.startsWith("climate."))return h`<ha-card>
        <div class="wrap"><p class="muted pad">Pick a thermostat for each zone in the card editor to get started.</p></div>
      </ha-card>`;if(this._setupOpen)return h`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`;if(sn(this._config))return this._renderNestLayout();const t=this._summary(e),s=hi(this.hass,D("fan_timer",this._prefix,R(e.name))),n=t.action==="cooling",i=t.action==="heating",o=t.targetLow!=null&&t.targetHigh!=null?`${t.targetLow}\u2013${t.targetHigh}`:null,a=t.setpoint??o??"\u2013",l=t.available?n?`Cooling to ${a}`:i?`Heating to ${a}`:t.mode==="off"?"Off":`Idle \xB7 set ${a}`:"Unavailable";return h`
      <ha-card>
        <div class="wrap">
          <div class="tabs" role="tablist">
            ${this._config.zones.map((r,d)=>h`
                <button
                  role="tab"
                  aria-selected=${d===this._zoneIndex}
                  class=${d===this._zoneIndex?"tab on":"tab"}
                  @click=${()=>{this._zoneIndex!==d&&(this._zoneIndex=d,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)}}
                >
                  ${r.name}
                </button>
              `)}
            <button
              class="tab gear"
              aria-label="Setup"
              @click=${()=>this._openSetup()}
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
              <p class="name">${e.name}</p>
              <p class="status">
                ${l}${t.inside!=null?` \xB7 inside ${t.inside}\xB0`:""}${t.humidity!=null?` \xB7 ${t.humidity}% RH`:""}${s?h`<span class="fan"> · fan on</span>`:""}
              </p>
            </div>
            <button
              class="nudge"
              aria-label="Lower setpoint"
              .disabled=${t.setpoint==null}
              @click=${()=>this._nudge(-1)}
            >
              −
            </button>
            <span class="set"
              >${t.setpoint??(o?`${t.targetLow} \xB7 ${t.targetHigh}`:"\u2013")}</span
            >
            <button
              class="nudge"
              aria-label="Raise setpoint"
              .disabled=${t.setpoint==null}
              @click=${()=>this._nudge(1)}
            >
              +
            </button>
          </div>

          ${this._renderControls(e.entity)} ${this._renderRooms(e,t.setpoint)}
          ${this._renderSchedule(e)} ${this._renderRuntime(e)}
        </div>
      </ha-card>
    `}_renderNestLayout(){const e=this.hass,t=this._config,s=t.zones.filter(c=>c.entity?.startsWith("climate.")),n=this._zone(),i=xe(t.features),o=he(t.display),a=this._roomControl(n),l=new Set(a?[""]:[]),r=c=>{const p=j(c.room_sensors);return[c.entity,...p.map(u=>u.entity),...p.flatMap(u=>u.last_seen?[u.last_seen]:[])]},d=a?Math.min(o.staleMs,Xt*6e4):o.staleMs;if(a){const c=At(e,r(n));for(const p of j(n.room_sensors))this._roomOk(zt(e,p.entity,c,{staleMs:d,lastSeenEntity:p.last_seen}),c)&&l.add(p.entity)}return ur({hass:e,zones:s,zoneIndex:Math.max(0,s.indexOf(n)),state:this._nest,using:c=>En(this._roomControl(c)),summary:c=>this._summary(c),canPick:l,...a?{pick:c=>this._pickRoom(a,c===""?Me:a.labels.get(c))}:{},roomNotes:a?An(a):[t.features?.steering===true?"Run Apply in setup to choose rooms here.":"Choose in Google Home"],ecoOn:c=>i!==null&&Ce(e,c.entity,i),rooms:c=>{const p=j(c.room_sensors),u=At(e,r(c));return p.map(f=>{const y=zt(e,f.entity,u,{staleMs:d,lastSeenEntity:f.last_seen});return{key:f.entity,name:f.name?.trim()||y.name,temp:y.temp,ageMs:y.ageMs}})},set:c=>{c.sheet&&this._sendSet(),c.page!==void 0&&c.page!=="schedule"&&(this._nsClose(),this._schedTab="temp"),this._nest={...this._nest,...c}},selectZone:c=>{const p=s[c],u=p?t.zones.indexOf(p):-1;u>=0&&u!==this._zoneIndex&&(this._zoneIndex=u,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)},openSetup:()=>this._openSetup(),nudge:c=>this._nestNudge(c),prefix:this._prefix,ecoPreset:i,fanDurations:t.features?.fan_timer??[],renderSchedule:c=>this._renderNestSchedule(c),hasHistory:c=>L(e,D("runtime_today",this._prefix,R(c.name))),history:c=>this._nestHistory(c),isDayOpen:c=>this._rtDaysOpen.has(c),toggleDay:(c,p)=>void this._openDay(c,p),renderDayDetail:c=>this._renderDayDetail(c)})}_sensorSchedule(e){if(!this.hass||this._config?.features?.steering!==true||!e.name)return null;const t=R(e.name),s=rt(e.room_sensors);return s.length===0||!L(this.hass,D("sensor_schedule",this._prefix,t))?null:{slug:t,rooms:s}}_renderSchedTabs(e){if(!e)return g;const t=(s,n)=>h`<button
      role="tab"
      aria-selected=${this._schedTab===s?"true":"false"}
      class=${this._schedTab===s?"on":""}
      @click=${()=>{this._schedTab!==s&&(this._nsClose(),s==="sensors"&&!this._dpDirty&&(this._dpZone=void 0),this._schedTab=s)}}
    >${n}</button>`;return h`<div class="schedtabs" role="tablist">${t("temp","Temperature")}${t("sensors","Sensors")}</div>`}_renderSeasonPicker(e=true){const t=O("season_select",this._prefix),s=this.hass?.states[t];if(!s)return g;const n=Array.isArray(s.attributes.options)?s.attributes.options:[];return h`<label class="seasonpick">
      <span>Season</span>
      <select
        @change=${i=>{const o=i.target,a=this._schedWeek;if(e&&a&&ge(a,this._activeDet(a),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching season.",o.value=s.state;return}this._nsClose(),this._seasonReminder(),Ys(this.hass,t,o.value)}}
      >
        ${n.map(i=>h`<option .value=${i} ?selected=${i===s.state}>${i}</option>`)}
      </select>
    </label>${this._renderSeasonReminder()}`}_renderNestSchedule(e){const t=this._sensorSchedule(e);return h`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?h`<div class="n-pad">${this._renderDayparts(t)}</div>`:h`${this._renderSeasonPicker()}${this._renderNestWeek(e)}`}`}_renderNestWeek(e){const t=this.hass,s=this._scheduleEntityId(e);if(!s||!L(t,s))return h`<p class="n-note">No schedule for this zone yet.</p>`;this._schedLoadedFor!==s&&(this._nsFlush(),this._ns=Ot,this._schedLoadedFor=s,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const n=this._schedWeek;if(!n)return h`<p class="n-note">${this._schedError??"Loading\u2026"}</p>`;if(dn(n))return h`<div class="n-pad">${this._renderScheduleBody(e)}</div>`;const i=r=>(this._nsPending?.schedId===s?this._nsPending.days.get(r):void 0)??qe(this._schedWeek?.[r]??[]),o=this._holidayEditable(e),a=this._holidaySource(e),l=(r,d)=>h`<button
      class=${this._schedTarget===r?"on":""}
      @click=${()=>{this._nsClose(),this._switchSchedTarget(r)}}
    >${d}</button>`;return h`<div class="n-sched">
      <p class="n-stitle">
        ${Sr(N.flatMap(i))}${o&&this._schedTarget==="holiday"?" \xB7 holiday rows":""}
      </p>
      ${o?h`<div class="n-starget">${l("season","Season rows")}${l("holiday","Off-peak holiday rows")}</div>`:g}
      ${a&&(o||this._offPeakState()?.active)?h`<p class="n-swarn">${this._holidayExplain(e,a)}</p>`:g}
      ${this._schedError?h`<p class="n-swarn err">Not saved: ${this._schedError}</p>`:g}
      ${Mr({day:i,today:N[(new Date().getDay()+6)%7],state:()=>this._ns,lim:$r(t.states[e.entity]?.attributes,this._units()),set:r=>this._ns={...this._ns,...r},edit:(r,d,c)=>this._nsEdit(r,d,c),copyDay:r=>{const d=r.charAt(0).toUpperCase()+r.slice(1);if(window.confirm(`Copy ${d} to every day? This replaces the other six days.`)){for(const[c,p]of kr(r,i(r)))this._nsEdit(c,p);this._nsFlush()}}})}
    </div>`}_nsEdit(e,t,s=false){const n=this._schedLoadedFor;n&&(this._nsPending?.schedId!==n&&(this._nsPending={schedId:n,days:new Map}),this._nsPending.days.set(e,t),this._schedError=void 0,this.requestUpdate(),clearTimeout(this._nsTimer),s?this._nsFlush():this._nsTimer=setTimeout(()=>this._nsFlush(),700))}_nsFlush(){clearTimeout(this._nsTimer);const e=this._nsPending,t=this._schedWeek;if(!e||e.days.size===0||!t||this._schedLoadedFor!==e.schedId)return;const{schedId:s,days:n}=e,i=[...n],o=this._schedName;this._nsChain=this._nsChain.then(async()=>{const a=i.filter(([r,d])=>n.get(r)===d);if(a.length===0)return;const l=()=>{for(const[r,d]of a)n.get(r)===d&&n.delete(r)};try{const r=await this._commitSchedule(s,a.map(([d,c])=>[[d],c]),t,o);this._schedLoadedFor===s&&(this._schedWeek=r),l(),await this._syncHolidayFor(s)}catch(r){l(),this._schedError=H(r)}this.requestUpdate()})}_nsClose(){this._nsFlush(),this._ns=Ot}_nestHistory(e){const t=this.hass;if(!t)return;const s=D("running_sensor",this._prefix,R(e.name)),n=new Date;n.setHours(0,0,0,0);const i=n.getTime();(this._rtLoadedFor!==s||this._rtLoadedDay!==i)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==i&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=s,this._rtLoadedDay=i,this._rtDays=void 0,queueMicrotask(()=>void Xs(t,s,10).then(a=>{this._rtLoadedFor===s&&(this._rtDays=a)})));const o=this._rtDays;if(o)return o.ok?{rows:o.rows}:{rows:[],error:o.error}}_nestNudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint!=null)return this._nudge(e);const i=this._nest.sel;if(!i||n.targetLow==null||n.targetHigh==null)return;const o=i==="low"?n.targetLow+e:n.targetLow,a=i==="high"?n.targetHigh+e:n.targetHigh;if(s?.enabled)return s.holds?this._hold(t,s,i==="low"?"h":"c",i==="low"?o:a):void 0;a-o<ie(this._units()).gap||this._queueSet(t.entity,n.mode,{setpoint:null,targetLow:o,targetHigh:a})}_renderRuntime(e){if(!this.hass)return g;const t=this.hass,s=R(e.name),n=D("runtime_today",this._prefix,s);if(!L(t,n))return g;const i=Number(t.states[n]?.state),o=Number.isFinite(i)?G(i):"\u2013",a=D("running_sensor",this._prefix,s),l=new Date;l.setHours(0,0,0,0);const r=l.getTime();(this._rtLoadedFor!==a||this._rtLoadedDay!==r)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==r&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=a,this._rtLoadedDay=r,this._rtDays=void 0,queueMicrotask(()=>void Xs(t,a,10).then(A=>{this._rtLoadedFor===a&&(this._rtDays=A)})));const d=new Date;d.setHours(0,0,0,0);const c=this._rtDays?.ok?this._rtDays.rows:[],p=A=>{if(A.end!==void 0)return A.end;const C=new Date(A.day);return C.setDate(C.getDate()+1),C.getTime()},u=Date.now(),f=c.filter(A=>p(A)<=u&&A.coverage!=="none").sort((A,C)=>C.day-A.day),y=c.filter(A=>p(A)<=u&&A.coverage==="none").length,b=c.find(A=>p(A)>u)?.start??d.getTime(),M=Number(t.states[D("runtime_expected",this._prefix,s)]?.state),$=Et(t,O("runtime_alert_margin",this._prefix))??20,m=(Date.now()-b)/36e5,w=Yr(t.states[D("runtime_model",this._prefix,s)]?.state),k=t.states[O("outdoor_daily_mean",this._prefix)]?.state,_=k!=null&&Number.isFinite(Number(k)),v=Gr(i,M,$,m,{samples:w.n,scale:w.sc},_),S=this._runningExplain(e);return h`
      <button class="schedrow" @click=${()=>this._rtOpen=!this._rtOpen}>
        <span
          >Runtime · Today <b class="rt-b">${o}</b>${v.label?h` <span class="verdict ${v.status}">· ${v.label}</span>`:g}${S?.reason?h` <span class="runchip" title=${S.title}>· ${S.label}</span>`:g}${S?.stale?h` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${S.stale}</span>`:g}</span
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
              ${this._rtRange===30?this._render30(e,r):h`
              ${this._renderPill(e,"Today",Number.isFinite(i)?i:0,b,true)}
              ${f.map(A=>this._renderPill(e,new Date(A.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),A.hours,A.day,false,A.coverage==="partial"))}
              ${this._rtDays&&!this._rtDays.ok?h`<p class="rt-fail">
                    Could not read history from Home Assistant, so this is not "no
                    runtime yet" - it is unknown. ${this._rtDays.error}
                  </p>`:this._rtDays&&f.length===0?h`<p class="muted" style="font-size:11px;margin:6px 0;">
                      No recorded history for this zone yet - past days appear as the
                      recorder collects them.
                    </p>`:g}
              ${y>0&&f.length>0?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                    Recorded history covers the last ${f.length+1} days - older days
                    are gone once the recorder purges them.
                  </p>`:f.some(A=>A.coverage==="partial")?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                      The oldest day shows ≥ because the recorder has already trimmed
                      its start.
                    </p>`:g}
              <p class="muted" style="font-size:10px;margin:6px 0 0;">
                Tap a day for its run segments and setpoint changes.
              </p>
                  `}
            </div>
          `:g}
    `}_render30(e,t){const s=this.hass;if(!s)return g;const n=D("runtime_mirror",this._prefix,R(e.name));if(!L(s,n))return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==n||this._rt30LoadedDay!==t)&&(this._rt30LoadedFor=n,this._rt30LoadedDay=t,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void Ca(s,n,30).then(f=>{this._rt30LoadedFor===n&&this._rt30LoadedDay===t&&(this._rt30=f)})));const i=this._rt30;if(!i)return h`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!i.ok)return h`<p class="rt-fail">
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
      </p>`;const o=pa(i.rows);if(!o)return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const a=ha(o.max),l=f=>Math.max(0,Math.min(100,f/a*100)),r=f=>new Date(f).toLocaleDateString(void 0,{month:"short",day:"numeric"}),d=i.rows.length,c=this._rt30Sel===void 0?-1:i.rows.findIndex(f=>f.day===this._rt30Sel),p=c>=0?i.rows[c]:void 0,u=c<0?"":c<4?"left":c>d-5?"right":"center";return h`
      <div class="chart30">
        ${p?h`<div
              class="bubble30 ${u}"
              style="left: calc((100% - 30px) * ${((c+.5)/Math.max(d,1)).toFixed(4)})"
              role="status"
            >
              ${r(p.day)} · ${G(p.hours)}
            </div>`:g}
        <div class="cols" role="group" aria-label="Daily runtime, last ${o.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${G(a)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${G(a/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(o.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${i.rows.map(f=>h`<button
              class="col ${this._rt30Sel===f.day?"sel":""}"
              title="${r(f.day)}: ${G(f.hours)}"
              aria-label="${r(f.day)}: ${G(f.hours)}"
              aria-pressed=${this._rt30Sel===f.day?"true":"false"}
              style="height: ${Math.max(6,l(f.hours)/100*64).toFixed(0)}px"
              @click=${()=>this._rt30Sel=this._rt30Sel===f.day?void 0:f.day}
            ></button>`)}
        </div>
      </div>
      <div class="axis axis30">
        <span>${r(o.first)}</span>
        <span>${r(o.last)}</span>
      </div>
      <p class="muted" style="font-size:11px;margin:6px 0 0;">
        ${o.count} of 30 days · Avg <b class="rt-b">${G(o.avg)}</b> ·
        Max <b class="rt-b">${G(o.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${o.count<30?h` · statistics begin ${r(o.first)}`:g}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(e,t){if(this._rtDaysOpen.has(t)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(a=>a!==t)),this._rtDayErr.has(t)){const a=new Map(this._rtDayErr);a.delete(t),this._rtDayErr=a}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(t);const s=this._rtDays?.ok?this._rtDays.rows.find(a=>a.day===t):void 0,n=new Date(t);n.setDate(n.getDate()+1);const i=s?.start??t,o=s?.end??n.getTime();if(!(this._rtDayCache.has(t)&&o<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(t);try{const a=R(e.name),l=D("running_sensor",this._prefix,a),r=Math.min(o,Date.now()),[d,c]=await Promise.all([Js(this.hass,l,i,r),Js(this.hass,e.entity,i,r,"temperature")]),p=i;if(!d.ok){this._rtDaysOpen.has(t)&&(this._rtDayErr=new Map(this._rtDayErr).set(t,d.error));return}const u=d.rows,f=c.ok?c.rows:[],y={segs:li(u,p,r),bubs:oa(f),start:p,end:o};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(t,y)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(a=>a!==t))}}}_renderPill(e,t,s,n,i,o=false){const a=Math.min(100,Math.max(0,s/24*100)),l=this._rtDaysOpen.has(n);return h`
      <button
        class="pillrow"
        title=${o?"The recorder has trimmed the start of this day; its total is at least this much.":g}
        @click=${()=>void this._openDay(e,n)}
      >
        <span class="pill-label">${t}</span>
        <span class="pill-track">
          <span
            class="pill-fill ${i||l?"today-fill":""}"
            style="width: ${a.toFixed(1)}%"
          ></span>
        </span>
        <span class="pill-hours">${o?"\u2265 ":""}${G(s)}</span>
      </button>
      ${l?this._renderDayDetail(n):g}
    `}_renderDayDetail(e){if(this._rtDayLoading.has(e))return h`<p class="muted" style="font-size:11px;">Loading day…</p>`;const t=this._rtDayErr.get(e);if(t!==void 0)return h`<p class="rt-fail">
        Could not read this day's history, so it is unknown rather than a day with no
        runs. ${t}
      </p>`;const s=this._rtDayCache.get(e);return s?h`
      <div class="daydetail">
        <div class="bubblerow">
          ${s.bubs.slice(0,12).map(n=>{const i=(n.t-s.start)/(s.end-s.start)*100;return h`<span class="bubble" style="left: ${i.toFixed(1)}%"
              >${Math.round(n.value)}</span
            >`})}
        </div>
        <div class="segtrack">
          ${s.segs.map(n=>{const{left:i,width:o}=aa(n,s.start,s.end);return h`<span
              class="seg"
              style="left: ${i.toFixed(2)}%; width: ${Math.max(.4,o).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:g}_activeSeasonKey(){const e=this.hass?.states[O("season_select",this._prefix)];return!e||e.state==="unknown"?null:ho(this._config?.seasons,e.state)}_scheduleEntityId(e){const t=this._activeSeasonKey();if(!t||!e.name)return null;const s=R(e.name);return this._schedTarget==="holiday"&&this._holidayEditable(e)?K(this._prefix,s,t):Z(this._prefix,s,t)}_holidayExplain(e,t){const s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=!!this._offPeakState()?.active;return n&&this._holidayInUse(e)?h`Today is an off-peak holiday, so this zone is running its <b>${t}</b>
        below, as written - not the rows for ${s}.`:n&&ye(t)?h`Today is an off-peak holiday. This zone is set to <b>${t}</b>, but that
        holiday schedule has no rows right now, so it runs its normal ${s} rows.`:n?h`Today is an off-peak holiday. This zone is on <b>${t}</b>, so it runs its
        normal ${s} rows below, as written - working as intended.`:ye(t)?h`On off-peak holidays this zone follows its ${t}, as written.`:h`On off-peak holidays this zone runs the rows of the weekday it falls on (${t}), as written.`}static _describeSource(e){return e===Y?"its custom holiday rows":e.endsWith(" rows")?`the ${e.toLowerCase()}`:`${e}'s rows`}_holidaySource(e){if(!this.hass||!e.name)return;const t=D("holiday_source",this._prefix,R(e.name)),s=this.hass.states[t]?.state;return typeof s=="string"?s:void 0}_holidayEditable(e){const t=this._activeSeasonKey();return!this.hass||!t||!e.name?false:this._holidaySource(e)===Y&&L(this.hass,K(this._prefix,R(e.name),t))}_inForce(e){const t={holidayRows:false,block:null,setpoint:null},s=this._activeSeasonKey();if(!this.hass||!s||!e.name)return t;const n=R(e.name);return Do({offPeakActive:!!this._offPeakState()?.active,source:this._holidaySource(e),holiday:this.hass.states[K(this._prefix,n,s)]?.attributes,season:this.hass.states[Z(this._prefix,n,s)]?.attributes})}_holidayInUse(e){return this._inForce(e).holidayRows}async _loadWeek(e){if(!this.hass)return;const t=this._scheduleEntityId(e);if(!t||!L(this.hass,t)){this._schedWeek=void 0;return}this._schedBusy=true;try{const s=await Tt(this.hass,t);if(this._schedLoadedFor!==t)return;this._schedWeek=s?.week??void 0,this._schedName=s?.name??"",this._schedError=s?void 0:"Could not load schedule config.";const n=this._activeSeasonKey(),i=n&&e.name?K(this._prefix,R(e.name),n):null;if(i&&t!==i&&L(this.hass,i)){const o=await Tt(this.hass,i);if(this._schedLoadedFor!==t)return;this._holidayWeek=o?.week??void 0}else this._holidayWeek=t===i?s?.week:void 0}catch(s){this._schedLoadedFor===t&&(this._schedError=H(s))}finally{this._schedBusy=false}}_setBlocks(e,t,s){return this._schedDrafts.get(t)??qe(e[s[0]]??[])}_mutateDraft(e,t,s){if(!this._schedWeek)return;const n=this._schedDrafts.get(e)??qe(this._schedWeek[t[0]]??[]).map(o=>({...o}));s(n);const i=new Map(this._schedDrafts);i.set(e,n),this._schedDrafts=i,this._schedEdited.add(e),this._schedNotice=void 0}_clearSchedEdit(){this._schedDrafts=new Map,this._schedEdited=new Set,this._schedSel=void 0,this._schedGran=void 0,this._schedNotice=void 0}_activeDet(e){if(!this._schedGran)return ln(e);const t=this._schedGran,s=t==="all"?["all"]:t==="wdwe"?["wd","we"]:[...N];return{granularity:t,sets:Object.fromEntries(s.map(n=>[n,qn(t,n)]))}}_switchGranularity(e){const t=this._schedWeek;if(!t||this._activeDet(t).granularity===e)return;const s=ln(t);if(this._activeDet(t).granularity!==s.granularity&&this._schedEdited.size>0){if(ge(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching how days are grouped.";return}this._schedEdited=new Set([...this._schedEdited].filter(l=>l in s.sets))}const n={};for(const[a,l]of Object.entries(s.sets)){const r=this._schedEdited.has(a)?this._schedDrafts.get(a):void 0;n[a]=(r??qe(t[l[0]]??[])).map(d=>({...d}))}const i=vo(s.granularity,e,n),o=new Map;for(const[a,l]of Object.entries(i))o.set(a,l.map(r=>({...r})));this._schedDrafts=o,this._schedGran=e,this._schedSel=void 0,this._schedNotice=void 0}async _saveSchedDrafts(){const e=this._schedLoadedFor;if(!this.hass||!this._schedWeek||this._schedDrafts.size===0||!e)return;const t=this._activeDet(this._schedWeek);this._schedBusy=true;try{const s=[];for(const[i,o]of this._schedDrafts){const a=t.sets[i];a&&s.push([a,o])}const n=await this._commitSchedule(e,s,this._schedWeek,this._schedName);this._schedLoadedFor===e&&(this._schedWeek=n,this._clearSchedEdit(),this._schedError=void 0),await this._syncHolidayFor(e)}catch(s){this._schedError=H(s)}finally{this._schedBusy=false}}async _commitSchedule(e,t,s,n){const i=await Tt(this.hass,e);let o=i?.week??s;for(const[a,l]of t)o=ki(o,a,l);return await Gs(this.hass,e,o,i?.name??n),o}async _syncHolidayFor(e){const t=this._config;if(!this.hass||!t||!B(t.features))return;const s=Pe(e,this._prefix,t.zones.map(o=>R(o.name)),(t.seasons??te()).map(o=>String(o.key)));if(s?.cls!=="zone_schedule"||!s.zone||!s.season)return;const n=await Ft(this.hass,this._prefix,[{zone:s.zone,season:s.season}]),i=jt(n.filter(o=>o.status!=="unchanged"));i&&this._schedLoadedFor===e&&(this._schedNotice=`Off-peak holiday rows: ${i}.`),this._schedLoadedFor===e&&await this._loadWeek(this._zone())}_holidayPairs(){const e=this._config;if(!e||!B(e.features))return[];const t=(e.seasons??te()).map(s=>String(s.key));return e.zones.filter(s=>s.name).flatMap(s=>t.map(n=>({zone:R(s.name),season:n})))}async _syncAllHolidays(e){if(!this.hass)return null;const t=this._holidayPairs();if(t.length===0)return null;const s=await Ft(this.hass,this._prefix,t),n=jt(s.filter(i=>i.status!=="unchanged"&&i.status!=="custom"));return this._holidayNotice=n?`${e}: ${n}.`:void 0,n}_offPeakState(){const e=B(this._config?.features);if(!e||!this.hass)return null;const t=this.hass.states[e.entity]?.state==="on",s=Date.parse(this.hass.states[O("off_peak_paused_on",this._prefix)]?.state??""),n=Number.isFinite(s)&&new Date(s).toDateString()===new Date().toDateString();return{on:t,paused:n,active:t&&!n}}async _toggleOffPeakPause(e){if(!this.hass)return;const t=O("off_peak_paused_on",this._prefix);if(L(this.hass,t)&&!(!e&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:t,value:e?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(e,t){const s=`Replace ${e.name}'s custom holiday rows?

Switching to ${t} rewrites its holiday schedule from the season rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(s)}catch{return true}}_confirmPause(){const t=(this._config?.zones??[]).filter(o=>o.name&&ye(this._holidaySource(o))).map(o=>`${o.name} (following ${E._describeSource(this._holidaySource(o)??"")})`),s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=t.length===0?`Off-peak pauses for every zone until midnight. No zone is following holiday rows right now, so the thermostats keep their normal ${s} rows either way.`:t.length===1?`Off-peak pauses for every zone until midnight: ${t[0]} goes back to its normal ${s} rows.`:`Off-peak pauses for every zone until midnight: ${t.join(", ")} go back to their normal ${s} rows.`,i=`Treat today as a normal ${s}?

${n}

Tap the chip again to resume.`;try{return window.confirm(i)}catch{return true}}_dpEdit(e){this._dpRows=e,this._dpDirty=true}async _fetchDaypartItem(e){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const t=D("sensor_schedule",this._prefix,e).split(".")[1],n=(await this.hass.callWS({type:"schedule/list"})).find(i=>i.id===t);if(!n)throw new Error(`The sensor schedule (${t}) could not be read - not saving anything.`);return n}async _loadDayparts(e){this._dpZone=e,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false,this._dpNotice=this._dpDirty?"Unsaved sensor schedule edits for the other zone were discarded.":void 0,this._dpDirty=false;try{const t=await this._fetchDaypartItem(e),s=i=>JSON.stringify(t[i]??[]),n=Jr(t.monday??[]);if(this._dpZone!==e)return;this._dpRows=n,this._dpNonUniform=["tuesday","wednesday","thursday","friday","saturday","sunday"].some(i=>s(i)!==s("monday"))}catch(t){this._dpZone===e&&(this._dpError=H(t))}}async _saveDayparts(e){if(!this.hass||!this._dpRows)return;let t;try{t=Qr(Vr(this._dpRows))}catch(n){this._dpError=H(n);return}this._dpSaving=true,this._dpError=void 0;const s=this._dpRows;try{const n=await this._fetchDaypartItem(e),i=D("sensor_schedule",this._prefix,e);await Gs(this.hass,i,t,String(n.name??i.split(".")[1])),this._dpRows===s&&(this._dpNonUniform=false,this._dpDirty=false)}catch(n){this._dpError=H(n)}finally{this._dpSaving=false}}_renderDayparts({slug:e,rooms:t}){return this._dpZone!==e?(queueMicrotask(()=>{this._dpZone!==e&&this._loadDayparts(e)}),h`<p class="muted pad">Loading…</p>`):this._dpRows?h`
      <p class="setup-sub">
        Room by time of day. When a daypart starts, the zone runs on that room; outside every
        daypart it uses the thermostat. A pick on the main screen lasts until the next daypart.
      </p>
      ${this._dpNotice?h`<p class="unsavedhint">${this._dpNotice}</p>`:g}
    <div class="dprows">
      ${this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:g}
      ${this._dpNonUniform?h`<p class="steerrefusal">
            This schedule currently differs between days (edited outside the card).
            Saving applies the rows below to EVERY day.
          </p>`:g}
      ${this._dpRows.map((s,n)=>h`
          <div class="dprow">
            <span class="dptimes">
              <input
                type="time"
                class="dpfrom"
                title="From"
                .value=${s.from}
                @change=${i=>{const o=[...this._dpRows];o[n]={...o[n],from:i.target.value||"00:00"},this._dpEdit(o)}}
              />
              <span class="dparrow" aria-hidden="true">→</span>
              <input
                type="time"
                class="dpto"
                title="To - leave blank to run until the next daypart"
                .value=${s.to??""}
                @change=${i=>{const o=[...this._dpRows],a=i.target.value,{to:l,...r}=o[n];o[n]=a?{...r,to:a}:r,this._dpEdit(o)}}
              />
            </span>
            <select
              @change=${i=>{const o=[...this._dpRows];o[n]={...o[n],sensor:i.target.value},this._dpEdit(o)}}
            >
              <option value="thermostat" ?selected=${s.sensor==="thermostat"}>Thermostat</option>
              ${t.map(i=>h`<option .value=${i.entity} ?selected=${s.sensor===i.entity}>
                  ${i.label}
                </option>`)}
            </select>
            <button
              class="chip steercancel"
              title="Remove this daypart"
              @click=${()=>this._dpEdit(this._dpRows.filter((i,o)=>o!==n))}
            >
              ✕
            </button>
          </div>
        `)}
      <div class="steerrow">
        <button
          class="chip"
          @click=${()=>this._dpEdit([...this._dpRows??[],{from:"06:00",sensor:"thermostat"}])}
        >
          Add daypart
        </button>
        <button
          class="chip steerstart"
          ?disabled=${this._dpSaving}
          @click=${()=>void this._saveDayparts(e)}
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
    `:this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:h`<p class="muted pad">Loading…</p>`}_runningExplain(e){const t=this.hass,s=typeof e.power_entity=="string"&&e.power_entity.trim()?e.power_entity.trim():void 0;if(!t||!s||!e.name)return null;const n=R(e.name),i=(u,f)=>{const y=Number(t.states[u]?.state);return Number.isFinite(y)?y:f},o=bs(e.running)??{},a=We(this._config?.features?.run_trend_minutes)??lt,l=Ea(t,{running:D("running_sensor",this._prefix,n),climate:e.entity,power:s,trend:D("room_trend",this._prefix,n),windowMinutesForRate:a,thresholds:{powerW:o.power_w??i(O("run_power_w",this._prefix),100),deltaDeg:o.delta_deg??i(O("run_delta_deg",this._prefix),1),trendRate:o.trend_rate??i(O("run_trend_rate",this._prefix),.5)},windowMinutes:a}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",d=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",c=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",p=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:d,title:c,stale:p}}_renderSchedule(e){if(!this.hass)return g;const t=this._scheduleEntityId(e);if(!t||!L(this.hass,t))return this._renderSeasonPicker(false);this._schedLoadedFor!==t&&(this._schedNotice=this._schedWeek&&ge(this._schedWeek,this._activeDet(this._schedWeek),this._schedDrafts,this._schedEdited)?"Unsaved schedule edits were discarded (zone or season changed).":void 0,this._schedLoadedFor=t,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const s=(this.hass.states[O("season_select",this._prefix)]?.state??"")+(this._schedTarget==="holiday"&&this._holidayEditable(e)?" \xB7 holiday rows":""),i=!(this._schedTarget==="holiday"&&this._holidayEditable(e))&&this._holidayInUse(e),o=this._holidaySource(e),a=i?this._holidayWeek:this._schedWeek,l=a?gr(a,new Date):null,r=l?l.cool_temp??l.heat_temp:null,d=this._offPeakState(),c=l?`Next \xB7 ${On(l.time)} ${l.name}${r!=null?` \u2192 ${r}\xB0`:""}`:"Schedule",p=this._schedWeek,u=p?ge(p,this._activeDet(p),this._schedDrafts,this._schedEdited):false;return h`
      <button
        class="schedrow ${u?"unsaved":""}"
        @click=${()=>{this._schedOpen=!this._schedOpen,this._schedTab="temp",this._schedWeek||this._loadWeek(e)}}
      >
        <span class="schedrow-main">
          <span class="schedrow-next">${c} <span class="season">· ${s}</span></span>
          <span class="schedrow-chips">
          ${d?.on?h`<span
                class="opchip ${d.paused?"paused":""}"
                role="button"
                title=${d.paused?"Off-peak is paused for today - tap to resume":i?`Off-peak day: following ${E._describeSource(o??"")} - tap to run today as a normal day`:ye(o)?`Off-peak day: this zone is set to ${o}, but those holiday rows have no block right now, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`:`Off-peak day: this zone is on ${o??ue}, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`}
                @click=${f=>{f.stopPropagation(),this._toggleOffPeakPause(d.paused)}}
                >${d.paused?"Off-peak paused":d.active&&o?`Off-peak \xB7 ${i||!ye(o)?o:ue}`:"Off-peak"}</span
              >`:g}
          ${u?h`<span class="unsavedchip">unsaved</span>`:g}
          </span>
        </span>
        <span aria-hidden="true">${this._schedOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${!this._schedOpen&&this._schedNotice?h`<p class="unsavedhint">${this._schedNotice}</p>`:g}
      ${!this._schedOpen&&u?h`<p class="unsavedhint">
            This schedule has changes you have not saved. They are not running - open the
            schedule to save or discard them.
          </p>`:g}
      ${this._schedOpen?this._renderSchedulePanel(e):g}
    `}_renderSchedulePanel(e){const t=this._sensorSchedule(e);return h`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?this._renderDayparts(t):h`${this._renderSeasonPicker()}${this._renderScheduleBody(e)}`}`}_renderScheduleBody(e){if(this._schedBusy&&!this._schedWeek)return h`<p class="muted pad">Loading…</p>`;const t=this._schedWeek;if(!t)return this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:h`<p class="muted pad">No schedule data.</p>`;const s=this._activeDet(t),n=Object.entries(s.sets),i=new Date().getDay(),o=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][i],a=this._schedTarget==="season"&&!!this._offPeakState()?.active,l=this._holidaySource(e),r=a&&this._holidayInUse(e)?Mo(l,o):o,d=a?"today \xB7 holiday":"today",c=[];for(const[$,m]of n)for(const w of this._setBlocks(t,$,m))w.cool_temp!=null&&c.push(w.cool_temp),w.heat_temp!=null&&c.push(w.heat_temp);let p=c.length?Math.min(...c):70,u=c.length?Math.max(...c):80;if(u-p<6){const $=(u+p)/2;p=$-3,u=$+3}const f=s.granularity==="days",y=ge(t,this._activeDet(t),this._schedDrafts,this._schedEdited);if(dn(t))return h`
        <div class="schedbody">
          ${n.map(([$,m],w)=>{const k=_r(t[m[0]]??[]),_=r!=null&&m.includes(r),v=Rn[$]??$.charAt(0).toUpperCase()+$.slice(1);return h`
              <p class="sethead">${v}${_?h` <span class="today">${d}</span>`:g}</p>
              <div class="sstrip ${f?"small":""}">
                ${k.map(S=>{const A=(S.toMin-S.fromMin)/1440*100,C=S.block?S.block.cool_temp??S.block.heat_temp:null;return h`<span
                    class="sseg ro"
                    style="width:${A}%;background:${S.block&&C!=null?Je(C,p,u):"var(--mzcs-track)"}"
                  >
                    <span class="segt">${S.block?`${C??"\u2013"}\xB0`:"Off"}</span>
                  </span>`})}
              </div>
              ${!f||w===n.length-1?h`<div class="saxis">
                    <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                  </div>`:g}
            `})}
          <p class="muted pad">
            This schedule has inactive (off) periods set in Home Assistant's own editor. Edit it
            there - the card leaves it untouched to preserve those periods.
          </p>
        </div>
      `;const b=this._holidayEditable(e),M=this._holidaySource(e);return h`
      <div class="schedbody">
        ${b?h`<div class="chips granchips holtarget">
              <span class="muted" style="font-size:11px;">Editing</span>
              ${[["season","Season rows"],["holiday","Off-peak holiday rows"]].map(([$,m])=>h`
                  <button
                    class=${this._schedTarget===$?"chip mode-on":"chip"}
                    .disabled=${this._schedBusy}
                    @click=${()=>this._switchSchedTarget($)}
                  >
                    ${m}
                  </button>
                `)}
              ${M?h`<p class="muted" style="font-size:11px;margin:6px 0 0;">
                    ${this._holidayExplain(e,M)}
                  </p>`:g}
            </div>`:M?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
                ${this._holidayExplain(e,M)}
              </p>`:g}
        <div class="chips granchips">
          ${[["all","Every day"],["wdwe","Weekday \xB7 Weekend"],["days","Individual days"]].map(([$,m])=>h`
              <button
                class=${s.granularity===$?"chip mode-on":"chip"}
                .disabled=${this._schedBusy}
                @click=${()=>this._switchGranularity($)}
              >
                ${m}
              </button>
            `)}
        </div>
        ${n.map(([$,m],w)=>{const k=this._setBlocks(t,$,m),_=yr(k),v=r!=null&&m.includes(r),S=k.some(I=>I.mode==="heat_cool"),A=Rn[$]??$.charAt(0).toUpperCase()+$.slice(1),C=h`
            <div class="sstrip ${f?"small":""} ${S?"hc":""}">
              ${_.map(I=>{const xs=k.indexOf(I.block),ks=!I.wrap&&this._schedSel?.setKey===$&&this._schedSel?.idx===xs,Ue=(I.toMin-I.fromMin)/1440*100,Ss=()=>{this._schedSel={setKey:$,idx:xs}};if(S){const bt=I.block.cool_temp,wt=I.block.heat_temp;return h`
                    <button class="sseg hcseg ${ks?"sel":""}" style="width:${Ue}%" @click=${Ss}>
                      <span class="hchalf" style="background:${bt!=null?Je(bt,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${bt??"\u2013"}°</span>
                        ${Ue>15&&!f?h`<span class="segn">${I.block.name}</span>`:g}
                      </span>
                      <span class="hchalf" style="background:${wt!=null?Je(wt,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${wt??"\u2013"}°</span>
                      </span>
                    </button>
                  `}const yt=I.block.cool_temp??I.block.heat_temp;return h`
                  <button
                    class="sseg ${ks?"sel":""}"
                    style="width:${Ue}%;background:${yt!=null?Je(yt,p,u):"var(--mzcs-track)"}"
                    @click=${Ss}
                  >
                    <span class="segt">${yt??"\u2013"}°</span>
                    ${Ue>9&&!f?h`<span class="segn">${I.block.name}</span>`:g}
                  </button>
                `})}
            </div>
          `,U=!f||w===n.length-1;return h`
            <p class="sethead">
              ${A}${v?h` <span class="today">${d}</span>`:g}
            </p>
            ${S?h`<div class="hcwrap">
                  <div class="hcgutter"><span class="gc">Cool</span><span class="gh">Heat</span></div>
                  ${C}
                </div>`:C}
            ${U?h`<div class="saxis ${S?"indent":""}">
                  <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                </div>`:g}
          `})}
        ${this._renderBlockEditor(s)}
        ${this._schedNotice?h`<p class="muted pad">${this._schedNotice}</p>`:g}
        ${this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:g}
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
                  @click=${()=>{const $=D("applied_block_marker",this._prefix,R(e.name));La(this.hass,$,po(this._prefix,"engine"))}}
                >
                  Apply now
                </button>
                <span class="muted">Tap a block to edit. Changes apply at the next block; Apply now re-asserts immediately.</span>
              `}
        </div>
      </div>
    `}_switchSchedTarget(e){if(e===this._schedTarget)return;const t=this._schedWeek;if(t&&ge(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching between season and holiday rows.";return}this._schedTarget=e}_renderBlockEditor(e){const t=this._schedSel,s=this._schedWeek;if(!t||!s)return g;const n=e.sets[t.setKey];if(!n)return g;const i=this._setBlocks(s,t.setKey,n),o=i[t.idx];if(!o)return g;const a=c=>this._mutateDraft(t.setKey,n,c),l=c=>{a(p=>{const u=p[t.idx],f=P(u.time),y=f+c,x=t.idx>0?P(p[t.idx-1].time)+15:0,b=t.idx<p.length-1?P(p[t.idx+1].time)-15:Math.max(1425,f);u.time=es(Math.max(x,Math.min(b,y)))})},r=(c,p)=>{a(u=>{const f=u[t.idx],x=(f[c]??f.cool_temp??f.heat_temp??72)<45,b=(f[c]??(x?22:72))+p;let M=x?5:45,$=x?35:95;if(f.mode==="heat_cool"){const m=ie(x?"C":"F").gap;c==="cool_temp"&&f.heat_temp!=null&&(M=f.heat_temp+m),c==="heat_temp"&&f.cool_temp!=null&&($=f.cool_temp-m)}f[c]=Math.max(M,Math.min($,b))})},d=(c,p,u,f)=>h`
      <div class="managerow">
        <span>${c}</span>
        <span class="stepgrp">
          <button class="stepbtn" @click=${u}>−</button>
          <span class="stepval">${p}</span>
          <button class="stepbtn" @click=${f}>+</button>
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
            .value=${o.name}
            @change=${c=>a(p=>{p[t.idx].name=c.target.value.slice(0,40)})}
          />
        </div>
        ${d("Starts",On(o.time),()=>l(-15),()=>l(15))}
        ${o.mode==="heat_cool"?h`
              ${d("Cool to",`${o.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
              ${d("Heat to",`${o.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1))}
            `:o.mode==="heat"?d("Heat to",`${o.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1)):d("Cool to",`${o.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
        <div class="bedit-actions">
          <button
            class="chip danger"
            .disabled=${i.length<=1}
            @click=${()=>{a(c=>{c.splice(t.idx,1)}),this._schedSel=void 0}}
          >
            Remove
          </button>
          <button
            class="chip"
            @click=${()=>{const c=t.idx<i.length-1?P(i[t.idx+1].time):1440,p=P(o.time);if(c-p<45)return;const u=es(Math.round((p+Math.max(30,(c-p)/2))/15)*15);a(f=>{f.splice(t.idx+1,0,{time:u,name:"New block",mode:o.mode,cool_temp:o.cool_temp,heat_temp:o.heat_temp})}),this._schedSel={setKey:t.setKey,idx:t.idx+1}}}
          >
            Add block after
          </button>
          <button class="chip" @click=${()=>this._schedSel=void 0}>Close</button>
        </div>
      </div>
    `}_renderControls(e){if(!this.hass)return g;const t=this.hass,s=this._zone();if(!s)return g;const n=pi(t,e),i=t.states[e]?.state,o=xe(this._config?.features),a=o!==null&&Aa(t,e,o),l=o==="eco"?"Eco":(o??"").charAt(0).toUpperCase()+(o??"").slice(1),r=D("fan_timer",this._prefix,R(s.name)),d=this._config?.features?.fan_timer??[15,30,60],c=L(t,r);return h`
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
                      @click=${()=>{this._sendSet(),fi(t,e,p)}}
                    >
                      ${xl(p)}
                    </button>
                  `)}
                ${a?h`
                      <button
                        class=${Ce(t,e,o)?"chip eco eco-on":"chip eco"}
                        @click=${()=>void Qe(t,e,!Ce(t,e,o),o)}
                      >
                        ${l}
                      </button>
                    `:g}
              </div>
              ${c?h`
                    <div class="chips fanrow">
                      <span class="fanlbl">Fan</span>
                      ${d.map(p=>h`
                          <button
                            class="chip"
                            @click=${()=>void mi(t,e,r,p)}
                          >
                            ${p}m
                          </button>
                        `)}
                    </div>
                  `:g}
            </div>
          `:g}
    `}_renderRooms(e,t){if(!this.hass||!e.room_sensors||e.room_sensors.length===0)return g;const s=this.hass,{greenMax:n,amberMax:i}=il(Et(s,O("dev_green_max",this._prefix)),Et(s,O("dev_amber_max",this._prefix))),o=j(e.room_sensors),a=he(this._config?.display),l=At(s,[e.entity,...o.map(f=>f.entity),...o.flatMap(f=>f.last_seen?[f.last_seen]:[])]),r=this._roomControl(e),d=r?Math.min(a.staleMs,Xt*6e4):a.staleMs,c=En(r),p=f=>y=>{y.key!=="Enter"&&y.key!==" "||(y.preventDefault(),f())},u=()=>r&&this._pickRoom(r,Me);return h`
      <div class="rooms">
        ${r?h`<div
              class="room pickable ${r.selected===Me?"picked":""}"
              role="button"
              tabindex="0"
              @click=${u}
              @keydown=${p(u)}
            >
              <span class="rname">Thermostat</span>
              <span>${r.selected===Me?h`<span class="usechip">selected</span>`:g}</span>
            </div>`:g}
        ${o.map(f=>{const y=zt(s,f.entity,l,{staleMs:d,lastSeenEntity:f.last_seen}),x={...y,name:f.name?.trim()||y.name},b=ea(a.lastSeen,x.ageMs,a.ageingMs)?h`<span
                class="agechip ${ta(x.ageMs,a.ageingMs)?"ageing":""}"
                title="Last seen ${kt(x.ageMs)}${kt(x.ageMs)==="now"?"":" ago"} - the device's own last report time."
                >${kt(x.ageMs)}</span
              >`:g,M=r?.labels.get(f.entity),$=M!==void 0&&M===r?.selected,m=M!==void 0&&this._roomOk(y,l),w=()=>{m&&this._pickRoom(r,M)},k=$?h`<span class="usechip">${c===f.entity?"in use":"selected"}</span>`:g;return h`<div
            class="room ${$?"picked":""} ${m?"pickable":""}"
            role=${m?"button":g}
            tabindex=${m?"0":g}
            title=${x.stale?"This sensor has not reported recently - the reading below may be out of date.":g}
            @click=${w}
            @keydown=${p(w)}
          >
            <span class="rname">${x.name}</span>
            ${x.temp==null||t==null||x.stale?h`<span class="rtemp muted">
                  ${k}${b}${x.temp==null?"\u2014":x.stale?h`<span class="stalechip">stale</span>${Wt(x.temp)}°`:`${Wt(x.temp)}\xB0`}
                </span>`:h`<span>
                  ${k}${b}<span class="badge ${sl(Math.round(x.temp-t),n,i)}"
                    >${nl(Math.round(x.temp-t))}</span
                  >
                  <span class="rtemp">${Wt(x.temp)}°</span>
                </span>`}
          </div>`})}
        ${r?An(r).map(f=>h`<p class="roomnote">${f}</p>`):this._config?.features?.steering===true?h`<p class="roomnote">Run Apply in setup to choose rooms here.</p>`:g}
      </div>
    `}};E.styles=[hr,Or,pt`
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
      min-width: 36px;
      white-space: nowrap;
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
    .setrow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      width: 100%;
      min-height: 52px;
      margin-top: 8px;
      padding: 8px 12px;
      border: 1px solid var(--mzcs-track);
      border-radius: 12px;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .setrow .l {
      display: block;
      font-weight: 600;
    }
    .setrow .d {
      display: block;
      font-size: 12px;
      opacity: 0.7;
    }
    .setrow.danger .l {
      color: #ff8a80;
    }
    .setline {
      font-size: 12px;
      opacity: 0.7;
      margin: 8px 0 0;
    }
    .zstatus {
      font-size: 12px;
      line-height: 1.4;
      opacity: 0.7;
      margin: 0 0 6px;
    }
    .seasonpick {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 8px 0;
      font-size: 13px;
    }
    .seasonpick select {
      min-height: 32px;
      font: inherit;
      color: inherit;
      background: var(--mzcs-track);
      border: 0;
      border-radius: 8px;
      padding: 4px 8px;
    }
    .schedtabs {
      display: flex;
      margin: 0 0 8px;
      border-bottom: 1px solid var(--mzcs-track);
    }
    .schedtabs button {
      flex: 1;
      min-height: 40px;
      font: inherit;
      font-size: 13px;
      color: inherit;
      background: none;
      border: 0;
      border-bottom: 2px solid transparent;
      opacity: 0.65;
      cursor: pointer;
    }
    .n-root .schedtabs button.on,
    .schedtabs button.on {
      opacity: 1;
      border-bottom: 2px solid currentColor;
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
    .room.pickable {
      cursor: pointer;
    }
    .room.picked {
      box-shadow: inset 0 0 0 1px var(--mzcs-accent);
    }
    .usechip {
      font-size: 10px;
      color: var(--mzcs-accent-bright);
      margin-right: 6px;
    }
    .roomnote {
      font-size: 11px;
      color: var(--mzcs-text-dim);
      margin: 4px 2px 0;
    }
    .steerrefusal {
      margin: 6px 0 0;
      font-size: 11px;
      color: var(--mzcs-warn);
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
  `];T([hs({attribute:false})],E.prototype,"hass",2);T([z()],E.prototype,"_config",2);T([z()],E.prototype,"_zoneIndex",2);T([z()],E.prototype,"_nest",2);T([z()],E.prototype,"_ctrlOpen",2);T([z()],E.prototype,"_setupOpen",2);T([z()],E.prototype,"_schedOpen",2);T([z()],E.prototype,"_schedWeek",2);T([z()],E.prototype,"_schedError",2);T([z()],E.prototype,"_schedBusy",2);T([z()],E.prototype,"_schedSel",2);T([z()],E.prototype,"_schedDrafts",2);T([z()],E.prototype,"_schedNotice",2);T([z()],E.prototype,"_schedGran",2);T([z()],E.prototype,"_schedTarget",2);T([z()],E.prototype,"_holidayWeek",2);T([z()],E.prototype,"_holidayNotice",2);T([z()],E.prototype,"_holidayAckTick",2);T([z()],E.prototype,"_rtOpen",2);T([z()],E.prototype,"_rtRange",2);T([z()],E.prototype,"_rt30",2);T([z()],E.prototype,"_rt30Sel",2);T([z()],E.prototype,"_rtDays",2);T([z()],E.prototype,"_rtDayErr",2);T([z()],E.prototype,"_rtDaysOpen",2);T([z()],E.prototype,"_rtDayLoading",2);T([z()],E.prototype,"_dryRun",2);T([z()],E.prototype,"_dryRunError",2);T([z()],E.prototype,"_dryRunning",2);T([z()],E.prototype,"_cwScan",2);T([z()],E.prototype,"_cwScanning",2);T([z()],E.prototype,"_cwError",2);T([z()],E.prototype,"_execConfirm",2);T([z()],E.prototype,"_execRunning",2);T([z()],E.prototype,"_execLog",2);T([z()],E.prototype,"_execResult",2);T([z()],E.prototype,"_tdArmed",2);T([z()],E.prototype,"_tdRunning",2);T([z()],E.prototype,"_setupTab",2);T([z()],E.prototype,"_tdAsk",2);T([z()],E.prototype,"_tdConfirm",2);T([z()],E.prototype,"_diagText",2);T([z()],E.prototype,"_diagTextHasIds",2);T([z()],E.prototype,"_diagIds",2);T([z()],E.prototype,"_diagStatus",2);T([z()],E.prototype,"_objects",2);T([z()],E.prototype,"_objectsLoading",2);T([z()],E.prototype,"_objectsError",2);T([z()],E.prototype,"_configTab",2);T([z()],E.prototype,"_themeError",2);T([z()],E.prototype,"_schedTab",2);T([z()],E.prototype,"_ns",2);T([z()],E.prototype,"_dpZone",2);T([z()],E.prototype,"_dpRows",2);T([z()],E.prototype,"_dpSaving",2);T([z()],E.prototype,"_dpError",2);T([z()],E.prototype,"_dpNonUniform",2);T([z()],E.prototype,"_dpNotice",2);E=T([jn(ps)],E);window.customCards=window.customCards??[];window.customCards.push({type:ps,name:Hn,description:"Multi-zone climate view for 1-4 zones with seasonal scheduling, fan timers, and runtime history."});var kl=Object.defineProperty,Sl=Object.getOwnPropertyDescriptor,Ae=(e,t,s,n)=>{for(var i=n>1?void 0:n?Sl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&kl(t,s,i),i};let Ht=null;function El(){return Ht||(Ht=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),Ht}let X=class extends be{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(e){let t;try{t=gt(e)}catch{t=e}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...t,type:e.type,prefix:t.prefix??"climate",zones:t.zones??[],seasons:t.seasons??te(),season_switch:t.season_switch??"manual",weather_entity:t.weather_entity,features:{...t.features,fan_timer:t.features?.fan_timer??[15,30,60],anomaly_alerts:t.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),El().then(()=>{this._ready=true})}_seasonProvisioned(e){const t=this.hass,s=this._config;if(!t||!s)return true;const n=s.prefix??"climate";return go(Object.keys(t.states),n,e)}_emit(e){this._config&&(this._config={...this._config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_setZone(e,t){const s=(this._config?.zones??[]).map((n,i)=>i===e?{...n,...t}:n);this._emit({zones:s})}_selector(e,t,s,n){if(!this._ready||!customElements.get("ha-selector")){const i=!!e.entity?.multiple;return h`<input
        .value=${Array.isArray(t)?t.join(", "):typeof t=="string"?t:""}
        placeholder=${n??""}
        @change=${o=>{const a=o.target.value;s(i?a.split(",").map(l=>l.trim()).filter(Boolean):a)}}
      />`}return h`<ha-selector
      .hass=${this.hass}
      .selector=${e}
      .value=${t}
      .label=${n}
      @value-changed=${i=>s(i.detail.value)}
    ></ha-selector>`}_applyLastSeen(e,t,s){const n=this._config?.zones?.[e];n&&(s?this._clearedLastSeen.delete(t):this._clearedLastSeen.add(t),this._setZone(e,{room_sensors:ri(n.room_sensors,t,s)}))}_renderLastSeenField(e,t,s){const n=!s&&this.hass?oi(this.hass,t):null;return h`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},s??"",i=>this._applyLastSeen(e,t,String(i??"").trim()||null),"Last-seen entity (optional)")}
        ${n?h`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(e,t,n)}
            >
              Use ${n}
            </button>`:g}
      </div>
    `}_renderBulkLastSeen(e){const t=this.hass;return!t||e.every(s=>j(s.room_sensors).length===0)?g:this._bulkLastSeen===null?h`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=ai(e,t,this._clearedLastSeen)}}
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
    `}_applyBulkLastSeen(){const e=this._bulkLastSeen??[],t=this.hass;this._bulkLastSeen=null,!(!t||e.length===0)&&this._emit({zones:na(this._config?.zones??[],e,t,this._clearedLastSeen)})}render(){const e=this._config;if(!e)return g;const t=e.zones??[],s=e.seasons??[];return h`
      <div class="ed">
        <h4>Zones (1-4)</h4>
        ${t.map((n,i)=>h`
            <div class="zone">
              <div class="zonehead">
                <span>Zone ${i+1}</span>
                <button
                  class="link danger"
                  @click=${()=>{this._zoneNameErr=new Map,this._emit({zones:(this._config?.zones??[]).filter((o,a)=>a!==i)})}}
                >
                  Remove
                </button>
              </div>
              ${this._selector({entity:{domain:"climate"}},n.entity,o=>this._setZone(i,{entity:String(o??"")}),"Thermostat")}
              <input
                class="namefield"
                .value=${n.name??""}
                placeholder="Display name"
                @change=${o=>{const a=o.target,l=a.value;if(Bt.has(R(l))){a.value=this._config?.zones?.[i]?.name??"";const r=new Map(this._zoneNameErr);r.set(i,`"${l}" is reserved for the card's own entities - pick another name.`),this._zoneNameErr=r;return}if(this._zoneNameErr.has(i)){const r=new Map(this._zoneNameErr);r.delete(i),this._zoneNameErr=r}this._setZone(i,{name:l})}}
              />
              ${this._zoneNameErr.has(i)?h`<p class="bad">${this._zoneNameErr.get(i)}</p>`:g}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},j(n.room_sensors).map(o=>o.entity),o=>{const a=(o??[]).filter(Boolean),l=new Map(j(this._config?.zones?.[i]?.room_sensors).map(r=>[r.entity,r]));this._setZone(i,{room_sensors:a.map(r=>Ut(l.get(r)??{entity:r}))})},"Room sensors")}
              ${j(n.room_sensors).map(o=>h`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[o.entity]?.attributes.friendly_name??o.entity}</span
                    >
                    <input
                      .value=${o.name??""}
                      placeholder="Label on card (optional)"
                      @change=${a=>{const l=a.target.value.trim();this._setZone(i,{room_sensors:j(this._config?.zones?.[i]?.room_sensors).map(r=>Ut(r.entity===o.entity?{...r,name:l||void 0}:r))})}}
                    />
                  </label>
                  ${this._renderLastSeenField(i,o.entity,o.last_seen)}
                `)}
              ${this._selector({entity:{domain:"sensor",device_class:"power"}},n.power_entity??"",o=>{const a=typeof o=="string"?o.trim():"";this._setZone(i,{power_entity:a||void 0})},"Power sensor (optional)")}
              ${this._selector({entity:{domain:["input_boolean","binary_sensor"]}},n.guard_entity??"",o=>{const a=typeof o=="string"?o.trim():"";this._setZone(i,{guard_entity:a||void 0})},"Guard entity (optional)")}
              ${n.guard_entity?.trim()?h`<p class="muted">
                    While the guard entity is on, the schedule engine stands down for this zone
                    and leaves the thermostat as it is - for an external writer that is not a
                    thermostat preset (a demand-response bump, a presence flag). It resumes at
                    its next trigger once the guard is off.
                  </p>`:g}
              ${n.power_entity?.trim()?h`<p class="muted">
                    With a power sensor, the provisioned "running" detection turns on when the
                    sensor reads above the running power threshold (W or kW, read at creation) or
                    when hvac is active with the room past setpoint AND moving toward it (a
                    provisioned trend helper; heat_cool relies on the power reading alone) -
                    instead of hvac_action, for brands that never report it (some mini-splits).
                    The thresholds are live helpers under Limits in the gear settings (Advanced); the fields below
                    override them for this zone only, at creation. Applies when the running
                    sensor is created; an existing one keeps its detection until you delete it
                    and re-Apply.
                  </p>
                  <div class="fieldrow3">
                    ${[["power_w","Power above (W)",100],["delta_deg","Room past setpoint (\xB0)",1],["trend_rate","Moving at least (\xB0/h)",.5]].map(([o,a,l])=>h`
                        <label class="fieldrow">
                          <span>${a}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            placeholder=${String(l)}
                            .value=${n.running?.[o]!=null?String(n.running[o]):""}
                            @change=${r=>{const d=r.target.value.trim(),c=d===""?NaN:Number(d),p={...n.running??{}};Number.isFinite(c)&&c>=0?p[o]=c:delete p[o],this._setZone(i,{running:Object.keys(p).length?p:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:g}
            </div>
          `)}
        ${t.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.zones??[];this._emit({zones:[...n,{entity:"",name:`Zone ${n.length+1}`}]})}}
            >
              + Add zone
            </button>`:g}
        ${this._renderBulkLastSeen(t)}

        <h4>Seasons (1-4)</h4>
        ${s.map((n,i)=>h`
            <div class="seasonrow">
              <input
                .value=${n.name}
                @change=${o=>{const a=o.target.value,l=this._config?.seasons??[],r=l[i];if(!r)return;const d=a.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""),c=l.some((f,y)=>y!==i&&f.key===d)||Bt.has(d),p=this._seasonProvisioned(r.key)||!d||c?r.key:d,u=l.map((f,y)=>y===i?{...f,name:a,key:p}:f);this._emit({seasons:u})}}
              />
              <select
                .value=${n.default_mode}
                @change=${o=>{const a=o.target.value;this._emit({seasons:(this._config?.seasons??[]).map((l,r)=>r===i?{...l,default_mode:a}:l)})}}
              >
                <option value="cool">Cool</option>
                <option value="heat">Heat</option>
                <option value="heat_cool">Heat+Cool</option>
              </select>
              <button
                class="link danger"
                @click=${()=>this._emit({seasons:(this._config?.seasons??[]).filter((o,a)=>a!==i)})}
              >
                Remove
              </button>
            </div>
          `)}
        ${s.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.seasons??[];let i=n.length+1;for(;n.some(o=>o.key===`season_${i}`);)i++;this._emit({seasons:[...n,{key:`season_${i}`,name:`Season ${i}`,default_mode:"cool"}]})}}
            >
              + Add season
            </button>`:g}

        <h4>Season switching</h4>
        <select
          .value=${e.season_switch??"manual"}
          @change=${n=>this._emit({season_switch:n.target.value})}
        >
          <option value="manual">Manual</option>
          <option value="semi" disabled>Semi-auto (coming in a future release)</option>
          <option value="full" disabled>Full-auto (coming in a future release)</option>
        </select>
        ${this._selector({entity:{domain:"weather"}},e.weather_entity,n=>this._emit({weather_entity:String(n??"")||void 0}),"Weather entity (outdoor temperature for runtime learning)")}

        <h4>Features</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${(e.features?.fan_timer?.length??0)>0}
            @change=${n=>this._emit({features:{...this._config?.features,fan_timer:n.target.checked?[15,30,60]:[]}})}
          />
          Fan timer buttons (15/30/60)
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.anomaly_alerts??true}
            @change=${n=>this._emit({features:{...this._config?.features,anomaly_alerts:n.target.checked}})}
          />
          Runtime anomaly alerts
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.eco_preset!==false}
            @change=${n=>{const i=n.target.checked,o={...this._config?.features};i?delete o.eco_preset:o.eco_preset=false,this._emit({features:o})}}
          />
          Stand down while a standby preset is active
        </label>
        ${e.features?.eco_preset!==false?h`
              <label class="fieldrow">
                Standby preset name
                <input
                  .value=${typeof e.features?.eco_preset=="string"?e.features.eco_preset:"eco"}
                  @change=${n=>{const i=n.target,o=i.value.replace(/['"\\]/g,"").trim()||"eco";i.value=o;const a={...this._config?.features};o==="eco"?delete a.eco_preset:a.eco_preset=o,this._emit({features:a})}}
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

        <h4>Room control</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.steering===true}
            @change=${n=>{const i=n.target.checked,o={...this._config?.features};i?o.steering=true:delete o.steering,this._emit({features:o})}}
          />
          Run a zone on a selected room sensor
        </label>
        <p class="muted">
          Pick a room on the card and the zone's thermostat is adjusted until THAT room reaches
          the scheduled temperature. Needs room sensors on the zone. Turning this on adds
          per-zone helpers and a room-control automation on the next Apply; the dry-run shows
          them first.
        </p>

        <h4>Off-peak comfort</h4>
        <label class="fieldrow">
          Off-peak day entity
          <input
            .value=${e.features?.off_peak_entity??""}
            placeholder="binary_sensor.off_peak_today"
            @change=${n=>{const i=n.target,o=i.value.trim();i.value=o;const a={...this._config?.features};o?a.off_peak_entity=o:delete a.off_peak_entity,delete a.off_peak_offset,this._emit({features:a})}}
          />
        </label>
        <p class="muted">
          A switch or binary sensor that is ON when today is an off-peak holiday (weekends,
          utility holidays). Leave empty to keep the feature off. While it is on, each zone
          runs the rows its "On off-peak holidays, follow" setting names (settings panel,
          gear settings), exactly as written; the docs show a two-step recipe (a local calendar
          plus one template sensor).
        </p>

        <label class="fieldrow">
          <span>Room-trend window (min)</span>
          <input
            type="number"
            min="1"
            max="240"
            placeholder="15"
            .value=${e.features?.run_trend_minutes!=null?String(e.features.run_trend_minutes):""}
            @change=${n=>{const i=n.target.value.trim(),o=i===""?NaN:Math.round(Math.min(240,Math.max(1,Number(i)))),a={...this._config?.features};Number.isFinite(o)&&o!==15?a.run_trend_minutes=o:delete a.run_trend_minutes,this._emit({features:a})}}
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
            .value=${he(e.display).lastSeen}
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
            .value=${String(he(e.display).ageingMs/6e4)}
            @change=${n=>{const i=Number(n.target.value),o={...this._config?.display};Number.isFinite(i)&&i>0?o.ageing_minutes=i:delete o.ageing_minutes,this._emit({display:o})}}
          />
        </label>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(he(e.display).staleMs/36e5)}
            @change=${n=>{const i=Number(n.target.value),o={...this._config?.display};Number.isFinite(i)&&i>0?o.stale_hours=i:delete o.stale_hours,this._emit({display:o})}}
          />
        </label>
        <p class="muted">
          A reading older than this is greyed out and marked stale instead of trusted.
        </p>

        <h4>Advanced</h4>
        <label class="fieldrow">
          <span>Temperature units</span>
          <select
            .value=${e.units==="C"||e.units==="F"?e.units:""}
            @change=${n=>{const i=n.target.value;this._emit({units:i==="C"||i==="F"?i:void 0})}}
          >
            <option value="">°F (default)</option>
            <option value="F">°F</option>
            <option value="C">°C</option>
          </select>
        </label>
        <p class="muted">
          Decides the ranges, seeds and units of the degree-valued helpers (deviation
          thresholds, steering band and target), the
          outdoor and room-temperature sensors' unit and the learning fallback. Default °F.
          Changing it on a provisioned install plans Updates on those helpers, and Home
          Assistant clamps their current values into the new range - re-check them on the
          Limits afterwards.
        </p>
        <label class="fieldrow">
          Entity prefix
          <input
            .value=${e.prefix??"climate"}
            @change=${n=>{const i=n.target,o=R(i.value)||"climate";i.value=o,this._emit({prefix:o})}}
          />
        </label>
      </div>
    `}};X.styles=pt`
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
  `;Ae([hs({attribute:false})],X.prototype,"hass",2);Ae([z()],X.prototype,"_config",2);Ae([z()],X.prototype,"_ready",2);Ae([z()],X.prototype,"_bulkLastSeen",2);Ae([z()],X.prototype,"_zoneNameErr",2);X=Ae([jn(Un)],X);const Al=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return X}},Symbol.toStringTag,{value:"Module"}));export{E as MzcsCard};
