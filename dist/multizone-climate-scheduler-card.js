"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ct=globalThis,_n=ct.ShadowRoot&&(ct.ShadyCSS===void 0||ct.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,yn=Symbol(),Mn=new WeakMap;let Hs=class{constructor(t,n,s){if(this._$cssResult$=true,s!==yn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o;const n=this.t;if(_n&&t===void 0){const s=n!==void 0&&n.length===1;s&&(t=Mn.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Mn.set(n,t))}return t}toString(){return this.cssText}};const qo=e=>new Hs(typeof e=="string"?e:e+"",void 0,yn),St=(e,...t)=>{const n=e.length===1?e[0]:t.reduce((s,o,i)=>s+(a=>{if(a._$cssResult$===true)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[i+1],e[0]);return new Hs(n,e,yn)},Zo=(e,t)=>{if(_n)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(const n of t){const s=document.createElement("style"),o=ct.litNonce;o!==void 0&&s.setAttribute("nonce",o),s.textContent=n.cssText,e.appendChild(s)}},Ln=_n?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(const s of t.cssRules)n+=s.cssText;return qo(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Yo,defineProperty:Go,getOwnPropertyDescriptor:Vo,getOwnPropertyNames:Jo,getOwnPropertySymbols:Xo,getPrototypeOf:Qo}=Object,Et=globalThis,In=Et.trustedTypes,ei=In?In.emptyScript:"",ti=Et.reactiveElementPolyfillSupport,We=(e,t)=>e,gt={toAttribute(e,t){switch(t){case Boolean:e=e?ei:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},bn=(e,t)=>!Yo(e,t),Pn={attribute:true,type:String,converter:gt,reflect:false,useDefault:false,hasChanged:bn};Symbol.metadata??=Symbol("metadata"),Et.litPropertyMetadata??=new WeakMap;let Se=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=Pn){if(n.state&&(n.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=true),this.elementProperties.set(t,n),!n.noAccessor){const s=Symbol(),o=this.getPropertyDescriptor(t,s,n);o!==void 0&&Go(this.prototype,t,o)}}static getPropertyDescriptor(t,n,s){const{get:o,set:i}=Vo(this.prototype,t)??{get(){return this[n]},set(a){this[n]=a}};return{get:o,set(a){const l=o?.call(this);i?.call(this,a),this.requestUpdate(t,l,s)},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??Pn}static _$Ei(){if(this.hasOwnProperty(We("elementProperties")))return;const t=Qo(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(We("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(We("properties"))){const n=this.properties,s=[...Jo(n),...Xo(n)];for(const o of s)this.createProperty(o,n[o])}const t=this[Symbol.metadata];if(t!==null){const n=litPropertyMetadata.get(t);if(n!==void 0)for(const[s,o]of n)this.elementProperties.set(s,o)}this._$Eh=new Map;for(const[n,s]of this.elementProperties){const o=this._$Eu(n,s);o!==void 0&&this._$Eh.set(o,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const n=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const o of s)n.unshift(Ln(o))}else t!==void 0&&n.push(Ln(t));return n}static _$Eu(t,n){const s=n.attribute;return s===false?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,n=this.constructor.elementProperties;for(const s of n.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Zo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,n,s){this._$AK(t,s)}_$ET(t,n){const s=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,s);if(o!==void 0&&s.reflect===true){const i=(s.converter?.toAttribute!==void 0?s.converter:gt).toAttribute(n,s.type);this._$Em=t,i==null?this.removeAttribute(o):this.setAttribute(o,i),this._$Em=null}}_$AK(t,n){const s=this.constructor,o=s._$Eh.get(t);if(o!==void 0&&this._$Em!==o){const i=s.getPropertyOptions(o),a=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:gt;this._$Em=o;const l=a.fromAttribute(n,i.type);this[o]=l??this._$Ej?.get(o)??l,this._$Em=null}}requestUpdate(t,n,s,o=false,i){if(t!==void 0){const a=this.constructor;if(o===false&&(i=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??bn)(i,n)||s.useDefault&&s.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,n,s)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(t,n,{useDefault:s,reflect:o,wrapped:i},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??n??this[t]),i!==true||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(n=void 0),this._$AL.set(t,n)),o===true&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(n){Promise.reject(n)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[o,i]of this._$Ep)this[o]=i;this._$Ep=void 0}const s=this.constructor.elementProperties;if(s.size>0)for(const[o,i]of s){const{wrapped:a}=i,l=this[o];a!==true||this._$AL.has(o)||l===void 0||this.C(o,void 0,i,l)}}let t=false;const n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(n)):this._$EM()}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(n)}willUpdate(t){}_$AE(t){this._$EO?.forEach(n=>n.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return true}update(t){this._$Eq&&=this._$Eq.forEach(n=>this._$ET(n,this[n])),this._$EM()}updated(t){}firstUpdated(t){}};Se.elementStyles=[],Se.shadowRootOptions={mode:"open"},Se[We("elementProperties")]=new Map,Se[We("finalized")]=new Map,ti?.({ReactiveElement:Se}),(Et.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wn=globalThis,Fn=e=>e,_t=wn.trustedTypes,jn=_t?_t.createPolicy("lit-html",{createHTML:e=>e}):void 0,Ws="$lit$",he=`lit$${Math.random().toFixed(9).slice(2)}$`,Us="?"+he,ni=`<${Us}>`,ve=document,Ke=()=>ve.createComment(""),qe=e=>e===null||typeof e!="object"&&typeof e!="function",$n=Array.isArray,si=e=>$n(e)||typeof e?.[Symbol.iterator]=="function",Dt=`[ 	
\f\r]`,Pe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Hn=/-->/g,Wn=/>/g,ge=RegExp(`>|${Dt}(?:([^\\s"'>=/]+)(${Dt}*=${Dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Un=/'/g,Bn=/"/g,Bs=/^(?:script|style|textarea|title)$/i,Ks=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),f=Ks(1),_e=Ks(2),Te=Symbol.for("lit-noChange"),_=Symbol.for("lit-nothing"),Kn=new WeakMap,we=ve.createTreeWalker(ve,129);function qs(e,t){if(!$n(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return jn!==void 0?jn.createHTML(t):t}const oi=(e,t)=>{const n=e.length-1,s=[];let o,i=t===2?"<svg>":t===3?"<math>":"",a=Pe;for(let l=0;l<n;l++){const r=e[l];let c,d,h=-1,p=0;for(;p<r.length&&(a.lastIndex=p,d=a.exec(r),d!==null);)p=a.lastIndex,a===Pe?d[1]==="!--"?a=Hn:d[1]!==void 0?a=Wn:d[2]!==void 0?(Bs.test(d[2])&&(o=RegExp("</"+d[2],"g")),a=ge):d[3]!==void 0&&(a=ge):a===ge?d[0]===">"?(a=o??Pe,h=-1):d[1]===void 0?h=-2:(h=a.lastIndex-d[2].length,c=d[1],a=d[3]===void 0?ge:d[3]==='"'?Bn:Un):a===Bn||a===Un?a=ge:a===Hn||a===Wn?a=Pe:(a=ge,o=void 0);const u=a===ge&&e[l+1].startsWith("/>")?" ":"";i+=a===Pe?r+ni:h>=0?(s.push(c),r.slice(0,h)+Ws+r.slice(h)+he+u):r+he+(h===-2?l:u)}return[qs(e,i+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]};class Ze{constructor({strings:t,_$litType$:n},s){let o;this.parts=[];let i=0,a=0;const l=t.length-1,r=this.parts,[c,d]=oi(t,n);if(this.el=Ze.createElement(c,s),we.currentNode=this.el.content,n===2||n===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=we.nextNode())!==null&&r.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(const h of o.getAttributeNames())if(h.endsWith(Ws)){const p=d[a++],u=o.getAttribute(h).split(he),m=/([.?@])?(.*)/.exec(p);r.push({type:1,index:i,name:m[2],strings:u,ctor:m[1]==="."?ai:m[1]==="?"?ri:m[1]==="@"?li:At}),o.removeAttribute(h)}else h.startsWith(he)&&(r.push({type:6,index:i}),o.removeAttribute(h));if(Bs.test(o.tagName)){const h=o.textContent.split(he),p=h.length-1;if(p>0){o.textContent=_t?_t.emptyScript:"";for(let u=0;u<p;u++)o.append(h[u],Ke()),we.nextNode(),r.push({type:2,index:++i});o.append(h[p],Ke())}}}else if(o.nodeType===8)if(o.data===Us)r.push({type:2,index:i});else{let h=-1;for(;(h=o.data.indexOf(he,h+1))!==-1;)r.push({type:7,index:i}),h+=he.length-1}i++}}static createElement(t,n){const s=ve.createElement("template");return s.innerHTML=t,s}}function ze(e,t,n=e,s){if(t===Te)return t;let o=s!==void 0?n._$Co?.[s]:n._$Cl;const i=qe(t)?void 0:t._$litDirective$;return o?.constructor!==i&&(o?._$AO?.(false),i===void 0?o=void 0:(o=new i(e),o._$AT(e,n,s)),s!==void 0?(n._$Co??=[])[s]=o:n._$Cl=o),o!==void 0&&(t=ze(e,o._$AS(e,t.values),o,s)),t}class ii{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:n},parts:s}=this._$AD,o=(t?.creationScope??ve).importNode(n,true);we.currentNode=o;let i=we.nextNode(),a=0,l=0,r=s[0];for(;r!==void 0;){if(a===r.index){let c;r.type===2?c=new Je(i,i.nextSibling,this,t):r.type===1?c=new r.ctor(i,r.name,r.strings,this,t):r.type===6&&(c=new ci(i,this,t)),this._$AV.push(c),r=s[++l]}a!==r?.index&&(i=we.nextNode(),a++)}return we.currentNode=ve,o}p(t){let n=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,n),n+=s.strings.length-2):s._$AI(t[n])),n++}}class Je{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,s,o){this.type=2,this._$AH=_,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=s,this.options=o,this._$Cv=o?.isConnected??true}get parentNode(){let t=this._$AA.parentNode;const n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=ze(this,t,n),qe(t)?t===_||t==null||t===""?(this._$AH!==_&&this._$AR(),this._$AH=_):t!==this._$AH&&t!==Te&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):si(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==_&&qe(this._$AH)?this._$AA.nextSibling.data=t:this.T(ve.createTextNode(t)),this._$AH=t}$(t){const{values:n,_$litType$:s}=t,o=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=Ze.createElement(qs(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===o)this._$AH.p(n);else{const i=new ii(o,this),a=i.u(this.options);i.p(n),this.T(a),this._$AH=i}}_$AC(t){let n=Kn.get(t.strings);return n===void 0&&Kn.set(t.strings,n=new Ze(t)),n}k(t){$n(this._$AH)||(this._$AH=[],this._$AR());const n=this._$AH;let s,o=0;for(const i of t)o===n.length?n.push(s=new Je(this.O(Ke()),this.O(Ke()),this,this.options)):s=n[o],s._$AI(i),o++;o<n.length&&(this._$AR(s&&s._$AB.nextSibling,o),n.length=o)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(false,true,n);t!==this._$AB;){const s=Fn(t).nextSibling;Fn(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class At{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,s,o,i){this.type=1,this._$AH=_,this._$AN=void 0,this.element=t,this.name=n,this._$AM=o,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=_}_$AI(t,n=this,s,o){const i=this.strings;let a=false;if(i===void 0)t=ze(this,t,n,0),a=!qe(t)||t!==this._$AH&&t!==Te,a&&(this._$AH=t);else{const l=t;let r,c;for(t=i[0],r=0;r<i.length-1;r++)c=ze(this,l[s+r],n,r),c===Te&&(c=this._$AH[r]),a||=!qe(c)||c!==this._$AH[r],c===_?t=_:t!==_&&(t+=(c??"")+i[r+1]),this._$AH[r]=c}a&&!o&&this.j(t)}j(t){t===_?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ai extends At{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===_?void 0:t}}class ri extends At{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==_)}}class li extends At{constructor(t,n,s,o,i){super(t,n,s,o,i),this.type=5}_$AI(t,n=this){if((t=ze(this,t,n,0)??_)===Te)return;const s=this._$AH,o=t===_&&s!==_||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,i=t!==_&&(s===_||o);o&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ci{constructor(t,n,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){ze(this,t)}}const di=wn.litHtmlPolyfillSupport;di?.(Ze,Je),(wn.litHtmlVersions??=[]).push("3.3.3");const ui=(e,t,n)=>{const s=n?.renderBefore??t;let o=s._$litPart$;if(o===void 0){const i=n?.renderBefore??null;s._$litPart$=o=new Je(t.insertBefore(Ke(),i),i,void 0,n??{})}return o._$AI(e),o};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vn=globalThis;class Ae extends Se{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ui(n,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return Te}}Ae._$litElement$=true,Ae.finalized=true,vn.litElementHydrateSupport?.({LitElement:Ae});const hi=vn.litElementPolyfillSupport;hi?.({LitElement:Ae});(vn.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Zs=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pi={attribute:true,type:String,converter:gt,reflect:false,hasChanged:bn},fi=(e=pi,t,n)=>{const{kind:s,metadata:o}=n;let i=globalThis.litPropertyMetadata.get(o);if(i===void 0&&globalThis.litPropertyMetadata.set(o,i=new Map),s==="setter"&&((e=Object.create(e)).wrapped=true),i.set(n.name,e),s==="accessor"){const{name:a}=n;return{set(l){const r=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,r,e,true,l)},init(l){return l!==void 0&&this.C(a,void 0,e,l),l}}}if(s==="setter"){const{name:a}=n;return function(l){const r=this[a];t.call(this,l),this.requestUpdate(a,r,e,true,l)}}throw Error("Unsupported decorator location: "+s)};function kn(e){return(t,n)=>typeof n=="object"?fi(e,t,n):((s,o,i)=>{const a=o.hasOwnProperty(i);return o.constructor.createProperty(i,s),a?Object.getOwnPropertyDescriptor(o,i):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function T(e){return kn({...e,state:true,attribute:false})}const en="0.8.0-beta.8",xn="multizone-climate-scheduler-card",Ys="Multi-Zone Climate Scheduler Card",Gs=`${xn}-editor`;function J(e){return(e??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t&&typeof t.entity=="string"&&t.entity!=="").map(t=>{const n=t.last_seen;if(!("last_seen"in t))return t;if(typeof n=="string"&&n.trim()&&n.length<=255){const i=n.trim();return i===n?t:{...t,last_seen:i}}const{last_seen:s,...o}=t;return o})}function tn(e){const t={entity:e.entity};return e.name?.trim()&&(t.name=e.name),typeof e.last_seen=="string"&&e.last_seen.trim()&&(t.last_seen=e.last_seen),t.name||t.last_seen?t:e.entity}const Sn=3,mi=45;function Tt(e){const t=e?.last_seen,n=Number(e?.ageing_minutes),s=Number(e?.stale_hours);return{lastSeen:t==="off"||t==="ageing"||t==="always"?t:"always",ageingMs:Number.isFinite(n)&&n>0?n*6e4:mi*6e4,staleMs:Number.isFinite(s)&&s>0?s*36e5:Sn*36e5}}function Ct(e){return e?.units==="C"?"C":"F"}function qn(e){return typeof e=="string"&&/c/i.test(e)}function Xe(e){const t=e?.eco_preset;return t===false?null:typeof t=="string"&&t.trim()?t.trim():"eco"}function ne(e){const t=e?.off_peak_entity;return typeof t!="string"||!t.trim()?null:{entity:t.trim()}}function zt(e){if(!e||!Array.isArray(e.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const t=e.zones??[];if(t.length>4)throw new Error("A maximum of 4 zones is supported.");if(e.seasons!==void 0&&!Array.isArray(e.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(e.seasons)&&e.seasons.some(i=>!i||typeof i!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');t.forEach((i,a)=>{if(!i||typeof i!="object")throw new Error(`Zone ${a+1} must be a { entity, name } item.`);if(i.room_sensors!==void 0&&!Array.isArray(i.room_sensors))throw new Error(`Zone ${a+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`);const l=i.modes;if(l!==void 0&&(!Array.isArray(l)||l.some(r=>r!=="heat"&&r!=="cool"&&r!=="heat_cool")))throw new Error(`Zone ${a+1}: modes must be a list of heat, cool and heat_cool (or [] for no schedules).`)});const n=t.map(i=>({...i,name:typeof i.name=="string"&&i.name.trim()?i.name:i.entity?i.entity.split(".")[1].replace(/_/g," "):"Zone"})),s=e.features?.fan_timer,o=e.features?{...e.features,fan_timer:Array.isArray(s)?s:typeof s=="number"?[s]:void 0}:void 0;return{...e,zones:n,...o?{features:o}:{}}}const En={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},runtime_expected:{domain:"sensor",suffix:"runtime_expected"},runtime_model:{domain:"input_text",suffix:"runtime_model"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},room_state:{domain:"input_text",suffix:"room_state"},room_hold:{domain:"input_text",suffix:"room_hold"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},An={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},nn=new Set([...Object.values(En).map(e=>e.suffix),...Object.values(An).map(e=>e.suffix)]);function D(e){return e.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function k(e,t,n){const s=En[e];return`${s.domain}.${t}_${n}_${s.suffix}`}function X(e,t,n){return`schedule.${e}_${t}_${n}`}const Z=["heat","cool","heat_cool"],ie={heat:"Heat",cool:"Cool",heat_cool:"Heat Cool"};function q(e){return Z.filter(t=>!e.modes||e.modes.includes(t))}const sn="_holiday";function V(e,t,n){return`${X(e,t,n)}${sn}`}function F(e,t){const n=An[e];return`${n.domain}.${t}_${n.suffix}`}function B(e,t){return`${e}_mzcs_${t}`}function Zn(e,t,n){return`automation.${ee(e,t,n).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function ee(e,t,n){const s=e.charAt(0).toUpperCase()+e.slice(1);return{engine:`${s}: schedule engine`,fan_timer:`${s}: ${n??"?"} fan timer finished`,season_recommender:`${s}: season recommender`,runtime_alert:`${s}: runtime anomaly alert`,runtime_learning:`${s}: runtime learning`,watchdog:`${s}: engine watchdog`,room_control:`${s}: ${n??"?"} room control`}[t]??`${s}: ${t}`}const gi=Object.entries(An),_i=Object.entries(En);function Re(e,t,n,s){const o=e.indexOf(".");if(o<0)return null;const i=e.slice(0,o),a=e.slice(o+1);if(a!==t&&!a.startsWith(`${t}_`))return null;const l=a.slice(t.length+1);for(const[c,d]of gi)if(i===d.domain&&l===d.suffix)return{cls:c};const r=[...n].sort((c,d)=>d.length-c.length);for(const c of r){if(l!==c&&!l.startsWith(`${c}_`))continue;const d=l.slice(c.length+1);for(const[h,p]of _i)if(i===p.domain&&d===p.suffix)return{cls:h,zone:c};if(i==="schedule"&&s.includes(d))return{cls:"zone_schedule",zone:c,season:d};if(i==="schedule"&&d.endsWith(sn)){const h=d.slice(0,-sn.length);if(s.includes(h))return{cls:"zone_holiday_schedule",zone:c,season:h}}}return null}function on(e,t,n){if(!n)return false;const s=new Set(e);return s.has(k("zone_enabled",t,n))||s.has(k("applied_block_marker",t,n))||Z.some(o=>s.has(X(t,n,o))||s.has(V(t,n,o)))}const yi={F:{heat:68,cool:78,low:66,high:84},C:{heat:20,cool:26,low:19,high:29}};function Tn(e,t="F"){const n=yi[t];return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:e,cool_temp:e==="heat"?null:e==="heat_cool"?n.high:n.cool,heat_temp:e==="cool"?null:e==="heat_cool"?n.low:n.heat}]}}}function bi(e,t="F"){const n={};for(const s of e)n[s]=Object.fromEntries(Z.map(o=>[o,Tn(o,t)]));return n}const Ye={runningMin:15,idleMin:65},Nt=300,Mt=1,Vs=24*3600;function ke(e){return e==="C"?{lo:4,hi:43,step:.5,gap:1.5,maxBias:3}:{lo:40,hi:110,step:1,gap:3,maxBias:5}}function wi(e,t,n){const s=ke(n);return e!==null&&e>=s.lo&&e<=s.hi&&t!==void 0&&t<=Ye.idleMin*6e4}const K=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],$i=["monday","tuesday","wednesday","thursday","friday"],vi=["saturday","sunday"];function ki(e){const t=[];e.length===0&&t.push("A day needs at least one block.");const n=new Set;for(const s of e)/^([01]\d|2[0-3]):[0-5]\d$/.test(s.time)||t.push(`Bad time "${s.time}".`),n.has(s.time)&&t.push(`Duplicate block time ${s.time}.`),n.add(s.time),s.mode==="cool"&&s.cool_temp==null&&t.push(`${s.name}: cool needs cool_temp.`),s.mode==="heat"&&s.heat_temp==null&&t.push(`${s.name}: heat needs heat_temp.`),s.mode==="heat_cool"&&(s.cool_temp==null||s.heat_temp==null)&&t.push(`${s.name}: heat_cool needs both cool_temp and heat_temp.`),s.cool_temp!=null&&s.heat_temp!=null&&s.heat_temp>=s.cool_temp&&t.push(`${s.name}: heat_temp must be below cool_temp.`);return t}function Lt(e){return{block:e.name,mode:e.mode,...e.cool_temp!=null?{cool_temp:e.cool_temp}:{},...e.heat_temp!=null?{heat_temp:e.heat_temp}:{}}}function xi(e){const t=ki(e);if(t.length>0)throw new Error(t.join(" "));const n=[...e].sort((a,l)=>a.time.localeCompare(l.time)),s=n[0],o=n[n.length-1];if(n.length===1)return[{from:"00:00:00",to:"24:00:00",data:Lt(s)}];const i=[];s.time!=="00:00"&&i.push({from:"00:00:00",to:`${s.time}:00`,data:Lt(o)});for(let a=0;a<n.length;a++){const l=n[a],r=n[a+1];i.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:Lt(l)})}return i}function Si(e,t){if(e==="all"&&t==="all")return K;if(e==="wdwe"&&t==="wd")return $i;if(e==="wdwe"&&t==="we")return vi;if(e==="days"&&K.includes(t.toLowerCase()))return[t.toLowerCase()];throw new Error(`Unknown set "${t}" for granularity "${e}".`)}function Ei(e,t){const n={};for(const[s,o]of Object.entries(t)){const i=xi(o);for(const a of Si(e,s))n[a]=i}for(const s of K)if(!n[s])throw new Error(`No block set covers ${s}.`);return n}const De="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function Oe(e){if(Array.isArray(e))return`[${e.map(Oe).join(",")}]`;if(e!==null&&typeof e=="object"){const t=e;return`{${Object.keys(t).sort().map(n=>`${JSON.stringify(n)}:${Oe(t[n])}`).join(",")}}`}return JSON.stringify(e)}function Ai(e){const t=Oe(e);let n=5381;for(let s=0;s<t.length;s++)n=(n<<5)+n+t.charCodeAt(s)>>>0;return n.toString(16).padStart(8,"0")}const Js=/\[mzcs-sig:([0-9a-f]{8})\]/;function Q(e){const t=typeof e=="string"?e.match(Js):null;return t?t[1]:null}function ae(e){const t=String(e.description??"").replace(Js,"").trimEnd();return Ai({...e,description:t})}function Ce(e){const t=ae(e);return{...e,description:`${String(e.description??"")} [mzcs-sig:${t}]`}}function Ti(e,t,n,s="eco",o=null,i=false,a="F"){const l=c=>Q(c.description),r={[B(e,"engine")]:l(so(e,t,s,o,i)),[B(e,"watchdog")]:l(ro(e)),[B(e,"runtime_learning")]:l(ao(e,t,a)),[B(e,"runtime_alert")]:l(lo(e,t))};if(i)for(const c of t.filter(d=>d.rooms?.length))r[B(e,`room_${c.slug}`)]=l(io(e,c,s,o,a));for(const c of t)r[B(e,`fan_timer_${c.slug}`)]=l(oo(e,c,n));return r}const zi="sm ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",Xs=`{{ ${zi} }}`,an=e=>`'schedule.${e}_' ~ repeat.item.zone ~ '_' ~ sm`,Qs={alias:"Which schedule the thermostat's mode follows",variables:{sm:"{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}"}};function eo(e){return{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${e}, 'block') if sm != '' and state_attr(${e}, 'mode') != 'off' else none }}`,blk_mode:`{{ state_attr(${e}, 'mode') }}`,blk_cool:`{{ state_attr(${e}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${e}, 'heat_temp') }}`}}}const to=e=>`sm != '' and (blk_mode == 'off' or is_state(${e}, 'off')) and (state_attr(${e}, 'next_event') is none or as_timestamp(state_attr(${e}, 'next_event')) - as_timestamp(now()) > 300)`;function rn(e){return e===null?"":e.replace(/['"\\]/g,"").trim()}function Ri(e,t,n){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${t}', 'on') and ((states('${n}') | as_datetime) is none or (states('${n}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${an(e)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${an(e)} }}`}}}function no(e,t){const n=rn(t);return n?{resolve:Ri(e,n,F("off_peak_paused_on",e)),schedExpr:"sched"}:{resolve:null,schedExpr:an(e)}}function Oi(e,t,n){const s=n.map(o=>` and ${o}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${e} != states(repeat.item.marker)${t}${s} }}`}function so(e,t,n="eco",s=null,o=false){const i=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",a=i===null?"":i==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${i}' preset is active.`,l=i===null?"Skip when zone disabled, already applied, or no block data":i==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",r=i===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${i}'`,c=no(e,s),d=t.flatMap(E=>q(E).map(M=>X(e,E.slug,M))),h=c.resolve?t.flatMap(E=>q(E).map(M=>V(e,E.slug,M))):[],p=t.map(E=>k("zone_enabled",e,E.slug)),u=c.resolve?' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule.':"",m=o?t.filter(E=>!E.rooms?.length):t,x=m.length<t.length?" Zones with room sensors are driven by their own room-control automation; this engine leaves them alone.":"",y=m.some(E=>E.guard),A=y?" A zone stands down while its guard entity is on.":"",N=(E,M)=>({conditions:[{condition:"template",value_template:`{{ sm == '${E}' and ${M} is not none }}`}],sequence:[{alias:`Apply the ${E} target (temperature only)`,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:`{{ ${M} }}`}}]});return Ce({id:B(e,"engine"),alias:ee(e,"engine"),description:`${De} Applies each ENABLED zone's schedule for the mode its thermostat is in (heat, cool or heat_cool) at block transitions and mode changes. It never changes the mode: another mode, or off, writes nothing. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${a}${u}${x}${A}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...d,...h],alias:"Any zone schedule changed"},...m.length?[{trigger:"state",entity_id:m.map(E=>E.climate),to:null,alias:"A thermostat changed mode"}]:[],{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:p,to:"on",alias:"Zone re-enabled"}],conditions:[],actions:[{alias:"Apply per zone",repeat:{for_each:m.map(E=>({zone:E.slug,climate:E.climate,marker:k("applied_block_marker",e,E.slug),enabled:k("zone_enabled",e,E.slug),modes:q(E),...c.resolve?{holiday_source:k("holiday_source",e,E.slug)}:{},...E.guard?{guard:E.guard}:{}})),sequence:[Qs,...c.resolve?[c.resolve]:[],eo(c.schedExpr),{alias:"An Off period ends the block, so an equal one after it applies again",if:[{condition:"template",value_template:`{{ is_state(repeat.item.enabled, 'on') and ${to(c.schedExpr)} and states(repeat.item.marker) not in ['', 'unknown', 'unavailable'] }}`}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:""}}]},{alias:"Compute the applied-block marker",variables:{mark:Xs}},{alias:l,condition:"template",value_template:Oi("mark",r,y?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[])},{alias:"Apply the block's temperatures for the live mode",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}"}],sequence:[{alias:"Apply the heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:"{{ blk_cool }}",target_temp_low:"{{ blk_heat }}"}}]},N("heat","blk_heat"),N("cool","blk_cool")],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]}}]})}function oo(e,t,n){return Ce({id:B(e,`fan_timer_${t.slug}`),alias:ee(e,"fan_timer",t.name),description:`${De} Turns the ${t.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:k("fan_timer",e,t.slug)},alias:`${t.name} fan timer finished`}],conditions:n?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:n,state:"off"}]:[],actions:[{alias:`Turn the ${t.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${rn(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${rn(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function Di(e="F"){const t=ke(e),n=t.step/2,s=a=>`((${a}) / ${t.step} + 0.5) | round(0, 'floor') * ${t.step}`,o=a=>`(((${a}) * 10 + 0.5) | round(0, 'floor')) / 10`;return["{% set s = inp.st %}","{% set running = inp.action in ['heating', 'cooling'] %}","{% set run = (s.get('run') or inp.now) if running else 0 %}","{% set same = s.get('s') == inp.sel %}","{% set seen = inp.seen or (s.get('seen', 0) if same else 0) %}","{% set fb = s.get('fb', 0) if same and s.get('p') == inp.period else 0 %}","{% set ctrl = false %}","{% set x = '' %}","{% if inp.sel >= 0 %}","{% set ref = [seen, run] | max %}",`{% if not seen or inp.now - seen > ${Ye.idleMin*60} or (running and inp.now - ref > ${Ye.runningMin*60}) %}`,"{% set x = 'silent' %}{% set fb = fb or inp.now %}","{% elif fb and seen <= fb %}{% set x = 'silent' %}","{% else %}{% set fb = 0 %}",`{% if inp.r is none %}{% set x = 'blip' %}{% elif inp.r < ${t.lo} or inp.r > ${t.hi} %}{% set x = 'range' %}{% else %}{% set ctrl = true %}{% endif %}`,"{% endif %}{% endif %}","{% set base = dict(s, p=inp.period, s=inp.sel, run=run, seen=(seen if inp.sel >= 0 else 0), fb=fb) %}","{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now and not inp.new else {} %}","{% set heat = hold.get('h') if hold.get('h') is not none else inp.blk_h %}","{% set cool = hold.get('c') if hold.get('c') is not none else inp.blk_c %}","{% set m = inp.live_mode %}","{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}","{% set live = [inp.lo, inp.hi] if m == 'heat_cool' else [inp.sp] %}",`{% set stop = 'off' if not t else ('nodata' if none in t or none in live or (ctrl and inp.t is none) else ('gap' if m == 'heat_cool' and cool - heat < ${t.gap} else '')) %}`,"{% set left = not s.get('ok') and s.get('k') and not s.get('k').startswith(m ~ '|') %}","{% set tk = namespace(n=[], s=[]) %}",`{% for v in t if v is not none %}{% set w = ${o("v")} %}{% set tk.n = tk.n + [w] %}{% set tk.s = tk.s + ['%g' % w] %}{% endfor %}`,"{% if stop %}{% set sb = dict(base, c=[], l=[]) if left else base %}{{ dict(write=false, cmd=[], hand=none, st=dict(sb, k=(s.get('k', '') if stop == 'nodata' and not s.get('ok') and not left else ''), x=stop)) }}","{% else %}{% set t = tk.n %}","{% set key = m ~ '|' ~ (tk.s | join('|')) ~ '|' ~ (inp.sel if ctrl else -1) %}","{% set changed = inp.new or s.get('k') != key %}","{% set aim = not inp.new and (s.get('k') or '').startswith(m ~ '|' ~ (tk.s | join('|')) ~ '|') %}","{% set prev = s.get('c', []) %}","{% set acked = namespace(v=prev | length == live | length) %}",`{% if acked.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= ${n} %}{% set acked.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set unacked = not s.get('ok') and prev | length > 0 and not acked.v and (not s.get('k') or s.get('k').startswith(m ~ '|')) %}","{% set last = s.get('l', []) %}{% set late = namespace(v=last | length == live | length) %}",`{% if late.v %}{% for v in live %}{% if (v - last[loop.index0]) | abs >= ${n} %}{% set late.v = false %}{% endif %}{% endfor %}{% endif %}`,`{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${o("v")}] %}{% endfor %}`,`{% set tol = [${n}, ([inp.step, 2] | min) - 0.001] | max %}`,"{% set near = namespace(v=prev | length == live | length, half=unacked and prev | length == live | length and last | length == live | length, stale=false) %}",`{% if near.v and last | length == live | length %}{% for v in live %}{% if (v - last[loop.index0]) | abs < ${n} and (v - prev[loop.index0]) | abs >= ${n} %}{% set near.stale = true %}{% endif %}{% endfor %}{% endif %}`,`{% if near.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= tol %}{% set near.v = false %}{% if near.half and (v - last[loop.index0]) | abs >= ${n} %}{% set near.half = false %}{% endif %}{% endif %}{% endfor %}{% endif %}`,`{% if unacked and s.get('k') and near.v and (not near.stale or (s.get('n', 0) >= ${Mt} and inp.now - s.get('at', 0) >= ${Nt})) %}`,"{% set s = dict(s, ok=1, l=[], r=seenat.v) %}{% set base = dict(base, ok=1, l=[], r=seenat.v) %}{% set unacked = false %}{% set last = [] %}{% endif %}","{% set rr = s.get('r', []) %}{% set settled = namespace(v=s.get('ok') and rr | length == live | length) %}",`{% if settled.v %}{% for v in live %}{% if (v - rr[loop.index0]) | abs >= ${n} %}{% set settled.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set foreign = prev | length == live | length and not acked.v and not late.v and not settled.v and not (unacked and near.half) %}","{% if foreign and ((s.get('k') and last) if unacked else (s.get('ok') and aim and same)) %}","{{ dict(write=false, cmd=[], hand=dict(h=(none if m == 'cool' else live[0]), c=(none if m == 'heat' else live[-1])), st=dict(base, k=key, c=seenat.v, ok=1, x='hand', l=[], r=[])) }}","{% elif x == 'blip' and aim %}{{ dict(write=false, cmd=[], hand=none, st=dict(dict(base, ok=1, l=[]) if acked.v and not s.get('ok') else base, x=x)) }}",`{% elif unacked and inp.now - s.get('at', 0) < ${Nt} %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}`,`{% elif unacked and s.get('n', 0) < ${Mt} and s.get('k') and prev | min >= inp.dmin and prev | max <= inp.dmax %}{{ dict(write=true, cmd=prev, hand=none, st=dict(base, at=inp.now, n=s.get('n', 0) + 1, x=x)) }}`,"{% else %}",`{% set cap = [inp.max_bias, ${t.maxBias}] | min %}`,"{% set low = [inp.dmin - (t | min), -cap] | max %}","{% set high = [inp.dmax - (t | max), cap] | min %}","{% if low > high %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, k='', x='limit')) }}","{% else %}","{% set raw = inp.t - inp.r if ctrl else 0 %}","{% set want = [-cap, [cap, raw] | min] | max %}","{% set b = 0 %}",`{% if ctrl and changed %}{% set b = ${s("want")} %}`,"{% elif ctrl %}{% set b = s.get('b', 0) %}",`{% if (want - b) | abs >= ${.75*t.step} and inp.now - s.get('at', 0) >= ${Nt} %}{% set b = b + (${t.step} if want > b else -${t.step}) %}{% endif %}{% endif %}`,`{% set b = ${o("[high, [low, b] | max] | min")} %}`,"{% set cmd = namespace(v=[], differs=false) %}",`{% for v in t %}{% set c = ${s("v + b")} %}`,`{% if c - v > cap + 0.000001 %}{% set c = c - ${t.step} %}{% elif v - c > cap + 0.000001 %}{% set c = c + ${t.step} %}{% endif %}`,`{% set c = ${o("[inp.dmax, [inp.dmin, c] | max] | min")} %}{% set cmd.v = cmd.v + [c] %}`,`{% if (live[loop.index0] - c) | abs >= ${n} %}{% set cmd.differs = true %}{% endif %}{% endfor %}`,`{% set given = namespace(v=unacked and s.get('n', 0) >= ${Mt} and cmd.v | length == prev | length) %}`,`{% if given.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${n} %}{% set given.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set keep = namespace(v=settled.v and cmd.v | length == prev | length) %}",`{% if keep.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${n} %}{% set keep.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set n = s.get('n', 0) %}","{% set at = s.get('at', 0) %}","{% set ok = 0 %}","{% set write = false %}","{% if ctrl and raw | abs > cap %}{% set x = 'capped' %}{% endif %}","{% if given.v %}{% set x = 'error' %}","{% elif not cmd.differs or keep.v %}{% set ok = 1 %}{% set n = 0 %}","{% else %}{% set write = true %}{% set at = inp.now %}{% set n = 0 %}{% endif %}","{% set l = last if s.get('ok') or x == 'error' else [] %}","{% if write %}{% set l = seenat.v %}{% elif unacked and x != 'error' %}{% set l = prev %}{% endif %}","{{ dict(write=write, cmd=cmd.v, hand=none, st=dict(base, k=key, b=b, c=cmd.v, ok=ok, at=at, n=n, x=x, l=l, r=(rr if keep.v else []))) }}","{% endif %}{% endif %}{% endif %}"].join("")}const Yn=e=>`{{ states(${e}) | from_json(default={}) if states(${e})[:1] == '{' else {} }}`;function io(e,t,n="eco",s=null,o="F"){const i=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",a=ke(o),l=t.rooms??[],r=no(e,s),c=q(t),d=y=>k(y,e,t.slug),h={zone:t.slug,climate:t.climate,marker:d("applied_block_marker"),enabled:d("zone_enabled"),state:d("room_state"),hold:d("room_hold"),select:d("target_room_select"),periods:d("sensor_schedule"),rooms:l.map(y=>y.entity),names:l.map(y=>y.label),seens:Object.fromEntries(l.filter(y=>y.seen).map(y=>[y.entity,y.seen])),modes:c,...r.resolve?{holiday_source:d("holiday_source")}:{},...t.guard?{guard:t.guard}:{}},p=(y,A)=>({alias:y,if:[{condition:"template",value_template:`{{ ${A} | to_json != states(repeat.item.state) }}`}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.state }}"},data:{value:`{{ ${A} | to_json }}`}}]}),u="repeat.item.climate",m=y=>`state_attr(${u}, '${y}')`,x="{% set e = repeat.item.rooms[idx] if idx >= 0 else none %}";return Ce({id:B(e,`room_${t.slug}`),alias:ee(e,"room_control",t.name),description:`${De} The only writer for ${t.name}: applies the scheduled temperatures (never the mode) and steers the thermostat so the selected room reaches the scheduled target (command = target + thermostat reading - room reading, capped). Falls back to the thermostat when the room sensor goes silent (${Ye.runningMin} min into a heating or cooling run, ${Ye.idleMin} min idle) and returns when it reports again. A change made at the thermostat holds until the block changes (24 hours at most).`,mode:"queued",max:10,max_exceeded:"silent",triggers:[{trigger:"state",entity_id:[t.climate,...l.map(y=>y.entity),...new Set(Object.values(h.seens).filter(y=>!h.rooms.includes(y))),h.select,h.hold,h.periods,h.enabled,...t.guard?[t.guard]:[],...c.map(y=>X(e,t.slug,y)),...r.resolve?c.map(y=>V(e,t.slug,y)):[]],alias:"A room, the thermostat, a schedule or a choice changed"},{trigger:"time_pattern",minutes:"/1",alias:"Silence and pacing tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"This zone",repeat:{for_each:[h],sequence:[Qs,...r.resolve?[r.resolve]:[],eo(r.schedExpr),{alias:"Switching off forgets the command",if:[{condition:"template",value_template:"{{ trigger is defined and trigger.entity_id is defined and trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off' }}"}],then:[{variables:{was:Yn("repeat.item.state")}},p("Forget the command","dict(was, k='', c=[], l=[], n=0)")]},{alias:"Read the stored state and whether to stand down",variables:{mark:Xs,st:Yn("repeat.item.state"),stand_down:"{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ("+(t.guard?"'guard' if is_state(repeat.item.guard, 'on') else (":"")+`'offline' if states(${u}) in ['unavailable', 'unknown'] else (`+(i===null?"":`'eco' if ${m("preset_mode")} == '${i}' else (`)+"'nomode' if sm == '' else ('noblock' if blk is none else '')"+")".repeat(2+(t.guard?1:0)+(i===null?0:1))+" }}"}},{alias:"Stand down or control",if:[{condition:"template",value_template:"{{ stand_down != '' }}"}],then:[{alias:"An Off period ends the block and the hold",if:[{condition:"template",value_template:`{{ ${to(r.schedExpr)} and (states(repeat.item.hold) not in ['', 'unknown', 'unavailable'] or states(repeat.item.marker) not in ['', 'unknown', 'unavailable']) }}`}],then:["hold","marker"].map(y=>({action:"input_text.set_value",target:{entity_id:`{{ repeat.item.${y} }}`},data:{value:""}}))},p("Remember why nothing is being written","dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else dict(st, k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else ''), x=stand_down)")],else:[{alias:"Has the block changed",variables:{new_block:"{{ mark != states(repeat.item.marker) }}"}},{alias:"A new block ends the hold",if:[{condition:"template",value_template:"{{ new_block }}"}],then:[{alias:"A hold ends with its block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:""}},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]},{alias:"Read the sensor period",variables:{dp_entity:"{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",dp_idx:"{{ repeat.item.rooms.index(dp_entity) if dp_entity in repeat.item.rooms else -1 }}",period:"{{ st.get('p', 'none') if states[repeat.item.periods] is not none and states(repeat.item.periods) in ['unknown', 'unavailable'] else (((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ ('off' if is_state(repeat.item.periods, 'off') else dp_idx)) if state_attr(repeat.item.periods, 'next_event') is not none else 'none') }}",carry:"{% set was = (st.get('p') or 'none') ~ '' %}{% set a = was.split('|') %}{% set b = (period ~ '').split('|') %}{{ a | length == 2 and b | length == 2 and a[1] == b[1] and (a[0] | int(0)) | timestamp_custom('%H:%M') == '00:00' and 0 < (b[0] | int(0)) - (a[0] | int(0)) < 82800 }}"}},{alias:"A new sensor period picks its room (no periods: a new block returns to the thermostat)",if:[{condition:"template",value_template:"{{ (period != 'none' and period != st.get('p') and not carry) or (period == 'none' and new_block) }}"}],then:[{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ repeat.item.names[dp_idx] if dp_idx >= 0 else 'Thermostat' }}"}}]},{alias:"Find the selected room",variables:{idx:"{{ repeat.item.names.index(states(repeat.item.select)) if states(repeat.item.select) in repeat.item.names else -1 }}"}},{alias:"Read the room",variables:{r:`${x}{{ (states(e) | float) if e and is_number(states(e)) else none }}`,seen:`${x}{% set c = repeat.item.seens.get(e) if e else none %}{% set d = (states(c) | as_datetime) if c else (states[e].last_reported if e and is_number(states(e)) else none) %}{{ (as_timestamp(d) | int) if d else 0 }}`}},{alias:"Gather the inputs",variables:{inp:`{{ dict(now=as_timestamp(now()) | int, live_mode=states(${u}), sp=${m("temperature")}, lo=${m("target_temp_low")}, hi=${m("target_temp_high")}, t=${m("current_temperature")}, action=${m("hvac_action")}, dmin=${m("min_temp")} | float(${a.lo}), dmax=${m("max_temp")} | float(${a.hi}), step=${m("target_temp_step")} | float(${a.step}), blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, hold=(states(repeat.item.hold) | from_json(default={})) if states(repeat.item.hold)[:1] == '{' else {}, sel=idx, r=r, seen=seen, period=period, max_bias=states('${F("steer_max_offset",e)}') | float(${a.maxBias}), st=st) }}`}},{alias:"Decide",variables:{out:Di(o)}},{alias:"A change made at the thermostat holds until the block changes",if:[{condition:"template",value_template:"{{ out.hand is not none }}"}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:`{{ dict(out.hand, until=inp.now + ${Vs}) | to_json }}`}},{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"Thermostat"}}]},p("Store the state before writing","out.st"),{alias:"Write and confirm",if:[{condition:"template",value_template:"{{ out.write }}"},{condition:"template",value_template:"{{ is_state(repeat.item.enabled, 'on')"+(t.guard?" and not is_state(repeat.item.guard, 'on')":"")+(i===null?"":` and ${m("preset_mode")} != '${i}'`)+" and is_state(repeat.item.climate, inp.live_mode) }}"}],then:[{alias:"Write the command (temperature only)",choose:[{conditions:[{condition:"template",value_template:"{{ out.cmd | length == 2 }}"}],sequence:[{alias:"Write the range",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_low:"{{ out.cmd[0] }}",target_temp_high:"{{ out.cmd[1] }}"}}]}],default:[{alias:"Write the single target",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ out.cmd[0] }}"}}]},{alias:"Wait for the thermostat to report it",wait_template:`{{ (${m("temperature")} == out.cmd[0]) if out.cmd | length == 1 else (${m("target_temp_low")} == out.cmd[0] and ${m("target_temp_high")} == out.cmd[1]) }}`,timeout:"00:00:30",continue_on_timeout:true},p("Mark it confirmed","dict(out.st, ok=1, l=[]) if wait.completed else out.st")]}]}]}}]})}const Ue="{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";function ao(e,t,n="F"){const o=Ue+`{% set live = states(repeat.item.climate) %}{% set season = live if live in ['heat', 'cool', 'heat_cool'] else m.get('s', '') %}{% set reset = m.get('s', '') in ['heat', 'cool', 'heat_cool'] and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ${n==="C"?"((t_raw | float) - 24) / 5":"((t_raw | float) - 75) / 10"} %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}`;return Ce({id:B(e,"runtime_learning"),alias:ee(e,"runtime_learning"),description:`${De} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Read today's outdoor mean and the tuning helpers",variables:{t_raw:`{{ states('sensor.${e}_outdoor_daily_mean') }}`,lam:`{{ 1 - 2 / ((states('${F("runtime_learn_days",e)}') | float(30)) + 1) }}`,margin:`{{ states('${F("runtime_alert_margin",e)}') | float(20) }}`,today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Skip the night when the outdoor mean is unavailable",condition:"template",value_template:"{{ is_number(t_raw) }}"},{alias:"Score and update each zone",repeat:{for_each:t.map(i=>({name:i.name,model:k("runtime_model",e,i.slug),runtime:k("runtime_today",e,i.slug),climate:i.climate})),sequence:[{alias:"Skip a day already learned, or a runtime that is unknown",condition:"template",value_template:Ue+"{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}"},{alias:"Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",continue_on_error:true,action:"input_text.set_value",target:{entity_id:"{{ repeat.item.model }}"},data:{value:o}}]}}]})}function ro(e){const t="automation."+ee(e,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return Ce({id:B(e,"watchdog"),alias:ee(e,"watchdog"),description:`${De} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:t,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function lo(e,t){const n=Ue+"{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";return Ce({id:B(e,"runtime_alert"),alias:ee(e,"runtime_alert"),description:`${De} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:59:00",alias:"After the nightly close"}],conditions:[],actions:[{alias:"Today's date",variables:{today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Check each zone",repeat:{for_each:t.map(s=>({name:s.name,slug:s.slug,model:k("runtime_model",e,s.slug)})),sequence:[{alias:"Read the zone's verdict",variables:{verdict:Ue+"{{ m.get('a', '') }}",learned:Ue+"{{ m.get('d', '') }}"}},{alias:"Only tonight, and only when the close raised something",condition:"template",value_template:"{{ learned == today and verdict != '' }}"},{alias:"Notify",action:"persistent_notification.create",data:{notification_id:`${e}_runtime_{{ repeat.item.slug }}`,title:"{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",message:n+"{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}"}}]}}]})}const zn=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],$e="Weekday rows",ue="Custom";function co(e){return typeof e=="string"&&zn.includes(e)}function uo(e){return co(e)&&e!==ue}function Ee(e){return co(e)&&e!==$e}const Gn=e=>{if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null},Vn=e=>e&&typeof e.block=="string"&&e.block!==""?e.block:null;function Ci(e){const t=e.offPeakActive&&Ee(e.source)&&Vn(e.holiday)!==null,n=(t?e.holiday:e.rows)??{},s=Vn(n);if(s===null)return{holidayRows:t,block:null,setpoint:null};const o=typeof n.mode=="string"?n.mode:"cool";if(o==="off"||o==="heat_cool")return{holidayRows:t,block:s,setpoint:null};const i=Gn(n.cool_temp),a=Gn(n.heat_temp);return{holidayRows:t,block:s,setpoint:o==="heat"?a:i??a}}const Ni={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function Mi(e,t){if(!uo(t))return null;const n=i=>(i??[]).map(a=>({...a,data:{...a.data}}));if(t===$e){const i={};for(const a of K)i[a]=n(e[a]);return i}const s=t==="Weekend rows"?"saturday":Ni[t],o={};for(const i of K)o[i]=n(e[s]);return o}function Li(e,t){const n=s=>JSON.stringify(K.map(o=>[...s[o]??[]].map(i=>({from:i.from,to:i.to,data:Ii(i.data??{})})).sort((i,a)=>i.from.localeCompare(a.from))));return n(e)===n(t)}function Ii(e){return Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]]))}const dt="mzcs",It="r1";function yt(e){const t=new Set(["thermostat"]),n=new Set,s=[];for(const o of J(e)){if(n.has(o.entity))continue;n.add(o.entity);let i=o.name??o.entity;t.has(i.trim().toLowerCase())&&(i=o.entity),t.add(i.trim().toLowerCase()),s.push({label:i,entity:o.entity,...o.last_seen?{seen:o.last_seen}:{}})}return s}function Pi(e){const t=e==="C";return[t?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},t?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:20,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30}]}function Fi(e){const t=ke(e).maxBias;return[{cls:"steer_max_offset",min:1,max:e==="C"?6:10,step:1,initial:t}]}const ji=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function Hi(e){return Ei(e.granularity,e.sets)}function Wi(e){e.forEach((t,n)=>{if(typeof t?.name=="string")return;const s=t?.key!=null?` (key: ${String(t.key)})`:"";throw new Error(`Season ${n+1}${s} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function Ui(e,t){if(t===0)return;const n=new Map;e.forEach((s,o)=>{const i=String(s?.key),a=n.get(i)??[];a.push({s,i:o}),n.set(i,a)});for(const[s,o]of n){if(o.length<2)continue;if(o.every(({s:a})=>a?.key==null||String(a.key).trim()==="")){const[a]=o,l=typeof a.s?.name=="string"&&a.s.name.trim(),r=l?`"${a.s.name}"`:`at position ${a.i+1}`,c=(l?a.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${a.i+1}`;throw new Error(`${o.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${c}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${o.length} seasons share the key "${s}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function Bi(e,t){if(t===0)return;const n=new Map;e.forEach((s,o)=>{if(typeof s?.name!="string")return;const i=n.get(s.name);if(i!==void 0)throw new Error(`Seasons ${i+1} and ${o+1} share the display name "${s.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);n.set(s.name,o)})}function Ki(e,t){const n=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const s of e){if(s.id.startsWith("automation:")||n.test(s.id))continue;const o=t.seasons.find(a=>a?.key!=null&&!/^[a-z0-9_]+$/.test(String(a.key))),i=/^[a-z0-9_]+$/.test(t.prefix)?o?`The season key "${String(o.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${t.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${s.id}" is not an entity id Home Assistant can create. ${i}`)}}function ho(e){const t=new Map;for(const n of e)n.entity&&t.set(n.entity,[...t.get(n.entity)??[],n.name]);return[...t].filter(([,n])=>n.length>1).map(([n,s])=>({entity:n,zones:s}))}function po(e){return`${e.zones.join(" and ")} use the same thermostat (${e.entity}). Turn Card control on for one of them only, or their schedules will fight.`}function Fe(e){const t=e.zones.find(u=>!u.slug);if(t)throw new Error(`Zone "${t.name}" needs at least one letter or digit (a-z, 0-9) in its name. Rename it in the card editor.`);Wi(e.seasons),Ui(e.seasons,e.zones.length),Bi(e.seasons,e.zones.length);const n=[],s=e.prefix,o=s.charAt(0).toUpperCase()+s.slice(1),i=ne(e.features)!==null;for(const u of e.zones){e.features.fan_timer&&n.push({id:k("fan_timer",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} fan`,restore:true}}),n.push({id:k("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${o} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:e.features.run_trend_minutes??bt}:{}}}),u.power&&(n.push({id:k("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${o} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),n.push({id:k("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${o} ${u.name} room trend`},meta:{model:"statistics_change",minutes:e.features.run_trend_minutes??bt}})),n.push({id:k("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${o} ${u.name} runtime today`},meta:{model:"history_stats"}}),n.push({id:k("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${o} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),n.push({id:k("runtime_model",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} runtime model`,max:255}}),n.push({id:k("runtime_expected",s,u.slug),kind:"template_sensor",spec:{name:`${o} ${u.name} expected runtime`},meta:{model:"runtime_expected"}}),n.push({id:k("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} applied block`,max:255}}),n.push({id:k("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} enabled`}}),e.features.steering&&(n.push({id:k("target_room_select",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(m=>m.label)]}}),n.push({id:k("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${o} ${u.name} sensor schedule`}}),u.rooms?.length&&(n.push({id:k("room_state",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} room state`,max:255}}),n.push({id:k("room_hold",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} room hold`,max:255}})));for(const m of q(u)){const x=e.seedWeeks?.[u.slug],y=e.schedules[u.slug]?.[m],A=x?.[m]??Hi(y??Tn(m,e.units??"F"));n.push({id:X(s,u.slug,m),kind:"schedule",spec:{name:`${o} ${u.name} ${ie[m]}`},meta:{week:A}}),i&&n.push({id:V(s,u.slug,m),kind:"schedule",spec:{name:`${o} ${u.name} ${ie[m]} holiday`},meta:{week:x?.[`${m}_holiday`]??A}})}i&&n.push({id:k("holiday_source",s,u.slug),kind:"helper",spec:{name:`${o} ${u.name} holiday source`,options:[...zn]}})}for(const u of Pi(e.units??"F"))n.push({id:F(u.cls,s),kind:"helper",spec:{name:`${o} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(e.features.steering)for(const u of Fi(e.units??"F"))n.push({id:F(u.cls,s),kind:"helper",spec:{name:`${o} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(e.zones.some(u=>u.power))for(const u of ji)n.push({id:F(u.cls,s),kind:"helper",spec:{name:`${o} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const a=ne(e.features);a&&n.push({id:F("off_peak_paused_on",s),kind:"helper",spec:{name:`${o} off peak paused on`,max:255}});const l=e.weather_entity?{}:{conditional:true};n.push({id:F("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${o} outdoor temp`},meta:{source:"weather"},...l}),n.push({id:F("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${o} outdoor daily mean`},meta:{model:"statistics_mean"},...l}),n.push({id:F("theme",s),kind:"helper",spec:{name:`${o} theme`,max:255}});const r=e.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),c=Ti(s,r,e.features.fan_guard,Xe(e.features),a?.entity??null,e.features.steering,e.units??"F"),d=(u,m)=>{const x=B(s,u);return{id:`automation:${x}`,kind:"automation",spec:{alias:ee(s,u,m),sig:c[x]??It}}};if(n.push(d("engine")),n.push(d("watchdog")),n.push(d("runtime_learning")),e.features.anomaly_alerts&&n.push(d("runtime_alert")),e.features.fan_timer)for(const u of e.zones){const m=B(s,`fan_timer_${u.slug}`);n.push({id:`automation:${m}`,kind:"automation",spec:{alias:ee(s,"fan_timer",u.name),sig:c[m]??It}})}if(e.features.steering)for(const u of e.zones.filter(m=>m.rooms?.length)){const m=B(s,`room_${u.slug}`);n.push({id:`automation:${m}`,kind:"automation",spec:{alias:ee(s,"room_control",u.name),sig:c[m]??It}})}const h=new Set,p=e.seasons.find(u=>nn.has(String(u?.key)));for(const u of n){if(h.has(u.id)){if(p&&u.id.endsWith(`_${String(p.key)}`)){const m=String(p.key),x=typeof p.name=="string"&&p.name?p.name:m;throw new Error(`Season "${x}" uses the key "${m}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${m}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}h.add(u.id)}return Ki(n,e),n}function qi(e,t){return Oe(e)===Oe(t)}function xe(e,t){const n={create:[],adopt:[],update:[],delete:[],noop:[]},s=new Map(t.map(a=>[a.id,a])),o=new Set(e.map(a=>a.id)),i=t.some(a=>a.managed);for(const a of e){const l=s.get(a.id);if(l)l.managed?qi(l.spec,a.spec)?n.noop.push({op:"noop",id:a.id,kind:a.kind}):n.update.push({op:"update",id:a.id,kind:a.kind,spec:a.spec,from:l.spec}):(n.adopt.push({op:"adopt",id:a.id,kind:a.kind,spec:a.spec}),i&&a.kind==="automation"&&l.spec.sig!==a.spec.sig&&n.update.push({op:"update",id:a.id,kind:a.kind,spec:a.spec,from:l.spec}));else{if(a.conditional)continue;n.create.push({op:"create",id:a.id,kind:a.kind,spec:a.spec,...a.meta?{meta:a.meta}:{}})}}for(const a of s.values())a.managed&&!o.has(a.id)&&(a.foreignEntry?n.noop.push({op:"noop",id:a.id,kind:a.kind,kept:"foreign integration"}):n.delete.push({op:"delete",id:a.id,kind:a.kind}));return n}function Zi(e){return[...e.create,...e.adopt,...e.update,...e.delete]}function et(e){return JSON.stringify([e.create.map(t=>t.id).sort(),e.adopt.map(t=>t.id).sort(),e.update.map(t=>t.id).sort(),e.delete.map(t=>t.id).sort()])}const Yi=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function Rt(){return Yi.map(e=>({...e}))}function Gi(e,t,n){const s=e.features?.steering===true;return{prefix:e.prefix??"climate",units:e.units==="C"?"C":"F",zones:e.zones.map(o=>{const i=typeof o.power_entity=="string"&&o.power_entity.trim()?o.power_entity.trim():void 0,a=i?Rn(o.running):null;return{slug:n(o.name),name:o.name,climate:o.entity,...s?{rooms:yt(o.room_sensors)}:{},...i?{power:i}:{},...a?{running:a}:{},...typeof o.guard_entity=="string"&&o.guard_entity.replace(/['"\\]/g,"").trim()?{guard:o.guard_entity.replace(/['"\\]/g,"").trim()}:{},...o.modes===void 0?{}:{modes:Vi(o.name,o.modes)}}}),seasons:e.seasons??Rt(),schedules:t,features:{fan_timer:(e.features?.fan_timer?.length??3)>0,anomaly_alerts:e.features?.anomaly_alerts??true,steering:s,fan_guard:e.features?.fan_guard,eco_preset:e.features?.eco_preset,off_peak_entity:e.features?.off_peak_entity,...Ge(e.features?.run_trend_minutes)!==null?{run_trend_minutes:Ge(e.features?.run_trend_minutes)}:{}},weather_entity:e.weather_entity}}function Vi(e,t){if(!Array.isArray(t)||t.some(n=>!Z.includes(n)))throw new Error(`Zone "${e}": modes must be a list of heat, cool and heat_cool (or [] for no schedules); got ${JSON.stringify(t)}.`);return Z.filter(n=>t.includes(n))}function Rn(e){if(!e||typeof e!="object")return null;const t=e,n={};for(const s of["power_w","delta_deg","trend_rate"]){const o=t[s];if(o==null||o==="")continue;const i=Number(o);Number.isFinite(i)&&i>=0&&(n[s]=i)}return Object.keys(n).length?n:null}function Ge(e){const t=Number(e);return e==null||e===""||!Number.isFinite(t)?null:Math.round(Math.min(240,Math.max(1,t)))}const bt=15,ln="climate",Ji=["cool","heat","heat_cool","off"],Xi=["manual","semi","full"];function Jn(e,t){return typeof e=="string"&&t.includes(e)?e:"<invalid>"}function Qi(e){if(!e)return"unknown";const t=i=>i.test(e),n=t(/\bEdg\//)?"Edge":t(/\bOPR\//)?"Opera":t(/\bFirefox\//)?"Firefox":t(/\bChrome\//)?"Chrome":t(/\bSafari\//)?"Safari":"other browser",s=t(/Android/)?"Android":t(/iPhone|iPad|iPod/)?"iOS":t(/Windows/)?"Windows":t(/Macintosh|Mac OS/)?"macOS":t(/Linux/)?"Linux":"unknown platform",o=t(/HomeAssistant/)?" (HA companion app)":"";return n+" on "+s+o}function ea(e){const t={};for(const n of e)t[n]=(t[n]??0)+1;return t}function ta(e,t){return t?e:e===ln?ln:"<custom>"}function na(e,t){if(e.eco_preset===false)return"disabled";const n=Xe(e)??"eco";return t?n:n==="eco"?"eco (default)":"<custom>"}function sa(e){const t=e.identifiers===true;let n=e.config,s;try{n=zt(e.config)}catch(d){s=d instanceof Error?d.message:String(d)}const o=typeof n.prefix=="string"&&n.prefix.trim()||ln,i=Array.isArray(n.seasons)?n.seasons:n.seasons==null?Rt():[],a=n.features??{},l=(n.zones??[]).map((d,h)=>{const p=J(d.room_sensors);return{name:t?d.name:`Zone ${h+1}`,climate:t?d.entity:`climate.<zone_${h+1}>`,room_sensors:t?p.map(u=>({entity:u.entity,...u.name?{name:u.name}:{},...u.last_seen?{last_seen:u.last_seen}:{}})):p.map((u,m)=>({entity:`sensor.<zone_${h+1}_room_${m+1}>`,...u.last_seen?{last_seen:`sensor.<zone_${h+1}_room_${m+1}_last_seen>`}:{}})),modes:Array.isArray(d.modes)?d.modes:"all",room_sensor_count:p.length,room_sensors_labelled:p.filter(u=>!!u.name?.trim()).length,room_sensors_with_last_seen:p.filter(u=>!!u.last_seen).length}}),r=(e.zoneEnabled??[]).map((d,h)=>({zone:t?d.zone:`Zone ${(d.index??h)+1}`,scheduling:d.state})),c={card_version:e.cardVersion,ha_version:e.haVersion??"unknown",identifiers_included:t,user_agent:Qi(e.userAgent),...s?{config_rejected:s}:{},config:{prefix:ta(o,t),zone_count:l.length,zones:l,seasons_defaulted:n.seasons==null,seasons:i.filter(d=>d!=null).map((d,h)=>{const p=typeof d.name=="string"?d.name:"";return{name:t?p:`Season ${h+1}`,key_matches_name_slug:d.key===p.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:Jn(d.default_mode,Ji)}}),weather_entity:t?n.weather_entity??null:n.weather_entity?"set":null,season_switch:n.season_switch===void 0?"manual":Jn(n.season_switch,Xi),features:{fan_timer:Array.isArray(a.fan_timer)?a.fan_timer.filter(d=>typeof d=="number"&&Number.isFinite(d)):null,anomaly_alerts:a.anomaly_alerts!==false,fan_guard:t?a.fan_guard??null:a.fan_guard?"set":null,eco_preset:na(a,t)},display:{configured:n.display!=null,...Tt(n.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:e.plan?{kind:e.planKind??"setup",create:e.plan.create,adopt:e.plan.adopt,update:e.plan.update,delete:e.plan.delete,unchanged:e.plan.noop,settled:e.plan.create+e.plan.adopt+e.plan.update+e.plan.delete===0,...n.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, runtime learning off"}}:"not run",managed_objects:e.objectStatuses?{total:e.objectStatuses.length,by_status:ea(e.objectStatuses)}:"not loaded"};return JSON.stringify(c,null,2)}function fo(e,t,n,s="on",o=6e4){const i=[...e].sort((d,h)=>d.t-h.t),a=[];let l="off";for(const d of i)if(d.t<=t)l=d.state;else break;let r=l===s?t:null;for(const d of i){if(d.t<=t||d.t>=n)continue;const h=d.state===s;h&&r==null&&(r=d.t),!h&&r!=null&&(a.push({start:r,end:d.t}),r=null)}r!=null&&a.push({start:r,end:n});const c=[];for(const d of a){const h=c[c.length-1];h&&d.start-h.end<=o?h.end=d.end:c.push({...d})}return c}function oa(e){return e.reduce((t,n)=>t+(n.end-n.start),0)}function ia(e){const t=[...e].sort((s,o)=>s.t-o.t),n=[];for(const s of t){const o=Number(s.state);if(!Number.isFinite(o))continue;const i=n[n.length-1];(!i||i.value!==o)&&n.push({t:s.t,value:o})}return n}function de(e){if(!Number.isFinite(e)||e<0)return"\u2013";const t=Math.round(e*4)/4,n=Math.floor(t),s=t-n,o=s===.25?"\xBC":s===.5?"\xBD":s===.75?"\xBE":"";return n===0&&o?`${o} hr`:`${n}${o} hr`}function aa(e,t,n){const s=n-t;return{left:(e.start-t)/s*100,width:(e.end-e.start)/s*100}}function ra(e,t,n,s="on",o){const i=e.length?Math.min(...e.map(r=>r.t)):1/0,a=[],l=[];if(o)for(const r of o)l.push({...r,tagged:true});else for(let r=t-1;r>=0;r--){const c=new Date(n);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime(),tagged:false})}for(const r of l){const c=Math.min(r.end,n);if(c<=r.start)continue;const d=r.tagged?{start:r.start,end:r.end}:{};if(i>=c){a.push({day:r.day,...d,hours:0,coverage:"none"});continue}const h=oa(fo(e,r.start,c,s))/36e5;a.push({day:r.day,...d,hours:h,coverage:i>r.start?"partial":"complete"})}return a}function la(e,t){const n=new Date(e);return n.setHours(0,0,0,0),n.setDate(n.getDate()-(t-1)),n.getTime()}function Xn(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"){const t=Date.parse(e);return Number.isFinite(t)?t:void 0}}const ca=36e5;function mo(e){const t={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let n;try{n=new Intl.DateTimeFormat("en-US",{...t,timeZone:e})}catch{n=new Intl.DateTimeFormat("en-US",t)}return s=>{const o={};for(const a of n.formatToParts(s))o[a.type]=a.value;const i=Number(o.hour)%24;return{date:`${o.year}-${o.month}-${o.day}`,y:Number(o.year),m:Number(o.month),d:Number(o.day),hour:i,minute:Number(o.minute)}}}function Qn(e,t,n,s){const o=`${e}-${String(t).padStart(2,"0")}-${String(n).padStart(2,"0")}`;let i=Date.UTC(e,t-1,n);for(let l=0;l<3;l++){const r=s(i),c=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(e,t-1,n))/6e4+r.hour*60+r.minute;if(c===0)return i;i-=c*6e4}const a=15*6e4;for(let l=0;l<12&&s(i).date<o;l++)i+=a;for(let l=0;l<12&&s(i-a).date>=o;l++)i-=a;return i}function da(e,t,n){let s,o=true;try{n?new Intl.DateTimeFormat("en-US",{timeZone:n}):o=false}catch{o=false}if(!o){const l=[];for(let r=t-1;r>=0;r--){const c=new Date(e);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime()})}return l}s=mo(n);const i=s(e),a=[];for(let l=t-1;l>=0;l--){const r=new Date(Date.UTC(i.y,i.m-1,i.d-l)),c=r.getUTCFullYear(),d=r.getUTCMonth()+1,h=r.getUTCDate(),p=new Date(Date.UTC(c,d-1,h+1));a.push({day:new Date(c,d-1,h).getTime(),start:Qn(c,d,h,s),end:Qn(p.getUTCFullYear(),p.getUTCMonth()+1,p.getUTCDate(),s)})}return a}function ua(e,t,n){const s=mo(n),o=s(t).date,i=new Map;for(const l of e??[]){const r=Xn(l?.start);if(r===void 0)continue;const c=Xn(l?.end)??r+ca;if(c<=r||c>t)continue;const d=l?.max;if(typeof d!="number"||!Number.isFinite(d)||d<0)continue;const h=s(r);if(h.date>=o)continue;let p=i.get(h.date);p||(p={key:new Date(h.y,h.m-1,h.d,0,0,0,0).getTime(),buckets:[]},i.set(h.date,p)),p.buckets.push({start:r,hour:h.hour,max:d})}const a=[];for(const{key:l,buckets:r}of i.values()){const c=Math.min(...r.map(p=>p.start)),d=r.some(p=>p.start===c&&p.hour<=1)?c:void 0;let h;for(const p of r)p.start!==d&&(h===void 0||p.max>h)&&(h=p.max);h!==void 0&&a.push({day:l,hours:h})}return a.sort((l,r)=>l.day-r.day)}function ha(e){if(!(e>0))return 1;for(const t of[1,2,4,6,8,12,16,24])if(e<=t)return t;return Math.ceil(e/12)*12}function pa(e){if(!e.length)return null;let t=0,n=0;for(const s of e)t+=s.hours,s.hours>n&&(n=s.hours);return{count:e.length,avg:t/e.length,max:n,first:e[0].day,last:e[e.length-1].day}}const fa=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),ma=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),ga="(templated service)";function On(e){return e.includes("{{")||e.includes("{%")}function _a(e){const t=typeof e.action=="string"?e.action:typeof e.service=="string"?e.service:typeof e.service_template=="string"?e.service_template:null;if(t==null)return null;if("service_template"in e||On(t)){const s=t.slice(0,t.search(/\{[{%]/)>=0?t.search(/\{[{%]/):t.length);return{service:null,templated:true,domain:(s.includes(".")?s.slice(0,s.indexOf(".")).trim().toLowerCase():null)||null}}const n=t.trim().toLowerCase();return n?{service:n,templated:false,domain:n.split(".")[0]??null}:null}function ya(e){return typeof e.device_id!="string"||typeof e.domain!="string"||typeof e.type!="string"||typeof e.platform=="string"||typeof e.condition=="string"||typeof e.trigger=="string"?null:`${e.domain}.${e.type}`.trim().toLowerCase()}function ye(e,t,n){if(typeof e=="string"){if(On(e)){n.templated=true;return}if(e.includes(",")){for(const o of e.split(","))ye(o,t,n);return}const s=e.trim();if(!s||s==="none")return;if(s==="all"){n.all=true;return}t.push(s);return}if(Array.isArray(e))for(const s of e)ye(s,t,n)}function es(e){const t={all:false,templated:false},n=[],s=[],o=[],i=[],a=[],l=[e.target,e.data,e.data_template,e];for(const r of l){if(typeof r=="string"&&On(r)){t.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const c=r;ye(c.entity_id,n,t),ye(c.area_id,s,t),ye(c.device_id,o,t),ye(c.label_id,i,t),ye(c.floor_id,a,t)}return{entityIds:[...new Set(n)],areaIds:[...new Set(s)],deviceIds:[...new Set(o)],labelIds:[...new Set(i)],floorIds:[...new Set(a)],all:t.all,templated:t.templated}}const go=100;function cn(e,t=0,n=[]){if(t>go||e==null||typeof e!="object")return n;if(Array.isArray(e)){for(const i of e)cn(i,t+1,n);return n}const s=e,o=_a(s);if(o)n.push({service:o.service,serviceTemplated:o.templated,serviceDomain:o.domain,target:es(s)});else{const i=ya(s);i&&n.push({service:i,serviceTemplated:false,serviceDomain:i.split(".")[0]??null,target:es(s)})}for(const i in s)cn(s[i],t+1,n);return n}function ba(e,t,n,s){return typeof e=="string"&&e.startsWith(`${n}_mzcs_`)&&t.includes(s)}const wa=new Set(["climate","homeassistant"]);function $a(e){if(e.service==null){const t=e.serviceDomain;return t==null||wa.has(t)?"conflict":null}return fa.has(e.service)?"conflict":ma.has(e.service)?"note":null}function va(e,t){return e.entityIds.includes(t.entityId)||t.registryId&&e.entityIds.includes(t.registryId)?"entity":e.all?"all":t.areaId&&e.areaIds.includes(t.areaId)?"area":t.deviceId&&e.deviceIds.includes(t.deviceId)?"device":(t.labels??[]).some(n=>e.labelIds.includes(n))?"label":null}function ka(e,t){const n=e.target,s=[];for(const o of t){const i=va(n,o);i&&s.push({zone:o,via:i,confidence:"certain"})}return s.length===0&&(n.templated?s.push({zone:null,via:"template",confidence:"possible"}):n.floorIds.length>0?s.push({zone:null,via:"floor",confidence:"possible"}):n.entityIds.some(o=>o.startsWith("group."))?s.push({zone:null,via:"group",confidence:"possible"}):e.serviceTemplated&&s.push({zone:null,via:"template",confidence:"possible"})),s}function _o(e){return e!=null&&typeof e=="object"&&!Array.isArray(e)&&"use_blueprint"in e}function dn(e,t=[],n=0){if(n>go||e==null)return t;if(typeof e=="string")return t.push(e),t;if(Array.isArray(e)){for(const s of e)dn(s,t,n+1);return t}if(typeof e=="object"){const s=e;for(const o in s)dn(s[o],t,n+1)}return t}function xa(e,t){const n=[],s=new Set,o=i=>{const a=i.sourceId+"|"+i.service+"|"+i.zoneEntityId+"|"+i.via;s.has(a)||(s.add(a),n.push(i))};for(const i of e){if(_o(i.config)){const a=dn(i.config.use_blueprint);for(const l of t)(a.includes(l.entityId)||l.registryId!=null&&a.includes(l.registryId))&&o({sourceId:i.id,sourceName:i.name,sourceKind:i.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:i.enabled});continue}for(const a of cn(i.config)){const l=$a(a);if(l)for(const r of ka(a,t)){const c=a.serviceTemplated||r.confidence==="possible"?"possible":"certain";o({sourceId:i.id,sourceName:i.name,sourceKind:i.kind,service:a.service??ga,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:c,via:r.via,sourceEnabled:i.enabled})}}}return n}function Sa(e,t,n){const s=xa(e,t),o=e.filter(i=>_o(i.config)).length;return{...n,scanned:e.length-o,blueprints:o,conflicts:s.filter(i=>i.severity==="conflict"),notes:s.filter(i=>i.severity==="note")}}function Pt(e,t){const n=e.states[t];if(!n||n.state==="unavailable"||n.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const s=n.attributes,o=i=>typeof i=="number"?i:null;return{available:true,mode:n.state,action:typeof s.hvac_action=="string"?s.hvac_action:"",setpoint:o(s.temperature),targetLow:o(s.target_temp_low),targetHigh:o(s.target_temp_high),inside:o(s.current_temperature),humidity:o(s.current_humidity)}}function Ea(e,t){const n=t.nowMs??Date.now(),s=e.states[t.running]?.state==="on",o=e.states[t.climate],i=t.power?e.states[t.power]:void 0;let a=null;if(i){const p=Number(i.state);Number.isFinite(p)&&(a=/^kw$/i.test(String(i.attributes.unit_of_measurement??"").trim())?p*1e3:p)}let l=null;if(i&&o&&o.state!=="off"&&o.state!=="unavailable"){const p=Date.parse(String(i.last_reported??i.last_updated??""));if(Number.isFinite(p)){const u=(n-p)/6e4;u>t.windowMinutes&&(l=Math.floor(u))}}if(!s||!o)return{reason:null,watts:a,staleMinutes:l};if(!t.power)return{reason:"hvac_action",watts:a,staleMinutes:l};if(a!==null&&a>t.thresholds.powerW)return{reason:"power",watts:a,staleMinutes:l};const r=Number(o.attributes.current_temperature),c=Number(o.attributes.temperature),d=t.trend?Number(e.states[t.trend]?.state):NaN,h=(Number.isFinite(d)?d:0)*(60/(t.windowMinutesForRate??t.windowMinutes));return o.state==="cool"&&Number.isFinite(r)&&Number.isFinite(c)&&r-c>=t.thresholds.deltaDeg&&h<=-t.thresholds.trendRate?{reason:"cooling",watts:a,staleMinutes:l}:o.state==="heat"&&Number.isFinite(r)&&Number.isFinite(c)&&c-r>=t.thresholds.deltaDeg&&h>=t.thresholds.trendRate?{reason:"heating",watts:a,staleMinutes:l}:{reason:null,watts:a,staleMinutes:l}}function Aa(e,t){return e.states[t]?.state==="active"}function W(e,t){return e.states[t]!==void 0}function Ta(e,t){const n=e.states[t]?.attributes.hvac_modes;return Array.isArray(n)?n.filter(s=>typeof s=="string"):[]}function Dn(e,t,n="eco"){return e.states[t]?.attributes.preset_mode===n}function za(e,t){const n=e.states[t];if(!n)return null;const s=Number(n.state);return Number.isFinite(s)?s:null}const Ra=Sn*60*60*1e3;function ts(e,t){let n=0;for(const s of t){const o=e.states[s],i=o?.last_reported??o?.last_updated,a=i?Date.parse(i):NaN;Number.isFinite(a)&&a>n&&(n=a)}return n>0?n:Date.now()}const Oa=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,Da=300*1e3;function ns(e,t,n=Date.now(),s){const o=e.states[t],i=typeof o?.attributes.friendly_name=="string"?o.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):t.split(".")[1]??t,a=o?Number(o.state):NaN,l=s?.staleMs??Ra,r=s?.lastSeenEntity?e.states[s.lastSeenEntity]:void 0,c=r?.state&&Oa.test(r.state)?Date.parse(r.state):NaN,d=Number.isFinite(c)&&c-n<=Da?c:NaN;let h;Number.isFinite(d)&&(h=Math.max(0,n-d));const p=o?.last_reported??o?.last_updated,u=p?Date.parse(p):NaN,m=Number.isFinite(d)&&n-d>l||Number.isFinite(u)&&n-u>l;return{entityId:t,name:i,temp:Number.isFinite(a)?a:null,stale:m,...h!==void 0?{ageMs:h}:{}}}function Ca(e,t,n){return e.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:n})}function Ft(e,t,n,s="eco"){return e.callService("climate","set_preset_mode",{entity_id:t,preset_mode:n?s:"none"})}function Na(e,t){const n=e.states[t]?.attributes.fan_modes;return Array.isArray(n)&&n.includes("on")}async function Ma(e,t,n,s){Na(e,t)&&await e.callService("climate","set_fan_mode",{entity_id:t,fan_mode:"on"});const o=String(s%60).padStart(2,"0"),i=String(Math.floor(s/60)).padStart(2,"0");await e.callService("timer","start",{entity_id:n,duration:`${i}:${o}:00`})}function ss(e,t,n,s){const o=typeof n=="number"?n:null,i=typeof s=="number"?s:null;return o!=null&&i!=null&&o<i&&t!=null&&t>=o&&t<=i?Math.min(i,Math.max(o,e)):e}const yo=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function jt(e,t){if(!e.callWS)return null;const n=t.split(".")[1];try{const o=(await e.callWS({type:"schedule/list"})).find(a=>a.id===n);if(!o)return null;const i={};for(const a of yo)o[a]&&(i[a]=o[a]);return{id:String(o.id),name:typeof o.name=="string"?o.name:void 0,week:i}}catch{return null}}function os(e,t,n,s){if(!e.callWS)return Promise.reject(new Error("callWS unavailable"));const i={type:"schedule/update",schedule_id:t.split(".")[1],name:s};for(const a of yo)i[a]=n[a]??[];return e.callWS(i)}function La(e,t,n){return e.callService("input_number","set_value",{entity_id:t,value:n})}function Ia(e,t,n){return e.callService("input_select","select_option",{entity_id:t,option:n})}async function is(e,t,n,s){if(s)try{await e.callService("input_text","set_value",{entity_id:n,value:""})}catch{}await e.callService("input_boolean",s?"turn_on":"turn_off",{entity_id:t})}function bo(e,t){const n=[];for(const s of e){if(typeof s.lu!="number")continue;const o=s.lu*1e3;if(t){const i=s.a?.[t];if(i==null)continue;n.push({t:o,state:String(i)})}else typeof s.s=="string"&&n.push({t:o,state:s.s})}return n}async function as(e,t,n,s,o){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const i=await e.callWS({type:"history/history_during_period",start_time:new Date(n).toISOString(),end_time:new Date(s).toISOString(),entity_ids:[t],minimal_response:!o,no_attributes:!o,significant_changes_only:false});return{ok:true,rows:bo(i?.[t]??[],o)}}catch(i){return{ok:false,error:G(i)}}}async function Pa(e,t,n,s=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const o=da(s,n,e.config?.time_zone),i=o[0].start;try{const a=await e.callWS({type:"history/history_during_period",start_time:new Date(i).toISOString(),end_time:new Date(s).toISOString(),entity_ids:[t],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=bo(a?.[t]??[]);return{ok:true,rows:ra(l,n,s,"on",o)}}catch(a){return{ok:false,error:G(a)}}}async function Fa(e,t,n,s=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let o,i=false;try{const a=await e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]});i=Array.isArray(a)&&a.length>0}catch(a){o=G(a)}try{const a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(la(s,n+2)).toISOString(),statistic_ids:[t],period:"hour",types:["max"]}),l=ua(a?.[t]??[],s,e.config?.time_zone).slice(-n);return l.length>0&&(i=true),o!==void 0&&l.length===0?{ok:false,error:o}:{ok:true,rows:l,statsKnown:i}}catch(a){return{ok:false,error:G(a)}}}function G(e){try{return ja(e)}catch{return"Home Assistant gave no reason."}}function ja(e){if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const t=e;if(typeof t.message=="string"&&t.message)return t.message;if(t.message!=null&&String(t.message))return String(t.message);if(t.code!=null)return rs(t.code)}return(typeof e=="number"||typeof e=="string")&&String(e)?rs(e):"Home Assistant gave no reason."}function rs(e){const t=String(e);return/connection|closed|lost|3/i.test(t)?`The connection to Home Assistant dropped (${t}).`:`Home Assistant reported error ${t}.`}async function Ha(e,t,n){await e.callService("input_text","set_value",{entity_id:t,value:""}),await e.callService("automation","trigger",{entity_id:n})}function Wa(e,t,n){return e.callService("climate","set_temperature",{entity_id:t,temperature:n})}const ls=500,Ua=6;async function Ba(e,t,n){const s=new Array(e.length);let o=0;const i=async()=>{for(;;){const a=o++;if(a>=e.length)return;s[a]=await n(e[a])}};return await Promise.all(Array.from({length:Math.min(t,e.length)},i)),s}async function Ka(e,t){const n=new Map;if(t.length===0)return n;if(!e.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const s=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[o,i]of Object.entries(s??{}))i&&n.set(o,i);return n}async function qa(e,t,n){const s=t.some(l=>{const r=n.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let o=false,i=new Map;if(s&&e.callWS)try{const l=await e.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&i.set(r.id,r.area_id??null)}catch{i=new Map,o=true}return{refs:t.map(l=>{const r=n.get(l.entity),c=r?.area_id??(r?.device_id?i.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:c,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:o}}async function Za(e,t,n,s){if(!e.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const o=[],i=new Map;for(const y in e.states){const A=e.states[y];if(!A)continue;const N=String(A.attributes.friendly_name??y);if(y.startsWith("automation.")){const E=A.attributes.id;i.set(y,E),o.push({entityId:y,name:N,kind:"automation",path:typeof E=="string"&&E?`config/automation/config/${E}`:null})}else if(y.startsWith("script.")){const E=y.slice(7);o.push({entityId:y,name:N,kind:"script",path:E?`config/script/config/${E}`:null})}}const a=await Ka(e,[...s.map(y=>y.entity),...o.filter(y=>y.kind==="automation").map(y=>y.entityId)]),{refs:l,degraded:r}=await qa(e,s,a);let c=0;const d=[];for(const y of o){if(y.kind==="automation"&&ba(i.get(y.entityId),a.get(y.entityId)?.labels??[],t,n)){c++;continue}d.push(y)}const h=d.length>ls,p=h?d.slice(0,ls):d;let u=0;const m=await Ba(p,Ua,async y=>{if(!y.path)return null;try{const A=await e.callApi("GET",y.path),N=e.states[y.entityId]?.state,E=y.kind==="automation"?N==="on"?true:N==="off"?false:void 0:void 0;return{id:y.entityId,name:y.name,kind:y.kind,enabled:E,config:A}}catch{return null}}),x=[];for(const y of m)y?x.push(y):u++;return Sa(x,l,{unreadable:u,skippedOwn:c,capped:h,degraded:r})}const wo=60,Ya=30;function Ga(e){if(e===void 0||!Number.isFinite(e)||e<0)return null;const t=Math.floor(e/6e4),n=t<1?"now":t<60?`${t}m`:`${Math.floor(t/60)}h`,s=t>=wo?"stale":t>=Ya?"amber":"ok";return{label:n,level:s}}function Ht(e){return e==null?"\u2013":String(Math.round(e))}function Va(e,t,n=e.inside){if(!e.available)return{now:"\u2013",set:"",kind:"unavailable",active:""};const s=n==null?"\u2013":`${Math.round(n)}\xB0`,o=e.action==="heating"?"heat":e.action==="cooling"?"cool":"";return e.mode==="off"?{now:s,set:"Off",kind:"off",active:""}:e.mode==="dry"?{now:s,set:"Dry",kind:"off",active:""}:e.mode==="fan_only"||e.mode==="fan"?{now:s,set:"Fan",kind:"off",active:""}:t?{now:s,set:"Eco",kind:"eco",active:o}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{now:s,set:`Set ${Ht(e.targetLow)} \xB7 ${Ht(e.targetHigh)}`,kind:"temp",active:o}:{now:s,set:e.setpoint==null?"":`Set ${Ht(e.setpoint)}`,kind:"temp",active:o}}function Ja(e,t){return e.mode==="off"?{caption:"",numbers:[],word:"OFF"}:e.mode==="dry"?{caption:"",numbers:[],word:"DRY"}:e.mode==="fan_only"||e.mode==="fan"?{caption:"",numbers:[],word:"FAN ONLY"}:t?{caption:"ECO TEMPERATURES",numbers:[],word:"ECO"}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{caption:"HEAT \xB7 COOL",numbers:[e.targetLow,e.targetHigh],word:""}:{caption:e.mode==="heat"?"HEAT SET TO":e.mode==="cool"?"COOL SET TO":e.mode==="auto"?"AUTO SET TO":"SET TO",numbers:e.setpoint!=null?[e.setpoint]:[],word:""}}const un=-135,$o=135;function tt(e,t,n){const s=Math.max(t,Math.min(n,e));return un+(s-t)/(n-t)*($o-un)}function Xa(e,t,n){const s=t??n,o=e?.min_temp,i=e?.max_temp;return typeof o=="number"&&typeof i=="number"&&o<i&&s!=null&&s>=o&&s<=i?{lo:o,hi:i}:s!=null&&s<45?{lo:10,hi:32}:{lo:50,hi:90}}function Qa(e){const t=["heat","cool","heat_cool","off"],n=["auto","dry","fan_only"],s=t.filter(a=>e.includes(a)),o=n.filter(a=>e.includes(a)),i=e.filter(a=>!t.includes(a)&&!n.includes(a));return{main:s,extra:[...o,...i]}}const er={heat:"Heat",cool:"Cool",heat_cool:"Heat \xB7 Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function vo(e,t){const n=e?.preset_modes;return t!==null&&Array.isArray(n)&&n.includes(t)}function ko(e,t){const n=e?.fan_modes;return Array.isArray(n)&&n.some(s=>typeof s=="string"&&s!=="auto"&&s!=="on"&&s!=="off")?"speed":t?"timer":"none"}function tr(e){const t=e?.fan_modes;return Array.isArray(t)?t.filter(n=>typeof n=="string"):[]}function cs(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function xo(e,t,n){const s=t.map(i=>{const a=Ga(i.ageMs);return i.stale&&a&&(a.level="stale"),{key:i.key,name:i.name,temp:i.temp,chip:a,...i.ageMs!==void 0?{ageMs:i.ageMs}:{},stale:!!i.stale||a?.level==="stale",inUse:false}}),o=s.find(i=>i.key===n&&!i.stale);return o&&(o.inUse=true),[{key:"",name:e.name,temp:e.temp,chip:{label:"now",level:"ok"},stale:false,inUse:!o},...s]}function nr(e){const t=e.find(n=>n.inUse&&n.key!=="");return t?`Using ${t.name}`:""}function sr(e,t){const n=s=>{if(s.end!==void 0)return s.end;const o=new Date(s.day);return o.setDate(o.getDate()+1),o.getTime()};return e.filter(s=>s.coverage!=="none").map(s=>({day:s.day,label:new Date(s.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),hours:s.hours,partial:s.coverage==="partial",today:n(s)>t})).sort((s,o)=>o.day-s.day)}function or(e){if(!Number.isFinite(e)||e<=0)return"No usage";const t=Math.round(e*4)/4;if(t<1)return`${Math.max(1,Math.round(e*60))} min`;const n=Math.floor(t),s=t-n;return`${n}${s===.25?"\xBC":s===.5?"\xBD":s===.75?"\xBE":""} hr`}function ir(e){const t=Math.max(0,Math.floor(e/6e4)),n=Math.floor(t/60),s=t%60;return n===0?`${s} min`:s===0?`${n} h`:`${n} h ${s} min`}const ds=[15,30,45,60,120,240,480,720];function wt(e,t){return k("fan_timer",e.prefix,D(t.name))}function So(e,t){const n=wt(e,t);if(!Aa(e.hass,n))return 0;const s=e.hass.states[n]?.attributes??{},o=typeof s.finishes_at=="string"?Date.parse(s.finishes_at):NaN;if(Number.isFinite(o))return Math.max(1,Math.ceil((o-Date.now())/6e4));const i=typeof s.remaining=="string"?/^(\d+):(\d+):(\d+)/.exec(s.remaining):null;return i?Math.max(1,Math.ceil((+i[1]*3600+ +i[2]*60+ +i[3])/60)):1}const ar=160,rr=160,re=(e,t)=>{const n=e*Math.PI/180;return[+(ar+t*Math.sin(n)).toFixed(1),+(rr-t*Math.cos(n)).toFixed(1)]},Wt=(e,t,n,s,o)=>{const i=re(e,t),a=re(e,n);return _e`<line x1=${i[0]} y1=${i[1]} x2=${a[0]} y2=${a[1]} stroke=${o} stroke-width=${s}></line>`},us=(e,t,n,s)=>{const o=re(e,s),i=re(t,s),a=re(t,n),l=re(e,n);return`M${o} A${s} ${s} 0 0 1 ${i} L${a} A${n} ${n} 0 0 0 ${l}Z`};function lr(e,t,n,s,o){const i=e.hass.states[t.entity]?.attributes,{lo:a,hi:l}=Xa(i,n.inside,n.setpoint??n.targetLow),r=Ja(n,s),c=r.numbers.length===0,d=n.setpoint==null&&n.targetLow!=null&&n.targetHigh!=null,p=o.find(j=>j.inUse)?.temp??n.inside,u=[];for(let j=un;j<=$o+.01;j+=2.25)u.push(Wt(j,120,150,1.3,"#ffffff55"));const m=c?[]:r.numbers,x=c||d&&!e.state.sel,y=re(201.5,135),A=re(158.5,135),N=p!=null?re(tt(p,a,l)+(tt(p,a,l)>0?-9:9),102):null,E=x?"chev dis":"chev",M=r.numbers.length===2;return f`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${u}
        ${p!=null&&!c?Wt(tt(p,a,l),120,150,4,"#ffffff99"):_}
        ${N&&!c?_e`<text x=${N[0]} y=${N[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(p)}</text>`:_}
        ${m.map(j=>Wt(tt(j,a,l),112,154,6,"#fff"))}
        <path class=${E} d=${us(181,222,116,154)} @click=${()=>!x&&e.nudge(-1)}></path>
        <path class=${E} d=${us(138,179,116,154)} @click=${()=>!x&&e.nudge(1)}></path>
        <path d="M${y[0]-9} ${y[1]-4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
        <path d="M${A[0]-9} ${A[1]+4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${r.caption}</div>
        ${r.word?f`<div class="n-big word ${s?"eco":""}">${r.word}</div>`:M?f`<div class="n-big pair">
                <button class=${e.state.sel==="low"?"on":""} aria-label="Heat target" @click=${()=>e.set({sel:e.state.sel==="low"?"":"low"})}>${r.numbers[0]}</button>·<button class=${e.state.sel==="high"?"on":""} aria-label="Cool target" @click=${()=>e.set({sel:e.state.sel==="high"?"":"high"})}>${r.numbers[1]}</button>
              </div>`:f`<div class="n-big">${r.numbers[0]??"\u2013"}</div>`}
        <div class="n-hint">${M?e.state.sel==="low"?"HEAT SELECTED":e.state.sel==="high"?"COOL SELECTED":"TAP TO SELECT":""}</div>
      </div>
    </div>
  `}function cr(e){return f`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${e.zones.map((t,n)=>{const s=e.summary(t),o=xo({name:t.name,temp:s.inside},e.rooms(t),e.using(t)).find(a=>a.inUse),i=Va(s,e.ecoOn(t),o?.temp??s.inside);return f`<button class="n-tile" @click=${()=>{e.selectZone(n),e.set({view:"zone",sel:"",page:"",sheet:""})}}>
            <span class="n-c ${i.kind} ${i.active}"><span class="n-now">${i.now}</span><span class="n-set">${i.set}</span></span>
            <span class="n-name">${t.name}${i.active?f`<i class="n-act ${i.active}">${i.active==="heat"?"Heating":"Cooling"}</i>`:_}</span>
          </button>`})}
      </div>
    </div>
  `}function dr(e){const t=e.zones[e.zoneIndex],n=e.summary(t),s=e.ecoOn(t),o=t.name,i=xo({name:o,temp:n.inside},e.rooms(t),e.using(t)),a=nr(i),l=n.action==="heating"?"heat":n.action==="cooling"?"cool":"";return f`
    <div class="n-screen n-zone ${l}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${()=>e.set({view:"home",sel:"",page:"",sheet:""})}>‹</button>
        <h1>${t.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button>
      </div>
      ${lr(e,t,n,s,i)}
      <div class="n-using">${a}</div>
      ${e.error?f`<div class="n-note" role="alert">${e.error}</div>`:_}
      <div class="n-opline">${e.offPeak(t)}</div>
      ${ur(e,i)}
      ${hr(e,t)}
    </div>
  `}function ur(e,t){if(t.length<2)return _;const n=s=>f`
    <span class="t"><span class="n">${s.name}</span>${s.stale&&s.ageMs!==void 0?f`<span class="d">No reading for ${ir(s.ageMs)}</span>`:_}</span>
    ${s.chip?f`<span class="n-age ${s.chip.level}">${s.chip.label}</span>`:_}
    <span class="v">${s.temp!=null?`${Math.round(s.temp)}\xB0`:"\u2013"}</span>
    <span class="n-radio ${s.inUse?"on":""}" aria-label=${s.inUse?"In use":""}></span>`;return f`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${t.map(s=>e.pick?f`<button class="n-row ${s.stale?"stale":""}" ?disabled=${!e.canPick.has(s.key)} @click=${()=>e.pick(s.key)}>${n(s)}</button>`:f`<div class="n-row ${s.stale?"stale":""}">${n(s)}</div>`)}
    </div>
    ${e.roomNotes.map(s=>f`<div class="n-note">${s}</div>`)}`}const je={mode:_e`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,eco:_e`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,fan:_e`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,sched:_e`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,hist:_e`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`};function hr(e,t){const n=e.hass.states[t.entity]?.attributes,s=vo(n,e.ecoPreset),o=ko(n,W(e.hass,wt(e,t))),i=So(e,t),a=l=>()=>e.set({sheet:l});return f`<div class="n-bar">
    <button @click=${a("mode")}>${je.mode}MODE</button>
    <button class=${s?Dn(e.hass,t.entity,e.ecoPreset)?"on":"":"hide"} @click=${a("eco")}>${je.eco}ECO</button>
    <button class=${o==="none"?"hide":i>0?"on":""} @click=${a("fan")}>${je.fan}FAN</button>
    <button @click=${()=>e.set({page:"schedule"})}>${je.sched}SCHEDULE</button>
    ${e.hasHistory(t)?f`<button @click=${()=>e.set({page:"history"})}>${je.hist}HISTORY</button>`:_}
  </div>`}function pr(e,t){const n=e.state.sheet;if(!n)return _;const{hass:s}=e,o=s.states[t.entity]?.attributes,i=()=>e.set({sheet:""});let a=f``;if(n==="mode"){const l=s.states[t.entity]?.state,{main:r,extra:c}=Qa(Ta(s,t.entity)),d=h=>f`<button class="opt" @click=${()=>{e.run(Ca(s,t.entity,h)),i()}}>${er[h]??cs(h)}${l===h?f`<span class="chk">✓</span>`:_}</button>`;a=f`<h2>Set thermostat to:</h2>${r.map(d)}${c.length?f`<div class="div"></div>${c.map(d)}`:_}`}else if(n==="eco"&&e.ecoPreset){const l=e.ecoPreset;if(Dn(s,t.entity,l))a=f`<h2>Eco Temperatures are on for ${t.name}.</h2><button class="opt go" @click=${()=>{e.run(Ft(s,t.entity,false,l)),i()}}>Stop Eco</button>`;else{const c=e.zones.filter(h=>h!==t&&vo(s.states[h.entity]?.attributes,l)),d=()=>{for(const h of[t,...c])e.run(Ft(s,h.entity,true,l));i()};a=f`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${()=>{e.run(Ft(s,t.entity,true,l)),i()}}>This one</button>
        ${c.length?f`<button class="opt" @click=${d}>All thermostats</button>`:_}`}}else if(n==="fan"){const l=ko(o,W(s,wt(e,t)));if(l==="speed"){const r=o?.fan_mode;a=f`<h2>Fan speed:</h2>${tr(o).map(c=>f`<button class="opt" @click=${()=>{e.run(s.callService("climate","set_fan_mode",{entity_id:t.entity,fan_mode:c})),i()}}>${cs(c)}${r===c?f`<span class="chk">✓</span>`:_}</button>`)}`}else if(l==="timer"){const r=So(e,t),c=wt(e,t);if(r>0)a=f`<h2>Fan is running. Remaining time: ${r} min</h2><button class="opt go" @click=${()=>{e.run(s.callService("timer","finish",{entity_id:c})),i()}}>Stop</button>`;else{const d=e.fanDurations.length?[...new Set([...e.fanDurations,...ds])].sort((h,p)=>h-p):ds;a=f`<h2>Run fan for the next:</h2>
          <div class="durs">${d.map(h=>f`<button class=${e.state.fanDur===h?"on":""} @click=${()=>e.set({fanDur:h})}>${h<60?`${h} min`:`${h/60} hr`}</button>`)}</div>
          <button class="opt go" @click=${()=>{e.run(Ma(s,t.entity,c,e.state.fanDur)),i()}}>Start</button>`}}}return f`<div class="n-scrim" @click=${i}><div class="n-asheet" @click=${l=>l.stopPropagation()}>${a}<button class="opt cancel" @click=${i}>Cancel</button></div></div>`}function fr(e,t){const n=e.history30(t);return f`${e.historyHead(t)}${n?f`<div class="n-pad">${n}</div>`:mr(e,t)}`}function mr(e,t){const n=e.history(t);if(!n)return f`<p class="n-note">Loading…</p>`;if(n.error)return f`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${n.error}</p>`;const s=sr(n.rows,Date.now());if(s.length===0)return f`<p class="n-note">No recorded history for this zone yet.</p>`;const o=Math.max(...s.map(a=>a.hours),1),i=new Date(s[0].day).toLocaleDateString(void 0,{month:"long"});return f`<div class="n-month">${i}</div>
    ${s.map(a=>f`<button class="n-hrow ${a.today?"today":""}" @click=${()=>e.toggleDay(t,a.day)}>
        <span class="dl">${a.today?"Today":a.label}</span>
        <span class="hb">${a.hours>0?f`<span class="hbar" style="width:${Math.max(8,a.hours/o*70).toFixed(1)}%"></span>`:_}${a.partial?"\u2265 ":""}${or(a.hours)}</span>
      </button>${e.isDayOpen(a.day)?e.renderDayDetail(a.day):_}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`}function gr(e,t){const n=e.state.page==="schedule"?"Schedule":"Energy History";return f`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${()=>e.set({page:""})}>‹</button><h2>${t.name} · ${n}</h2></div>
    <div class="n-pbody ${e.state.page}">${e.state.page==="schedule"?e.renderSchedule(t):fr(e,t)}</div>
  </div>`}function _r(e){const t=e.zones[e.zoneIndex],n=e.state.view==="zone"&&t,s=n?e.state.page?gr(e,t):dr(e):cr(e);return f`<ha-card><div class="n-root">${s}${n&&!e.state.page?pr(e,t):_}</div></ha-card>`}const yr=St`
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
  .n-opline { text-align: center; min-height: 0; }
  .n-root .n-opchip { margin-top: 6px; padding: 3px 12px; min-height: 32px; border-radius: 16px; font-size: 12px; background: #ffffff22; color: inherit; border: 1px solid #ffffff55; }
  .n-root .n-opchip.paused { opacity: 0.75; border-style: dashed; }
  .n-next { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 4px 16px 8px; font-size: 13px; color: #444; }
  .n-next span { flex: 1 1 auto; min-width: 0; }
  .n-root .n-next .n-opchip { margin: 0; background: #e6ebf4; border-color: #c4cbd8; color: #333; }
  .n-root .n-apply { color: #1a66e8; font-size: 13px; padding: 8px 4px; }
  .n-root .n-apply:disabled { opacity: 0.4; }
  .n-hhead { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 16px 4px; font-size: 13px; }
  .n-hhead > span:first-child { flex: 1 1 auto; }
  .n-range { display: flex; gap: 4px; }
  .n-root .n-range button { padding: 3px 12px; min-height: 32px; border-radius: 16px; font-size: 12px; border: 1px solid #c4cbd8; color: inherit; }
  .n-root .n-range button.on { background: #1a66e8; border-color: #1a66e8; color: #fff; }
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
  /* The sheet runs edge to edge; the mode pills keep clear of the rounded corners. */
  .n-pbody.schedule .modetabs { margin: 8px 12px; }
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
`,ut=e=>Ve(e);function Ve(e){const t=e.data;return{time:e.from.slice(0,5),name:t.block??"?",mode:t.mode??(t.heat_temp==null?"cool":t.cool_temp==null?"heat":"heat_cool"),cool_temp:t.cool_temp??null,heat_temp:t.heat_temp??null}}function br(e,t){const n=Ve(e),s=Ve(t);return n.name===s.name&&n.mode===s.mode&&n.cool_temp===s.cool_temp&&n.heat_temp===s.heat_temp}function wr(e){if(e.length===0)return[];const t=[...e].sort((a,l)=>a.from.localeCompare(l.from)),n=t[0],s=t[t.length-1];return(t.length>1&&n.from==="00:00:00"&&br(n,s)?t.slice(1):t).map(Ve)}const $r=e=>`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`;function hs(e){const t=Er(e).filter(n=>n.block===null).map(n=>({time:$r(n.fromMin),name:"",mode:"off",cool_temp:null,heat_temp:null,gap:true}));return t.length===0?wr(e):[...e.map(Ve),...t].sort((n,s)=>n.time.localeCompare(s.time))}const ps=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function vr(e){return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function kr(e,t){return e.name===t.name&&e.mode===t.mode&&e.cool_temp===t.cool_temp&&e.heat_temp===t.heat_temp}function xr(e,t){const n=t.getDay(),s=t.getHours()*60+t.getMinutes(),o=`${vr(t)}:00`,i=new Map,a=r=>{const c=((n+r)%7+7)%7;let d=i.get(c);return d||(d=[...e[ps[c]]??[]].sort((h,p)=>h.from.localeCompare(p.from)),i.set(c,d)),d},l=r=>{for(let c=1;c<=7;c++){const d=a(r-c);if(d.length)return ut(d[d.length-1])}return null};for(let r=0;r<=7;r++){const c=a(r);for(let d=0;d<c.length;d++){const h=c[d];if(r===0&&h.from<=o)continue;if(r===7&&h.from>o)break;const p=d>0?ut(c[d-1]):l(r),u=ut(h);if(p&&kr(p,u))continue;const[m,x]=h.from.slice(0,5).split(":").map(Number),y=r*1440+(m*60+x)-s;if(y<=0)continue;const A=ps[(n+r)%7];return{...u,day:A,minutesUntil:y}}}return null}function Sr(e){for(const t of K){const n=[...e[t]??[]].sort((s,o)=>s.from.localeCompare(o.from));if(n.length===0||n[0].from!=="00:00:00")return true;for(let s=1;s<n.length;s++)if(n[s].from!==n[s-1].to)return true;if(n[n.length-1].to!=="24:00:00")return true}return false}function Er(e){const t=[...e].sort((o,i)=>o.from.localeCompare(i.from)),n=[];let s=0;for(const o of t){const i=se(o.from.slice(0,5)),a=o.to==="24:00:00"?1440:se(o.to.slice(0,5));i>s&&n.push({block:null,fromMin:s,toMin:i}),n.push({block:ut(o),fromMin:i,toMin:a}),s=a}return s<1440&&n.push({block:null,fromMin:s,toMin:1440}),n}function Ar(e,t,n){const s={};for(const o of K)t.includes(o)?s[o]=zr(n):e[o]&&(s[o]=e[o]);return s}function se(e){const[t,n]=e.split(":").map(Number);return(t??0)*60+(n??0)}function Tr(e){const t=Math.max(0,Math.min(1425,e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function zr(e){const t=[...e].sort((a,l)=>a.time.localeCompare(l.time));if(t.length===0)return[];const n=t[0],s=t[t.length-1],o=a=>({block:a.name,mode:a.mode,...a.cool_temp!=null?{cool_temp:a.cool_temp}:{},...a.heat_temp!=null?{heat_temp:a.heat_temp}:{}});if(t.length===1)return n.gap?[]:[{from:"00:00:00",to:"24:00:00",data:o(n)}];const i=[];n.time!=="00:00"&&!s.gap&&i.push({from:"00:00:00",to:`${n.time}:00`,data:o(s)});for(let a=0;a<t.length;a++){const l=t[a],r=t[a+1];l.gap||i.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:o(l)})}return i}const $t=15,Eo=1425;function Ot(e){return e.mode==="heat_cool"?["cool_temp","heat_temp"]:e.mode==="heat"?["heat_temp"]:e.mode==="cool"?["cool_temp"]:[]}function Rr(e,t){const n=(r,c)=>typeof r=="number"&&Number.isFinite(r)?r:c,s=t==="C",o=n(e?.min_temp,NaN),i=n(e?.max_temp,NaN),a=[e?.temperature,e?.target_temp_low,e?.target_temp_high,e?.current_temperature],l=o<i&&(s===i<=45||a.some(r=>typeof r=="number"&&r>=o&&r<=i));return{lo:l?o:s?5:45,hi:l?i:s?35:95,gap:ke(t).gap}}function Ao(e){return Math.max(0,Math.min(Eo,Math.round(e/$t)*$t))}function To(e,t,n){const s=e[t];if(!s||e.length<2)return e;const o=se(s.time),i=t>0?se(e[t-1].time)+$t:0,a=t<e.length-1?se(e[t+1].time)-$t:Math.max(Eo,o);if(i>a)return e;const l=Math.max(i,Math.min(a,Ao(n))),r=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;return e.map((c,d)=>d===t?{...c,time:r}:c)}function zo(e,t,n,s){const o=e[t];if(o==null||n===0)return e;const i=Math.max(s.lo,Math.min(s.hi,o+n)),a={...e,[t]:i};return e.mode==="heat_cool"&&a.cool_temp!=null&&a.heat_temp!=null&&a.cool_temp-a.heat_temp<s.gap&&(t==="heat_temp"?(a.heat_temp=Math.min(i,s.hi-s.gap),a.cool_temp=a.heat_temp+s.gap):(a.cool_temp=Math.max(i,s.lo+s.gap),a.heat_temp=a.cool_temp-s.gap)),a}function Or(e,t,n){const s=Ao(t),o=Tr(s);if(e.length===0||e.some(u=>u.time===o&&!u.gap))return null;const i=e.filter(u=>!u.gap);if(i.length===0&&!n)return null;const a=i.filter(u=>se(u.time)<s),{gap:l,...r}=a[a.length-1]??i[i.length-1]??n,c=new Set(e.map(u=>u.name));let d=1;for(;c.has(`New block ${d}`);)d++;const h={...r,time:o,name:`New block ${d}`},p=[...e.filter(u=>u.time!==o),h].sort((u,m)=>u.time.localeCompare(m.time));return{blocks:p,idx:p.indexOf(h)}}function Dr(e,t){return e.length<=1||!e[t]?null:e.filter((n,s)=>s!==t)}function Cr(e,t){return K.filter(n=>n!==e).map(n=>[n,t.map(s=>({...s}))])}function Nr(e){const t=new Set(e.filter(s=>!s.gap).map(s=>s.mode));if(t.size!==1)return"Schedule";const[n]=t;return n==="heat_cool"?"Heat and cool schedule":n==="cool"?"Cool schedule":n==="heat"?"Heat schedule":"Schedule"}const Ro=e=>Date.now()-e.draggedAt<300,Ut={sel:null,adding:false,drag:null,draggedAt:0},Bt=46,Mr=8,Lr=12,Ir=["12A","4A","8A","12P","4P","8P","12A"],ht=e=>e.charAt(0).toUpperCase()+e.slice(1),pt=e=>{const[t=0,n=0]=e.split(":").map(Number);return`${(t+11)%12+1}:${String(n).padStart(2,"0")} ${t<12?"AM":"PM"}`},Oo=e=>`${se(e)/1440*100}%`,Do=e=>e==="cool_temp"?"cc":"hc",be=e=>e.stopPropagation();function fs(e){const t=Ot(e);return t.length===2?f`<i class="cc">${e.cool_temp??"\u2013"}</i><i class="hc">${e.heat_temp??"\u2013"}</i>`:f`<i class=${t[0]?Do(t[0]):"oc"}>${t[0]?e[t[0]]??"\u2013":"Off"}</i>`}const Co=(e,t)=>`${ht(e)} ${pt(t.time)}${Ot(t).map(n=>`, ${n==="cool_temp"?"cool":"heat"} ${t[n]??"unset"}`).join("")}`;function Pr(e,t,n,s){return e.day(t).map((o,i)=>i===n?s:o)}function hn(e,t,n,s,o){const i=e.day(t)[n],a=zo(i,s,o,e.lim);a!==i&&e.edit(t,Pr(e,t,n,a))}function ms(e,t,n,s){const o=e.day(t),i=To(o,n,se(o[n].time)+s);i[n].time!==o[n].time&&e.edit(t,i)}function Fr(e,t,n,s,o){const i=Ot(o),a=i.length===2?168:84,l=Math.max(-n*Bt,Math.min(Bt/2-a/2,(K.length-n)*Bt-a)),r=(p,u)=>f`<button
    class="ar"
    aria-label="${p==="cool_temp"?"Cool":"Heat"} ${u>0?"up":"down"}"
    @click=${m=>{be(m),hn(e,t,s,p,u)}}
  ><svg viewBox="0 0 16 16"><polyline points=${u>0?"3,11 8,5 13,11":"3,5 8,11 13,5"}></polyline></svg></button>`,c=p=>{const u=p.target;if(u.closest(".ar"))return;const m=p.currentTarget,x=u.closest(".cir");m.setPointerCapture?.(p.pointerId);const y=e.day(t);e.set({drag:{x0:p.clientX,y0:p.clientY,width:m.parentElement.getBoundingClientRect().width,field:i.length===2?x?.dataset.f??null:i[0]??null,axis:null,base:y,preview:y}})},d=p=>{const u=e.state().drag;if(!u)return;const m=p.clientX-u.x0,x=p.clientY-u.y0;let y=u.axis;if(!y){if(Math.max(Math.abs(m),Math.abs(x))<Mr)return;y=Math.abs(x)>Math.abs(m)&&u.field?"y":"x"}p.preventDefault();const A=u.base[s];let N=u.base;if(y==="x"){const E=m/u.width*1440;Math.round(E/15)!==0&&(N=To(u.base,s,se(A.time)+E))}else{const E=zo(A,u.field,Math.round(-x/Lr),e.lim);N=u.base.map((M,j)=>j===s?E:M)}e.set({drag:{...u,axis:y,preview:N}})},h=()=>{const p=e.state().drag;if(!p)return;e.set({drag:null,...p.axis?{draggedAt:Date.now()}:{}});const u=p.base[s],m=p.preview[s];(u.time!==m.time||u.cool_temp!==m.cool_temp||u.heat_temp!==m.heat_temp)&&e.edit(t,p.preview,true)};return f`<div
    class="pill"
    role="group"
    aria-label=${Co(t,o)}
    style="left:${Oo(o.time)};top:${l}px"
    @pointerdown=${c}
    @pointermove=${d}
    @pointerup=${h}
    @pointercancel=${()=>e.set({drag:null})}
    @click=${p=>{be(p),Ro(e.state())||e.set({sel:null})}}
  >
    ${i.map((p,u)=>f`${u?f`<span class="gap"></span>`:_}${r(p,1)}<span class="cir ${Do(p)}" data-f=${p}>${o[p]??"\u2013"}</span>${r(p,-1)}`)}
  </div>`}function jr(e){const{sel:t,adding:n,drag:s}=e.state(),o=c=>s&&t?.day===c?s.preview:e.day(c),i=t?o(t.day)[t.idx]:void 0,a=c=>d=>{if(be(d),!n)return e.set({sel:null});const h=d.currentTarget.getBoundingClientRect(),p=Or(e.day(c),(d.clientX-h.left)/h.width*1440,e.seed());p&&(e.edit(c,p.blocks),e.set({sel:{day:c,idx:p.idx},adding:false}))},l=c=>{if(be(c),!t)return;const d=Dr(e.day(t.day),t.idx);d&&(e.edit(t.day,d),e.set({sel:null}))},r=(c,d,h,p)=>f`<div class="stp">
    <span>${c}</span>
    <div>
      <button aria-label="${c} down" @click=${h}>−</button>
      <b>${d}</b>
      <button aria-label="${c} up" @click=${p}>+</button>
    </div>
  </div>`;return f`<div class="ns" @click=${()=>{t&&!Ro(e.state())&&e.set({sel:null})}}>
    <div class="grid">
      ${K.map((c,d)=>f`<div class="drow ${c===e.today?"today":""} ${t?.day===c?"sel":""}">
        <span class="dl">${ht(c).slice(0,3)}</span>
        <div class="trk ${n?"adding":""}" data-day=${c} @click=${a(c)}>
          ${o(c).map((h,p)=>t?.day===c&&t.idx===p?Fr(e,c,d,p,h):f`<button class="bub" style="left:${Oo(h.time)}" aria-label=${Co(c,h)}
                  @click=${u=>{be(u),e.set({sel:{day:c,idx:p},adding:false})}}>${fs(h)}</button>`)}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${Ir.map((c,d)=>f`<span style="left:calc(52px + (100% - 66px) * ${d/6})">${c}</span>`)}
      ${i?f`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${se(i.time)/1440})">${pt(i.time)}</div>`:_}
    </div>
    <div class="tools" @click=${be}>
      ${t&&i?f`<span class="sx">
            <button class="a" @click=${()=>e.copyDay(t.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${fs(i)}</span>
            <span>${ht(t.day)} ${pt(i.time)}</span>
          </span>`:f`<span></span>`}
      <span class="acts">
        <button class="a ${n?"act":""}" aria-pressed=${n} @click=${()=>e.set({adding:!n,sel:null})}>Add</button>
        <button class="r" ?disabled=${!t||e.day(t.day).length<=1} @click=${l}>Remove</button>
      </span>
    </div>
    <p class="note">${n?"Tap a day row where the new change should go.":"Tap a bubble to change its time or temperature."} The last bubble of a day also covers that day’s early hours.</p>
    ${t&&i?f`<div class="editor" @click=${be}>
          <h3>${ht(t.day)}</h3>
          ${r("Time",pt(i.time),()=>ms(e,t.day,t.idx,-15),()=>ms(e,t.day,t.idx,15))}
          ${[...Ot(i)].reverse().map(c=>r(c==="heat_temp"?"Heat to":"Cool to",`${i[c]??"\u2013"}\xB0`,()=>hn(e,t.day,t.idx,c,-1),()=>hn(e,t.day,t.idx,c,1)))}
          <button class="all" @click=${()=>e.copyDay(t.day)}>Copy this day to every day</button>
        </div>`:_}
  </div>`}const Hr=St`
  .n-root .ns { background: #f1f1ef; color: #444; }
  .ns .grid { background: #fff; position: relative; }
  .ns .drow { display: flex; align-items: center; height: 46px; border-bottom: 1px solid #dcdcdc; }
  .ns .dl { width: 52px; flex: none; padding-left: 6px; box-sizing: border-box; font-size: 13px; color: #666; }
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
  .ns .tools { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 4px 16px; font-size: 15px; }
  .ns .sx { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #333; min-width: 0; }
  .ns .mini { width: 24px; height: 24px; border-radius: 50%; overflow: hidden; flex: none; display: flex; flex-direction: column; font-size: 9.5px; font-weight: 600; color: #fff; text-align: center; line-height: 12px; }
  .ns .mini i:only-child { line-height: 24px; }
  .ns .acts { display: flex; gap: 10px; margin-left: auto; flex: none; }
  .n-root .ns .a, .n-root .ns .r, .n-root .ns .all { padding: 10px 4px; }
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
`;function gs(e,t){return{prefix:e.prefix,zones:e.zones.map(n=>({...n,climate:n.climate??`climate.${n.slug}`})),seasons:e.seasons,fanGuard:e.features.fan_guard,ecoPreset:Xe(e.features),offPeakEntity:ne(e.features)?.entity??null,steering:e.features.steering===true,weatherEntity:e.weather_entity,units:e.units??"F",log:t}}const Wr=new Set(["template","history_stats","statistics"]);async function nt(e,t){let n;try{n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]})}catch(o){throw new Error(`the entity registry did not answer for ${t} (${U(o)})`)}const s=n?.[t];return typeof s?.unique_id=="string"&&s.unique_id?{id:s.unique_id,labels:s.labels}:null}const Kt=e=>Array.isArray(e)&&!e.includes("mzcs");async function Ur(e,t){try{const n=await e.callWS({type:"config_entries/get_single",entry_id:t}),s=n?.config_entry?.domain??n?.domain;if(typeof s=="string"&&s)return s}catch{}try{const n=await e.callWS({type:"config_entries/get"}),s=Array.isArray(n)?n.find(o=>o?.entry_id===t):void 0;if(typeof s?.domain=="string"&&s.domain)return s.domain}catch{}return null}const Cn=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function U(e){return e instanceof Error?e.message:e&&typeof e=="object"?JSON.stringify(e):String(e)}function Qe(e){const t=e,n=t?.status_code??t?.status;return n!=null?Number(n)===404:/\b404\b|not.found/i.test(U(e))}function Br(e){if(!Qe(e))return false;const t=e?.body,n=`${U(e)} ${typeof t=="string"?t:t?JSON.stringify(t):""}`;return/invalid entry/i.test(n)}async function _s(e,t){if(!e.callApi)return true;try{return await e.callApi("GET",`states/${t}`),true}catch(n){return!No(n)}}async function ys(e,t){try{return(await e.callApi("GET",`states/${t}`))?.state!=="off"}catch(n){if(No(n))return false;throw n}}function No(e){const t=e;if(!(t&&(t.status_code===404||t.status===404)))return false;const n=e?.body,s=`${U(e)} ${typeof n=="string"?n:n?JSON.stringify(n):""}`;return/entity not found/i.test(s)}function Be(e){const t=e.indexOf(".");return{domain:e.slice(0,t),objectId:e.slice(t+1)}}function Mo(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function ft(e,t){const n=Re(e,t.prefix,t.zones.map(s=>s.slug),[...Z,...t.seasons.map(s=>s.key)]);return n?.zone?t.zones.find(s=>s.slug===n.zone)??null:null}async function st(e,t,n,s){const o=`${t}.${Mo(n)}`,i=[o,...[2,3,4,5].map(a=>`${o}_${a}`)];for(let a=0;a<3;a++){try{const r=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:i});for(const c of i)if(r?.[c]?.config_entry_id===s)return c}catch{}const l=await Lo(e,r=>r.config_entry_id===s&&String(r.entity_id).startsWith(`${t}.`));if(l)return l;await new Promise(r=>setTimeout(r,400*(a+1)))}throw new Error(`Could not locate the entity created by flow entry ${s} (expected around ${o})`)}async function Lo(e,t){try{const n=await e.callWS({type:"config/entity_registry/list"}),s=Array.isArray(n)?n.find(t):void 0;return s?String(s.entity_id):null}catch{return null}}async function ot(e,t,n,s){if(t===n)return;let o;for(let i=0;i<3;i++)try{await e.callWS({type:"config/entity_registry/update",entity_id:t,new_entity_id:n}),s.log(`Renamed ${t} -> ${n}`);return}catch(a){o=a,await new Promise(l=>setTimeout(l,400*(i+1)))}throw new Error(`Could not rename ${t} to its contract id ${n} (${o instanceof Error?o.message:"registry error"})`)}async function Kr(e,t){try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),t.log("Created label mzcs")}catch{}}async function vt(e,t){try{const s=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.labels??[];s.includes("mzcs")||await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...s,"mzcs"]})}catch{}}async function pn(e,t,n,s){const o=`automation.${Mo(n)}`,i=[o,...[2,3,4,5].map(a=>`${o}_${a}`)];for(let a=0;a<3;a++){try{const r=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:i});for(const c of i)if(r?.[c]?.unique_id===t){await vt(e,c);return}}catch{}const l=await Lo(e,r=>r.unique_id===t&&String(r.entity_id).startsWith("automation."));if(l){await vt(e,l);return}await new Promise(r=>setTimeout(r,400*(a+1)))}s.log(`NOTE: could not resolve the entity for automation ${t} to label it - the next Apply adopts it`)}function it(e,t){for(const n in e.states)if(n.startsWith("automation.")&&e.states[n]?.attributes.id===t)return n;return null}async function at(e,t,n,s){if(!e.callApi)throw new Error("callApi unavailable");let o=await e.callApi("POST","config/config_entries/flow",{handler:t,show_advanced_options:true});const i={...s};for(let a=0;a<8;a++){if(o.type==="create_entry"){const l=o.result?.entry_id;if(!l)throw new Error(`Flow ${t}: created an entry but returned no entry_id`);return l}if(o.type==="menu"){if(!n)throw new Error(`Flow ${t}: unexpected menu`);o=await e.callApi("POST",`config/config_entries/flow/${o.flow_id}`,{next_step_id:n});continue}if(o.type==="form"){const l=(o.data_schema??[]).map(c=>c.name),r={};for(const c of l)c in i&&(r[c]=i[c],delete i[c]);o=await e.callApi("POST",`config/config_entries/flow/${o.flow_id}`,r);continue}throw new Error(`Flow ${t}: unhandled step type ${o.type}`)}throw new Error(`Flow ${t}: did not complete`)}function qr(e,t,n,s){const{objectId:o}=Be(e),i=String(t.name??o),a=n.prefix;if(e.startsWith("sensor.")&&t.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:i,state:`{{ state_attr('${String(t.source)}', 'current_temperature') }}`,unit_of_measurement:n.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(e.startsWith("binary_sensor.")&&t.source==="hvac_action"){const l=ft(e,n);if(!l)return null;const r=typeof t.power=="string"&&t.power?t.power:null,c=t.running??{},d=N=>typeof N=="number"&&Number.isFinite(N)?String(N):null,h=d(c.power_w)??`states('${F("run_power_w",a)}') | float(100)`,p=d(c.delta_deg)??`states('${F("run_delta_deg",a)}') | float(1)`,u=d(c.trend_rate)??`states('${F("run_trend_rate",a)}') | float(0.5)`,m=r?String(s?.states[r]?.attributes.unit_of_measurement??""):"",x=/^kw$/i.test(m.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,y=typeof t.trend_minutes=="number"&&t.trend_minutes>0?Math.round(t.trend_minutes):15,A=`(states('${k("room_trend",a,l.slug)}') | float(0)) * ${60/y}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:i,state:r?`{{ ${x} > (${h}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${p}) and ${A} <= -(${u})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${p}) and ${A} >= (${u})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(e.startsWith("sensor.")&&t.model==="runtime_mirror"){const l=ft(e,n);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:i,state:`{{ states('sensor.${a}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(e.startsWith("sensor.")&&t.model==="runtime_expected"){const l=ft(e,n);if(!l)return null;const r=n.units==="C"?"((tr | float) - 24) / 5":"((tr | float) - 75) / 10";return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:i,state:`{% set raw = states('input_text.${a}_${l.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${a}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${r} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,unit_of_measurement:"h",state_class:"measurement"}}}return e===`sensor.${a}_outdoor_temp`&&t.source==="weather"&&n.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:i,state:`{{ state_attr('${n.weatherEntity}', 'temperature') }}`,unit_of_measurement:n.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function mt(e,t){const n=t.prefix;if(e===`${n}_mzcs_engine`)return so(n,t.zones,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.steering??false);const s=e.match(new RegExp(`^${n}_mzcs_room_(.+)$`));if(s){const i=t.zones.find(a=>a.slug===s[1]);return i?.rooms?.length?io(n,i,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.units??"F"):null}if(e===`${n}_mzcs_watchdog`)return ro(n);if(e===`${n}_mzcs_runtime_learning`)return ao(n,t.zones,t.units??"F");if(e===`${n}_mzcs_runtime_alert`)return lo(n,t.zones);const o=e.match(new RegExp(`^${n}_mzcs_fan_timer_(.+)$`));if(o){const i=t.zones.find(a=>a.slug===o[1]);return i?oo(n,i,t.fanGuard):null}return null}const bs=e=>String(e??"").slice(0,5);async function Zr(e,t,n,s){const o=await e.callWS({type:"schedule/list"}),i=Array.isArray(o)?o.find(l=>l.id===n):void 0;if(!i)throw new Error(`${t} was created but cannot be read back`);const a=l=>JSON.stringify((Array.isArray(l)?l:[]).map(r=>[bs(r.from),bs(r.to),Oe(r.data??{})]));for(const l of Cn)if(a(i[l])!==a(s[l]))throw new Error(`${t} read back with a different ${l} than its seed`)}async function Yr(e,t,n,s=()=>{},o=()=>{}){const i=c=>{const d={kind:"config_entry",entryId:c,registered:true};return s(d),d},a={...t.spec,...t.meta??{}};if(t.id.startsWith("automation:")){const c=t.id.slice(11),d=mt(c,n);if(!d)return n.log(`SKIP ${t.id} - no payload generator`),null;let h=null;try{h=await e.callApi("GET",`config/automation/config/${c}`)}catch(p){if(!Qe(p))throw new Error(`Could not verify whether ${t.id} already exists: ${U(p)}`);h=null}if(h){const p=Q(h.description);return p&&ae(h)===p?(o(c,h),await e.callApi("POST",`config/automation/config/${c}`,d),await pn(e,c,String(d.alias),n),n.log(`Recreated ${t.id} (existed in storage, pristine)`),{kind:"automation",automationId:c,preexisted:true}):(n.log(`KEEP ${t.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return s({kind:"automation",automationId:c,registered:true}),await e.callApi("POST",`config/automation/config/${c}`,d),await pn(e,c,String(d.alias),n),{kind:"automation",automationId:c,registered:true}}const{domain:l,objectId:r}=Be(t.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(l)){const c=String(a.name??r),d={};if(l==="timer"&&Object.assign(d,{restore:a.restore??true,duration:"0:30:00"}),l==="input_select"&&Object.assign(d,{options:a.options??["-"]}),l==="input_text"&&Object.assign(d,{max:typeof a.max=="number"?a.max:255}),l==="input_number"&&Object.assign(d,{min:a.min??0,max:a.max??100,step:a.step??1,...a.unit?{unit_of_measurement:a.unit}:{}}),l==="schedule"){const u=a.week;for(const m of Cn)d[m]=u?.[m]??[]}const p=(await e.callWS({type:`${l}/create`,...d,name:r}))?.id??r;if(p!==r){try{await e.callWS({type:`${l}/delete`,[`${l}_id`]:p})}catch{n.log(`WARN: could not remove stray ${l} item ${p}`)}throw new Error(`HA assigned id "${p}" instead of "${r}" for ${t.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(c!==p)try{await e.callWS({type:`${l}/update`,[`${l}_id`]:p,...d,name:c})}catch{n.log(`NOTE: created ${t.id} but could not set its display name to "${c}"`)}if(l==="input_number"&&typeof a.seed=="number")try{await e.callService("input_number","set_value",{entity_id:t.id,value:a.seed})}catch{n.log(`NOTE: created ${t.id} but could not seed its default value ${a.seed}`)}if(l==="input_boolean")try{await e.callService("input_boolean","turn_off",{entity_id:t.id})}catch(u){try{await e.callWS({type:`${l}/delete`,[`${l}_id`]:p})}catch{s({kind:"collection",domain:l,itemId:p,registered:true}),n.log(`WARN: could not remove ${t.id}; make sure it is OFF before the next Apply`)}throw new Error(`${t.id} was created but could not be switched off (${U(u)})`)}return l==="schedule"?(s({kind:"collection",domain:l,itemId:p,registered:true}),await Zr(e,t.id,p,d),{kind:"collection",domain:l,itemId:p,registered:true}):{kind:"collection",domain:l,itemId:p}}if(t.kind==="template_sensor"||t.kind==="stats_sensor"){if(t.kind==="stats_sensor"){const p=String(a.name??r);if(a.model==="statistics_mean"){if(!n.weatherEntity)return n.log(`SKIP ${t.id} - no weather entity configured (CDD learning stays off)`),null;const y=await at(e,"statistics",null,{name:p,entity_id:`sensor.${n.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),A=i(y);return await ot(e,await st(e,"sensor",p,y),t.id,n),A}const u=ft(t.id,n);if(!u)return n.log(`SKIP ${t.id} - no zone match`),null;if(a.model==="statistics_change"){const y=typeof a.minutes=="number"&&a.minutes>0?Math.round(a.minutes):15,A=await at(e,"statistics",null,{name:p,entity_id:k("room_temp",n.prefix,u.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(y/60),minutes:y%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),N=i(A);return await ot(e,await st(e,"sensor",p,A),t.id,n),N}const m=await at(e,"history_stats",null,{name:p,entity_id:`binary_sensor.${n.prefix}_${u.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),x=i(m);return await ot(e,await st(e,"sensor",p,m),t.id,n),x}const c=qr(t.id,a,n,e);if(!c)return a.source==="weather"&&!n.weatherEntity?n.log(`SKIP ${t.id} - no weather entity configured`):n.log(`SKIP ${t.id} - not flow-creatable`),null;const d=await at(e,c.handler,c.menu,c.fields),h=i(d);return await ot(e,await st(e,c.domain,String(c.fields.name),d),t.id,n),h}return n.log(`SKIP ${t.id} - unsupported kind ${t.kind}`),null}async function ws(e,t,n){let s=true;for(const o of[...t].reverse())try{o.kind==="collection"?await e.callWS({type:`${o.domain}/delete`,[`${o.domain}_id`]:o.itemId}):o.kind==="automation"?await e.callApi("DELETE",`config/automation/config/${o.automationId}`):o.kind==="config_entry"&&o.entryId&&await e.callApi("DELETE",`config/config_entries/entry/${o.entryId}`),n.log(`Rolled back ${o.itemId??o.automationId??o.entryId}`)}catch{if(o.kind==="automation"&&await te(e,o.automationId).catch(()=>{})===null)continue;s=false,n.log(`ROLLBACK FAILED for ${o.itemId??o.automationId??o.entryId} - remove manually`)}return s}async function Gr(e,t,n,s){const o=Array.isArray(t.spec.options)?t.spec.options.map(String):null,i=Array.isArray(t.from?.options)?t.from.options.map(String):null,a=e.states[t.id]?.state;if(!o||typeof a!="string"||o.includes(a))return;const l=i?i.indexOf(a):-1,r=i?i.filter((c,d)=>c!==o[d]).length:1/0;if(i&&i.length===o.length&&l>=0&&r===1&&s)try{await e.callService("input_select","select_option",{entity_id:t.id,option:o[l]}),n.log(`Re-selected "${o[l]}" on ${t.id} (was "${a}") so the active season survives its rename`);return}catch{}n.log(`NOTE: ${t.id} was set to "${a}", which is no longer an option - Home Assistant falls back to "${o[0]}". Re-select the intended season.`)}function Vr(e){const t=n=>e.some(s=>n.test(s));return t(/^ERROR during (create|adopt|update):/)&&t(/^KEPT (the new automations|this run's creates)/)?"Apply failed, and only part of this run could be undone. The log above says what was kept. Run the dry-run preview again.":t(/^ERROR during (create|adopt|update):/)?"Apply failed, and this run was rolled back. The log above lists anything that could not be undone.":!t(/^REFUSED:/)&&t(/^ERROR during delete:/)?"Apply stopped while deleting old objects. Everything it created and updated is kept. Run the dry-run preview again to retry the deletes.":"Apply did not finish. The log above says what was changed, what was kept and why."}async function te(e,t){try{return await e.callApi("GET",`config/automation/config/${t}`)}catch(n){if(Qe(n))return null;throw n}}function $s(e,t){const n=e.zones.map(s=>t.includes(s.slug)?{...s,rooms:s.rooms?.length?s.rooms:[{label:"",entity:""}]}:e.steering?s:{...s,rooms:void 0});return{...e,steering:true,zones:n}}async function Jr(e,t,n,s){for(const[o,i]of[[`${s.prefix}_mzcs_engine`,false],[`${s.prefix}_mzcs_steering`,true],...n.map(a=>[a,false])]){let a;try{a=await te(e,o)}catch(r){return`${o} could not be read (${U(r)})`}if(!a)continue;const l=Q(a.description);if(!(l&&ae(a)===l))return`${o} was customized and may write a thermostat that room control writes; restore or delete it, then run Apply again`;if(i&&!t.delete.some(r=>r.id===`automation:${o}`))return`${o} still exists and this plan does not remove it`}return null}async function kt(e,t,n,s=false){const o={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},i=[];let a=null,l=[];const r=`${n.prefix}_mzcs_engine`;let c=false;const d=async()=>{if(!a&&!x)return true;try{const w=[];for(const I of n.zones)I.rooms?.length&&await te(e,`${n.prefix}_mzcs_room_${I.slug}`).catch(()=>true)&&w.push(I.slug);const O=await te(e,r).catch(()=>"unreadable");n.log(`snapshot before restore ${r}: ${JSON.stringify(O)}`);const g=O==="unreadable"?a??N:O,$=Q(g?.description);if(O!==null&&!(g&&$&&ae(g)===$)){const I=n.zones.filter(C=>!w.includes(C.slug)&&(y.has(C.slug)||a&&C.rooms?.length)).map(C=>C.slug);return n.log(`KEPT ${r}: ${g?"it was edited by hand":"it could not be read, so it may have been edited by hand"}, and was not replaced. `+(I.length?`${I.join(", ")} may have NO scheduled writes until it covers them. `:"")+(g?"Check that it covers every zone, or delete it and run Apply again.":"Check it, then run Apply again.")),false}const b=w.length>0||x||!a,z=b?mt(r,$s({...n,steering:false},w)):a;return await e.callApi("POST",`config/automation/config/${r}`,z),b&&!w.length?(await A(),n.log(`REGENERATED ${r}: it schedules every zone, since no room automation is live`),false):w.length?(n.log(`LEFTOVER ROOM AUTOMATIONS for ${w.join(", ")}: they still exist, so ${r} does NOT schedule those zones. It schedules the others. Run Apply again, or delete those automations.`),false):(c&&o.updated--,n.log(`RESTORED ${r} to its previous config; it schedules these zones again. Run Apply again to retry room control.`),true)}catch(w){return n.log(`RESTORE FAILED for ${r} (${U(w)}): check it, or zones with room sensors may have NO scheduled writes. Previous config: ${JSON.stringify(a)}`),false}};let h="create";const p=[];let u=0;const m=[];let x=false;const y=new Set,A=async()=>{for(const w of y){const O=k("applied_block_marker",n.prefix,w);if(!(!e.states[O]||!n.zones.some(g=>g.slug===w)))try{await e.callService("input_text","set_value",{entity_id:O,value:""})}catch{n.log(`NOTE: could not clear ${O}: ${w} may keep its room-control temperature until the next block`)}}};let N=null,E=false;const M=w=>w.id.startsWith(`automation:${n.prefix}_mzcs_room_`),j=w=>`${n.prefix}_mzcs_room_${w}`;l=t.create.filter(M).map(w=>w.id.slice(11));const oe=l.length>0||[...t.adopt,...t.update,...t.noop].some(M),ce=[...t.create,...t.update].some(w=>w.id===`automation:${r}`),Me=oe||ce||(s?t.delete.some(w=>!M(w)):t.delete.length>0),Le=new Map;for(const w of Me?n.zones:[])try{const O=await te(e,j(w.slug));O&&Le.set(w.slug,O)}catch(O){return n.log(`REFUSED: ${j(w.slug)} could not be read (${U(O)}), so it is unknown who writes that thermostat. Nothing was changed; run Apply again.`),{...o,ok:false}}await Kr(e,n);const v=async w=>(n.log(`REFUSED: ${w}. Two writers on one thermostat are never allowed; no room-control automation was created.`),await d(),{...o,ok:false});if(oe){const w=await Jr(e,t,l,n);if(w)return v(w)}const L=ce?t.delete.filter(M).map(w=>w.id.slice(`automation:${j("")}`.length)).filter(w=>n.zones.some(O=>O.slug===w)):[];if(L.length){let w=null;try{const O=await te(e,r);N=O;const g=Q(O?.description);(O?!(g&&ae(O)===g):it(e,r))&&(w=`${r} was ${O?"edited by hand":"defined in YAML"}, so the card cannot rewrite it. Restore or delete it, then run Apply again`)}catch(O){w=`${r} could not be read (${U(O)}). Run Apply again`}if(w)return n.log(`REFUSED: ${L.join(", ")} would have no schedule without room control: ${w}. Nothing was changed.`),{...o,ok:false}}const P=[];for(const w of s?[]:t.delete.filter(M)){const O=w.id.slice(11),g=O.slice(j("").length);if(n.zones.some(b=>b.slug===g))continue;const $=k("zone_enabled",n.prefix,g);try{const b=await te(e,O),z=Q(b?.description);if(!(b&&z&&ae(b)===z))continue;if(await ys(e,$)){if(await e.callService("input_boolean","turn_off",{entity_id:$}),await ys(e,$))throw new Error("it is still on");n.log(`Switched off ${$}: this zone is being removed`)}P.push(g)}catch(b){return n.log(`REFUSED: ${$} could not be switched off (${U(b)}), so ${g} cannot be removed safely. Nothing was deleted; run Apply again.`),{...o,ok:false}}}if(Me){const w=new Set([...t.delete.filter(M).map(b=>b.id.slice(`automation:${j("")}`.length)).filter(b=>!P.includes(b)),...[...Le.keys()].filter(b=>!(n.steering&&n.zones.find(z=>z.slug===b)?.rooms?.length))]),O=[];let g="",$=false;for(const b of w){let z=Le.get(b);const I=t.delete.filter(C=>C.id===`automation:${j(b)}`);if(I.length){N??=await te(e,r).catch(()=>null);const C=await kt(e,{create:[],adopt:[],update:[],delete:I,noop:[]},n,true);C.deleted&&(x=true,y.add(b)),o.deleted+=C.deleted,o.skipped+=C.skipped,o.ok&&=C.ok,t={...t,delete:t.delete.filter(H=>!I.includes(H))},z=await te(e,j(b)).catch(()=>{})}z!==null&&(O.push(b),z?g+=JSON.stringify(z):$=true)}if(O.length){E=true;const b=t.delete.filter(z=>!z.id.startsWith("automation:")&&($||new RegExp(`${z.id}(?![a-z0-9_])`).test(g)));for(const z of b)n.log(`KEEP ${z.id} - its room automation still exists`);m.push(...b.map(z=>z.id)),o.skipped+=b.length,t={...t,delete:t.delete.filter(z=>!b.includes(z))},n.log(oe||ce?`LEFTOVER ROOM AUTOMATIONS for ${O.join(", ")}: the engine does NOT schedule those zones. Delete them, then run Apply again.`:`LEFTOVER ROOM AUTOMATIONS for ${O.join(", ")}: this Apply does not rewrite the engine, so the engine AND the room automation may both be writing those zones. Delete them, then run Apply again.`),n=$s(n,O),o.ok=false}}if(oe){const w=`automation:${r}`,O=`automation:${n.prefix}_mzcs_steering`;try{const $=mt(r,n),b=await te(e,r);if(!b||Q(b.description)!==Q($.description)){const z=b?null:it(e,r);if(z)return v(`${z} runs with id ${r} but has no stored config (a YAML automation), so the card cannot replace it`);b?(a=b,n.log(`snapshot ${r}: ${JSON.stringify(b)}`)):(n.log(`snapshot ${r}: no engine before`),i.push({kind:"automation",automationId:r})),await e.callApi("POST",`config/automation/config/${r}`,$),b?(c=true,o.updated++,n.log(`Regenerated ${w} (room-control zones move to their own automations)`)):(await pn(e,r,String($.alias),n),o.created++,n.log(`Created ${w}`))}}catch($){return v(`${r} could not be updated (${U($)})`)}const g={create:[],adopt:[],update:[],delete:t.delete.filter($=>$.id===O),noop:[]};if(g.delete.length){const $=await kt(e,g,n);if(o.deleted+=$.deleted,o.skipped+=$.skipped,!$.ok||$.deleted!==g.delete.length)return v("the old steering automation could not be removed")}t={...t,create:t.create.filter($=>$.id!==w),update:t.update.filter($=>$.id!==w),delete:t.delete.filter($=>$.id!==O)}}try{for(const g of t.create){const $=await Yr(e,g,n,b=>i.push(b),(b,z)=>p.push({uid:b,body:z,fromCreate:true}));if($){if(!$.preexisted&&!$.registered&&i.push($),o.created++,$.preexisted){const b=p.find(z=>z.fromCreate&&z.uid===$.automationId);b&&(b.counted=true)}n.log(`Created ${g.id}`),g.id.startsWith("automation:")||await vt(e,g.id)}else{if(l.includes(g.id.slice(11)))throw new Error(`${g.id} was not created`);(g.id===`automation:${r}`||M(g))&&(E=true),o.skipped++}}h="adopt";for(const g of t.adopt){const $=g.id.startsWith("automation:")?it(e,g.id.slice(11)):g.id;$&&await vt(e,$),o.adopted++,n.log(`Adopted ${g.id}`)}h="update";for(const g of t.update)if(g.kind==="helper"){const{domain:$}=Be(g.id),{unit:b,...z}=g.spec,I={...z,...b?{unit_of_measurement:b}:{}};try{const C=(await nt(e,g.id))?.id;if(!C)throw new Error("not in the registry");if(await e.callWS({type:`${$}/update`,[`${$}_id`]:C,...I}),o.updated++,n.log(`Updated ${g.id}`),$==="input_select"){const H=![...t.create,...t.delete].some(me=>me.id.startsWith("schedule."));await Gr(e,g,n,H)}}catch{o.skipped++,n.log(`SKIP update ${g.id} - not updatable`)}}else if(g.kind==="automation"&&e.callApi){const $=g.id.slice(11),b=mt($,n);if(!b)o.skipped++,($===r||M(g))&&(E=true),n.log(`KEEP ${g.id} - no generator for this automation`);else{let z;try{z=await e.callApi("GET",`config/automation/config/${$}`)}catch(C){if(!Qe(C))throw new Error(`${g.id} could not be read (${U(C)})`);z=null}const I=Q(z?.description);if(!z)o.skipped++,($===r||M(g))&&(E=true),n.log(`KEEP ${g.id} - it has no stored config (YAML, or removed); the next dry-run plans it again`);else if(I&&ae(z)===I){p.push({uid:$,body:z}),n.log(`snapshot ${$}: ${JSON.stringify(z)}`);try{await e.callApi("POST",`config/automation/config/${$}`,b)}catch(C){throw new Error(`${g.id} could not be written (${U(C)})`)}o.updated++,p[p.length-1].counted=true,n.log(`Regenerated ${g.id} (config changed; automation was untouched)`)}else o.skipped++,($===r||M(g))&&(E=true),n.log(`KEEP ${g.id} - customized since generation; review it manually`)}}else if((g.kind==="template_sensor"||g.kind==="stats_sensor")&&e.callWS)try{await e.callWS({type:"config/entity_registry/update",entity_id:g.id,name:String(g.spec.name??"")}),o.updated++,n.log(`Renamed ${g.id} to "${String(g.spec.name)}"`)}catch{o.skipped++,n.log(`SKIP update ${g.id} - could not set its display name`)}else if(g.kind==="schedule"&&e.callWS){const{objectId:$}=Be(g.id);try{const b=(await nt(e,g.id))?.id;if(!b)throw new Error("not in the registry");const I=(await e.callWS({type:"schedule/list"})).find(H=>H.id===b);if(!I)throw new Error(`no storage item "${b}"`);const C={};for(const H of Cn)C[H]=I[H]??[];await e.callWS({type:"schedule/update",schedule_id:b,name:String(g.spec.name??$),...C}),o.updated++,n.log(`Renamed ${g.id} to "${String(g.spec.name)}" (blocks preserved)`)}catch(b){o.skipped++,n.log(`SKIP update ${g.id} - could not rename without touching its blocks (${U(b)})`)}}else o.skipped++,n.log(`KEEP ${g.id} - ${g.kind} updates never overwrite existing content`);await A(),h="delete";const w=g=>g.id.startsWith("automation:"),O=g=>M(g)&&P.includes(g.id.slice(`automation:${j("")}`.length));t={...t,delete:[...t.delete.filter(g=>w(g)&&!O(g)),...t.delete.filter(g=>!w(g)),...t.delete.filter(O)]};for(const g of t.delete){if(u++,E&&!w(g)){m.push(g.id),o.skipped++,o.ok=false,n.log(`KEEP ${g.id} - a customized schedule automation was kept and may still read it`);continue}if(g.id.startsWith("automation:")){const $=g.id.slice(11);if(O(g)){const C=$.slice(j("").length),H=[...n.zones.map(Ie=>Ie.slug),...P],me=m.filter(Ie=>Re(Ie,n.prefix,H,[...Z])?.zone===C);if(me.length){o.skipped++,n.log(`KEEP ${g.id} - it still marks ${C} as this card's, so the next preview finds what was kept: ${me.join(", ")}`);continue}}let b=null;try{b=await e.callApi("GET",`config/automation/config/${$}`)}catch{b=null}if(!b){o.skipped++,n.log(`SKIP delete ${g.id} - config not readable`);continue}const z=Q(b.description);if(!(z&&ae(b)===z)){o.skipped++,($===r||M(g))&&(E=true),n.log(`KEEP ${g.id} - customized or unsigned; delete it manually if intended`);continue}const I=it(e,$);if(I&&Kt((await nt(e,I))?.labels)){o.skipped++,($===r||M(g))&&(E=true),n.log(`KEEP ${g.id} - its mzcs label was removed since the preview`);continue}n.log(`snapshot ${$}: ${JSON.stringify(b)}`),await e.callApi("DELETE",`config/automation/config/${$}`)}else if(g.kind==="template_sensor"||g.kind==="stats_sensor"){let $,b=false,z;try{const C=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[g.id]});$=C?.[g.id]?.config_entry_id,z=C?.[g.id]?.labels,b=true}catch{$=void 0}if(Kt(z)){o.skipped++,n.log(`KEEP ${g.id} - its mzcs label was removed since the preview`);continue}if(!$){if(b&&!await _s(e,g.id)){o.deleted++,n.log(`Already removed ${g.id} - Home Assistant deleted it together with its source helper`);continue}o.skipped++,m.push(g.id),n.log(`SKIP delete ${g.id} - no owning config entry found; remove it manually`);continue}const I=await Ur(e,$);if(!I||!Wr.has(I)){o.skipped++,m.push(g.id),n.log(`KEEP ${g.id} - its config entry ${$} belongs to "${I??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}n.log(`snapshot ${g.id}: config entry ${$} (${I})`);try{await e.callApi("DELETE",`config/config_entries/entry/${$}`)}catch(C){if(!Br(C))throw C;o.deleted++,n.log(`Already removed ${g.id} - config entry ${$} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:$}=Be(g.id),b=await nt(e,g.id);if(!b){if(!await _s(e,g.id)){o.deleted++,n.log(`Already removed ${g.id}`);continue}o.skipped++,m.push(g.id),n.log(`KEEP ${g.id} - it has no entry in the entity registry, so it is unknown which item it is; remove it manually if intended`);continue}const{id:z,labels:I}=b;if(Kt(I)){o.skipped++,n.log(`KEEP ${g.id} - its mzcs label was removed since the preview`);continue}const C=Re(g.id,n.prefix,n.zones.map(H=>H.slug),[...Z,...n.seasons.map(H=>H.key)]);if(C?.cls==="room_override_timer"&&C.zone){try{await e.callService("timer","cancel",{entity_id:g.id})}catch{}try{await e.callService("input_text","set_value",{entity_id:k("applied_block_marker",n.prefix,C.zone),value:""}),n.log(`Released steering override for ${C.zone} before deleting its timer`)}catch{n.log(`NOTE: could not clear ${C.zone}'s applied-block marker before deleting its timer`)}}if($==="schedule")try{const me=(await e.callWS({type:"schedule/list"})).find(Ie=>Ie.id===z);me&&n.log(`snapshot ${z}: ${JSON.stringify(me)}`)}catch{n.log(`NOTE: could not snapshot ${g.id} before delete`)}else{const H=e.states[g.id];n.log(`snapshot ${g.id}: state=${JSON.stringify(H?.state??null)} attributes=${JSON.stringify(H?.attributes??{})}`)}await e.callWS({type:`${$}/delete`,[`${$}_id`]:z})}o.deleted++,n.log(`Deleted ${g.id}`)}}catch(w){if(o.ok=false,h==="delete"){const b=t.delete.slice(u-1).map(z=>z.id);return n.log(`ERROR during delete: ${w instanceof Error?w.message:String(w)} - stopped deleting. Everything created and updated in this run is KEPT. Not deleted: ${b.join(", ")}. Run the dry-run again to retry them.`),o}n.log(`ERROR during ${h}: ${w instanceof Error?w.message:String(w)} - rolling back this run: updated automations go back to their previous config and this run's creates are removed. Helper and sensor renames are NOT reverted.`);let O=!x;x&&n.log("KEPT the new automations: room automations were removed earlier in this run");for(const{uid:b,body:z,counted:I,fromCreate:C}of[...p].reverse()){if(x)break;try{await e.callApi("POST",`config/automation/config/${b}`,z),I&&(C?o.created--:o.updated--),n.log(`RESTORED ${b} to its previous config`)}catch(H){O=false,n.log(`RESTORE FAILED for ${b} (${U(H)}). Previous config: ${JSON.stringify(z)}`)}}const g=i.filter(b=>b.kind==="automation"),$=i.filter(b=>b.kind!=="automation");O&&!await ws(e,g,n)&&(O=false),await d()||(O=false),O?await ws(e,$,n):n.log("KEPT this run's creates: an automation that reads them is still the new one. Nothing was deleted. Run the dry-run again.")}return o}const Xr=1e3,fn=3e4,qt=(e,t)=>e!==null&&t!==null&&Math.abs(e-t)<.05,Qr=(e,t)=>t.setpoint!==null?qt(e.setpoint,t.setpoint):qt(e.targetLow,t.targetLow)&&qt(e.targetHigh,t.targetHigh);function Io(e,t,n,s){return!!t&&t.entity===n&&t.mode===e.mode&&s-t.at<=fn&&!Qr(e,t)}function el(e,t,n,s){return Io(e,t,n,s)?t.setpoint!==null?{...e,setpoint:t.setpoint}:{...e,targetLow:t.targetLow,targetHigh:t.targetHigh}:e}const vs=5;function tl(e,t,n,s,o,i=true){if(!i)return{status:"noweather",label:"no weather entity"};if(o.samples<vs||!Number.isFinite(t)||t<=0){const d=Math.max(0,vs-o.samples);return{status:"learning",label:d>0?`learning \xB7 ${d} more ${d===1?"day":"days"}`:"learning"}}if(!Number.isFinite(e)||s<6)return{status:"pending",label:""};const a=Math.min(s,24)/24,l=t*a,r=l*(1+n/100),c=Math.max(.5,3*(Number.isFinite(o.scale)?o.scale:0)*a);return e>r&&e-l>c?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const Po=1,Zt={v:Po,w:0,st:0,sy:0,stt:0,sty:0,n:0,sc:0,ch:0,cl:0,d:"",y:0,e:0,z:0,a:"",s:""};function Y(e,t=0){const n=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(n)?n:t}function nl(e){if(typeof e!="string"||!e.startsWith("{"))return{...Zt};let t;try{t=JSON.parse(e)}catch{return{...Zt}}if(!t||typeof t!="object")return{...Zt};const n=t.a;return{v:Y(t.v,Po),w:Y(t.w),st:Y(t.st),sy:Y(t.sy),stt:Y(t.stt),sty:Y(t.sty),n:Math.max(0,Math.round(Y(t.n))),sc:Y(t.sc),ch:Y(t.ch),cl:Y(t.cl),d:typeof t.d=="string"?t.d:"",y:Y(t.y),e:Y(t.e),z:Y(t.z),a:n==="spike"||n==="drift_up"||n==="drift_down"?n:"",s:typeof t.s=="string"?t.s:""}}const ks=/^([01]\d|2[0-3]):[0-5]\d$/,fe=1440;function Yt(e){const[t,n]=e.split(":").map(Number);return t*60+n}function xs(e){if(e>=fe)return"24:00:00";const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}:00`}function Ss(e){const t=String(e??""),n=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(t);if(!n)return;const s=Number(n[1]),o=Number(n[2]);if(s===24&&o===0)return fe;if(!(s>23||o>59))return s*60+o}function pe(e){const t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Es(e,t){return`${pe(e)}-${t>=fe?"24:00":pe(t)}`}function sl(e){for(const o of e){if(!ks.test(o.from))throw new Error(`Bad start time "${o.from}".`);const i=(o.to??"").trim();if(i&&!ks.test(i))throw new Error(`Bad end time "${i}".`);if(i&&i===o.from)throw new Error(`A daypart starting at ${o.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const t=[...e].sort((o,i)=>o.from.localeCompare(i.from)),n=new Set;for(const o of t){if(n.has(o.from))throw new Error("Two dayparts start at the same time - give each its own start.");n.add(o.from)}const s=[];for(let o=0;o<t.length;o++){const i=t[o],a=Yt(i.from),l=(i.to??"").trim();if(!l){const c=t[o+1],d=c?Yt(c.from):fe;s.push({start:a,end:d,sensor:i.sensor,row:Es(a,d)});continue}const r=l==="00:00"?fe:Yt(l);if(r>a)s.push({start:a,end:r,sensor:i.sensor,row:Es(a,r)});else{const c=`${pe(a)}-${pe(r)}`;s.push({start:a,end:fe,sensor:i.sensor,row:c}),s.push({start:0,end:r,sensor:i.sensor,row:c})}}s.sort((o,i)=>o.start-i.start||o.end-i.end);for(let o=1;o<s.length;o++){const i=s[o-1],a=s[o];if(a.start<i.end)throw new Error(`Dayparts overlap: ${i.row} and ${a.row}. Shorten one of them so no minute belongs to two dayparts.`)}return s.map(o=>({from:xs(o.start),to:xs(o.end),data:{sensor:o.sensor}}))}function ol(e){const t=[];for(const a of e??[]){const l=Ss(a?.from),r=Ss(a?.to);l===void 0||r===void 0||r<=l||t.push({start:l,end:r,sensor:String(a?.data?.sensor??"thermostat")})}t.sort((a,l)=>a.start-l.start);const n=t.find(a=>a.start===0),s=t.find(a=>a.end===fe),o=[];let i;n&&s&&n!==s&&n.sensor===s.sensor&&n.end<s.start&&(o.push({from:pe(s.start),to:pe(n.end),sensor:n.sensor}),i=n);for(const a of t)i&&(a===n||a===s)||o.push({from:pe(a.start),...a.end>=fe?{}:{to:pe(a.end)},sensor:a.sensor});return o.sort((a,l)=>a.from.localeCompare(l.from))}const il=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function al(e){const t={};for(const n of il)t[n]=e;return t}const Nn={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},mn={cobalt:{label:"Cobalt",tokens:Nn},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},Gt="cobalt",gn=/^#[0-9a-f]{6}$/i,xt=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function As(e){return`custom:${xt.map(t=>e[t]).join(",")}`}function rl(e){return xt.every(n=>gn.test(e[n]))?{...e}:{...Nn}}function Ts(e){const t={presetKey:Gt,tokens:mn[Gt].tokens};if(!e)return t;const n=e==="nest-blue"?Gt:e,s=mn[n];if(s)return{presetKey:n,tokens:s.tokens};if(e.startsWith("custom:")){const o=e.slice(7).split(",");if(o.length===5&&o.every(i=>gn.test(i.trim()))){const[i,a,l,r,c]=o.map(d=>d.trim().toLowerCase());return{presetKey:"custom",tokens:{...Nn,accent:i,accentBright:a,good:l,warn:r,bad:c}}}if(o.length===xt.length&&o.every(i=>gn.test(i.trim())))return{presetKey:"custom",tokens:Object.fromEntries(xt.map((a,l)=>[a,o[l].trim().toLowerCase()]))}}return t}const Fo=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function zs(e){const t={};for(const n of Fo)Array.isArray(e[n])&&(t[n]=e[n]);return t}async function ll(e,t,n,s,o){const i=V(t,n,s),a=X(t,n,s);if(!uo(o))return{status:"custom",id:i};if(!e.callWS)return{status:"error",id:i,error:"Home Assistant connection unavailable."};try{const l=await e.callWS({type:"schedule/list"}),r=l.find(p=>p.id===a.split(".")[1]),c=l.find(p=>p.id===i.split(".")[1]);if(!c)return{status:"absent",id:i};if(!r)throw new Error(`the schedule (${a}) could not be read`);const d=Mi(zs(r),o);if(!d)return{status:"custom",id:i};if(Li(d,zs(c)))return{status:"unchanged",id:i};const h={type:"schedule/update",schedule_id:String(c.id),name:String(c.name??i.split(".")[1])};for(const p of Fo)h[p]=d[p]??[];return await e.callWS(h),{status:"written",id:i}}catch(l){return{status:"error",id:i,error:l instanceof Error?l.message:String(l)}}}async function Vt(e,t,n){const s=[];for(const{zone:o,mode:i}of n){const a=e.states[k("holiday_source",t,o)]?.state??$e;s.push(await ll(e,t,o,i,a))}return s}function Jt(e){const t=e.filter(a=>a.status==="written").length,n=e.filter(a=>a.status==="unchanged").length,s=e.filter(a=>a.status==="custom").length,o=e.filter(a=>a.status==="error");if(!t&&!n&&!s&&!o.length)return null;const i=[];return t&&i.push(`${t} holiday schedule${t===1?"":"s"} updated`),n&&i.push(`${n} unchanged`),s&&i.push(`${s} ${ue.toLowerCase()} (left as edited)`),o.length&&i.push(`${o.length} could not be synced: ${o.map(a=>a.error).join("; ")}`),i.join(", ")}const jo=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Rs(e){const[t,n]=e.split(":").map(Number);return(t??0)*60+(n??0)}function cl(e,t){let n=0;for(const s of jo)for(const o of e[s]??[])o?.data?.mode===t&&(n+=Math.max(0,Rs(o.to)-Rs(o.from)));return n}const Os=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0;function Ds(e,t){const n={};let s=0;for(const o of jo){const i=e[o];if(i){n[o]=[];for(const a of i){const l=Os(a?.data?.heat_temp),r=Os(a?.data?.cool_temp);if(!(!(a?.data?.mode==="off")&&(t==="heat"?l!==void 0:(t==="cool"||l!==void 0)&&r!==void 0))){s++;continue}n[o].push({from:a.from,to:a.to,data:{block:String(a.data.block??""),mode:t,...t!=="cool"?{heat_temp:l}:{},...t!=="heat"?{cool_temp:r}:{}}})}}}return{week:n,dropped:s}}function dl(e,t){const n=(o,i)=>{let a=null,l=0;for(const r of e){if(!!r.gone!==i)continue;const c=cl(r.week,o);c>l&&(l=c,a=r.key)}return a},s=o=>n(o,false)??n(o,true);return s(t)??(t==="heat_cool"?null:s("heat_cool"))}function ul(e,t,n,s,o=new Map){const i={},a=[];for(const l of n){const r=[...s.map(c=>({key:String(c.key),name:c.name,gone:false})),...[...o.get(l.slug)??[]].map(c=>({key:c,name:void 0,gone:true}))].map(c=>({key:c.key,gone:c.gone,name:c.name??c.key,week:e.get(X(t,l.slug,String(c.key)))})).filter(c=>!!c.week);if(r.length)for(const c of q(l)){if(r.some(A=>A.key===c)){a.push(`${l.name} ${ie[c]}: kept the old season schedule keyed "${c}" as it is`);continue}const d=dl(r,c),h=`${l.name} ${ie[c]}: starts from the default (one Day block all week)`;if(!d){a.push(`${h}: no old season ran this mode`);continue}const p=r.find(A=>A.key===d),u=Ds(p.week,c),m=A=>Object.values(A).some(N=>N?.length),x=e.get(V(t,l.slug,d)),y=x?Ds(x,c).week:void 0;if(y&&m(y)&&((i[l.slug]??={})[`${c}_holiday`]=y),!m(u.week)){a.push(`${h}: every row of ${p.name} was dropped (no ${ie[c].toLowerCase()} temperature, or off)`);continue}(i[l.slug]??={})[c]=u.week,a.push(`${l.name} ${ie[c]}: seeded from ${p.name}`),u.dropped&&a.push(`${l.name} ${ie[c]}: ${u.dropped} row(s) dropped (no ${ie[c].toLowerCase()} temperature, or off)`)}}return{seedWeeks:i,notes:a}}function hl(e,t,n,s=Rt(),o){const i=new Set(o.map(a=>a.id));return n.filter(a=>s.some(l=>i.has(X(t,a.slug,String(l.key))))&&e[k("zone_enabled",t,a.slug)]?.state==="on"&&e[a.entity]?.state==="off"&&/\|off\|[^|]*\|[^|]*(\|op[^|]*)?$/.test(e[k("applied_block_marker",t,a.slug)]?.state??"")).map(a=>a.name)}function rt(e,t){const n=new Map;for(const l of t)l.week&&n.set(l.id,l.week);const s=new Set(e.seasons.map(l=>String(l.key))),o=new Map;for(const{season:l}of t)l&&!s.has(l.key)&&o.set(l.zone,(o.get(l.zone)??new Set).add(l.key));const{seedWeeks:i,notes:a}=ul(n,e.prefix,e.zones,e.seasons,o);return{...e,seedWeeks:i,seedNotes:a}}const pl="mzcs-apply-snapshot",Cs=["schedule","input_select","input_number","input_text","input_boolean","timer"];async function fl(e,t,n){const s=t.filter(r=>r.managed),o=s.filter(r=>!r.id.startsWith("automation:")).map(r=>r.id),i=o.length?await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o}):{},a=new Map;for(const r of Cs){if(!o.some(d=>d.startsWith(`${r}.`)))continue;const c=await e.callWS({type:`${r}/list`});if(!Array.isArray(c))throw new Error(`${r}/list did not return a list`);a.set(r,c)}const l=[];for(const r of s){if(r.id.startsWith("automation:")){const p=r.id.slice(11);let u;try{u=await e.callApi("GET",`config/automation/config/${p}`)}catch(m){if(!Qe(m))throw m;l.push({id:r.id,kind:r.kind,not_stored:true});continue}if(!u||typeof u!="object")throw new Error(`${r.id} could not be read`);l.push({id:r.id,kind:r.kind,config:u});continue}const c=r.id.slice(0,r.id.indexOf(".")),d=e.states[r.id],h={state:d?.state??null,attributes:{...d?.attributes??{}}};if(Cs.includes(c)){const p=i?.[r.id]?.unique_id??r.id.slice(c.length+1),u=a.get(c)?.find(m=>m.id===p);if(!u)throw new Error(`${r.id} has no ${c} storage item "${p}"`);l.push({id:r.id,kind:r.kind,config:u,...h})}else{const p=i?.[r.id]?.config_entry_id;l.push({id:r.id,kind:r.kind,...h,...p?{config_entry_id:p}:{}})}}return{format:pl,version:1,created:(n.now??new Date).toISOString(),card_version:n.cardVersion,prefix:n.prefix,card_config:n.cardConfig,objects:l}}function ml(e,t=new Date(e.created)){const n=o=>String(o).padStart(2,"0"),s=`${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}-${n(t.getHours())}${n(t.getMinutes())}${n(t.getSeconds())}`;return`mzcs-snapshot-${e.prefix}-${s}.json`}const Ho="Thermostat";function Ns(e){try{const t=JSON.parse(e??"");return t&&typeof t=="object"?t:{}}catch{return{}}}function gl(e,t,n,s=Date.now()/1e3,o){const i=yt(n.room_sensors);if(!n.name)return null;const a=D(n.name),l=e.states[k("room_state",t,a)];if(!l)return null;const r=k("target_room_select",t,a),c=k("room_hold",t,a),d=Ns(l.state),h=Ns(o??e.states[c]?.state),p=(h.until??0)>s?h:{},u=String(d.k??"").split("|"),m=e.states[k("zone_enabled",t,a)]?.state==="on",x=m&&u.length>=3,y=e.states[n.entity],A=x?u[0]:String(y?.state??""),N=A==="heat_cool",E=y?.attributes??{},M=x?u.slice(1,-1).map(Number):(N?[E.target_temp_low,E.target_temp_high]:[E.temperature]).map(Number),j=m&&["heat","cool","heat_cool"].includes(A)&&!["off","eco","guard","noblock"].includes(d.x??"");return{selectId:r,holdId:c,selected:e.states[r]?.state??Ho,labels:new Map(i.map(oe=>[oe.entity,oe.label])),st:d,hold:p,enabled:m,controlled:x,holds:j,mode:A,heat:A==="cool"?null:(x?p.h:null)??M[0],cool:A==="heat"?null:(x?p.c:null)??M[M.length-1]}}function _l(e,t){if(!t?.controlled)return e;const n=t.mode==="heat_cool";return{...e,setpoint:n?null:t.mode==="heat"?t.heat:t.cool,targetLow:n?t.heat:null,targetHigh:n?t.cool:null}}function yl(e){if(!e?.controlled||e.st.x==="silent"||e.st.x==="range")return"";for(const[t,n]of e.labels)if(n===e.selected)return t;return""}function bl(e,t,n,s,o){const i={h:e.hold.h??null,c:e.hold.c??null,[t]:n,until:s};if(e.mode==="heat_cool"){const a=t==="h"?n:e.heat;if((t==="c"?n:e.cool)-a<ke(o).gap)return null}return JSON.stringify(i)}function wl(e){const t=[],n=e.selected,s=e.st.x;if(s==="gap"&&t.push("Heat and cool targets are too close together to apply."),s==="nodata"&&t.push("Nothing to write: the schedule block has no temperature for the thermostat's mode, or the thermostat's setpoint is unreadable."),s==="limit"&&t.push("The target is outside what the thermostat can reach."),e.enabled&&!e.holds){const l={off:"The schedule block or the thermostat is off",eco:"Eco is on",guard:"The guard entity is on",noblock:"No schedule block is in force"}[s??""]??"The thermostat is not in a mode that takes a target";l&&t.push(`${l}, so + and - are unavailable.`)}if(!e.controlled)return t;s==="silent"?t.push(`${n} has not reported. Using the thermostat until it does.`):s==="range"?t.push(`${n} reads out of range. Using the thermostat.`):s==="capped"?t.push("The adjustment for this room is at its limit."):s==="error"&&t.push("The thermostat did not confirm the last change.");const o=[e.heat,e.cool].filter(a=>a!==null),i=e.st.c??[];return i.length&&i.join()!==o.join()&&t.push(`Thermostat set to ${i.join(" \xB7 ")}\xB0.`),t}const Ms=e=>e?"On":"Off";function $l(e){let t;try{t=zt(e)}catch{t=e}const n=(t.zones??[]).map(h=>{const p=J(h.room_sensors),u=p.length===0?"no room sensors":p.map(N=>`${N.name??N.entity}${N.last_seen?" (last-seen \u2713)":""}`).join(", "),m=typeof h.power_entity=="string"?h.power_entity.trim():"",x=typeof h.guard_entity=="string"?h.guard_entity.trim():"",y=m?Rn(h.running):null,A=y?` \xB7 running: ${[y.power_w!=null?`${y.power_w} W`:null,y.delta_deg!=null?`${y.delta_deg}\xB0`:null,y.trend_rate!=null?`${y.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:h.name,value:h.entity,detail:`${u}${m?` \xB7 power: ${m}`:""}${A}${x?` \xB7 guard: ${x}`:""}${Array.isArray(h.modes)?` \xB7 modes: ${h.modes.length?h.modes.join(", "):"none"}`:""}`}}),s=(t.seasons??[]).map(h=>({label:h.name||"(unnamed)",value:"upgrade only",detail:`key: ${String(h.key)}. Its old schedules seed the mode schedules once, then are deleted.`})),o=t.features??{},i=Xe(o),a=ne(o),l=[{label:"Fan timer presets",value:o.fan_timer===void 0?"15 / 30 / 60 min (default)":o.fan_timer.length>0?`${o.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:Ms(o.anomaly_alerts??true)},{label:"Fan guard helper",value:o.fan_guard??"none"},{label:"Standby preset stand-down",value:i===null?"Off - HA owns standby":`'${i}'${o.eco_preset===void 0?" (default)":""}`},{label:"Off-peak holidays",value:a?a.entity:"Off",...a?{detail:"which rows each zone follows is in the gear settings"}:{}},{label:"Room control",value:Ms(o.steering===true)},{label:"Room-trend window (power zones)",value:Ge(o.run_trend_minutes)!==null?`${Ge(o.run_trend_minutes)} min`:`${bt} min (default)`}],r=Tt(t.display),c=[{label:"Stale after",value:`${r.staleMs/36e5} h${r.staleMs===Sn*36e5&&t.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:t.prefix??"climate"},{label:"Temperature units",value:t.units==="C"||t.units==="F"?`\xB0${t.units}`:"\xB0F (default)"},{label:"Weather entity",value:t.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:n},{key:"seasons",label:"Old seasons (upgrade only)",rows:s},{key:"features",label:"Features",rows:l},{key:"display",label:"Display & Advanced",rows:c}].filter(h=>h.rows.length>0||h.key!=="seasons")}const vl=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Ls={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",room_state:"helper",room_hold:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",runtime_expected:"template_sensor",runtime_model:"helper",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function lt(e,t){if(!e.callWS)return[];try{const n=await e.callWS({type:`${t}/list`});return Array.isArray(n)?n:[]}catch(n){throw new Error(`Could not read the ${t} list from Home Assistant: ${n instanceof Error?n.message:String(n)}`)}}const kl=new Set(["template","history_stats","statistics"]);async function xl(e,t){const n=new Map;if(!e.callWS||t.size===0)return n;try{const s=await e.callWS({type:"config_entries/get"});if(!Array.isArray(s))return n;for(const o of s)typeof o?.entry_id=="string"&&t.has(o.entry_id)&&typeof o.domain=="string"&&o.domain&&n.set(o.entry_id,o.domain)}catch{}return n}async function Xt(e,t){const n=new Map;if(!e.callWS||t.length===0)return n;try{const s=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[o,i]of Object.entries(s??{}))i&&n.set(o,{labels:i.labels??[],...typeof i.unique_id=="string"&&i.unique_id?{uniqueId:i.unique_id}:{},...typeof i.config_entry_id=="string"&&i.config_entry_id?{configEntryId:i.config_entry_id}:{}})}catch{}return n}async function Sl(e,t){try{return await e.callApi("GET",`config/automation/config/${t}`)}catch(n){if(n?.status_code===404)return null;throw new Error(`Could not read the automation ${t} from Home Assistant, so a removed zone cannot be cleaned up safely. Run the dry-run preview again.`)}}async function El(e,t){const n={read:false,zones:[],schedules:new Map};if(!e.callApi)return n;try{const s=await e.callApi("GET",`config/automation/config/${t}_mzcs_engine`),o=new Set,i=new Set,a=new Map,l=new Set,r=d=>{if(Array.isArray(d)){d.forEach(r);return}if(d&&typeof d=="object"){const h=d,p=h.repeat;if(p&&Array.isArray(p.for_each))for(const m of p.for_each){const x=m?.zone;if(typeof x!="string"||!/^[a-z0-9_]+$/.test(x))continue;o.add(x);const y=m.modes;if(Array.isArray(y))for(const A of y)Z.includes(A)&&(a.set(`schedule.${t}_${x}_${A}`,null),a.set(`schedule.${t}_${x}_${A}_holiday`,null))}const u=h.variables?.season;if(typeof u=="string"&&u.includes(".get("))for(const m of u.matchAll(/: '([a-z0-9_]+)'/g))i.add(m[1]);if(h.trigger==="state"&&Array.isArray(h.entity_id))for(const m of h.entity_id)typeof m=="string"&&m.startsWith(`schedule.${t}_`)&&l.add(m);Object.values(h).forEach(r)}};r(s);for(const d of o)for(const h of i)a.set(`schedule.${t}_${d}_${h}`,{zone:d,key:h}),a.set(`schedule.${t}_${d}_${h}_holiday`,{zone:d,key:h});const c=new Map([...a].filter(([d])=>l.has(d)));return{read:true,zones:[...o],schedules:c}}catch{return n}}async function Al(e,t,n,s){s=[...new Set([...Z,...s])];const o=[],i=new Set;for(const v in e.states){const L=Re(v,t,n,s);if(!L)continue;const P=Ls[L.cls];P&&(o.push({id:v,kind:P}),i.add(v))}const a=(v,L)=>{i.has(v)||(o.push({id:v,kind:L}),i.add(v))},l=await El(e,t);for(const v of l.schedules.keys())e.states[v]&&a(v,"schedule");const r=`${t}_mzcs_room_`,c=Object.keys(e.states).filter(v=>v.startsWith("automation.")&&String(e.states[v]?.attributes.id??"").startsWith(r)),d=await Xt(e,c),h=c.filter(v=>d.get(v)?.labels.includes(dt)).map(v=>String(e.states[v].attributes.id).slice(r.length)),p=[...new Set([...l.zones,...h])].filter(v=>v&&!n.includes(v));for(const v of h.filter(L=>p.includes(L))){const L=JSON.stringify(await Sl(e,`${r}${v}`)??{});for(const P of Z)for(const w of[X(t,v,P),V(t,v,P)])e.states[w]&&L.includes(`"${w}"`)&&a(w,"schedule")}if(p.length)for(const v in e.states){const L=Re(v,t,p,s);L?.zone&&!L.season&&a(v,Ls[L.cls])}const[u,m,x,y,A]=await Promise.all([lt(e,"timer"),lt(e,"input_select"),lt(e,"input_number"),lt(e,"schedule"),Xt(e,o.map(v=>v.id))]),N=(v,L)=>{const P=new Map;for(const w of v)w.id&&P.set(`${L}.${w.id}`,w);return P},E=new Map([...N(u,"timer"),...N(m,"input_select"),...N(x,"input_number"),...N(y,"schedule")]),M=[];for(const v of o){const L=A.get(v.id)?.uniqueId,P=v.id.slice(0,v.id.indexOf(".")),w=L?E.get(`${P}.${L}`):E.get(v.id),O=e.states[v.id];let g={},$;if(v.id.startsWith("input_number.")&&w){const b=w.unit_of_measurement;g={name:w.name,min:w.min,max:w.max,step:w.step,...b!=null?{unit:b}:{}}}else if(v.id.startsWith("input_select.")&&w)g={name:w.name,options:w.options};else if(v.id.startsWith("timer.")&&w)g={name:w.name,restore:w.restore??false};else if(v.id.startsWith("schedule.")&&w)g={name:w.name},$=Object.fromEntries(vl.filter(b=>Array.isArray(w[b])).map(b=>[b,w[b]]));else if(v.id.startsWith("input_text.")&&O){const b=O.attributes.max;g={name:O.attributes.friendly_name??v.id,...typeof b=="number"&&Number.isFinite(b)?{max:b}:{}}}else O&&(g={name:O.attributes.friendly_name??v.id});M.push({id:v.id,kind:v.kind,spec:g,managed:(A.get(v.id)?.labels??[]).includes(dt),...$?{week:$}:{},...$&&l.schedules.get(v.id)?{season:l.schedules.get(v.id)}:{}})}const j=new Set;for(const v of M)if((v.kind==="template_sensor"||v.kind==="stats_sensor")&&v.managed){const L=A.get(v.id)?.configEntryId;L&&j.add(L)}const oe=await xl(e,j);for(const v of M){if(v.kind!=="template_sensor"&&v.kind!=="stats_sensor")continue;const L=A.get(v.id)?.configEntryId,P=L?oe.get(L):void 0;P!==void 0&&(v.foreignEntry=!kl.has(P))}const ce=[];for(const v in e.states){if(!v.startsWith("automation."))continue;const L=e.states[v];if(!L)continue;const P=L.attributes.id;typeof P=="string"&&P.startsWith(`${t}_mzcs_`)&&ce.push({cfgId:P,entityId:v,alias:String(L.attributes.friendly_name??P)})}const[Me,Le]=await Promise.all([Promise.all(ce.map(async({cfgId:v})=>{if(!e.callApi)return{sig:"unknown",pristine:void 0};try{const L=await e.callApi("GET",`config/automation/config/${v}`),P=Q(L?.description);return{sig:P??"unknown",pristine:P?ae(L)===P:false}}catch{return{sig:"unknown",pristine:void 0}}})),Xt(e,ce.map(v=>v.entityId))]);return ce.forEach(({cfgId:v,entityId:L,alias:P},w)=>{M.push({id:`automation:${v}`,kind:"automation",spec:{alias:P,sig:Me[w].sig},managed:(Le.get(L)?.labels??[]).includes(dt),pristine:Me[w].pristine})}),M}var Tl=Object.defineProperty,zl=Object.getOwnPropertyDescriptor,R=(e,t,n,s)=>{for(var o=s>1?void 0:s?zl(t,n):t,i=e.length-1,a;i>=0;i--)(a=e[i])&&(o=(s?a(t,n,o):a(o))||o);return s&&o&&Tl(t,n,o),o};const Rl=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],Ol=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / mode label / high)"},{key:"bad",label:"Alert (out of range)"}],Is="First switch off the schedule in the thermostat's own app (for a Nest, in Google Home). Two schedulers fight over the temperature, and the app keeps one schedule per mode: one you cleared in one mode comes back when the thermostat switches mode. Turn a zone on once its schedule here is complete.";function Dl(e,t,n){return!n.some(s=>s.name&&W(e,k("zone_enabled",t,D(s.name))))}const Cl=["fan_timer","running_sensor","runtime_today","runtime_expected","runtime_model","runtime_mirror","applied_block_marker","zone_enabled","room_trend","target_room_select","room_state","room_hold","sensor_schedule","holiday_source"],Nl=["theme","off_peak_paused_on","outdoor_daily_mean"],Ps=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"steer_max_offset",label:"Room control \xB7 largest correction (\xB0)"}];function Ml(e){const[t,n]=e.split(":");let s=Number(t);const o=s>=12?"PM":"AM";return s=s%12===0?12:s%12,`${s}:${n} ${o}`}function Ll(e,t){const n=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),s=document.createElement("a");s.href=n,s.download=e,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}const Wo={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function Il(e){const t=Wo[e];if(t)return t;const n=e.replace(/_/g," ").trim();return n?n.charAt(0).toUpperCase()+n.slice(1):e}console.info(`%c ${Ys} %c v${en}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");class Fs extends Error{}const He=e=>JSON.stringify(K.map(t=>e[t]??[])),js=e=>K.some(t=>JSON.stringify(e[t]??[])!==JSON.stringify(e.monday??[]));let S=class extends Ae{constructor(){super(...arguments),this._zoneIndex=0,this._nest={view:"home",sel:"",sheet:"",page:"",fanDur:15},this._setupOpen=false,this._schedName="",this._schedBusy=false,this._schedTarget="rows",this._modeTab=new Map,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._schedTab="temp",this._ns=Ut,this._nsDrafts=new Map,this._setPending=null,this._nsChain=Promise.resolve(),this._dpSaving=false,this._dpNonUniform=false,this._dpDirty=false}setConfig(e){const t=zt(e);this._config=t,this._zoneIndex>=Math.max(t.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>Bl),document.createElement(Gs)}static getStubConfig(e){return{prefix:"climate",units:qn(e?.config?.unit_system?.temperature)?"C":"F",zones:[]}}_confirmCardControl(){return window.confirm(`${Is}

Turn card control on?`)}_openSetupApply(){this._openSetup(),this._setSetupTab("setup")}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){const e=this._config?.zones??[],t=e[this._zoneIndex];return t?.entity?.startsWith("climate.")?t:e.find(n=>n.entity?.startsWith("climate."))}_isNest(e){return this.hass?.entities?.[e.entity]?.platform==="nest"}_hasNest(){return!!this._config?.zones.some(e=>this._isNest(e))}_roomControl(e){if(!this.hass)return null;let t=this._holdPending;t?.holdId!==k("room_hold",this._prefix,D(e.name))&&(t=void 0),t&&!t.before.includes(this.hass.states[t.holdId]?.state)&&(t=this._holdPending=void 0);const n=t&&t.block===this._blockKey(e)&&Date.now()-t.at<fn;return gl(this.hass,this._prefix,e,void 0,n?t.json:void 0)}_blockKey(e){return JSON.stringify([this.hass?.states[e.entity]?.state,this._inForce(e).block])}_marker(e){const t=this._config?.zones.find(n=>n.entity===e);return t&&this.hass?.states[k("applied_block_marker",this._prefix,D(t.name))]?.state}_summary(e){const t=this._roomControl(e),n=_l(Pt(this.hass,e.entity),t);return t?.enabled?n:el(n,this._setPending,e.entity,Date.now())}_queueSet(e,t,n){this._setPending&&!this._setPending.sent&&this._setPending.entity!==e&&this._sendSet(),this._setPending={entity:e,mode:t,marker:this._marker(e),...n,at:Date.now()},this.requestUpdate(),clearTimeout(this._setTimer),this._setTimer=setTimeout(()=>this._sendSet(),Xr)}_sendSet(){clearTimeout(this._setTimer);const e=this._setPending;if(!e||e.sent||!this.hass)return;const t=this._config?.zones.find(o=>o.entity===e.entity);if(!t||this._roomControl(t)?.enabled||this._marker(e.entity)!==e.marker||Pt(this.hass,e.entity).mode!==e.mode){this._setPending=null,this.requestUpdate();return}const n={...e,at:Date.now(),sent:true};this._setPending=n,setTimeout(()=>this.requestUpdate(),fn+100);const s=e.setpoint!=null?Wa(this.hass,e.entity,e.setpoint):this.hass.callService("climate","set_temperature",{entity_id:e.entity,target_temp_low:e.targetLow,target_temp_high:e.targetHigh});this._run(s).then(()=>{!this._cmdError||this._setPending!==n||(this._setPending=null,this.requestUpdate())})}_nudge(e){const t=this._zone();if(!t||!this.hass)return;const n=this._roomControl(t),s=this._summary(t);if(s.setpoint==null)return;const o=this.hass.states[t.entity]?.attributes,i=ss(s.setpoint+e,s.setpoint,o?.min_temp,o?.max_temp);if(i!==s.setpoint){if(n?.enabled)return n.holds?this._hold(t,n,n.mode==="heat"?"h":"c",i):void 0;this._queueSet(t.entity,s.mode,{setpoint:i,targetLow:null,targetHigh:null})}}_hold(e,t,n,s){const o=bl(t,n,s,Math.floor(Date.now()/1e3)+Vs,this._units());if(o===null)return;const i=this._holdPending?.holdId===t.holdId?this._holdPending:void 0,a=i?[...i.before,i.json]:[this.hass.states[t.holdId]?.state],l={holdId:t.holdId,json:o,before:a,block:this._blockKey(e),at:Date.now()};this._holdPending=l,this.requestUpdate(),this._run(this.hass.callService("input_text","set_value",{entity_id:t.holdId,value:o})).then(()=>{this._cmdError&&this._holdPending===l&&(this._holdPending=void 0)})}async _run(e){this._cmdError=void 0;try{await e}catch(t){this._cmdError=`Home Assistant did not do that: ${G(t)}`}}_pickRoom(e,t){return this._run(this.hass.callService("input_select","select_option",{entity_id:e.selectId,option:t}))}_roomOk(e,t){const n=this.hass?.states[e.entityId],s=n?.last_reported??n?.last_updated,o=e.ageMs??(s?Math.max(0,t-Date.parse(s)):void 0);return!e.stale&&wi(e.temp,o,this._units())}_provisionInput(e=false){const t=this._config,n=t.seasons??Rt(),s=Object.keys(this.hass?.states??{}),o=t.zones.filter(a=>{if(a.entity?.startsWith("climate."))return true;if(!on(s,this._prefix,D(a.name)))return false;if(e)throw new Error(`${a.name} is set up but has no thermostat picked. Pick it again in the card editor, or remove the zone there. Nothing was planned, so its schedules are not deleted.`);return true}),i=bi(o.map(a=>D(a.name)),Ct(t));return Gi({...t,zones:o,prefix:this._prefix,seasons:n,units:Ct(t)},i,D)}_units(){return Ct(this._config)}_metricHint(){return this._config?.units===void 0&&qn(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(e){return Al(this.hass,e.prefix,e.zones.map(t=>t.slug),e.seasons.map(t=>String(t.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(true),t=await this._fetchExistingFor(e);this._dryRun=xe(Fe(rt(e,t)),t),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const e=(this._config?.zones??[]).filter(t=>t.entity);return e.length===0?null:`${this._prefix}|${e.map(t=>t.entity).join(",")}`}async _runCompetingScan(e=false){if(!this.hass||!this._config||this._cwScanning)return;const t=this._config.zones.filter(o=>o.entity),n=this._cwKey();if(!n||!e&&this._cwScannedFor===n&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let s=false;try{const o=await Za(this.hass,this._prefix,dt,t);this._cwKey()===n?(this._cwScan=o,this._cwScannedFor=n):s=true}catch(o){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===n?this._cwError=o instanceof Error?o.message:String(o):s=true}finally{this._cwScanning=false}s&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e),n=xe([],t),s={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(n.delete.sort((o,i)=>(s[o.kind]??9)-(s[i.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=n,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}}}async _runTeardown(){const e=this.hass,t=this._config,n=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!e||!t||!n||this._tdRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const s=this._provisionInput(),o=await this._fetchExistingFor(s);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==t||this._dryRun!==n){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const i=xe([],o),a={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(i.delete.sort((c,d)=>(a[c.kind]??9)-(a[d.kind]??9)),et(i)!==et(n)){this._dryRun=i,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const c of s.zones){const d=k("zone_enabled",s.prefix,c.slug);if(W(e,d))try{await e.callService("input_boolean","turn_off",{entity_id:d}),this._execLog=[...this._execLog,`Disabled scheduling for ${c.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${d}`]}}const l=await kt(e,i,gs(s,c=>{this._execLog=[...this._execLog,c]}));this._execResult=l;const r=await this._fetchExistingFor(s);this._dryRun=xe(Fe(rt(s,r)),r),this._dryRunKind="setup"}catch(s){this._execLog=[...this._execLog,`ERROR: ${s instanceof Error?s.message:String(s)}`]}finally{this._tdRunning=false}}}async _runApply(){const e=this.hass,t=this._config,n=this._dryRun;if(!(!e||!t||!n||this._execRunning)){if(!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const s=this._provisionInput(true),o=await this._fetchExistingFor(s);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==n){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const i=rt(s,o),a=xe(Fe(i),o);if(et(a)!==et(n)){this._dryRun=a,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}if(a.update.length||a.delete.length){try{const c=await fl(e,o,{prefix:s.prefix,cardVersion:en,cardConfig:t}),d=ml(c);Ll(d,c),this._execLog=[`Snapshot downloaded: ${d} (${c.objects.length} objects). Keep it until a dry-run is all Unchanged.`]}catch(c){this._execLog=[`Apply refused: the pre-Apply snapshot could not be built or downloaded (${c instanceof Error?c.message:String(c)}). Nothing was changed.`];return}if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==n){this._execLog=[...this._execLog,"Apply cancelled: the panel changed while the snapshot was being read. Run the dry-run again."];return}}if(a.create.some(c=>c.kind==="schedule"))for(const c of i.seedNotes)this._execLog=[...this._execLog,`Seed: ${c}`];const l=await kt(e,a,gs(s,c=>{this._execLog=[...this._execLog,c]}));if(this._execResult=l,l.ok){const c=await this._syncAllHolidays("Holiday schedules");c&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${c}`])}const r=await this._fetchExistingFor(s);this._dryRun=xe(Fe(rt(s,r)),r)}catch(s){this._execLog=[...this._execLog,`ERROR: ${s instanceof Error?s.message:String(s)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(e){e!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=e,e==="objects"&&this._loadObjects(),e==="zones"&&this._syncAllHolidays("Drift check"))}_openSetup(){this._setupOpen=true,this._setupTab="zones",this._syncAllHolidays("Drift check")}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(e=false){if(!this.hass||this._objectsLoading)return;const t=`${this._prefix}|${(this._config?.zones??[]).map(n=>n.name).join(",")}`;if(!(!e&&this._objectsLoadedFor===t&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const n=this._provisionInput(),s=await this._fetchExistingFor(n),o=Fe(n),i=new Map(s.map(r=>[r.id,r])),a=new Set(o.map(r=>r.id)),l=o.map(r=>{const c=i.get(r.id),d=c?c.managed?c.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:d}});for(const r of s)r.managed&&!a.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=t}catch(n){this._objectsError=n instanceof Error?n.message:String(n)}finally{this._objectsLoading=false}}}_renderSetup(){const e=this._setupTab,t={zones:"Settings",appearance:"Appearance",advanced:"Advanced",setup:"Set up: preview and apply",objects:"Objects and diagnostics",config:"Card configuration",danger:"Remove everything"},n=e==="appearance"||e==="advanced"?"zones":"advanced",s=(o,i,a)=>f`
      <button class="setrow ${o==="danger"?"danger":""}" @click=${()=>this._setSetupTab(o)}>
        <span><span class="l">${i}</span><span class="d">${a}</span></span>
        <span aria-hidden="true">›</span>
      </button>
    `;return f`
      <div class="setup">
        <div class="setuphead">
          ${e==="zones"?_:f`<button class="chip" aria-label="Back" @click=${()=>this._setSetupTab(n)}>‹</button>`}
          <p class="setup-title">${t[e]}</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        ${e==="zones"?f`
              ${this._renderZonesTab()}
              ${this._hasNest()?f`<p class="setline">Airwave: managed on the thermostat</p>`:_}
              ${s("appearance","Appearance","Theme presets and colours")}
              ${s("advanced","Advanced","Limits, set up and health, configuration, remove")}
            `:_}
        ${e==="advanced"?f`
              <p class="sethead">Limits</p>
              ${this._renderTuningTab()}
              ${s("setup","Set up: preview and apply","Preview, Apply, health, other automations")}
              ${s("objects","Objects and diagnostics","Everything the card manages, bug report")}
              ${s("config","Card configuration","Read-only view of the card editor settings")}
              ${s("danger","Remove everything","Deletes what this card created")}
            `:_}
        ${e==="objects"?this._renderObjectsTab():_}
        ${e==="setup"?this._renderSetupTab():_}
        ${e==="config"?this._renderConfigTab():_}
        ${e==="appearance"?this._renderThemePicker():_}
        ${e==="danger"?this._renderTeardown():_}
      </div>
    `}_renderConfigTab(){if(!this._config)return _;const e=$l(this._config),t=e.find(n=>n.key===this._configTab)??e[0];return f`
      <div>
        <p class="cfgcallout">
          These settings are <b>read-only here</b>. To change any of them, edit the dashboard,
          then use the edit wizard on this card (the pencil icon on the card itself).
        </p>
        <div class="cfgtabs">
          ${e.map(n=>f`
              <button
                class=${n.key===t.key?"cfgtab on":"cfgtab"}
                @click=${()=>this._configTab=n.key}
              >
                ${n.label}
              </button>
            `)}
        </div>
        ${t.rows.map(n=>f`
            <div class="cfgrow">
              <div class="cfgmain">
                <span class="cfglabel">${n.label}</span>
                <span class="cfgvalue">${n.value}</span>
              </div>
              ${n.detail?f`<p class="cfgdetail">${n.detail}</p>`:_}
            </div>
          `)}
      </div>
    `}_renderSetupTab(){const e=this._dryRunKind==="setup"?this._dryRun:void 0;return f`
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
        ${this._dryRunError?f`<p class="setup-err">${this._dryRunError}</p>`:_}
        ${this._renderCompetingWriters()}
        ${e?f`
              <div class="planwrap">
                ${[["Create",e.create,""],["Adopt",e.adopt,""],["Update",e.update,""],["Delete",e.delete,"del"],["Unchanged",e.noop,"quiet"]].map(([t,n,s])=>f`
                    <p class="plan-h ${s}">${t} (${n.length})</p>
                    ${n.length>0&&t!=="Unchanged"?f`<ul class="plan-list ${s}">
                          ${n.map(o=>f`<li>${o.id}</li>`)}
                        </ul>`:t==="Unchanged"&&n.some(o=>"kept"in o&&o.kept)?f`<ul class="plan-list ${s}">
                            ${n.filter(o=>"kept"in o&&o.kept).map(o=>f`<li>${o.id} · kept (${"kept"in o?o.kept:""})</li>`)}
                          </ul>`:_}
                  `)}
              </div>
              ${this._renderLeftOff(e)}
              ${ho(this._config?.zones??[]).map(t=>f`<p class="setup-err">${po(t)}</p>`)}
              ${this._renderApply(e)}
            `:_}
      </div>
    `}_renderLeftOff(e){const t=(this._config?.zones??[]).map(o=>({slug:D(o.name),name:o.name,entity:o.entity})),n=hl(this.hass?.states??{},this._prefix,t,this._config?.seasons,e.delete);if(!n.length)return _;const s=n.length===1;return f`<p class="setup-err">
      <b>${n.join(", ")}: ${s?"this thermostat":"these thermostats"} will stay off after Apply.</b>
      An "off" block in the old schedule turned ${s?"it":"them"} off, and 0.8.0 will not turn
      ${s?"it":"them"} back on. Check ${s?"it":"them"} after Apply, or wait and Apply once that block has ended.
    </p>`}_cwRow(e){const t=e.zoneName??"a scheduled zone",n=e.via==="area"?` on ${t} (targets its area)`:e.via==="device"?` on ${t} (targets its device)`:e.via==="label"?` on ${t} (targets a label it carries)`:e.via==="all"?` on every entity, including ${t}`:e.via==="template"?" on a templated target that may be a scheduled zone":e.via==="floor"?" on a floor target that may include a scheduled zone":e.via==="group"?" on a group that may contain a scheduled zone":e.via==="blueprint"?` - ${t} is one of its configured inputs`:` on ${t}`,s=e.service==="(templated service)"?"a templated service":e.service==="(blueprint)"?"a blueprint automation":e.service,o=e.sourceEnabled===false?" - currently off":"";return f`
      <li>
        <span class="cw-src">${e.sourceName}</span>
        <span class="cw-det">${s}${n}${o}</span>
      </li>
    `}_renderCompetingWriters(){if(this._cwScanning)return f`<p class="setup-sub">Checking for other automations that control these thermostats…</p>`;if(this._cwError)return f`
        <p class="setup-err">
          Could not check for competing automations: ${this._cwError} Apply is not blocked by this
          check.
        </p>
      `;const e=this._cwScan;if(!e)return _;const t=f`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,n=[`Scanned ${e.scanned} automation${e.scanned===1?"":"s"} and scripts`,e.skippedOwn>0?`, excluding ${e.skippedOwn} of this card's own`:"",e.blueprints>0?`. ${e.blueprints} blueprint automation${e.blueprints===1?" was":"s were"} checked by ${e.blueprints===1?"its":"their"} configured inputs only`:"",e.unreadable>0?`. ${e.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",e.capped?". Coverage was capped, so some were not scanned":"",e.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),s=e.conflicts.length===0&&e.notes.length===0,o=s&&!e.capped&&e.unreadable===0&&!e.degraded&&e.blueprints===0;return f`
      <div class="cwwrap">
        ${o?f`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:_}
        ${s&&!o?f`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:_}
        ${e.conflicts.length>0?f`
              <p class="cw-h bad">Something else also writes to these thermostats (${e.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${e.conflicts.map(i=>this._cwRow(i))}</ul>
            `:_}
        ${e.notes.length>0?f`
              <p class="cw-h warn">Also worth knowing (${e.notes.length})</p>
              <p class="setup-sub">
                These do not fight the setpoint, but they change how the engine behaves. Something
                else writing the standby preset can make the schedule quietly stop applying, because
                the engine stands down while that preset is on.
              </p>
              <ul class="cw-list">${e.notes.map(i=>this._cwRow(i))}</ul>
            `:_}
        <p class="cw-foot">${n} This check is advisory and never blocks Apply.</p>
        ${t}
      </div>
    `}_renderTeardown(){const e=this._dryRunKind==="teardown"?this._dryRun:void 0,t=this._prefix,n=this._tdConfirm.trim()===t,s=this._dryRunning||this._execRunning;return f`
      <p class="setup-sub danger-lead">
        This removes every helper, schedule, sensor and automation this card created. Your
        thermostats keep working and hold their last setting. Do this
        <em>before</em> deleting the card or uninstalling from HACS, because these objects
        keep running without it.
      </p>
      ${!this._tdAsk&&!this._tdArmed&&!this._tdRunning?f`
            <button class="chip danger" .disabled=${s} @click=${()=>this._tdAsk=true}>
              Remove everything this card manages…
            </button>
          `:_}
      ${this._tdAsk&&!this._tdArmed?f`
            <p class="setup-sub"><strong>Are you sure?</strong> Nothing is deleted yet - the next
            step shows you the exact list first.</p>
            <div class="applyrow">
              <button class="chip danger" .disabled=${s} @click=${()=>void this._armTeardown()}>
                Yes, show me what will be deleted
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:_}
      ${this._tdArmed&&e?f`
            <div class="planwrap">
              <p class="plan-h del">Will be deleted (${e.delete.length})</p>
              <ul class="plan-list del">
                ${e.delete.map(o=>f`<li>${o.id}</li>`)}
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
                @input=${o=>this._tdConfirm=o.target.value}
              />
            </label>
            <div class="applyrow">
              <button
                class=${n?"chip danger":"chip"}
                .disabled=${!n||s}
                @click=${()=>void this._runTeardown()}
              >
                Permanently delete ${e.delete.length} objects
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:_}
      ${this._tdRunning?f`<p class="setup-sub">Removing…</p>`:_}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?f`<ul class="plan-list exec-log">
            ${this._execLog.map(o=>f`<li>${o}</li>`)}
          </ul>`:_}
    `}_buildDiag(){const e=this.hass,t=this._config;if(!e||!t)return;const n=(t.zones??[]).map((o,i)=>{const a=k("zone_enabled",this._prefix,D(o.name));return{zone:o.name,index:i,state:W(e,a)?e.states[a]?.state??"unknown":"not provisioned"}}),s=this._dryRun;this._diagText=sa({cardVersion:en,haVersion:e.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:t,plan:s?{create:s.create.length,adopt:s.adopt.length,update:s.update.length,delete:s.delete.length,noop:s.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(o=>o.status):null,zoneEnabled:n,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(e){const t=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t),this._diagStatus="copied";return}}catch{}e.readOnly=false,e.focus(),e.setSelectionRange(0,t.length),e.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const e=this._objects,t=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],n={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply (gear, Set up: preview and apply)."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return f`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?f`<p class="setup-err">${this._objectsError}</p>`:_}
      ${e?f`
            ${t.map(s=>{const o=e.filter(i=>s.kinds.includes(i.kind));return o.length===0?_:f`
                <p class="plan-h">${s.label} (${o.length})</p>
                ${o.map(i=>{const a=n[i.status];return f`
                    <div class="objrow" title=${a.hint} @click=${()=>this._moreInfo(i.id)}>
                      <span class="objname">${i.name}</span>
                      <span class="objid">${i.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${a.cls}">${a.label}</span>
                    </div>
                  `})}
              `})}
          `:this._objectsLoading?_:f`<p class="setup-sub">Nothing loaded yet.</p>`}
      ${this._renderDiagnostics()}
    `}_renderDiagnostics(){return f`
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
      ${this._diagText?f`
            <textarea class="diagbox" readonly .value=${this._diagText} @focus=${e=>e.target.select()}></textarea>
            <button
              class="chip"
              @click=${()=>{const e=this.renderRoot.querySelector(".diagbox");e&&this._copyDiag(e)}}
            >
              ${this._diagStatus==="copied"?"Copied":"Copy"}
            </button>
            ${this._diagStatus==="selected"?f`<p class="setup-sub">
                  This browser will not let a page write to the clipboard, which is normal when
                  Home Assistant is served over plain http. The report is selected above - copy it
                  yourself.
                </p>`:_}
            ${this._diagTextHasIds?f`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:_}
          `:_}
    `}_moreInfo(e){if(e.startsWith("automation:")){const t=e.slice(11),n=this.hass;let s;if(n){for(const o in n.states)if(o.startsWith("automation.")&&n.states[o]?.attributes.id===t){s=o;break}}if(!s)return;e=s}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:true,composed:true}))}_renderApply(e){const t=Zi(e).length,n=this._execResult;return f`
      ${t>0&&!this._execRunning&&!n&&!this._tdArmed&&!this._tdRunning?this._execConfirm?f`
              <div class="applyrow">
                <button class="chip danger" @click=${()=>void this._runApply()}>
                  Confirm: apply ${t} change${t===1?"":"s"}
                </button>
                <button class="chip" @click=${()=>this._execConfirm=false}>Cancel</button>
              </div>
            `:f`
              <button class="chip" .disabled=${this._dryRunning} @click=${()=>this._execConfirm=true}>
                Apply ${t} change${t===1?"":"s"}…
              </button>
            `:_}
      ${this._execRunning?f`<p class="setup-sub">Applying…</p>`:_}
      ${this._execLog.length>0?f`<ul class="plan-list exec-log">
            ${this._execLog.map(s=>f`<li>${s}</li>`)}
          </ul>`:_}
      ${n?f`<p class="setup-sub ${n.ok?"":"setup-err"}">
            ${n.ok?`Done - ${n.created} created, ${n.adopted} adopted, ${n.updated} updated, ${n.deleted} deleted${n.skipped?`, ${n.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:Vr(this._execLog)}
          </p>`:_}
    `}_renderZonesTab(){const e=this.hass;if(!e)return _;const t=Object.keys(e.states),n=(this._config?.zones??[]).filter(c=>!c.entity?.startsWith("climate.")),s=n.filter(c=>on(t,this._prefix,D(c.name))).map(c=>c.name),o=n.filter(c=>!s.includes(c.name)).map((c,d)=>c.name||`Zone ${d+1}`),i=f`
      <button class="chip setupgo" @click=${()=>this._setSetupTab("setup")}>Set up: preview and apply</button>
      ${s.length?f`<p class="setup-sub warn">${s.join(", ")} ${s.length===1?"is":"are"} set up but ${s.length===1?"has":"have"} no
            thermostat picked, so the preview and Apply are blocked. Pick it again in the card editor, or remove the zone there.</p>`:_}
      ${o.length?f`<p class="setup-sub">${o.join(", ")} ${o.length===1?"has":"have"} no thermostat yet, so Apply leaves ${o.length===1?"it":"them"} out. Pick one in the card editor.</p>`:_}
      ${this._metricHint()?f`<p class="setup-sub">
            Your Home Assistant is set to °C, but this card works in °F (the default). Before the first Apply, set
            Temperature units to °C in the card editor (Advanced). After Apply, changing it re-ranges the degree
            helpers and clamps their values.
          </p>`:_}`;if(Dl(e,this._prefix,this._config?.zones??[]))return f`${i}<p class="setup-sub">Nothing is set up yet. Set up: preview and apply shows what the card
        will create in Home Assistant, then creates it. Zone switches appear here after that.</p>`;const a=(this._config?.zones??[]).map(c=>{const d=D(c.name);return{name:c.name,enableId:k("zone_enabled",this._prefix,d),markerId:k("applied_block_marker",this._prefix,d),rooms:this._config?.features?.steering===true&&yt(c.room_sensors).length>0}}).filter(c=>W(e,c.enableId)),l=a.length>0&&a.every(c=>e.states[c.enableId]?.state==="on"),r=a.some(c=>e.states[c.enableId]?.state==="on");return f`
      ${i}
      ${a.length>0?f`
            <div class="managerow master">
              <span>Card control · all zones</span>
              <button
                class=${l?"chip togg on":"chip togg"}
                @click=${()=>{if(!(!r&&!this._confirmCardControl()))for(const c of a)is(e,c.enableId,c.markerId,!r)}}
              >
                ${l?"On":r?"Mixed":"Off"}
              </button>
            </div>
            ${a.map(c=>{const d=e.states[c.enableId]?.state==="on";return f`
                <div class="managerow zonerow">
                  <span>${c.name}</span>
                  <button
                    class=${d?"chip togg on":"chip togg"}
                    aria-label="${c.name} card control"
                    aria-pressed=${d?"true":"false"}
                    @click=${()=>{!d&&!this._confirmCardControl()||is(e,c.enableId,c.markerId,!d)}}
                  >
                    ${d?"On":"Off"}
                  </button>
                </div>
                <p class="zstatus">
                  ${d?`The card is running this zone. Keep the schedule in the thermostat's own app off${c.rooms?" and its sensor on the thermostat itself":""}.`:"Off. The thermostat holds its last setting."}
                </p>
              `})}
            <p class="muted" style="font-size:11px;margin:6px 0 2px;">
              ${Is} Zones, room sensors and their labels are added in the dashboard
              card editor (edit the dashboard, then the pencil on this card).
            </p>
          `:_}
      ${this._renderHolidaySection()}
    `}async _setHolidaySource(e,t){const n=this.hass;if(!n||!e.name)return;const s=k("holiday_source",this._prefix,D(e.name));if(n.states[s]?.state===ue&&t!==ue&&!this._confirmLeaveCustom(e,t)){this.requestUpdate();return}try{await Ia(n,s,t)}catch(c){this._holidayNotice=`Could not change ${e.name}: ${G(c)}`;return}const o=D(e.name),i={...n,states:{...n.states,[s]:{state:t,attributes:n.states[s]?.attributes??{}}}},a=await Vt(i,this._prefix,q(e).map(c=>({zone:o,mode:c}))),l=Jt(a.filter(c=>c.status!=="unchanged"));this._holidayNotice=l?`${e.name} now follows ${t}: ${l}.`:`${e.name} now follows ${t}.`,t!==ue&&this._schedTarget==="holiday"&&(this._schedTarget="rows");const r=this._zone();r&&D(r.name)===o&&this._loadWeek(r)}_renderHolidaySection(){const e=this.hass,t=this._config;if(!e||!t||!ne(t.features))return _;const n=t.zones.filter(s=>s.name).map(s=>({z:s,id:k("holiday_source",this._prefix,D(s.name))})).filter(s=>W(e,s.id));return n.length===0?_:f`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${n.map(({z:s,id:o})=>{const i=e.states[o]?.state??$e;return f`
          <div class="managerow">
            <span>${s.name}</span>
            <select
              class="holsel"
              .value=${i}
              @change=${a=>void this._setHolidaySource(s,a.target.value)}
            >
              ${zn.map(a=>f`<option .value=${a} ?selected=${a===i}>${a}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?f`<p class="unsavedhint">${this._holidayNotice}</p>`:_}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${$e} = the rows of the weekday the holiday falls on, unchanged. Any
        other choice runs those rows on a holiday instead. Either way the rows run exactly as
        written. ${ue} gives the zone its own holiday rows, edited on the
        Schedule page.
      </p>
    `}_renderTuningTab(){const e=this.hass;if(!e)return _;const t=Ps.map(s=>({...s,id:F(s.cls,this._prefix)})).filter(s=>W(e,s.id));if(t.length===0)return f`<p class="setup-sub">Tuning helpers appear here once the card is set up (Set up: preview and apply, on the first page of the gear).</p>`;const n=t.some(s=>s.cls==="run_power_w");return f`
      ${n?f`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:_}
      ${t.map(s=>f`
          <div class="managerow">
            <span>${s.label}</span>
            <input
              type="number"
              .value=${e.states[s.id]?.state??""}
              @change=${o=>{const i=o.target,a=i.value.trim(),l=Number(a);if(a===""||!Number.isFinite(l)){i.value=e.states[s.id]?.state??"";return}La(e,s.id,l).catch(()=>{i.value=e.states[s.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see Card configuration.
      </p>
    `}_renderThemePicker(){const e=this.hass;if(!e)return _;const t=F("theme",this._prefix);if(!W(e,t))return _;const{presetKey:n,tokens:s}=Ts(e.states[t]?.state),o=i=>{this._themeError=void 0,e.callService("input_text","set_value",{entity_id:t,value:i}).catch(a=>{const l=Number(e.states[t]?.attributes.max),r=i.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${i.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${t}).`:"";this._themeError=`Could not save the theme: ${G(a)}.${r}`})};return f`
      <div class="chips">
        ${Object.entries(mn).map(([i,a])=>f`
            <button
              class=${n===i?"chip mode-on":"chip"}
              @click=${()=>o(i)}
            >
              <span class="swatch" style="background:${a.tokens.accent}"></span>${a.label}
            </button>
          `)}
        <button
          class=${n==="custom"?"chip mode-on":"chip"}
          @click=${()=>o(As(rl(s)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?f`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:_}
      ${n==="custom"?f`
            ${Ol.map(i=>f`
                <div class="managerow">
                  <span>${i.label}</span>
                  <input
                    type="color"
                    .value=${s[i.key]}
                    @change=${a=>{const l={...s,[i.key]:a.target.value};o(As(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:_}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0,this._nsFlush(),this._sendSet()}_applyTheme(){const e=this.hass?.states[F("theme",this._prefix)]?.state,t=`${this._prefix}|${e??""}`;if(t===this._appliedTheme)return;this._appliedTheme=t;const{tokens:n}=Ts(e);for(const[s,o]of Rl)this.style.setProperty(o,n[s])}_watchedEntities(){const e=this._config;if(!e)return[];const t=`${this._prefix}|${JSON.stringify(e.zones)}|${ne(e.features)?.entity??""}`;if(this._watchedIds?.key===t)return this._watchedIds.ids;const n=this._prefix,s=[];for(const i of e.zones??[]){i.entity&&s.push(i.entity);for(const l of J(i.room_sensors))s.push(l.entity),l.last_seen&&s.push(l.last_seen);if(!i.name)continue;const a=D(i.name);for(const l of Cl)s.push(k(l,n,a));for(const l of q(i))s.push(X(n,a,l)),s.push(V(n,a,l))}for(const i of Nl)s.push(F(i,n));for(const i of Ps)s.push(F(i.cls,n));const o=ne(e.features);return o&&s.push(o.entity),this._watchedIds={key:t,ids:s},s}willUpdate(e){const t=this._setPending;if(t&&this.hass&&this._marker(t.entity)!==t.marker?(clearTimeout(this._setTimer),this._setPending=null):t?.sent&&this.hass&&!Io(Pt(this.hass,t.entity),t,t.entity,Date.now())&&(this._setPending=null),!e.has("hass")||!this.hass)return;const n=e.get("hass"),s=this._schedLoadedFor;if(!n||!s||this._schedBusy||this._nsPending?.schedId===s&&this._nsPending.days.size>0||n.states[s]===this.hass.states[s])return;const o=this._zone();o&&this._scheduleEntityId(o)===s&&this._loadWeekAfterSave(o)}shouldUpdate(e){if(e.size>1||!e.has("hass"))return true;const t=e.get("hass"),n=this.hass;if(!t||!n)return true;const s=Math.floor(Date.now()/6e4);if(s!==this._renderedMinute)return this._renderedMinute=s,true;for(const o of this._watchedEntities())if(t.states[o]!==n.states[o])return true;return false}render(){return!this._config||!this.hass?_:(this._applyTheme(),this._zone()?this._setupOpen?f`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`:this._renderNestLayout():f`<ha-card>
        <div class="wrap"><p class="muted pad">Add a zone and pick its thermostat in the card editor (edit the dashboard, then the pencil on this card) to get started.</p></div>
      </ha-card>`)}_renderNestLayout(){return _r(this._nestCtx())}_nestCtx(){const e=this.hass,t=this._config,n=t.zones.filter(d=>d.entity?.startsWith("climate.")),s=this._zone(),o=Xe(t.features),i=Tt(t.display),a=this._roomControl(s),l=new Set(a?[""]:[]),r=d=>{const h=J(d.room_sensors);return[d.entity,...h.map(p=>p.entity),...h.flatMap(p=>p.last_seen?[p.last_seen]:[])]},c=a?Math.min(i.staleMs,wo*6e4):i.staleMs;if(a){const d=ts(e,r(s));for(const h of J(s.room_sensors))this._roomOk(ns(e,h.entity,d,{staleMs:c,lastSeenEntity:h.last_seen}),d)&&l.add(h.entity)}return{hass:e,zones:n,zoneIndex:Math.max(0,n.indexOf(s)),state:this._nest,using:d=>yl(this._roomControl(d)),summary:d=>this._summary(d),canPick:l,...a?{pick:d=>this._pickRoom(a,d===""?Ho:a.labels.get(d))}:{},offPeak:d=>this._renderOffPeakChip(d),roomNotes:a?wl(a):t.features?.steering===true?["Room control is not set up yet. Open the gear, then Set up: preview and apply."]:this._isNest(s)?["Choose in Google Home"]:[],ecoOn:d=>o!==null&&Dn(e,d.entity,o),rooms:d=>{const h=J(d.room_sensors),p=ts(e,r(d));return h.map(u=>{const m=ns(e,u.entity,p,{staleMs:c,lastSeenEntity:u.last_seen}),x=e.states[u.entity],y=x?.last_reported??x?.last_updated,A=m.ageMs??(m.stale&&y?p-Date.parse(y):void 0);return{key:u.entity,name:u.name?.trim()||m.name,temp:m.temp,ageMs:A,stale:m.stale}})},set:d=>{d.sheet&&this._sendSet(),d.page!==void 0&&d.page!=="schedule"&&(this._nsClose(),this._schedTab="temp",this._modeTab=new Map),d.page==="history"&&(this._rtLoadedFor=void 0),(d.sheet||d.page!==void 0)&&(this._cmdError=void 0),this._nest={...this._nest,...d}},selectZone:d=>{const h=n[d],p=h?t.zones.indexOf(h):-1;p>=0&&p!==this._zoneIndex&&(this._zoneIndex=p,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set,this._rtLoadedFor=void 0,this._cmdError=void 0)},openSetup:()=>this._openSetup(),nudge:d=>this._nestNudge(d),run:d=>this._run(d),...this._cmdError?{error:this._cmdError}:{},prefix:this._prefix,ecoPreset:o,fanDurations:t.features?.fan_timer??[],renderSchedule:d=>this._renderNestSchedule(d),hasHistory:d=>W(e,k("runtime_today",this._prefix,D(d.name))),history:d=>this._nestHistory(d),historyHead:d=>this._renderHistoryHead(d),history30:d=>this._rtRange===30?this._render30(d,new Date().setHours(0,0,0,0)):null,isDayOpen:d=>this._rtDaysOpen.has(d),toggleDay:(d,h)=>void this._openDay(d,h),renderDayDetail:d=>this._renderDayDetail(d)}}_sensorSchedule(e){if(!this.hass||this._config?.features?.steering!==true||!e.name)return null;const t=D(e.name),n=yt(e.room_sensors);return n.length===0||!W(this.hass,k("sensor_schedule",this._prefix,t))?null:{slug:t,rooms:n}}_renderSchedTabs(e){if(!e)return _;const t=(n,s)=>f`<button
      role="tab"
      aria-selected=${this._schedTab===n?"true":"false"}
      class=${this._schedTab===n?"on":""}
      @click=${()=>{this._schedTab!==n&&(this._nsClose(),n==="sensors"&&!this._dpDirty&&(this._dpZone=void 0),this._schedTab=n)}}
    >${s}</button>`;return f`<div class="schedtabs" role="tablist">${t("temp","Temperature")}${t("sensors","Sensors")}</div>`}_renderModeTabs(e){const t=q(e);if(!e.name||t.length===0)return _;const n=D(e.name),s=this._liveMode(e),o=this._viewMode(e),i=this.hass?.states[e.entity]?.state,a=!i||i==="unavailable"||i==="unknown"?"unavailable":Il(i),l=r=>f`<button
      role="tab"
      aria-selected=${o===r?"true":"false"}
      class=${o===r?"on":""}
      @click=${()=>{o!==r&&(this._nsClose(),this._modeTab=new Map(this._modeTab).set(n,r))}}
    >${Wo[r]}${s===r?f`<span class="nowdot" title="The thermostat is in this mode: these rows run now"></span>`:_}</button>`;return f`<div class="modetabs" role="tablist" aria-label="Schedule per thermostat mode">${t.map(l)}</div>
      ${s?_:f`<p class="modenote">Not in use while the thermostat is ${a}. The schedule for its mode runs once it is in one of these modes.</p>`}`}_renderNoSchedule(){return f`<p class="modenote">No schedule for this zone. Its card config has <code>modes: []</code>, so the card
      never sets its temperature. Add a mode in the card settings to schedule it.</p>`}_renderNestSchedule(e){const t=this._sensorSchedule(e);return f`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?f`<div class="n-pad">${this._renderDayparts(t)}</div>`:q(e).length===0?f`<div class="n-pad">${this._renderNoSchedule()}</div>`:f`${this._renderModeTabs(e)}${this._renderNestWeek(e)}`}`}_renderNestWeek(e){const t=this.hass,n=this._scheduleEntityId(e);if(!n||!W(t,n))return f`<div class="n-pad"><p class="n-note">No schedule for this mode yet. The card creates it when you set up.</p>
        <button class="chip setupgo" @click=${()=>this._openSetupApply()}>Set up: preview and apply</button></div>`;this._schedLoadedFor!==n&&(this._nsFlush(),this._ns=Ut,this._schedLoadedFor=n,this._schedWeek=void 0,this._clearSchedEdit(),this._loadWeekAfterSave(e));const s=this._schedWeek;if(!s)return f`<p class="n-note">${this._schedError??"Loading\u2026"}</p>`;const o=c=>(this._nsPending?.schedId===n?this._nsPending.days.get(c):void 0)??hs(this._schedWeek?.[c]??[]),i=this._holidayEditable(e),a=this._holidaySource(e),l=[...this._nsDrafts.values()].filter(c=>c.schedId!==n&&c.days.size&&c.error).map(c=>String(t.states[c.schedId]?.attributes.friendly_name??c.schedId)),r=(c,d)=>f`<button
      class=${this._schedTarget===c?"on":""}
      @click=${()=>{this._nsClose(),this._switchSchedTarget(c)}}
    >${d}</button>`;return f`<div class="n-sched">
      <p class="n-stitle">
        ${Nr(K.flatMap(o))}${i&&this._schedTarget==="holiday"?" \xB7 holiday rows":""}
      </p>
      ${this._renderNextLine(e)}
      ${Sr(s)?f`<p class="n-swarn">Off: no schedule in force (set in Home Assistant's own editor), so the card writes nothing then. Off periods stay off when you edit a day.</p>`:_}
      ${i?f`<div class="n-starget">${r("rows","Schedule rows")}${r("holiday","Off-peak holiday rows")}</div>`:_}
      ${a&&(i||this._offPeakState()?.active)?f`<p class="n-swarn">${this._holidayExplain(e,a)}</p>`:_}
      ${l.length?f`<p class="n-swarn err">Not saved yet: ${l.join(", ")}. Open it to try again.</p>`:_}
      ${this._schedError&&!this._draftError()?f`<p class="n-swarn err">${this._schedError}</p>`:_}
      ${this._draftError()?f`<p class="n-swarn err">Not saved: ${this._draftError()}
            ${this._nsPending?.schedId===n&&this._nsPending.days.size?f`<button class="n-apply" @click=${()=>this._nsFlush()}>Try again</button>`:_}</p>`:_}
      ${this._schedNotice?f`<p class="n-swarn">${this._schedNotice}</p>`:_}
      ${jr({day:o,today:K[(new Date().getDay()+6)%7],state:()=>this._ns,lim:Rr(t.states[e.entity]?.attributes,this._units()),set:c=>this._ns={...this._ns,...c},seed:()=>this._addSeed(e),edit:(c,d,h)=>this._nsEdit(c,d,h),copyDay:c=>{const d=c.charAt(0).toUpperCase()+c.slice(1);if(window.confirm(`Copy ${d} to every day? This replaces the other six days.`)){for(const[h,p]of Cr(c,o(c)))this._nsEdit(h,p);this._nsFlush()}}})}
    </div>`}_addSeed(e){const t=this._viewMode(e);return K.flatMap(s=>hs(this._schedWeek?.[s]??[])).find(s=>!s.gap)??(t?Tn(t,this._units()).sets.all[0]:void 0)}_renderNextLine(e){const t=this._viewMode(e),n=!!t&&t===this._liveMode(e),o=!(this._schedTarget==="holiday"&&this._holidayEditable(e))&&n&&this._holidayInUse(e)?this._holidayWeek:this._schedWeek,i=o?xr(o,new Date):null,a=i?i.cool_temp??i.heat_temp:null;return f`<div class="n-next">
      <span>${i?`Next \xB7 ${Ml(i.time)} ${i.name}${a!=null?` \u2192 ${a}\xB0`:""}`:"No next block"}${t&&!n?" (not running)":""}</span>
      ${this._renderOffPeakChip(e)}
      <button class="n-apply" .disabled=${this._schedBusy} @click=${()=>void this._applyNow(e)}>Apply now</button>
    </div>`}async _applyNow(e){if(!this.hass)return;const t=k("applied_block_marker",this._prefix,D(e.name)),n=this.hass.states,s=B(this._prefix,`room_${D(e.name)}`),o=this._roomControl(e)?.enabled?Object.keys(n).find(i=>i.startsWith("automation.")&&n[i]?.attributes.id===s)??Zn(this._prefix,"room_control",e.name):Zn(this._prefix,"engine");this._schedNotice=void 0;try{await Ha(this.hass,t,o)}catch(i){this._schedNotice=`Apply now did not work: ${G(i)}`}}_renderOffPeakChip(e){const t=this._offPeakState();if(!t?.on)return _;const n=this._holidayInUse(e),s=this._holidaySource(e),o=new Date().toLocaleDateString(void 0,{weekday:"long"}),i=t.paused?"Off-peak is paused for today - tap to resume":n?`Off-peak day: following ${S._describeSource(s??"")} - tap to run today as a normal day`:Ee(s)?`Off-peak day: this zone is set to ${s}, but those holiday rows have no block right now, so it runs its normal ${o} rows - tap to treat today as a normal day for every zone`:`Off-peak day: this zone is on ${s??$e}, so it runs its normal ${o} rows - tap to treat today as a normal day for every zone`;return f`<button
      class="n-opchip ${t.paused?"paused":""}"
      title=${i}
      aria-label=${i}
      @click=${a=>{a.stopPropagation(),this._toggleOffPeakPause(t.paused)}}
    >${t.paused?"Off-peak paused \xB7 undo":t.active&&s?`Off-peak \xB7 ${n||!Ee(s)?s:$e}`:"Off-peak"}</button>`}_nsEdit(e,t,n=false){const s=this._schedLoadedFor;if(!s)return;this._nsPending||this._nsDrafts.set(s,{schedId:s,days:new Map,failed:new Set});const o=this._nsPending;o.days.set(e,t),o.error=void 0,this.requestUpdate(),clearTimeout(this._nsTimer),n?this._nsFlush():this._nsTimer=setTimeout(()=>this._nsFlush(),700)}_nsFlush(){clearTimeout(this._nsTimer);const e=this._nsPending;if(!e||e.days.size===0)return;const{schedId:t,days:n}=e,s=[...n],o=this._schedName;this._nsChain=this._nsChain.then(async()=>{const i=s.filter(([r,c])=>n.get(r)===c);if(i.length===0)return;const a=()=>{for(const[r,c]of i)n.get(r)===c&&n.delete(r)},l=r=>{for(const[c]of i)e.failed.add(c);e.error=G(r)};try{const r=await this._commitSchedule(t,i.map(([c,d])=>[[c],d]),o);this._schedLoadedFor===t&&(this._schedWeek=r),a();for(const[c]of i)e.failed.delete(c);e.failed.size===0&&(e.error=void 0),await this._syncHolidayFor(t)}catch(r){r instanceof Fs||a(),l(r)}this.requestUpdate()})}_loadWeekAfterSave(e){this._nsChain.then(()=>this._loadWeek(e))}_nsClose(){this._nsFlush(),this._ns=Ut}_nestHistory(e){const t=this.hass;if(!t)return;const n=k("running_sensor",this._prefix,D(e.name)),s=new Date;s.setHours(0,0,0,0);const o=s.getTime();(this._rtLoadedFor!==n||this._rtLoadedDay!==o)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==o&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=n,this._rtLoadedDay=o,this._rtDays=void 0,queueMicrotask(()=>void Pa(t,n,10).then(l=>{this._rtLoadedFor===n&&(this._rtDays=l)})));const i=this._rtDays;if(!i)return;if(!i.ok)return{rows:[],error:i.error};const a=Number(t.states[k("runtime_today",this._prefix,D(e.name))]?.state);return{rows:i.rows.map(l=>(l.end??l.day+864e5)>Date.now()&&Number.isFinite(a)?{...l,hours:a}:l)}}_renderHistoryHead(e){const t=this.hass,n=D(e.name),s=Number(t.states[k("runtime_today",this._prefix,n)]?.state),o=this._rtDays?.ok?this._rtDays.rows:[],i=Date.now(),a=new Date;a.setHours(0,0,0,0);const r=o.find(m=>(m.end??a.getTime()+864e5)>i)?.start??a.getTime(),c=nl(t.states[k("runtime_model",this._prefix,n)]?.state),d=t.states[F("outdoor_daily_mean",this._prefix)]?.state,h=tl(s,Number(t.states[k("runtime_expected",this._prefix,n)]?.state),za(t,F("runtime_alert_margin",this._prefix))??20,(i-r)/36e5,{samples:c.n,scale:c.sc},d!=null&&Number.isFinite(Number(d))),p=this._runningExplain(e),u=m=>f`<button class=${this._rtRange===m?"on":""} aria-pressed=${this._rtRange===m?"true":"false"} @click=${()=>this._rtRange=m}>${m} days</button>`;return f`<div class="n-hhead">
      <span>Today <b>${Number.isFinite(s)?de(s):"\u2013"}</b>${h.label?f` <span class="verdict ${h.status}">· ${h.label}</span>`:_}${p?.reason?f` <span class="runchip" title=${p.title}>· ${p.label}</span>`:_}${p?.stale?f` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${p.stale}</span>`:_}</span>
      <span class="n-range">${u(10)}${u(30)}</span>
    </div>`}_nestNudge(e){const t=this._zone();if(!t||!this.hass)return;const n=this._roomControl(t),s=this._summary(t);if(s.setpoint!=null)return this._nudge(e);const o=this._nest.sel;if(!o||s.targetLow==null||s.targetHigh==null)return;const i=this.hass.states[t.entity]?.attributes,a=c=>ss(c+e,c,i?.min_temp,i?.max_temp),l=o==="low"?a(s.targetLow):s.targetLow,r=o==="high"?a(s.targetHigh):s.targetHigh;if(!(l===s.targetLow&&r===s.targetHigh)){if(n?.enabled)return n.holds?this._hold(t,n,o==="low"?"h":"c",o==="low"?l:r):void 0;r-l<ke(this._units()).gap||this._queueSet(t.entity,s.mode,{setpoint:null,targetLow:l,targetHigh:r})}}_render30(e,t){const n=this.hass;if(!n)return _;const s=k("runtime_mirror",this._prefix,D(e.name));if(!W(n,s))return f`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==s||this._rt30LoadedDay!==t)&&(this._rt30LoadedFor=s,this._rt30LoadedDay=t,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void Fa(n,s,30).then(u=>{this._rt30LoadedFor===s&&this._rt30LoadedDay===t&&(this._rt30=u)})));const o=this._rt30;if(!o)return f`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!o.ok)return f`<p class="rt-fail">
        Could not read long-term statistics, so the 30-day view is unknown rather than empty.
        ${o.error}
        <button
          class="chip"
          style="margin-left:6px;"
          @click=${()=>{this._rt30LoadedFor=void 0,this._rt30=void 0}}
        >
          Retry
        </button>
      </p>`;if(!o.statsKnown)return f`<p class="muted" style="font-size:11px;margin:6px 0;">
        Home Assistant holds no long-term statistics for this zone's runtime mirror yet. It
        writes them hourly once the sensor exists with <code>state_class: measurement</code>;
        if this persists past a day, check the sensor under Developer tools.
      </p>`;const i=pa(o.rows);if(!i)return f`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const a=ha(i.max),l=u=>Math.max(0,Math.min(100,u/a*100)),r=u=>new Date(u).toLocaleDateString(void 0,{month:"short",day:"numeric"}),c=o.rows.length,d=this._rt30Sel===void 0?-1:o.rows.findIndex(u=>u.day===this._rt30Sel),h=d>=0?o.rows[d]:void 0,p=d<0?"":d<4?"left":d>c-5?"right":"center";return f`
      <div class="chart30">
        ${h?f`<div
              class="bubble30 ${p}"
              style="left: calc((100% - 30px) * ${((d+.5)/Math.max(c,1)).toFixed(4)})"
              role="status"
            >
              ${r(h.day)} · ${de(h.hours)}
            </div>`:_}
        <div class="cols" role="group" aria-label="Daily runtime, last ${i.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${de(a)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${de(a/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(i.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${o.rows.map(u=>f`<button
              class="col ${this._rt30Sel===u.day?"sel":""}"
              title="${r(u.day)}: ${de(u.hours)}"
              aria-label="${r(u.day)}: ${de(u.hours)}"
              aria-pressed=${this._rt30Sel===u.day?"true":"false"}
              style="height: ${Math.max(6,l(u.hours)/100*64).toFixed(0)}px"
              @click=${()=>this._rt30Sel=this._rt30Sel===u.day?void 0:u.day}
            ></button>`)}
        </div>
      </div>
      <div class="axis axis30">
        <span>${r(i.first)}</span>
        <span>${r(i.last)}</span>
      </div>
      <p class="muted" style="font-size:11px;margin:6px 0 0;">
        ${i.count} of 30 days · Avg <b class="rt-b">${de(i.avg)}</b> ·
        Max <b class="rt-b">${de(i.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${i.count<30?f` · statistics begin ${r(i.first)}`:_}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(e,t){if(this._rtDaysOpen.has(t)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(a=>a!==t)),this._rtDayErr.has(t)){const a=new Map(this._rtDayErr);a.delete(t),this._rtDayErr=a}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(t);const n=this._rtDays?.ok?this._rtDays.rows.find(a=>a.day===t):void 0,s=new Date(t);s.setDate(s.getDate()+1);const o=n?.start??t,i=n?.end??s.getTime();if(!(this._rtDayCache.has(t)&&i<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(t);try{const a=D(e.name),l=k("running_sensor",this._prefix,a),r=Math.min(i,Date.now()),[c,d]=await Promise.all([as(this.hass,l,o,r),as(this.hass,e.entity,o,r,"temperature")]),h=o;if(!c.ok){this._rtDaysOpen.has(t)&&(this._rtDayErr=new Map(this._rtDayErr).set(t,c.error));return}const p=c.rows,u=d.ok?d.rows:[],m={segs:fo(p,h,r),bubs:ia(u),start:h,end:i};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(t,m)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(a=>a!==t))}}}_renderDayDetail(e){if(this._rtDayLoading.has(e))return f`<p class="muted" style="font-size:11px;">Loading day…</p>`;const t=this._rtDayErr.get(e);if(t!==void 0)return f`<p class="rt-fail">
        Could not read this day's history, so it is unknown rather than a day with no
        runs. ${t}
      </p>`;const n=this._rtDayCache.get(e);return n?f`
      <div class="daydetail">
        <div class="bubblerow">
          ${n.bubs.slice(0,12).map(s=>{const o=(s.t-n.start)/(n.end-n.start)*100;return f`<span class="bubble" style="left: ${o.toFixed(1)}%"
              >${Math.round(s.value)}</span
            >`})}
        </div>
        <div class="segtrack">
          ${n.segs.map(s=>{const{left:o,width:i}=aa(s,n.start,n.end);return f`<span
              class="seg"
              style="left: ${o.toFixed(2)}%; width: ${Math.max(.4,i).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:_}_liveMode(e){const t=this.hass?.states[e.entity]?.state;return q(e).find(n=>n===t)??null}_viewMode(e){const t=q(e),n=e.name?this._modeTab.get(D(e.name)):void 0;if(n&&t.includes(n))return n;const s=this._schedLoadedFor;if(s&&e.name&&this._nsPending?.schedId===s&&this._nsPending.days.size>0){const o=D(e.name),i=t.find(a=>s===X(this._prefix,o,a)||s===V(this._prefix,o,a));if(i)return i}return this._liveMode(e)??t[0]??null}_scheduleEntityId(e){const t=this._viewMode(e);if(!t||!e.name)return null;const n=D(e.name);return this._schedTarget==="holiday"&&this._holidayEditable(e)?V(this._prefix,n,t):X(this._prefix,n,t)}_holidayExplain(e,t){const n=new Date().toLocaleDateString(void 0,{weekday:"long"}),s=!!this._offPeakState()?.active;return s&&this._holidayInUse(e)?f`Today is an off-peak holiday, so this zone is running
        <b>${S._describeSource(t)}</b> instead of its normal ${n} rows.`:s&&Ee(t)?f`Today is an off-peak holiday. This zone is set to <b>${t}</b>, but that
        holiday schedule has no rows right now, so it runs its normal ${n} rows.`:s?f`Today is an off-peak holiday. This zone is on <b>${t}</b>, so it runs its
        normal ${n} rows below, as written - working as intended.`:Ee(t)?f`On off-peak holidays this zone runs ${S._describeSource(t)}.`:f`On off-peak holidays this zone runs the rows of the weekday it falls on (${t}), as written.`}static _describeSource(e){return e===ue?"its custom holiday rows":e.endsWith(" rows")?`the ${e.toLowerCase()}`:`${e}'s rows`}_holidaySource(e){if(!this.hass||!e.name)return;const t=k("holiday_source",this._prefix,D(e.name)),n=this.hass.states[t]?.state;return typeof n=="string"?n:void 0}_holidayEditable(e){const t=this._viewMode(e);return!this.hass||!t||!e.name?false:this._holidaySource(e)===ue&&W(this.hass,V(this._prefix,D(e.name),t))}_inForce(e){const t={holidayRows:false,block:null,setpoint:null},n=this._liveMode(e);if(!this.hass||!n||!e.name)return t;const s=D(e.name);return Ci({offPeakActive:!!this._offPeakState()?.active,source:this._holidaySource(e),holiday:this.hass.states[V(this._prefix,s,n)]?.attributes,rows:this.hass.states[X(this._prefix,s,n)]?.attributes})}_holidayInUse(e){return this._inForce(e).holidayRows}async _loadWeek(e){if(!this.hass)return;const t=this._scheduleEntityId(e);if(!t||!W(this.hass,t)){this._schedWeek=void 0;return}this._schedBusy=true;try{const n=await jt(this.hass,t);if(this._schedLoadedFor!==t)return;n&&(this._schedWeek=n.week,this._schedName=n.name??""),this._schedError=this._schedWeek?void 0:"Could not load schedule config.";const s=this._viewMode(e),o=s&&e.name?V(this._prefix,D(e.name),s):null;if(o&&t!==o&&W(this.hass,o)){const i=await jt(this.hass,o);if(this._schedLoadedFor!==t)return;this._holidayWeek=i?.week??void 0}else this._holidayWeek=t===o?n?.week:void 0}catch(n){this._schedLoadedFor===t&&(this._schedError=G(n))}finally{this._schedBusy=false}}_clearSchedEdit(){this._schedNotice=void 0,this._schedError=void 0,this._nsPending?.days.size===0&&this._nsDrafts.delete(this._nsPending.schedId)}async _commitSchedule(e,t,n){const s=await jt(this.hass,e);if(!s)throw new Fs("the stored schedule could not be read, so nothing was written.");let o=s.week;for(const[i,a]of t)o=Ar(o,i,a);return await os(this.hass,e,o,s.name??n),o}async _syncHolidayFor(e){const t=this._config;if(!this.hass||!t||!ne(t.features))return;const n=Re(e,this._prefix,t.zones.map(i=>D(i.name)),[...Z]);if(n?.cls!=="zone_schedule"||!n.zone||!n.season)return;const s=await Vt(this.hass,this._prefix,[{zone:n.zone,mode:n.season}]),o=Jt(s.filter(i=>i.status!=="unchanged"));o&&this._schedLoadedFor===e&&(this._schedNotice=`Off-peak holiday rows: ${o}.`),this._schedLoadedFor===e&&await this._loadWeek(this._zone())}_holidayPairs(){const e=this._config;if(!e||!ne(e.features))return[];let t;try{t=this._provisionInput().zones}catch{return[]}return t.flatMap(n=>q(n).map(s=>({zone:n.slug,mode:s})))}async _syncAllHolidays(e){if(!this.hass)return null;const t=this._holidayPairs();if(t.length===0)return null;const n=await Vt(this.hass,this._prefix,t),s=Jt(n.filter(o=>o.status!=="unchanged"&&o.status!=="custom"));return this._holidayNotice=s?`${e}: ${s}.`:void 0,s}get _nsPending(){return this._nsDrafts.get(this._schedLoadedFor??"")}_draftError(){return this._nsPending?.error}_offPeakState(){const e=ne(this._config?.features);if(!e||!this.hass)return null;const t=this.hass.states[e.entity]?.state==="on",n=Date.parse(this.hass.states[F("off_peak_paused_on",this._prefix)]?.state??""),s=Number.isFinite(n)&&new Date(n).toDateString()===new Date().toDateString();return{on:t,paused:s,active:t&&!s}}async _toggleOffPeakPause(e){if(!this.hass)return;const t=F("off_peak_paused_on",this._prefix);if(W(this.hass,t)&&!(!e&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:t,value:e?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(e,t){const n=`Replace ${e.name}'s custom holiday rows?

Switching to ${t} rewrites its holiday schedules from the schedule rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(n)}catch{return true}}_confirmPause(){const t=(this._config?.zones??[]).filter(i=>i.name&&Ee(this._holidaySource(i))).map(i=>`${i.name} (following ${S._describeSource(this._holidaySource(i)??"")})`),n=new Date().toLocaleDateString(void 0,{weekday:"long"}),s=t.length===0?`Off-peak pauses for every zone until midnight. No zone is following holiday rows right now, so the thermostats keep their normal ${n} rows either way.`:t.length===1?`Off-peak pauses for every zone until midnight: ${t[0]} goes back to its normal ${n} rows.`:`Off-peak pauses for every zone until midnight: ${t.join(", ")} go back to their normal ${n} rows.`,o=`Treat today as a normal ${n}?

${s}

Tap the chip again to resume.`;try{return window.confirm(o)}catch{return true}}_dpEdit(e){this._dpRows=e,this._dpDirty=true}async _fetchDaypartItem(e){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const t=k("sensor_schedule",this._prefix,e).split(".")[1],s=(await this.hass.callWS({type:"schedule/list"})).find(o=>o.id===t);if(!s)throw new Error(`The sensor schedule (${t}) could not be read - not saving anything.`);return s}async _loadDayparts(e){this._dpZone=e,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false,this._dpNotice=this._dpDirty?"Unsaved sensor schedule edits for the other zone were discarded.":void 0,this._dpDirty=false;try{const t=await this._fetchDaypartItem(e),n=ol(t.monday??[]);if(this._dpZone!==e)return;this._dpRows=n,this._dpStored=He(t),this._dpNonUniform=js(t)}catch(t){this._dpZone===e&&(this._dpError=G(t))}}async _saveDayparts(e){if(!this.hass||!this._dpRows)return;let t;try{t=al(sl(this._dpRows))}catch(s){this._dpError=G(s);return}this._dpSaving=true,this._dpError=void 0;const n=this._dpRows;try{const s=k("sensor_schedule",this._prefix,e),o=await this._fetchDaypartItem(e);if(this._dpStored!==void 0&&He(o)!==this._dpStored){this._dpStored=He(o),this._dpNonUniform=js(o),this._dpError="This schedule was changed elsewhere since it was opened. Nothing was saved. Save again to replace it with the rows below.";return}await os(this.hass,s,t,String(o.name??s.split(".")[1])),this._dpStored=await this._fetchDaypartItem(e).then(He,()=>He(t)),this._dpRows===n&&(this._dpNonUniform=false,this._dpDirty=false)}catch(s){this._dpError=G(s)}finally{this._dpSaving=false}}_renderDayparts({slug:e,rooms:t}){return this._dpZone!==e?(queueMicrotask(()=>{this._dpZone!==e&&this._loadDayparts(e)}),f`<p class="muted pad">Loading…</p>`):this._dpRows?f`
      <p class="setup-sub">
        Room by time of day. When a daypart starts, the zone runs on that room; outside every
        daypart it uses the thermostat. A pick on the main screen lasts until the next daypart.
      </p>
      ${this._dpNotice?f`<p class="unsavedhint">${this._dpNotice}</p>`:_}
    <div class="dprows">
      ${this._dpError?f`<p class="steerrefusal">${this._dpError}</p>`:_}
      ${this._dpNonUniform?f`<p class="steerrefusal">
            This schedule currently differs between days (edited outside the card).
            Saving applies the rows below to EVERY day.
          </p>`:_}
      ${this._dpRows.map((n,s)=>f`
          <div class="dprow">
            <span class="dptimes">
              <input
                type="time"
                class="dpfrom"
                title="From"
                .value=${n.from}
                @change=${o=>{const i=[...this._dpRows];i[s]={...i[s],from:o.target.value||"00:00"},this._dpEdit(i)}}
              />
              <span class="dparrow" aria-hidden="true">→</span>
              <input
                type="time"
                class="dpto"
                title="To - leave blank to run until the next daypart"
                .value=${n.to??""}
                @change=${o=>{const i=[...this._dpRows],a=o.target.value,{to:l,...r}=i[s];i[s]=a?{...r,to:a}:r,this._dpEdit(i)}}
              />
            </span>
            <select
              @change=${o=>{const i=[...this._dpRows];i[s]={...i[s],sensor:o.target.value},this._dpEdit(i)}}
            >
              <option value="thermostat" ?selected=${n.sensor==="thermostat"}>Thermostat</option>
              ${t.map(o=>f`<option .value=${o.entity} ?selected=${n.sensor===o.entity}>
                  ${o.label}
                </option>`)}
            </select>
            <button
              class="chip steercancel"
              title="Remove this daypart"
              @click=${()=>this._dpEdit(this._dpRows.filter((o,i)=>i!==s))}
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
    `:this._dpError?f`<p class="steerrefusal">${this._dpError}</p>`:f`<p class="muted pad">Loading…</p>`}_runningExplain(e){const t=this.hass,n=typeof e.power_entity=="string"&&e.power_entity.trim()?e.power_entity.trim():void 0;if(!t||!n||!e.name)return null;const s=D(e.name),o=(p,u)=>{const m=Number(t.states[p]?.state);return Number.isFinite(m)?m:u},i=Rn(e.running)??{},a=Ge(this._config?.features?.run_trend_minutes)??bt,l=Ea(t,{running:k("running_sensor",this._prefix,s),climate:e.entity,power:n,trend:k("room_trend",this._prefix,s),windowMinutesForRate:a,thresholds:{powerW:i.power_w??o(F("run_power_w",this._prefix),100),deltaDeg:i.delta_deg??o(F("run_delta_deg",this._prefix),1),trendRate:i.trend_rate??o(F("run_trend_rate",this._prefix),.5)},windowMinutes:a}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",c=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",d=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",h=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:c,title:d,stale:h}}_switchSchedTarget(e){e!==this._schedTarget&&(this._schedTarget=e)}};S.styles=[yr,Hr,St`
    .setup .chip.setupgo, .n-root .n-pad .chip.setupgo {
      display: block;
      width: 100%;
      margin: 4px 0 8px;
      padding: 9px 12px;
      font-size: 13px;
      font-weight: 600;
      background: var(--mzcs-accent);
      border-color: var(--mzcs-accent);
      color: #fff;
    }
    :host{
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
    ha-card{
      background: var(--mzcs-bg);
    }
    .wrap{
      padding: 12px;
      color: var(--mzcs-text);
    }

    .status{
      margin: 0;
      font-size: 12px;
      color: var(--mzcs-text-dim);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .chips{
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .chip{
      padding: 6px 12px;
      border-radius: 14px;
      background: var(--mzcs-chip);
      border: 0.5px solid var(--mzcs-border);
      color: var(--mzcs-text-dim);
      font-size: 12px;
      cursor: pointer;
    }
    .chip.mode-on{
      background: var(--mzcs-accent);
      border-color: var(--mzcs-accent);
      color: #fff;
    }
    .chip.eco{
      border-color: var(--mzcs-good);
      color: var(--mzcs-good);
    }

    .muted{
      color: var(--mzcs-text-dim);
    }

    .setup{
      display: flex;
      flex-direction: column;
      gap: 8px;
      align-items: flex-start;
    }
    /* Entity ids and the log's snapshot lines have no spaces to break at. */
    .setup-sub, .setup-err, .plan-list{
      overflow-wrap: anywhere;
    }
    /* Thumb-sized, not text-sized. */
    .setup .chip, .setup .cfgtab{
      min-height: 36px;
      min-width: 36px;
      border-radius: 18px;
    }
    .setup .managerow input, .setup .managerow select{
      min-height: 34px;
    }
    .setup-title{
      margin: 0;
      font-size: 14px;
      font-weight: 500;
    }
    .setup-sub{
      margin: 0;
      font-size: 12px;
      color: var(--mzcs-text-dim);
    }
    .setup-err{
      color: var(--mzcs-bad);
      font-size: 12px;
    }
    .planwrap{
      width: 100%;
      box-sizing: border-box;
      max-height: 320px;
      overflow-y: auto;
      border: 0.5px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 8px 10px;
    }
    .plan-h{
      margin: 6px 0 2px;
      font-size: 13px;
      font-weight: 500;
    }
    .plan-h.del{
      color: var(--mzcs-bad);
    }
    .plan-h.quiet{
      color: var(--mzcs-text-dim);
      font-weight: 400;
    }
    .plan-list{
      margin: 0 0 4px;
      padding-left: 18px;
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .plan-list.del li{
      color: var(--mzcs-bad);
    }
    .cwwrap{
      width: 100%;
      box-sizing: border-box;
      border: 0.5px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 8px 10px;
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      align-items: flex-start;
    }
    .cw-h{
      margin: 2px 0 0;
      font-size: 13px;
      font-weight: 500;
    }
    .cw-h.bad{
      color: var(--mzcs-bad);
    }
    .cw-h.warn{
      color: var(--mzcs-warn);
    }
    .cw-h.ok{
      color: var(--mzcs-text-dim);
      font-weight: 400;
    }
    .cw-list{
      margin: 0;
      padding-left: 18px;
      font-size: 11px;
      width: 100%;
      box-sizing: border-box;
    }
    .cw-list li{
      margin-bottom: 3px;
    }
    .cw-src{
      display: block;
      color: var(--mzcs-text);
      word-break: break-word;
    }
    .cw-det{
      display: block;
      color: var(--mzcs-text-dim);
      word-break: break-word;
    }
    .cw-foot{
      margin: 2px 0 0;
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .applyrow{
      display: flex;
      gap: 8px;
      margin-top: 4px;
    }
    
    .chip.danger{
      background: var(--mzcs-bad);
      border-color: var(--mzcs-bad);
      color: #fff;
    }
    .plan-list.exec-log{
      max-height: 160px;
      overflow-y: auto;
      width: 100%;
      box-sizing: border-box;
    }

    .sethead{
      margin: 8px 0 2px;
      font-size: 12px;
      font-weight: 500;
    }
    .today{
      font-size: 10px;
      color: var(--mzcs-accent);
      font-weight: 400;
    }

    .pad{
      padding: 8px 12px;
    }
    
    .managerow{
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      font-size: 12px;
      padding: 3px 0;
    }
    .rt-b{
      color: var(--mzcs-text);
      font-weight: 500;
    }
    .verdict.normal{
      color: var(--mzcs-good);
    }
    .verdict.high{
      color: var(--mzcs-warn);
    }
    .verdict.learning{
      color: var(--mzcs-text-dim);
    }
    .cols{
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 64px;
    }
    .col{
      flex: 1;
      border-radius: 2px 2px 0 0;
      background: var(--mzcs-accent);
      display: block;
    }
    /* Backlog 60: the 30-day chart's axis, average line and value bubble. */
    .chart30{
      position: relative;
      padding-top: 20px;
    }
    .chart30 .cols{
      position: relative;
      padding-right: 30px;
      min-width: 0;
    }
    .chart30 button.col{
      background: var(--mzcs-accent);
      border: 0;
      padding: 0;
      margin: 0;
      min-width: 2px;
      cursor: pointer;
      font: inherit;
    }
    .chart30 button.col.sel{
      background: var(--mzcs-text);
    }
    .chart30 .gl{
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1px dashed var(--mzcs-border);
      pointer-events: none;
    }
    .chart30 .gl.base{
      border-top-style: solid;
    }
    .chart30 .gl i{
      position: absolute;
      right: 0;
      top: -6px;
      font-style: normal;
      font-size: 9px;
      line-height: 12px;
      color: var(--mzcs-text-dim);
      white-space: nowrap;
    }
    .chart30 .avg30{
      position: absolute;
      left: 0;
      right: 30px;
      border-top: 2px dashed var(--mzcs-text-dim);
      opacity: 0.9;
      pointer-events: none;
    }
    .bubble30{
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
    .bubble30.center{
      transform: translateX(-50%);
    }
    .bubble30.right{
      transform: translateX(-100%);
    }
    .axis30{
      padding-right: 30px;
    }

    .daydetail{
      padding: 14px 2px 6px;
    }
    .bubblerow{
      position: relative;
      height: 14px;
    }
    .bubble{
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
    .segtrack{
      position: relative;
      height: 12px;
      border-radius: 6px;
      background: var(--mzcs-track);
      overflow: hidden;
    }
    .seg{
      position: absolute;
      top: 0;
      height: 12px;
      background: var(--mzcs-accent);
      display: block;
    }
    .axis{
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: var(--mzcs-text-dim);
      margin-top: 2px;
    }
    .managerow.master{
      font-weight: 500;
    }
    .swatch{
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      margin-right: 6px;
      vertical-align: -1px;
    }
    .managerow input[type='color']{
      width: 44px;
      height: 26px;
      padding: 1px;
    }
    .chip.togg{
      min-width: 44px;
    }
    .chip.togg.on{
      background: var(--mzcs-good);
      border-color: var(--mzcs-good);
      color: #fff;
    }
    .setuphead{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 8px;
    }
    .setrow{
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
    .setrow .l{
      display: block;
      font-weight: 600;
    }
    .setrow .d{
      display: block;
      font-size: 12px;
      opacity: 0.7;
    }
    .setrow.danger .l{
      color: #ff8a80;
    }
    .setline{
      font-size: 12px;
      opacity: 0.7;
      margin: 8px 0 0;
    }
    .zstatus{
      font-size: 12px;
      line-height: 1.4;
      opacity: 0.7;
      margin: 0 0 6px;
    }
    .modetabs{
      display: flex;
      gap: 6px;
      margin: 8px 0;
    }
    .modetabs button{
      flex: 1;
      min-height: 36px;
      font: inherit;
      font-size: 13px;
      color: inherit;
      background: var(--mzcs-track);
      border: 1px solid transparent;
      border-radius: 999px;
      cursor: pointer;
      opacity: 0.75;
    }
    .modetabs button.on{
      opacity: 1;
      border-color: currentColor;
      font-weight: 500;
    }
    .nowdot{
      display: inline-block;
      width: 7px;
      height: 7px;
      margin-left: 6px;
      border-radius: 50%;
      background: var(--mzcs-good);
      vertical-align: middle;
    }
    .modenote{
      font-size: 12px;
      line-height: 1.45;
      opacity: 0.8;
      margin: 4px 0 8px;
    }
    .schedtabs{
      display: flex;
      margin: 0 0 8px;
      border-bottom: 1px solid var(--mzcs-track);
    }
    .schedtabs button{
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
    .schedtabs button.on{
      opacity: 1;
      border-bottom: 2px solid currentColor;
    }
    .danger-lead{
      border-left: 2px solid var(--mzcs-bad);
      padding-left: 8px;
    }
    .confirmrow{
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin: 8px 0;
      font-size: 12px;
      color: var(--mzcs-muted);
    }
    .confirmrow code{
      color: var(--mzcs-text);
      background: var(--mzcs-track);
      border-radius: 4px;
      padding: 1px 4px;
    }
    .confirmrow input{
      background: var(--mzcs-track);
      border: 1px solid var(--mzcs-bad);
      border-radius: 6px;
      color: var(--mzcs-text);
      padding: 6px 8px;
      font-size: 13px;
    }
    .objrow{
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
    .objname{
      font-size: 13px;
      color: var(--mzcs-text);
    }
    .objid{
      grid-column: 1;
      font-size: 10px;
      color: var(--mzcs-muted);
      word-break: break-all;
    }
    .objstat{
      grid-row: 1 / span 2;
      grid-column: 2;
      justify-self: end;
      align-self: center;
      font-size: 10px;
      border-radius: 999px;
      padding: 2px 7px;
      white-space: nowrap;
    }
    .objstat.ok{
      background: var(--mzcs-good);
      color: #16202a;
    }
    .objstat.warn{
      background: var(--mzcs-warn);
      color: #16202a;
    }
    .objstat.del{
      background: var(--mzcs-bad);
      color: #fff;
    }

    .runchip{
      font-size: 11px;
      color: var(--mzcs-text-dim);
    }
    .runchip.stale{
      color: var(--mzcs-warn);
    }
    .managerow select.holsel{
      width: auto;
      max-width: 60%;
    }

    .steerrefusal{
      margin: 6px 0 0;
      font-size: 11px;
      color: var(--mzcs-warn);
    }
    .dprows{
      background: var(--mzcs-surface);
      border: 1px solid var(--mzcs-border);
      border-radius: 10px;
      padding: 10px;
      margin: 4px 0 8px;
    }
    .dprow{
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 4px 0;
    }
    .dprow input,
    .dprow select{
      background: var(--mzcs-track);
      color: var(--mzcs-text);
      border: 1px solid var(--mzcs-border);
      border-radius: 6px;
      padding: 4px 6px;
      min-width: 0;
    }
    /* Backlog 61: from -> to -> room. The two times stay on one line; the room
       select (with its remove button) wraps under them at 300 px. */
    .dprow{
      flex-wrap: wrap;
    }
    .dptimes{
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: 0 0 auto;
    }
    .dprow select{
      flex: 1 1 120px;
    }
    .dparrow{
      color: var(--mzcs-text-dim);
      font-size: 12px;
    }
    .cfgcallout{
      background: var(--mzcs-surface);
      border: 1px solid var(--mzcs-accent);
      border-radius: 10px;
      padding: 8px 10px;
      font-size: 12px;
      color: var(--mzcs-text);
      margin: 0 0 8px;
    }
    .cfgtabs{
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 0 0 8px;
    }
    .cfgtab{
      background: var(--mzcs-chip);
      color: var(--mzcs-text-dim);
      border: 1px solid var(--mzcs-border);
      border-radius: 999px;
      padding: 3px 10px;
      font-size: 11px;
      cursor: pointer;
    }
    .cfgtab.on{
      background: var(--mzcs-accent);
      color: #16202a;
      border-color: var(--mzcs-accent);
    }
    .cfgrow{
      padding: 6px 2px;
      border-bottom: 1px solid var(--mzcs-track);
    }
    .cfgmain{
      display: flex;
      justify-content: space-between;
      gap: 10px;
      align-items: baseline;
    }
    .cfglabel{
      color: var(--mzcs-text);
      font-size: 13px;
    }
    .cfgvalue{
      color: var(--mzcs-text-dim);
      font-size: 12px;
      text-align: right;
      overflow-wrap: anywhere;
    }
    .cfgdetail{
      margin: 2px 0 0;
      font-size: 11px;
      color: var(--mzcs-text-dim);
      overflow-wrap: anywhere;
    }
    .unsavedhint{
      font-size: 11px;
      margin: 4px 2px 0;
      color: var(--mzcs-warn);
    }
    .rt-fail{
      font-size: 11px;
      margin: 6px 0;
      color: var(--mzcs-warn);
    }
    .diagopt{
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12.5px;
      color: var(--mzcs-text-dim);
      margin: 6px 0;
    }
    .diagbox{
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

    .managerow input,
    .managerow select{
      width: 90px;
      background: var(--mzcs-track);
      border: 0.5px solid var(--mzcs-border);
      border-radius: 6px;
      color: var(--mzcs-text);
      padding: 4px 6px;
      font-size: 12px;
    }
  `];R([kn({attribute:false})],S.prototype,"hass",2);R([T()],S.prototype,"_config",2);R([T()],S.prototype,"_zoneIndex",2);R([T()],S.prototype,"_nest",2);R([T()],S.prototype,"_setupOpen",2);R([T()],S.prototype,"_schedWeek",2);R([T()],S.prototype,"_schedError",2);R([T()],S.prototype,"_schedBusy",2);R([T()],S.prototype,"_schedNotice",2);R([T()],S.prototype,"_schedTarget",2);R([T()],S.prototype,"_modeTab",2);R([T()],S.prototype,"_holidayWeek",2);R([T()],S.prototype,"_holidayNotice",2);R([T()],S.prototype,"_rtRange",2);R([T()],S.prototype,"_rt30",2);R([T()],S.prototype,"_rt30Sel",2);R([T()],S.prototype,"_rtDays",2);R([T()],S.prototype,"_rtDayErr",2);R([T()],S.prototype,"_rtDaysOpen",2);R([T()],S.prototype,"_rtDayLoading",2);R([T()],S.prototype,"_dryRun",2);R([T()],S.prototype,"_dryRunError",2);R([T()],S.prototype,"_dryRunning",2);R([T()],S.prototype,"_cwScan",2);R([T()],S.prototype,"_cwScanning",2);R([T()],S.prototype,"_cwError",2);R([T()],S.prototype,"_execConfirm",2);R([T()],S.prototype,"_execRunning",2);R([T()],S.prototype,"_execLog",2);R([T()],S.prototype,"_execResult",2);R([T()],S.prototype,"_tdArmed",2);R([T()],S.prototype,"_tdRunning",2);R([T()],S.prototype,"_setupTab",2);R([T()],S.prototype,"_tdAsk",2);R([T()],S.prototype,"_tdConfirm",2);R([T()],S.prototype,"_diagText",2);R([T()],S.prototype,"_diagTextHasIds",2);R([T()],S.prototype,"_diagIds",2);R([T()],S.prototype,"_diagStatus",2);R([T()],S.prototype,"_objects",2);R([T()],S.prototype,"_objectsLoading",2);R([T()],S.prototype,"_objectsError",2);R([T()],S.prototype,"_cmdError",2);R([T()],S.prototype,"_configTab",2);R([T()],S.prototype,"_themeError",2);R([T()],S.prototype,"_schedTab",2);R([T()],S.prototype,"_ns",2);R([T()],S.prototype,"_dpZone",2);R([T()],S.prototype,"_dpRows",2);R([T()],S.prototype,"_dpSaving",2);R([T()],S.prototype,"_dpError",2);R([T()],S.prototype,"_dpNonUniform",2);R([T()],S.prototype,"_dpNotice",2);S=R([Zs(xn)],S);window.customCards=window.customCards??[];window.customCards.push({type:xn,name:Ys,description:"Multi-zone climate view for 1-4 zones with per-mode scheduling, fan timers, and runtime history."});function Pl(e){return/_temperature$/.test(e)?e.replace(/_temperature$/,"_last_seen"):null}function Uo(e,t){const n=Pl(t);if(!n)return null;const s=e.states[n];return!s||s.attributes.device_class!=="timestamp"||s.state==="unavailable"||s.state==="unknown"||!s.state?null:n}function Bo(e,t,n=new Set){const s=[];return e.forEach((o,i)=>{for(const a of J(o.room_sensors)){if(a.last_seen||n.has(a.entity))continue;const l=Uo(t,a.entity);l&&s.push({zoneIndex:i,sensorEntity:a.entity,lastSeen:l})}}),s}function Fl(e,t,n,s=new Set){const o=new Set(t.map(a=>`${a.sensorEntity}|${a.lastSeen}`)),i=Bo(e,n,s).filter(a=>o.has(`${a.sensorEntity}|${a.lastSeen}`));return i.length===0?e:e.map((a,l)=>{const r=i.filter(d=>d.zoneIndex===l);if(r.length===0)return a;let c=a.room_sensors;for(const d of r)c=Ko(c,d.sensorEntity,d.lastSeen);return{...a,room_sensors:c}})}function Ko(e,t,n){return(e??[]).map(s=>{if(s==null||typeof s!="string"&&typeof s.entity!="string")return s;const o=typeof s=="string"?{entity:s}:s;return o.entity!==t?s:tn({...o,last_seen:n??void 0})})}var jl=Object.defineProperty,Hl=Object.getOwnPropertyDescriptor,Ne=(e,t,n,s)=>{for(var o=s>1?void 0:s?Hl(t,n):t,i=e.length-1,a;i>=0;i--)(a=e[i])&&(o=(s?a(t,n,o):a(o))||o);return s&&o&&jl(t,n,o),o};let Qt=null;function Wl(){return Qt||(Qt=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),Qt}let le=class extends Ae{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(e){let t;try{t=zt(e)}catch{t=e}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...t,type:e.type,prefix:t.prefix??"climate",zones:t.zones??[],weather_entity:t.weather_entity,features:{...t.features,fan_timer:t.features?.fan_timer??[15,30,60],anomaly_alerts:t.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),Wl().then(()=>{this._ready=true})}_emit(e){this._config&&(this._config={...this._config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_renderZoneModes(e,t){const n=q(t);return f`<div class="moderow">
      <span>Schedules for</span>
      ${Z.map(s=>f`<label
          ><input
            type="checkbox"
            .checked=${n.includes(s)}
            @change=${o=>{const i=this._config?.zones?.[e];if(!i)return;const a=new Set(q(i));o.target.checked?a.add(s):a.delete(s);const l=Z.filter(r=>a.has(r));this._setZone(e,{modes:l.length===Z.length?void 0:l})}}
          />${ie[s]}</label
        >`)}
      ${n.length===0?f`<p class="hint">No schedules: the card never sets this zone's temperature.</p>`:_}
    </div>`}_zoneIsSetUp(e){return on(Object.keys(this.hass?.states??{}),this._config?.prefix??"climate",D(e))}_pickThermostat(e,t){const n=this._config?.zones??[],s=n[e],o=this.hass?.states[t]?.attributes?.friendly_name,i=typeof o=="string"?o.trim():"",a=!s?.name||/^Zone \d+$/.test(s.name),l=!!D(i)&&!nn.has(D(i))&&!n.some((r,c)=>c!==e&&D(r.name)===D(i));this._setZone(e,a&&l&&!this._zoneIsSetUp(s?.name??"")?{entity:t,name:i}:{entity:t})}_setZone(e,t){const n=(this._config?.zones??[]).map((s,o)=>o===e?{...s,...t}:s);this._emit({zones:n})}_selector(e,t,n,s){if(!this._ready||!customElements.get("ha-selector")){const o=!!e.entity?.multiple;return f`<input
        .value=${Array.isArray(t)?t.join(", "):typeof t=="string"?t:""}
        placeholder=${s??""}
        @change=${i=>{const a=i.target.value;n(o?a.split(",").map(l=>l.trim()).filter(Boolean):a)}}
      />`}return f`<ha-selector
      .hass=${this.hass}
      .selector=${e}
      .value=${t}
      .label=${s}
      @value-changed=${o=>n(o.detail.value)}
    ></ha-selector>`}_applyLastSeen(e,t,n){const s=this._config?.zones?.[e];s&&(n?this._clearedLastSeen.delete(t):this._clearedLastSeen.add(t),this._setZone(e,{room_sensors:Ko(s.room_sensors,t,n)}))}_renderLastSeenField(e,t,n){const s=!n&&this.hass?Uo(this.hass,t):null;return f`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},n??"",o=>this._applyLastSeen(e,t,String(o??"").trim()||null),"Last-seen entity (optional)")}
        ${s?f`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(e,t,s)}
            >
              Use ${s}
            </button>`:_}
      </div>
    `}_renderBulkLastSeen(e){const t=this.hass;return!t||e.every(n=>J(n.room_sensors).length===0)?_:this._bulkLastSeen===null?f`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=Bo(e,t,this._clearedLastSeen)}}
      >
        Find last-seen entities
      </button>`:this._bulkLastSeen.length===0?f`<p class="muted">
        No matching last-seen entities for the unassigned room sensors.
        <button class="link" @click=${()=>this._bulkLastSeen=null}>Close</button>
      </p>`:f`
      <div class="bulkpreview">
        <p class="muted">Applying will set:</p>
        ${this._bulkLastSeen.map(n=>f`<p class="bulkrow">${n.sensorEntity} &rarr; ${n.lastSeen}</p>`)}
        <span>
          <button class="link" @click=${()=>this._applyBulkLastSeen()}>Apply</button>
          <button class="link danger" @click=${()=>this._bulkLastSeen=null}>Cancel</button>
        </span>
      </div>
    `}_applyBulkLastSeen(){const e=this._bulkLastSeen??[],t=this.hass;this._bulkLastSeen=null,!(!t||e.length===0)&&this._emit({zones:Fl(this._config?.zones??[],e,t,this._clearedLastSeen)})}render(){const e=this._config;if(!e)return _;const t=e.zones??[];return f`
      <div class="ed">
        <h4>Zones (1-4)</h4>
        ${ho(t).map(n=>f`<p class="bad">${po(n)}</p>`)}
        ${t.map((n,s)=>f`
            <div class="zone">
              <div class="zonehead">
                <span>Zone ${s+1}</span>
                <button
                  class="link danger"
                  @click=${()=>{this._zoneNameErr=new Map,this._emit({zones:(this._config?.zones??[]).filter((o,i)=>i!==s)})}}
                >
                  Remove
                </button>
              </div>
              ${this._selector({entity:{domain:"climate"}},n.entity,o=>this._pickThermostat(s,String(o??"")),"Thermostat")}
              <input
                class="namefield"
                .value=${n.name??""}
                placeholder="Display name"
                @change=${o=>{const i=o.target,a=i.value;if(nn.has(D(a))||!D(a)){i.value=this._config?.zones?.[s]?.name??"";const r=new Map(this._zoneNameErr);r.set(s,D(a)?`"${a}" is reserved for the card's own entities - pick another name.`:"A zone name needs at least one letter or digit (a-z, 0-9)."),this._zoneNameErr=r;return}const l=this._config?.zones?.[s]?.name??"";if(D(l)!==D(a)&&this._zoneIsSetUp(l)&&!window.confirm(Ul(l))){i.value=l;return}if(this._zoneNameErr.has(s)){const r=new Map(this._zoneNameErr);r.delete(s),this._zoneNameErr=r}this._setZone(s,{name:a})}}
              />
              ${this._zoneNameErr.has(s)?f`<p class="bad">${this._zoneNameErr.get(s)}</p>`:_}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},J(n.room_sensors).map(o=>o.entity),o=>{const i=(o??[]).filter(Boolean),a=new Map(J(this._config?.zones?.[s]?.room_sensors).map(l=>[l.entity,l]));this._setZone(s,{room_sensors:i.map(l=>tn(a.get(l)??{entity:l}))})},"Room sensors")}
              ${J(n.room_sensors).map(o=>f`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[o.entity]?.attributes.friendly_name??o.entity}</span
                    >
                    <input
                      .value=${o.name??""}
                      placeholder="Label on card (optional)"
                      @change=${i=>{const a=i.target.value.trim();this._setZone(s,{room_sensors:J(this._config?.zones?.[s]?.room_sensors).map(l=>tn(l.entity===o.entity?{...l,name:a||void 0}:l))})}}
                    />
                  </label>
                  ${this._renderLastSeenField(s,o.entity,o.last_seen)}
                `)}
              ${this._renderZoneModes(s,n)}
              ${this._selector({entity:{domain:"sensor",device_class:"power"}},n.power_entity??"",o=>{const i=typeof o=="string"?o.trim():"";this._setZone(s,{power_entity:i||void 0})},"Power sensor (optional)")}
              ${this._selector({entity:{domain:["input_boolean","binary_sensor"]}},n.guard_entity??"",o=>{const i=typeof o=="string"?o.trim():"";this._setZone(s,{guard_entity:i||void 0})},"Guard entity (optional)")}
              ${n.guard_entity?.trim()?f`<p class="muted">
                    While the guard entity is on, the schedule engine stands down for this zone
                    and leaves the thermostat as it is - for an external writer that is not a
                    thermostat preset (a demand-response bump, a presence flag). It resumes at
                    its next trigger once the guard is off.
                  </p>`:_}
              ${n.power_entity?.trim()?f`<p class="muted">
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
                    ${[["power_w","Power above (W)",100],["delta_deg","Room past setpoint (\xB0)",1],["trend_rate","Moving at least (\xB0/h)",.5]].map(([o,i,a])=>f`
                        <label class="fieldrow">
                          <span>${i}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            placeholder=${String(a)}
                            .value=${n.running?.[o]!=null?String(n.running[o]):""}
                            @change=${l=>{const r=l.target.value.trim(),c=r===""?NaN:Number(r),d={...n.running??{}};Number.isFinite(c)&&c>=0?d[o]=c:delete d[o],this._setZone(s,{running:Object.keys(d).length?d:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:_}
            </div>
          `)}
        ${t.length<4?f`<button
              class="link"
              @click=${()=>{const n=this._config?.zones??[];this._emit({zones:[...n,{entity:"",name:`Zone ${n.length+1}`}]})}}
            >
              + Add zone
            </button>`:_}
        ${this._renderBulkLastSeen(t)}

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
            @change=${n=>{const s=n.target.checked,o={...this._config?.features};s?delete o.eco_preset:o.eco_preset=false,this._emit({features:o})}}
          />
          Stand down while a standby preset is active
        </label>
        ${e.features?.eco_preset!==false?f`
              <label class="fieldrow">
                Standby preset name
                <input
                  .value=${typeof e.features?.eco_preset=="string"?e.features.eco_preset:"eco"}
                  @change=${n=>{const s=n.target,o=s.value.replace(/['"\\]/g,"").trim()||"eco";s.value=o;const i={...this._config?.features};o==="eco"?delete i.eco_preset:i.eco_preset=o,this._emit({features:i})}}
                />
              </label>
              <p class="muted">
                The engine leaves a zone alone while its thermostat reports this preset.
                'eco' is the most common name; other brands may use 'away', 'sleep', or similar - check
                the thermostat's preset list in Home Assistant.
              </p>
            `:f`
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
            @change=${n=>{const s=n.target.checked,o={...this._config?.features};s?o.steering=true:delete o.steering,this._emit({features:o})}}
          />
          Run a zone on a selected room sensor
        </label>
        <p class="muted">
          Pick a room on the card and the zone's thermostat is adjusted until THAT room reaches
          the scheduled temperature. Needs room sensors on the zone. Turning this on adds
          per-zone helpers and a room-control automation on the next Apply; the dry-run shows
          them first.
        </p>

        <h4>Off-peak holidays</h4>
        <label class="fieldrow">
          Off-peak day entity
        </label>
        ${this._selector({entity:{domain:["binary_sensor","input_boolean","switch","calendar"]}},e.features?.off_peak_entity??"",n=>{const s=String(n??"").trim(),o={...this._config?.features};s?o.off_peak_entity=s:delete o.off_peak_entity,delete o.off_peak_offset,this._emit({features:o})},"Off-peak day entity")}
        <p class="muted">
          A calendar, switch or binary sensor that is ON when today is an off-peak holiday
          (weekends, utility holidays). A calendar is ON during its events, so use all-day
          events. Leave empty to keep the feature off. While it is on, each zone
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
            @change=${n=>{const s=n.target.value.trim(),o=s===""?NaN:Math.round(Math.min(240,Math.max(1,Number(s)))),i={...this._config?.features};Number.isFinite(o)&&o!==15?i.run_trend_minutes=o:delete i.run_trend_minutes,this._emit({features:i})}}
          />
        </label>
        <p class="muted">
          How many minutes of thermostat readings the running detection looks back over to
          decide the room is moving (power zones only; applies when the trend helper is
          created). Default 15.
        </p>

        <h4>Display</h4>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(Tt(e.display).staleMs/36e5)}
            @change=${n=>{const s=Number(n.target.value),o={...this._config?.display};Number.isFinite(s)&&s>0?o.stale_hours=s:delete o.stale_hours,this._emit({display:o})}}
          />
        </label>
        <p class="muted">
          A room sensor silent for longer than this is greyed out on the dial. A sensor with a last-seen
          entity, or one that room control uses, is greyed after an hour at most.
        </p>

        <h4>Advanced</h4>
        <label class="fieldrow">
          <span>Temperature units</span>
          <select
            .value=${e.units==="C"||e.units==="F"?e.units:""}
            @change=${n=>{const s=n.target.value;this._emit({units:s==="C"||s==="F"?s:void 0})}}
          >
            <option value="">°F (default)</option>
            <option value="F">°F</option>
            <option value="C">°C</option>
          </select>
        </label>
        <p class="muted">
          Decides the ranges, seeds and units of the degree-valued helpers (deviation
          thresholds, the largest room-control correction), the
          outdoor and room-temperature sensors' unit and the learning fallback. Default °F.
          Changing it on a provisioned install plans Updates on those helpers, and Home
          Assistant clamps their current values into the new range - re-check them on the
          Limits afterwards.
        </p>
        <label class="fieldrow">
          Entity prefix
          <input
            .value=${e.prefix??"climate"}
            @change=${n=>{const s=n.target,o=D(s.value)||"climate";s.value=o,this._emit({prefix:o})}}
          />
        </label>
      </div>
    `}};le.styles=St`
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
    .moderow {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      align-items: center;
      margin: 6px 0;
    }
    .moderow .hint {
      flex-basis: 100%;
      margin: 0;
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
  `;Ne([kn({attribute:false})],le.prototype,"hass",2);Ne([T()],le.prototype,"_config",2);Ne([T()],le.prototype,"_ready",2);Ne([T()],le.prototype,"_bulkLastSeen",2);Ne([T()],le.prototype,"_zoneNameErr",2);le=Ne([Zs(Gs)],le);function Ul(e){return`"${e}" is already set up. Renaming it gives the zone new entity ids: the next Apply deletes its current helpers and schedules (your schedule edits for this zone are lost) and creates new ones with starter schedules. Rename anyway?`}const Bl=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return le}},Symbol.toStringTag,{value:"Module"}));export{S as MzcsCard};
