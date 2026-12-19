"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const at=globalThis,_s=at.ShadowRoot&&(at.ShadyCSS===void 0||at.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ys=Symbol(),Cs=new WeakMap;let Vn=class{constructor(t,s,n){if(this._$cssResult$=true,n!==ys)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(_s&&t===void 0){const n=s!==void 0&&s.length===1;n&&(t=Cs.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Cs.set(s,t))}return t}toString(){return this.cssText}};const co=e=>new Vn(typeof e=="string"?e:e+"",void 0,ys),$t=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((n,i,o)=>n+(a=>{if(a._$cssResult$===true)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new Vn(s,e,ys)},uo=(e,t)=>{if(_s)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const n=document.createElement("style"),i=at.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=s.cssText,e.appendChild(n)}},Ns=_s?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const n of t.cssRules)s+=n.cssText;return co(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:ho,defineProperty:po,getOwnPropertyDescriptor:fo,getOwnPropertyNames:mo,getOwnPropertySymbols:go,getPrototypeOf:_o}=Object,vt=globalThis,Ls=vt.trustedTypes,yo=Ls?Ls.emptyScript:"",bo=vt.reactiveElementPolyfillSupport,je=(e,t)=>e,pt={toAttribute(e,t){switch(t){case Boolean:e=e?yo:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},bs=(e,t)=>!ho(e,t),Is={attribute:true,type:String,converter:pt,reflect:false,useDefault:false,hasChanged:bs};Symbol.metadata??=Symbol("metadata"),vt.litPropertyMetadata??=new WeakMap;let xe=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Is){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,s);i!==void 0&&po(this.prototype,t,i)}}static getPropertyDescriptor(t,s,n){const{get:i,set:o}=fo(this.prototype,t)??{get(){return this[s]},set(a){this[s]=a}};return{get:i,set(a){const l=i?.call(this);o?.call(this,a),this.requestUpdate(t,l,n)},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??Is}static _$Ei(){if(this.hasOwnProperty(je("elementProperties")))return;const t=_o(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(je("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(je("properties"))){const s=this.properties,n=[...mo(s),...go(s)];for(const i of n)this.createProperty(i,s[i])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[n,i]of s)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[s,n]of this.elementProperties){const i=this._$Eu(s,n);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)s.unshift(Ns(i))}else t!==void 0&&s.push(Ns(t));return s}static _$Eu(t,s){const n=s.attribute;return n===false?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const n of s.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return uo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,n){this._$AK(t,n)}_$ET(t,s){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===true){const o=(n.converter?.toAttribute!==void 0?n.converter:pt).toAttribute(s,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,s){const n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=n.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:pt;this._$Em=i;const l=a.fromAttribute(s,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,s,n,i=false,o){if(t!==void 0){const a=this.constructor;if(i===false&&(o=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??bs)(o,s)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,s,n)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(t,s,{useDefault:n,reflect:i,wrapped:o},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??s??this[t]),o!==true||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(s=void 0),this._$AL.set(t,s)),i===true&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,o]of n){const{wrapped:a}=o,l=this[i];a!==true||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(s)):this._$EM()}catch(n){throw t=false,this._$EM(),n}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return true}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};xe.elementStyles=[],xe.shadowRootOptions={mode:"open"},xe[je("elementProperties")]=new Map,xe[je("finalized")]=new Map,bo?.({ReactiveElement:xe}),(vt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ws=globalThis,Ps=e=>e,ft=ws.trustedTypes,Fs=ft?ft.createPolicy("lit-html",{createHTML:e=>e}):void 0,Jn="$lit$",ae=`lit$${Math.random().toFixed(9).slice(2)}$`,Xn="?"+ae,wo=`<${Xn}>`,be=document,Ue=()=>be.createComment(""),Be=e=>e===null||typeof e!="object"&&typeof e!="function",$s=Array.isArray,$o=e=>$s(e)||typeof e?.[Symbol.iterator]=="function",Tt=`[ 	
\f\r]`,Le=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,js=/-->/g,Ws=/>/g,ue=RegExp(`>|${Tt}(?:([^\\s"'>=/]+)(${Tt}*=${Tt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Hs=/'/g,Us=/"/g,Qn=/^(?:script|style|textarea|title)$/i,ei=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),p=ei(1),he=ei(2),Ae=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Bs=new WeakMap,ge=be.createTreeWalker(be,129);function ti(e,t){if(!$s(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Fs!==void 0?Fs.createHTML(t):t}const vo=(e,t)=>{const s=e.length-1,n=[];let i,o=t===2?"<svg>":t===3?"<math>":"",a=Le;for(let l=0;l<s;l++){const r=e[l];let c,d,h=-1,u=0;for(;u<r.length&&(a.lastIndex=u,d=a.exec(r),d!==null);)u=a.lastIndex,a===Le?d[1]==="!--"?a=js:d[1]!==void 0?a=Ws:d[2]!==void 0?(Qn.test(d[2])&&(i=RegExp("</"+d[2],"g")),a=ue):d[3]!==void 0&&(a=ue):a===ue?d[0]===">"?(a=i??Le,h=-1):d[1]===void 0?h=-2:(h=a.lastIndex-d[2].length,c=d[1],a=d[3]===void 0?ue:d[3]==='"'?Us:Hs):a===Us||a===Hs?a=ue:a===js||a===Ws?a=Le:(a=ue,i=void 0);const f=a===ue&&e[l+1].startsWith("/>")?" ":"";o+=a===Le?r+wo:h>=0?(n.push(c),r.slice(0,h)+Jn+r.slice(h)+ae+f):r+ae+(h===-2?l:f)}return[ti(e,o+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class Ke{constructor({strings:t,_$litType$:s},n){let i;this.parts=[];let o=0,a=0;const l=t.length-1,r=this.parts,[c,d]=vo(t,s);if(this.el=Ke.createElement(c,n),ge.currentNode=this.el.content,s===2||s===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=ge.nextNode())!==null&&r.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const h of i.getAttributeNames())if(h.endsWith(Jn)){const u=d[a++],f=i.getAttribute(h).split(ae),y=/([.?@])?(.*)/.exec(u);r.push({type:1,index:o,name:y[2],strings:f,ctor:y[1]==="."?ko:y[1]==="?"?So:y[1]==="@"?Eo:xt}),i.removeAttribute(h)}else h.startsWith(ae)&&(r.push({type:6,index:o}),i.removeAttribute(h));if(Qn.test(i.tagName)){const h=i.textContent.split(ae),u=h.length-1;if(u>0){i.textContent=ft?ft.emptyScript:"";for(let f=0;f<u;f++)i.append(h[f],Ue()),ge.nextNode(),r.push({type:2,index:++o});i.append(h[u],Ue())}}}else if(i.nodeType===8)if(i.data===Xn)r.push({type:2,index:o});else{let h=-1;for(;(h=i.data.indexOf(ae,h+1))!==-1;)r.push({type:7,index:o}),h+=ae.length-1}o++}}static createElement(t,s){const n=be.createElement("template");return n.innerHTML=t,n}}function ze(e,t,s=e,n){if(t===Ae)return t;let i=n!==void 0?s._$Co?.[n]:s._$Cl;const o=Be(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(false),o===void 0?i=void 0:(i=new o(e),i._$AT(e,s,n)),n!==void 0?(s._$Co??=[])[n]=i:s._$Cl=i),i!==void 0&&(t=ze(e,i._$AS(e,t.values),i,n)),t}class xo{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:n}=this._$AD,i=(t?.creationScope??be).importNode(s,true);ge.currentNode=i;let o=ge.nextNode(),a=0,l=0,r=n[0];for(;r!==void 0;){if(a===r.index){let c;r.type===2?c=new Ye(o,o.nextSibling,this,t):r.type===1?c=new r.ctor(o,r.name,r.strings,this,t):r.type===6&&(c=new Ao(o,this,t)),this._$AV.push(c),r=n[++l]}a!==r?.index&&(o=ge.nextNode(),a++)}return ge.currentNode=be,i}p(t){let s=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,s),s+=n.strings.length-2):n._$AI(t[s])),s++}}class Ye{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,n,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??true}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=ze(this,t,s),Be(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==Ae&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):$o(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&Be(this._$AH)?this._$AA.nextSibling.data=t:this.T(be.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Ke.createElement(ti(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(s);else{const o=new xo(i,this),a=o.u(this.options);o.p(s),this.T(a),this._$AH=o}}_$AC(t){let s=Bs.get(t.strings);return s===void 0&&Bs.set(t.strings,s=new Ke(t)),s}k(t){$s(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let n,i=0;for(const o of t)i===s.length?s.push(n=new Ye(this.O(Ue()),this.O(Ue()),this,this.options)):n=s[i],n._$AI(o),i++;i<s.length&&(this._$AR(n&&n._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const n=Ps(t).nextSibling;Ps(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class xt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,n,i,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=m}_$AI(t,s=this,n,i){const o=this.strings;let a=false;if(o===void 0)t=ze(this,t,s,0),a=!Be(t)||t!==this._$AH&&t!==Ae,a&&(this._$AH=t);else{const l=t;let r,c;for(t=o[0],r=0;r<o.length-1;r++)c=ze(this,l[n+r],s,r),c===Ae&&(c=this._$AH[r]),a||=!Be(c)||c!==this._$AH[r],c===m?t=m:t!==m&&(t+=(c??"")+o[r+1]),this._$AH[r]=c}a&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ko extends xt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}}class So extends xt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}}class Eo extends xt{constructor(t,s,n,i,o){super(t,s,n,i,o),this.type=5}_$AI(t,s=this){if((t=ze(this,t,s,0)??m)===Ae)return;const n=this._$AH,i=t===m&&n!==m||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==m&&(n===m||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class Ao{constructor(t,s,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ze(this,t)}}const zo=ws.litHtmlPolyfillSupport;zo?.(Ke,Ye),(ws.litHtmlVersions??=[]).push("3.3.3");const To=(e,t,s)=>{const n=s?.renderBefore??t;let i=n._$litPart$;if(i===void 0){const o=s?.renderBefore??null;n._$litPart$=i=new Ye(t.insertBefore(Ue(),o),o,void 0,s??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vs=globalThis;class Se extends xe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=To(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return Ae}}Se._$litElement$=true,Se.finalized=true,vs.litElementHydrateSupport?.({LitElement:Se});const Do=vs.litElementPolyfillSupport;Do?.({LitElement:Se});(vs.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const si=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Mo={attribute:true,type:String,converter:pt,reflect:false,hasChanged:bs},Ro=(e=Mo,t,s)=>{const{kind:n,metadata:i}=s;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),n==="setter"&&((e=Object.create(e)).wrapped=true),o.set(s.name,e),n==="accessor"){const{name:a}=s;return{set(l){const r=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,r,e,true,l)},init(l){return l!==void 0&&this.C(a,void 0,e,l),l}}}if(n==="setter"){const{name:a}=s;return function(l){const r=this[a];t.call(this,l),this.requestUpdate(a,r,e,true,l)}}throw Error("Unsupported decorator location: "+n)};function xs(e){return(t,s)=>typeof s=="object"?Ro(e,t,s):((n,i,o)=>{const a=i.hasOwnProperty(o);return i.constructor.createProperty(o,n),a?Object.getOwnPropertyDescriptor(i,o):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function T(e){return xs({...e,state:true,attribute:false})}const Jt="0.8.0-beta.6",ks="multizone-climate-scheduler-card",ni="Multi-Zone Climate Scheduler Card",ii=`${ks}-editor`;function B(e){return(e??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t&&typeof t.entity=="string"&&t.entity!=="").map(t=>{const s=t.last_seen;if(!("last_seen"in t))return t;if(typeof s=="string"&&s.trim()&&s.length<=255){const o=s.trim();return o===s?t:{...t,last_seen:o}}const{last_seen:n,...i}=t;return i})}function Xt(e){const t={entity:e.entity};return e.name?.trim()&&(t.name=e.name),typeof e.last_seen=="string"&&e.last_seen.trim()&&(t.last_seen=e.last_seen),t.name||t.last_seen?t:e.entity}const Ss=3,oi=45;function ye(e){const t=e?.last_seen,s=Number(e?.ageing_minutes),n=Number(e?.stale_hours);return{lastSeen:t==="off"||t==="ageing"||t==="always"?t:"always",ageingMs:Number.isFinite(s)&&s>0?s*6e4:oi*6e4,staleMs:Number.isFinite(n)&&n>0?n*36e5:Ss*36e5}}function Ks(e){return e?.units==="C"?"C":"F"}function Oo(e){return typeof e=="string"&&/c/i.test(e)}function Te(e){const t=e?.eco_preset;return t===false?null:typeof t=="string"&&t.trim()?t.trim():"eco"}function Q(e){const t=e?.off_peak_entity;return typeof t!="string"||!t.trim()?null:{entity:t.trim()}}function kt(e){if(!e||!Array.isArray(e.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const t=e.zones??[];if(t.length>4)throw new Error("A maximum of 4 zones is supported.");if(e.seasons!==void 0&&!Array.isArray(e.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(e.seasons)&&e.seasons.some(o=>!o||typeof o!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');t.forEach((o,a)=>{if(!o||typeof o!="object")throw new Error(`Zone ${a+1} must be a { entity, name } item.`);if(o.room_sensors!==void 0&&!Array.isArray(o.room_sensors))throw new Error(`Zone ${a+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`);const l=o.modes;if(l!==void 0&&(!Array.isArray(l)||l.some(r=>r!=="heat"&&r!=="cool"&&r!=="heat_cool")))throw new Error(`Zone ${a+1}: modes must be a list of heat, cool and heat_cool (or [] for no schedules).`)});const s=t.map(o=>({...o,name:typeof o.name=="string"&&o.name.trim()?o.name:o.entity?o.entity.split(".")[1].replace(/_/g," "):"Zone"})),n=e.features?.fan_timer,i=e.features?{...e.features,fan_timer:Array.isArray(n)?n:typeof n=="number"?[n]:void 0}:void 0;return{...e,zones:s,...i?{features:i}:{}}}const Es={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},runtime_expected:{domain:"sensor",suffix:"runtime_expected"},runtime_model:{domain:"input_text",suffix:"runtime_model"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},room_state:{domain:"input_text",suffix:"room_state"},room_hold:{domain:"input_text",suffix:"room_hold"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},As={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},ai=new Set([...Object.values(Es).map(e=>e.suffix),...Object.values(As).map(e=>e.suffix)]);function C(e){return e.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function M(e,t,s){const n=Es[e];return`${n.domain}.${t}_${s}_${n.suffix}`}function V(e,t,s){return`schedule.${e}_${t}_${s}`}const q=["heat","cool","heat_cool"],te={heat:"Heat",cool:"Cool",heat_cool:"Heat Cool"};function H(e){return q.filter(t=>!e.modes||e.modes.includes(t))}const Qt="_holiday";function Y(e,t,s){return`${V(e,t,s)}${Qt}`}function I(e,t){const s=As[e];return`${s.domain}.${t}_${s.suffix}`}function U(e,t){return`${e}_mzcs_${t}`}function Co(e,t,s){return`automation.${J(e,t,s).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function J(e,t,s){const n=e.charAt(0).toUpperCase()+e.slice(1);return{engine:`${n}: schedule engine`,fan_timer:`${n}: ${s??"?"} fan timer finished`,season_recommender:`${n}: season recommender`,runtime_alert:`${n}: runtime anomaly alert`,runtime_learning:`${n}: runtime learning`,watchdog:`${n}: engine watchdog`,room_control:`${n}: ${s??"?"} room control`}[t]??`${n}: ${t}`}const No=Object.entries(As),Lo=Object.entries(Es);function De(e,t,s,n){const i=e.indexOf(".");if(i<0)return null;const o=e.slice(0,i),a=e.slice(i+1);if(a!==t&&!a.startsWith(`${t}_`))return null;const l=a.slice(t.length+1);for(const[c,d]of No)if(o===d.domain&&l===d.suffix)return{cls:c};const r=[...s].sort((c,d)=>d.length-c.length);for(const c of r){if(l!==c&&!l.startsWith(`${c}_`))continue;const d=l.slice(c.length+1);for(const[h,u]of Lo)if(o===u.domain&&d===u.suffix)return{cls:h,zone:c};if(o==="schedule"&&n.includes(d))return{cls:"zone_schedule",zone:c,season:d};if(o==="schedule"&&d.endsWith(Qt)){const h=d.slice(0,-Qt.length);if(n.includes(h))return{cls:"zone_holiday_schedule",zone:c,season:h}}}return null}function ri(e){return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:e,cool_temp:e==="heat"?null:e==="heat_cool"?84:78,heat_temp:e==="cool"?null:e==="heat_cool"?66:68}]}}}function Io(e){const t={};for(const s of e)t[s]=Object.fromEntries(q.map(n=>[n,ri(n)]));return t}const qe={runningMin:15,idleMin:65},qs=300,Zs=1;function de(e){return e==="C"?{lo:4,hi:43,step:.5,gap:1.5,maxBias:3}:{lo:40,hi:110,step:1,gap:3,maxBias:5}}function Po(e,t,s){const n=de(s);return e!==null&&e>=n.lo&&e<=n.hi&&t!==void 0&&t<=qe.idleMin*6e4}const P=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],li=["monday","tuesday","wednesday","thursday","friday"],Fo=["saturday","sunday"];function jo(e){const t=[];e.length===0&&t.push("A day needs at least one block.");const s=new Set;for(const n of e)/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)||t.push(`Bad time "${n.time}".`),s.has(n.time)&&t.push(`Duplicate block time ${n.time}.`),s.add(n.time),n.mode==="cool"&&n.cool_temp==null&&t.push(`${n.name}: cool needs cool_temp.`),n.mode==="heat"&&n.heat_temp==null&&t.push(`${n.name}: heat needs heat_temp.`),n.mode==="heat_cool"&&(n.cool_temp==null||n.heat_temp==null)&&t.push(`${n.name}: heat_cool needs both cool_temp and heat_temp.`),n.cool_temp!=null&&n.heat_temp!=null&&n.heat_temp>=n.cool_temp&&t.push(`${n.name}: heat_temp must be below cool_temp.`);return t}function Dt(e){return{block:e.name,mode:e.mode,...e.cool_temp!=null?{cool_temp:e.cool_temp}:{},...e.heat_temp!=null?{heat_temp:e.heat_temp}:{}}}function Wo(e){const t=jo(e);if(t.length>0)throw new Error(t.join(" "));const s=[...e].sort((a,l)=>a.time.localeCompare(l.time)),n=s[0],i=s[s.length-1];if(s.length===1)return[{from:"00:00:00",to:"24:00:00",data:Dt(n)}];const o=[];n.time!=="00:00"&&o.push({from:"00:00:00",to:`${n.time}:00`,data:Dt(i)});for(let a=0;a<s.length;a++){const l=s[a],r=s[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:Dt(l)})}return o}function ci(e,t){if(e==="all"&&t==="all")return P;if(e==="wdwe"&&t==="wd")return li;if(e==="wdwe"&&t==="we")return Fo;if(e==="days"&&P.includes(t.toLowerCase()))return[t.toLowerCase()];throw new Error(`Unknown set "${t}" for granularity "${e}".`)}function Ho(e,t){const s={};for(const[n,i]of Object.entries(t)){const o=Wo(i);for(const a of ci(e,n))s[a]=o}for(const n of P)if(!s[n])throw new Error(`No block set covers ${n}.`);return s}function Uo(e,t,s){if(e===t)return s;const n=i=>{const o=s[i];if(!o)throw new Error(`Missing set "${i}" for transition ${e}\u2192${t}.`);return o.map(a=>({...a}))};if(e==="all"&&t==="wdwe")return{wd:n("all"),we:n("all")};if(e==="all"&&t==="days")return Object.fromEntries(P.map(i=>[i,n("all")]));if(e==="wdwe"&&t==="days")return Object.fromEntries(P.map(i=>[i,li.includes(i)?n("wd"):n("we")]));if(e==="wdwe"&&t==="all")return{all:n("wd")};if(e==="days"&&t==="wdwe")return{wd:n("monday"),we:n("saturday")};if(e==="days"&&t==="all")return{all:n("monday")};throw new Error(`Unsupported transition ${e}\u2192${t}.`)}const Oe="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function Me(e){if(Array.isArray(e))return`[${e.map(Me).join(",")}]`;if(e!==null&&typeof e=="object"){const t=e;return`{${Object.keys(t).sort().map(s=>`${JSON.stringify(s)}:${Me(t[s])}`).join(",")}}`}return JSON.stringify(e)}function Bo(e){const t=Me(e);let s=5381;for(let n=0;n<t.length;n++)s=(s<<5)+s+t.charCodeAt(n)>>>0;return s.toString(16).padStart(8,"0")}const di=/\[mzcs-sig:([0-9a-f]{8})\]/;function re(e){const t=typeof e=="string"?e.match(di):null;return t?t[1]:null}function Re(e){const t=String(e.description??"").replace(di,"").trimEnd();return Bo({...e,description:t})}function Ce(e){const t=Re(e);return{...e,description:`${String(e.description??"")} [mzcs-sig:${t}]`}}function Ko(e,t,s,n="eco",i=null,o=false,a="F"){const l=c=>re(c.description),r={[U(e,"engine")]:l(mi(e,t,n,i,o)),[U(e,"watchdog")]:l(bi(e)),[U(e,"runtime_learning")]:l(yi(e,t,a)),[U(e,"runtime_alert")]:l(wi(e,t))};if(o)for(const c of t.filter(d=>d.rooms?.length))r[U(e,`room_${c.slug}`)]=l(_i(e,c,n,i,a));for(const c of t)r[U(e,`fan_timer_${c.slug}`)]=l(gi(e,c,s));return r}const qo="sm ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",ui=`{{ ${qo} }}`,es=e=>`'schedule.${e}_' ~ repeat.item.zone ~ '_' ~ sm`,hi={alias:"Which schedule the thermostat's mode follows",variables:{sm:"{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}"}};function pi(e,t=false){return{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${e}, 'block') if sm != '' and state_attr(${e}, 'mode') != 'off' else none }}`,blk_mode:`{{ state_attr(${e}, 'mode') }}`,blk_cool:`{{ state_attr(${e}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${e}, 'heat_temp') }}`,...t?{blk_next:`{{ (as_timestamp(state_attr(${e}, 'next_event')) | int) if state_attr(${e}, 'next_event') is not none else 0 }}`}:{}}}}function ts(e){return e===null?"":e.replace(/['"\\]/g,"").trim()}function Zo(e,t,s){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${t}', 'on') and ((states('${s}') | as_datetime) is none or (states('${s}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${es(e)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${es(e)} }}`}}}function fi(e,t){const s=ts(t);return s?{resolve:Zo(e,s,I("off_peak_paused_on",e)),schedExpr:"sched"}:{resolve:null,schedExpr:es(e)}}function Yo(e,t,s){const n=s.map(i=>` and ${i}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${e} != states(repeat.item.marker)${t}${n} }}`}function mi(e,t,s="eco",n=null,i=false){const o=s===null?null:s.replace(/['"\\]/g,"").trim()||"eco",a=o===null?"":o==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${o}' preset is active.`,l=o===null?"Skip when zone disabled, already applied, or no block data":o==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",r=o===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${o}'`,c=fi(e,n),d=t.flatMap($=>H($).map(O=>V(e,$.slug,O))),h=c.resolve?t.flatMap($=>H($).map(O=>Y(e,$.slug,O))):[],u=t.map($=>M("zone_enabled",e,$.slug)),f=c.resolve?' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule.':"",y=i?t.filter($=>!$.rooms?.length):t,w=y.length<t.length?" Zones with room sensors are driven by their own room-control automation; this engine leaves them alone.":"",_=y.some($=>$.guard),S=_?" A zone stands down while its guard entity is on.":"",v=($,O)=>({conditions:[{condition:"template",value_template:`{{ sm == '${$}' and ${O} is not none }}`}],sequence:[{alias:`Apply the ${$} target (temperature only)`,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:`{{ ${O} }}`}}]});return Ce({id:U(e,"engine"),alias:J(e,"engine"),description:`${Oe} Applies each ENABLED zone's schedule for the mode its thermostat is in (heat, cool or heat_cool) at block transitions and mode changes. It never changes the mode: another mode, or off, writes nothing. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${a}${f}${w}${S}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...d,...h],alias:"Any zone schedule changed"},...y.length?[{trigger:"state",entity_id:y.map($=>$.climate),to:null,alias:"A thermostat changed mode"}]:[],{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:u,to:"on",alias:"Zone re-enabled"}],conditions:[],actions:[{alias:"Apply per zone",repeat:{for_each:y.map($=>({zone:$.slug,climate:$.climate,marker:M("applied_block_marker",e,$.slug),enabled:M("zone_enabled",e,$.slug),modes:H($),...c.resolve?{holiday_source:M("holiday_source",e,$.slug)}:{},...$.guard?{guard:$.guard}:{}})),sequence:[hi,...c.resolve?[c.resolve]:[],pi(c.schedExpr),{alias:"Compute the applied-block marker",variables:{mark:ui}},{alias:l,condition:"template",value_template:Yo("mark",r,_?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[])},{alias:"Apply the block's temperatures for the live mode",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}"}],sequence:[{alias:"Apply the heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:"{{ blk_cool }}",target_temp_low:"{{ blk_heat }}"}}]},v("heat","blk_heat"),v("cool","blk_cool")],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]}}]})}function gi(e,t,s){return Ce({id:U(e,`fan_timer_${t.slug}`),alias:J(e,"fan_timer",t.name),description:`${Oe} Turns the ${t.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:M("fan_timer",e,t.slug)},alias:`${t.name} fan timer finished`}],conditions:s?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:s,state:"off"}]:[],actions:[{alias:`Turn the ${t.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${ts(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${ts(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function Go(e="F"){const t=de(e),s=t.step/2,n=a=>`((${a}) / ${t.step} + 0.5) | round(0, 'floor') * ${t.step}`,i=a=>`(((${a}) * 10 + 0.5) | round(0, 'floor')) / 10`;return["{% set s = inp.st %}","{% set running = inp.action in ['heating', 'cooling'] %}","{% set run = (s.get('run') or inp.now) if running else 0 %}","{% set same = s.get('s') == inp.sel %}","{% set seen = inp.seen or (s.get('seen', 0) if same else 0) %}","{% set fb = s.get('fb', 0) if same and s.get('p') == inp.period else 0 %}","{% set ctrl = false %}","{% set x = '' %}","{% if inp.sel >= 0 %}","{% set ref = [seen, run] | max %}",`{% if not seen or inp.now - seen > ${qe.idleMin*60} or (running and inp.now - ref > ${qe.runningMin*60}) %}`,"{% set x = 'silent' %}{% set fb = fb or inp.now %}","{% elif fb and seen <= fb %}{% set x = 'silent' %}","{% else %}{% set fb = 0 %}",`{% if inp.r is none %}{% set x = 'blip' %}{% elif inp.r < ${t.lo} or inp.r > ${t.hi} %}{% set x = 'range' %}{% else %}{% set ctrl = true %}{% endif %}`,"{% endif %}{% endif %}","{% set base = dict(s, p=inp.period, s=inp.sel, run=run, seen=(seen if inp.sel >= 0 else 0), fb=fb) %}","{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now else {} %}","{% set heat = hold.get('h') if hold.get('h') is not none else inp.blk_h %}","{% set cool = hold.get('c') if hold.get('c') is not none else inp.blk_c %}","{% set m = inp.live_mode %}","{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}","{% set live = [inp.lo, inp.hi] if m == 'heat_cool' else [inp.sp] %}",`{% set stop = 'off' if not t else ('nodata' if none in t or none in live or (ctrl and inp.t is none) else ('gap' if m == 'heat_cool' and cool - heat < ${t.gap} else '')) %}`,"{% set left = not s.get('ok') and s.get('k') and not s.get('k').startswith(m ~ '|') %}","{% set tk = namespace(n=[], s=[]) %}",`{% for v in t if v is not none %}{% set w = ${i("v")} %}{% set tk.n = tk.n + [w] %}{% set tk.s = tk.s + ['%g' % w] %}{% endfor %}`,"{% if stop %}{% set sb = dict(base, c=[], l=[]) if left else base %}{{ dict(write=false, cmd=[], hand=none, st=dict(sb, k=(s.get('k', '') if stop == 'nodata' and not s.get('ok') and not left else ''), x=stop)) }}","{% elif x == 'blip' and not inp.new and (s.get('k') or '').startswith(m ~ '|' ~ (tk.s | join('|')) ~ '|') %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}","{% else %}{% set t = tk.n %}","{% set key = m ~ '|' ~ (tk.s | join('|')) ~ '|' ~ (inp.sel if ctrl else -1) %}","{% set changed = inp.new or s.get('k') != key %}","{% set prev = s.get('c', []) %}","{% set acked = namespace(v=prev | length == live | length) %}",`{% if acked.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= ${s} %}{% set acked.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set unacked = not s.get('ok') and prev | length > 0 and not acked.v and (not s.get('k') or s.get('k').startswith(m ~ '|')) %}","{% set last = s.get('l', []) %}{% set late = namespace(v=last | length == live | length) %}",`{% if late.v %}{% for v in live %}{% if (v - last[loop.index0]) | abs >= ${s} %}{% set late.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set foreign = prev | length == live | length and not acked.v and not late.v %}","{% if foreign and ((s.get('k') and last) if unacked else (s.get('ok') and not changed)) %}",`{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}`,"{{ dict(write=false, cmd=[], hand=dict(h=(none if m == 'cool' else live[0]), c=(none if m == 'heat' else live[-1])), st=dict(base, k=key, c=seenat.v, ok=1, x='hand', l=[])) }}",`{% elif unacked and inp.now - s.get('at', 0) < ${qs} %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}`,`{% elif unacked and s.get('n', 0) < ${Zs} and s.get('k') and prev | min >= inp.dmin and prev | max <= inp.dmax %}{{ dict(write=true, cmd=prev, hand=none, st=dict(base, at=inp.now, n=s.get('n', 0) + 1, x=x)) }}`,"{% else %}",`{% set cap = [inp.max_bias, ${t.maxBias}] | min %}`,"{% set low = [inp.dmin - (t | min), -cap] | max %}","{% set high = [inp.dmax - (t | max), cap] | min %}","{% if low > high %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, k='', x='limit')) }}","{% else %}","{% set raw = inp.t - inp.r if ctrl else 0 %}","{% set want = [-cap, [cap, raw] | min] | max %}","{% set b = 0 %}",`{% if ctrl and changed %}{% set b = ${n("want")} %}`,"{% elif ctrl %}{% set b = s.get('b', 0) %}",`{% if (want - b) | abs >= ${.75*t.step} and inp.now - s.get('at', 0) >= ${qs} %}{% set b = b + (${t.step} if want > b else -${t.step}) %}{% endif %}{% endif %}`,`{% set b = ${i("[high, [low, b] | max] | min")} %}`,"{% set cmd = namespace(v=[], differs=false) %}",`{% for v in t %}{% set c = ${n("v + b")} %}`,`{% if c - v > cap + 0.000001 %}{% set c = c - ${t.step} %}{% elif v - c > cap + 0.000001 %}{% set c = c + ${t.step} %}{% endif %}`,`{% set c = ${i("[inp.dmax, [inp.dmin, c] | max] | min")} %}{% set cmd.v = cmd.v + [c] %}`,`{% if (live[loop.index0] - c) | abs >= ${s} %}{% set cmd.differs = true %}{% endif %}{% endfor %}`,`{% set given = namespace(v=unacked and s.get('n', 0) >= ${Zs} and cmd.v | length == prev | length) %}`,`{% if given.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${s} %}{% set given.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set n = s.get('n', 0) %}","{% set at = s.get('at', 0) %}","{% set ok = 0 %}","{% set write = false %}","{% if ctrl and raw | abs > cap %}{% set x = 'capped' %}{% endif %}","{% if given.v %}{% set x = 'error' %}","{% elif not cmd.differs %}{% set ok = 1 %}{% set n = 0 %}","{% else %}{% set write = true %}{% set at = inp.now %}{% set n = 0 %}{% endif %}","{% set l = last if s.get('ok') or x == 'error' else [] %}",`{% if write %}{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}{% set l = seenat.v %}{% elif unacked and x != 'error' %}{% set l = prev %}{% endif %}`,"{{ dict(write=write, cmd=cmd.v, hand=none, st=dict(base, k=key, b=b, c=cmd.v, ok=ok, at=at, n=n, x=x, l=l)) }}","{% endif %}{% endif %}{% endif %}"].join("")}const Ys=e=>`{{ states(${e}) | from_json(default={}) if states(${e})[:1] == '{' else {} }}`;function _i(e,t,s="eco",n=null,i="F"){const o=s===null?null:s.replace(/['"\\]/g,"").trim()||"eco",a=de(i),l=t.rooms??[],r=fi(e,n),c=H(t),d=_=>M(_,e,t.slug),h={zone:t.slug,climate:t.climate,marker:d("applied_block_marker"),enabled:d("zone_enabled"),state:d("room_state"),hold:d("room_hold"),select:d("target_room_select"),periods:d("sensor_schedule"),rooms:l.map(_=>_.entity),names:l.map(_=>_.label),seens:Object.fromEntries(l.filter(_=>_.seen).map(_=>[_.entity,_.seen])),modes:c,...r.resolve?{holiday_source:d("holiday_source")}:{},...t.guard?{guard:t.guard}:{}},u=(_,S)=>({alias:_,if:[{condition:"template",value_template:`{{ ${S} | to_json != states(repeat.item.state) }}`}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.state }}"},data:{value:`{{ ${S} | to_json }}`}}]}),f="repeat.item.climate",y=_=>`state_attr(${f}, '${_}')`,w="{% set e = repeat.item.rooms[idx] if idx >= 0 else none %}";return Ce({id:U(e,`room_${t.slug}`),alias:J(e,"room_control",t.name),description:`${Oe} The only writer for ${t.name}: applies the scheduled temperatures (never the mode) and steers the thermostat so the selected room reaches the scheduled target (command = target + thermostat reading - room reading, capped). Falls back to the thermostat when the room sensor goes silent (${qe.runningMin} min into a heating or cooling run, ${qe.idleMin} min idle) and returns when it reports again. A change made at the thermostat holds until the next block.`,mode:"queued",max:10,max_exceeded:"silent",triggers:[{trigger:"state",entity_id:[t.climate,...l.map(_=>_.entity),...new Set(Object.values(h.seens).filter(_=>!h.rooms.includes(_))),h.select,h.hold,h.periods,h.enabled,...t.guard?[t.guard]:[],...c.map(_=>V(e,t.slug,_)),...r.resolve?c.map(_=>Y(e,t.slug,_)):[]],alias:"A room, the thermostat, a schedule or a choice changed"},{trigger:"time_pattern",minutes:"/1",alias:"Silence and pacing tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"This zone",repeat:{for_each:[h],sequence:[hi,...r.resolve?[r.resolve]:[],pi(r.schedExpr,true),{alias:"Switching off forgets the command",if:[{condition:"template",value_template:"{{ trigger is defined and trigger.entity_id is defined and trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off' }}"}],then:[{variables:{was:Ys("repeat.item.state")}},u("Forget the command","dict(was, k='', c=[], l=[], n=0)")]},{alias:"Read the stored state and whether to stand down",variables:{mark:ui,st:Ys("repeat.item.state"),stand_down:"{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ("+(t.guard?"'guard' if is_state(repeat.item.guard, 'on') else (":"")+`'offline' if states(${f}) in ['unavailable', 'unknown'] else (`+(o===null?"":`'eco' if ${y("preset_mode")} == '${o}' else (`)+"'nomode' if sm == '' else ('noblock' if blk is none else '')"+")".repeat(2+(t.guard?1:0)+(o===null?0:1))+" }}"}},{alias:"Stand down or control",if:[{condition:"template",value_template:"{{ stand_down != '' }}"}],then:[u("Remember why nothing is being written","dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else dict(st, k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else ''), x=stand_down)")],else:[{alias:"Has the block changed",variables:{new_block:"{{ mark != states(repeat.item.marker) }}"}},{alias:"A new block ends the hold",if:[{condition:"template",value_template:"{{ new_block }}"}],then:[{alias:"A hold ends with its block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:""}},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]},{alias:"Read the sensor period",variables:{dp_entity:"{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",dp_idx:"{{ repeat.item.rooms.index(dp_entity) if dp_entity in repeat.item.rooms else -1 }}",period:"{{ ((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ dp_idx) if state_attr(repeat.item.periods, 'next_event') is not none else 'none' }}"}},{alias:"A new sensor period picks its room (no periods: a new block returns to the thermostat)",if:[{condition:"template",value_template:"{{ (period != 'none' and period != st.get('p')) or (period == 'none' and new_block) }}"}],then:[{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ repeat.item.names[dp_idx] if dp_idx >= 0 else 'Thermostat' }}"}}]},{alias:"Find the selected room",variables:{idx:"{{ repeat.item.names.index(states(repeat.item.select)) if states(repeat.item.select) in repeat.item.names else -1 }}"}},{alias:"Read the room",variables:{r:`${w}{{ (states(e) | float) if e and is_number(states(e)) else none }}`,seen:`${w}{% set c = repeat.item.seens.get(e) if e else none %}{% set d = (states(c) | as_datetime) if c else (states[e].last_reported if e and is_number(states(e)) else none) %}{{ (as_timestamp(d) | int) if d else 0 }}`}},{alias:"Gather the inputs",variables:{inp:`{{ dict(now=as_timestamp(now()) | int, live_mode=states(${f}), sp=${y("temperature")}, lo=${y("target_temp_low")}, hi=${y("target_temp_high")}, t=${y("current_temperature")}, action=${y("hvac_action")}, dmin=${y("min_temp")} | float(${a.lo}), dmax=${y("max_temp")} | float(${a.hi}), blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, hold=(states(repeat.item.hold) | from_json(default={})) if states(repeat.item.hold)[:1] == '{' else {}, sel=idx, r=r, seen=seen, period=period, max_bias=states('${I("steer_max_offset",e)}') | float(${a.maxBias}), st=st) }}`}},{alias:"Decide",variables:{out:Go(i)}},{alias:"A change made at the thermostat holds until the next block",if:[{condition:"template",value_template:"{{ out.hand is not none }}"}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:"{{ dict(out.hand, until=blk_next) | to_json }}"}},{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"Thermostat"}}]},u("Store the state before writing","out.st"),{alias:"Write and confirm",if:[{condition:"template",value_template:"{{ out.write }}"},{condition:"template",value_template:"{{ is_state(repeat.item.enabled, 'on')"+(t.guard?" and not is_state(repeat.item.guard, 'on')":"")+(o===null?"":` and ${y("preset_mode")} != '${o}'`)+" and is_state(repeat.item.climate, inp.live_mode) }}"}],then:[{alias:"Write the command (temperature only)",choose:[{conditions:[{condition:"template",value_template:"{{ out.cmd | length == 2 }}"}],sequence:[{alias:"Write the range",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_low:"{{ out.cmd[0] }}",target_temp_high:"{{ out.cmd[1] }}"}}]}],default:[{alias:"Write the single target",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ out.cmd[0] }}"}}]},{alias:"Wait for the thermostat to report it",wait_template:`{{ (${y("temperature")} == out.cmd[0]) if out.cmd | length == 1 else (${y("target_temp_low")} == out.cmd[0] and ${y("target_temp_high")} == out.cmd[1]) }}`,timeout:"00:00:30",continue_on_timeout:true},u("Mark it confirmed","dict(out.st, ok=1, l=[]) if wait.completed else out.st")]}]}]}}]})}const We="{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";function yi(e,t,s="F"){const i=We+`{% set live = states(repeat.item.climate) %}{% set season = live if live in ['heat', 'cool', 'heat_cool'] else m.get('s', '') %}{% set reset = m.get('s', '') in ['heat', 'cool', 'heat_cool'] and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ${s==="C"?"((t_raw | float) - 24) / 5":"((t_raw | float) - 75) / 10"} %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}`;return Ce({id:U(e,"runtime_learning"),alias:J(e,"runtime_learning"),description:`${Oe} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Read today's outdoor mean and the tuning helpers",variables:{t_raw:`{{ states('sensor.${e}_outdoor_daily_mean') }}`,lam:`{{ 1 - 2 / ((states('${I("runtime_learn_days",e)}') | float(30)) + 1) }}`,margin:`{{ states('${I("runtime_alert_margin",e)}') | float(20) }}`,today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Skip the night when the outdoor mean is unavailable",condition:"template",value_template:"{{ is_number(t_raw) }}"},{alias:"Score and update each zone",repeat:{for_each:t.map(o=>({name:o.name,model:M("runtime_model",e,o.slug),runtime:M("runtime_today",e,o.slug),climate:o.climate})),sequence:[{alias:"Skip a day already learned, or a runtime that is unknown",condition:"template",value_template:We+"{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}"},{alias:"Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",continue_on_error:true,action:"input_text.set_value",target:{entity_id:"{{ repeat.item.model }}"},data:{value:i}}]}}]})}function bi(e){const t="automation."+J(e,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return Ce({id:U(e,"watchdog"),alias:J(e,"watchdog"),description:`${Oe} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:t,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function wi(e,t){const s=We+"{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";return Ce({id:U(e,"runtime_alert"),alias:J(e,"runtime_alert"),description:`${Oe} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:59:00",alias:"After the nightly close"}],conditions:[],actions:[{alias:"Today's date",variables:{today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Check each zone",repeat:{for_each:t.map(n=>({name:n.name,slug:n.slug,model:M("runtime_model",e,n.slug)})),sequence:[{alias:"Read the zone's verdict",variables:{verdict:We+"{{ m.get('a', '') }}",learned:We+"{{ m.get('d', '') }}"}},{alias:"Only tonight, and only when the close raised something",condition:"template",value_template:"{{ learned == today and verdict != '' }}"},{alias:"Notify",action:"persistent_notification.create",data:{notification_id:`${e}_runtime_{{ repeat.item.slug }}`,title:"{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",message:s+"{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}"}}]}}]})}const zs=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],_e="Weekday rows",se="Custom";function $i(e){return typeof e=="string"&&zs.includes(e)}function vi(e){return $i(e)&&e!==se}function ke(e){return $i(e)&&e!==_e}const Gs=e=>{if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null},Vs=e=>e&&typeof e.block=="string"&&e.block!==""?e.block:null;function Vo(e){const t=e.offPeakActive&&ke(e.source)&&Vs(e.holiday)!==null,s=(t?e.holiday:e.rows)??{},n=Vs(s);if(n===null)return{holidayRows:t,block:null,setpoint:null};const i=typeof s.mode=="string"?s.mode:"cool";if(i==="off"||i==="heat_cool")return{holidayRows:t,block:n,setpoint:null};const o=Gs(s.cool_temp),a=Gs(s.heat_temp);return{holidayRows:t,block:n,setpoint:i==="heat"?a:o??a}}const xi={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function Jo(e,t){return e===se?null:e==="Weekend rows"?"saturday":xi[String(e??"")]??t}function Xo(e,t){if(!vi(t))return null;const s=o=>(o??[]).map(a=>({...a,data:{...a.data}}));if(t===_e){const o={};for(const a of P)o[a]=s(e[a]);return o}const n=t==="Weekend rows"?"saturday":xi[t],i={};for(const o of P)i[o]=s(e[n]);return i}function Qo(e,t){const s=n=>JSON.stringify(P.map(i=>[...n[i]??[]].map(o=>({from:o.from,to:o.to,data:ea(o.data??{})})).sort((o,a)=>o.from.localeCompare(a.from))));return s(e)===s(t)}function ea(e){return Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]]))}const ss="mzcs",Mt="r1";function mt(e){const t=new Set(["thermostat"]),s=new Set,n=[];for(const i of B(e)){if(s.has(i.entity))continue;s.add(i.entity);let o=i.name??i.entity;t.has(o.trim().toLowerCase())&&(o=i.entity),t.add(o.trim().toLowerCase()),n.push({label:o,entity:i.entity,...i.last_seen?{seen:i.last_seen}:{}})}return n}function ta(e){const t=e==="C";return[t?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},t?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:20,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30}]}function sa(e){const t=de(e).maxBias;return[{cls:"steer_max_offset",min:1,max:e==="C"?6:10,step:1,initial:t}]}const na=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function ia(e){return Ho(e.granularity,e.sets)}function oa(e){e.forEach((t,s)=>{if(typeof t?.name=="string")return;const n=t?.key!=null?` (key: ${String(t.key)})`:"";throw new Error(`Season ${s+1}${n} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function aa(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{const o=String(n?.key),a=s.get(o)??[];a.push({s:n,i}),s.set(o,a)});for(const[n,i]of s){if(i.length<2)continue;if(i.every(({s:a})=>a?.key==null||String(a.key).trim()==="")){const[a]=i,l=typeof a.s?.name=="string"&&a.s.name.trim(),r=l?`"${a.s.name}"`:`at position ${a.i+1}`,c=(l?a.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${a.i+1}`;throw new Error(`${i.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${c}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${i.length} seasons share the key "${n}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function ra(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{if(typeof n?.name!="string")return;const o=s.get(n.name);if(o!==void 0)throw new Error(`Seasons ${o+1} and ${i+1} share the display name "${n.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);s.set(n.name,i)})}function la(e,t){const s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const n of e){if(n.id.startsWith("automation:")||s.test(n.id))continue;const i=t.seasons.find(a=>a?.key!=null&&!/^[a-z0-9_]+$/.test(String(a.key))),o=/^[a-z0-9_]+$/.test(t.prefix)?i?`The season key "${String(i.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${t.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${n.id}" is not an entity id Home Assistant can create. ${o}`)}}function Ie(e){oa(e.seasons),aa(e.seasons,e.zones.length),ra(e.seasons,e.zones.length);const t=[],s=e.prefix,n=s.charAt(0).toUpperCase()+s.slice(1),i=Q(e.features)!==null;for(const u of e.zones){e.features.fan_timer&&t.push({id:M("fan_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} fan`,restore:true}}),t.push({id:M("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:e.features.run_trend_minutes??gt}:{}}}),u.power&&(t.push({id:M("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),t.push({id:M("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} room trend`},meta:{model:"statistics_change",minutes:e.features.run_trend_minutes??gt}})),t.push({id:M("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} runtime today`},meta:{model:"history_stats"}}),t.push({id:M("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),t.push({id:M("runtime_model",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} runtime model`,max:255}}),t.push({id:M("runtime_expected",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} expected runtime`},meta:{model:"runtime_expected"}}),t.push({id:M("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} applied block`,max:255}}),t.push({id:M("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} enabled`}}),e.features.steering&&(t.push({id:M("target_room_select",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(f=>f.label)]}}),t.push({id:M("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${n} ${u.name} sensor schedule`}}),u.rooms?.length&&(t.push({id:M("room_state",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room state`,max:255}}),t.push({id:M("room_hold",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room hold`,max:255}})));for(const f of H(u)){const y=e.seedWeeks?.[u.slug],w=e.schedules[u.slug]?.[f],_=y?.[f]??ia(w??ri(f));t.push({id:V(s,u.slug,f),kind:"schedule",spec:{name:`${n} ${u.name} ${te[f]}`},meta:{week:_}}),i&&t.push({id:Y(s,u.slug,f),kind:"schedule",spec:{name:`${n} ${u.name} ${te[f]} holiday`},meta:{week:y?.[`${f}_holiday`]??_}})}i&&t.push({id:M("holiday_source",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} holiday source`,options:[...zs]}})}for(const u of ta(e.units??"F"))t.push({id:I(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(e.features.steering)for(const u of sa(e.units??"F"))t.push({id:I(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(e.zones.some(u=>u.power))for(const u of na)t.push({id:I(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const o=Q(e.features);o&&t.push({id:I("off_peak_paused_on",s),kind:"helper",spec:{name:`${n} off peak paused on`,max:255}});const a=e.weather_entity?{}:{conditional:true};t.push({id:I("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${n} outdoor temp`},meta:{source:"weather"},...a}),t.push({id:I("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${n} outdoor daily mean`},meta:{model:"statistics_mean"},...a}),t.push({id:I("theme",s),kind:"helper",spec:{name:`${n} theme`,max:255}});const l=e.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),r=Ko(s,l,e.features.fan_guard,Te(e.features),o?.entity??null,e.features.steering,e.units??"F"),c=(u,f)=>{const y=U(s,u);return{id:`automation:${y}`,kind:"automation",spec:{alias:J(s,u,f),sig:r[y]??Mt}}};if(t.push(c("engine")),t.push(c("watchdog")),t.push(c("runtime_learning")),e.features.anomaly_alerts&&t.push(c("runtime_alert")),e.features.fan_timer)for(const u of e.zones){const f=U(s,`fan_timer_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:J(s,"fan_timer",u.name),sig:r[f]??Mt}})}if(e.features.steering)for(const u of e.zones.filter(f=>f.rooms?.length)){const f=U(s,`room_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:J(s,"room_control",u.name),sig:r[f]??Mt}})}const d=new Set,h=e.seasons.find(u=>ai.has(String(u?.key)));for(const u of t){if(d.has(u.id)){if(h&&u.id.endsWith(`_${String(h.key)}`)){const f=String(h.key),y=typeof h.name=="string"&&h.name?h.name:f;throw new Error(`Season "${y}" uses the key "${f}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${f}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}d.add(u.id)}return la(t,e),t}function ca(e,t){return Me(e)===Me(t)}function $e(e,t){const s={create:[],adopt:[],update:[],delete:[],noop:[]},n=new Map(t.map(o=>[o.id,o])),i=new Set(e.map(o=>o.id));for(const o of e){const a=n.get(o.id);if(a)a.managed?ca(a.spec,o.spec)?s.noop.push({op:"noop",id:o.id,kind:o.kind}):s.update.push({op:"update",id:o.id,kind:o.kind,spec:o.spec,from:a.spec}):s.adopt.push({op:"adopt",id:o.id,kind:o.kind,spec:o.spec});else{if(o.conditional)continue;s.create.push({op:"create",id:o.id,kind:o.kind,spec:o.spec,...o.meta?{meta:o.meta}:{}})}}for(const o of n.values())o.managed&&!i.has(o.id)&&(o.foreignEntry?s.noop.push({op:"noop",id:o.id,kind:o.kind,kept:"foreign integration"}):s.delete.push({op:"delete",id:o.id,kind:o.kind}));return s}function da(e){return[...e.create,...e.adopt,...e.update,...e.delete]}function Je(e){return JSON.stringify([e.create.map(t=>t.id).sort(),e.adopt.map(t=>t.id).sort(),e.update.map(t=>t.id).sort(),e.delete.map(t=>t.id).sort()])}const ua=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function Ge(){return ua.map(e=>({...e}))}function ha(e,t,s){const n=e.features?.steering===true;return{prefix:e.prefix??"climate",units:e.units==="C"?"C":"F",zones:e.zones.map(i=>{const o=typeof i.power_entity=="string"&&i.power_entity.trim()?i.power_entity.trim():void 0,a=o?Ts(i.running):null;return{slug:s(i.name),name:i.name,climate:i.entity,...n?{rooms:mt(i.room_sensors)}:{},...o?{power:o}:{},...a?{running:a}:{},...typeof i.guard_entity=="string"&&i.guard_entity.replace(/['"\\]/g,"").trim()?{guard:i.guard_entity.replace(/['"\\]/g,"").trim()}:{},...i.modes===void 0?{}:{modes:pa(i.name,i.modes)}}}),seasons:e.seasons??Ge(),schedules:t,features:{fan_timer:(e.features?.fan_timer?.length??3)>0,anomaly_alerts:e.features?.anomaly_alerts??true,steering:n,fan_guard:e.features?.fan_guard,eco_preset:e.features?.eco_preset,off_peak_entity:e.features?.off_peak_entity,...Ze(e.features?.run_trend_minutes)!==null?{run_trend_minutes:Ze(e.features?.run_trend_minutes)}:{}},weather_entity:e.weather_entity}}function pa(e,t){if(!Array.isArray(t)||t.some(s=>!q.includes(s)))throw new Error(`Zone "${e}": modes must be a list of heat, cool and heat_cool (or [] for no schedules); got ${JSON.stringify(t)}.`);return q.filter(s=>t.includes(s))}function Ts(e){if(!e||typeof e!="object")return null;const t=e,s={};for(const n of["power_w","delta_deg","trend_rate"]){const i=t[n];if(i==null||i==="")continue;const o=Number(i);Number.isFinite(o)&&o>=0&&(s[n]=o)}return Object.keys(s).length?s:null}function Ze(e){const t=Number(e);return e==null||e===""||!Number.isFinite(t)?null:Math.round(Math.min(240,Math.max(1,t)))}const gt=15,ns="climate",fa=["cool","heat","heat_cool","off"],ma=["manual","semi","full"];function Js(e,t){return typeof e=="string"&&t.includes(e)?e:"<invalid>"}function ga(e){if(!e)return"unknown";const t=o=>o.test(e),s=t(/\bEdg\//)?"Edge":t(/\bOPR\//)?"Opera":t(/\bFirefox\//)?"Firefox":t(/\bChrome\//)?"Chrome":t(/\bSafari\//)?"Safari":"other browser",n=t(/Android/)?"Android":t(/iPhone|iPad|iPod/)?"iOS":t(/Windows/)?"Windows":t(/Macintosh|Mac OS/)?"macOS":t(/Linux/)?"Linux":"unknown platform",i=t(/HomeAssistant/)?" (HA companion app)":"";return s+" on "+n+i}function _a(e){const t={};for(const s of e)t[s]=(t[s]??0)+1;return t}function ya(e,t){return t?e:e===ns?ns:"<custom>"}function ba(e,t){if(e.eco_preset===false)return"disabled";const s=Te(e)??"eco";return t?s:s==="eco"?"eco (default)":"<custom>"}function wa(e){const t=e.identifiers===true;let s=e.config,n;try{s=kt(e.config)}catch(d){n=d instanceof Error?d.message:String(d)}const i=typeof s.prefix=="string"&&s.prefix.trim()||ns,o=Array.isArray(s.seasons)?s.seasons:s.seasons==null?Ge():[],a=s.features??{},l=(s.zones??[]).map((d,h)=>{const u=B(d.room_sensors);return{name:t?d.name:`Zone ${h+1}`,climate:t?d.entity:`climate.<zone_${h+1}>`,room_sensors:t?u.map(f=>({entity:f.entity,...f.name?{name:f.name}:{},...f.last_seen?{last_seen:f.last_seen}:{}})):u.map((f,y)=>({entity:`sensor.<zone_${h+1}_room_${y+1}>`,...f.last_seen?{last_seen:`sensor.<zone_${h+1}_room_${y+1}_last_seen>`}:{}})),modes:Array.isArray(d.modes)?d.modes:"all",room_sensor_count:u.length,room_sensors_labelled:u.filter(f=>!!f.name?.trim()).length,room_sensors_with_last_seen:u.filter(f=>!!f.last_seen).length}}),r=(e.zoneEnabled??[]).map((d,h)=>({zone:t?d.zone:`Zone ${(d.index??h)+1}`,scheduling:d.state})),c={card_version:e.cardVersion,ha_version:e.haVersion??"unknown",identifiers_included:t,user_agent:ga(e.userAgent),...n?{config_rejected:n}:{},config:{prefix:ya(i,t),zone_count:l.length,zones:l,seasons_defaulted:s.seasons==null,seasons:o.filter(d=>d!=null).map((d,h)=>{const u=typeof d.name=="string"?d.name:"";return{name:t?u:`Season ${h+1}`,key_matches_name_slug:d.key===u.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:Js(d.default_mode,fa)}}),weather_entity:t?s.weather_entity??null:s.weather_entity?"set":null,season_switch:s.season_switch===void 0?"manual":Js(s.season_switch,ma),features:{fan_timer:Array.isArray(a.fan_timer)?a.fan_timer.filter(d=>typeof d=="number"&&Number.isFinite(d)):null,anomaly_alerts:a.anomaly_alerts!==false,fan_guard:t?a.fan_guard??null:a.fan_guard?"set":null,eco_preset:ba(a,t)},display:{configured:s.display!=null,...ye(s.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:e.plan?{kind:e.planKind??"setup",create:e.plan.create,adopt:e.plan.adopt,update:e.plan.update,delete:e.plan.delete,unchanged:e.plan.noop,settled:e.plan.create+e.plan.adopt+e.plan.update+e.plan.delete===0,...s.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, runtime learning off"}}:"not run",managed_objects:e.objectStatuses?{total:e.objectStatuses.length,by_status:_a(e.objectStatuses)}:"not loaded"};return JSON.stringify(c,null,2)}function Rt(e){if(!Number.isFinite(e)||e<0)return"";const t=Math.floor(e/1e3);if(t<60)return"now";const s=Math.floor(t/60);if(s<60)return`${s}m`;const n=Math.floor(s/60);return n<24?`${n}h`:`${Math.floor(n/24)}d`}function $a(e,t,s){return t===void 0||e==="off"?false:e==="always"?true:t>=s}function va(e,t){return e!==void 0&&e>=t}function xa(e){return/_temperature$/.test(e)?e.replace(/_temperature$/,"_last_seen"):null}function ki(e,t){const s=xa(t);if(!s)return null;const n=e.states[s];return!n||n.attributes.device_class!=="timestamp"||n.state==="unavailable"||n.state==="unknown"||!n.state?null:s}function Si(e,t,s=new Set){const n=[];return e.forEach((i,o)=>{for(const a of B(i.room_sensors)){if(a.last_seen||s.has(a.entity))continue;const l=ki(t,a.entity);l&&n.push({zoneIndex:o,sensorEntity:a.entity,lastSeen:l})}}),n}function ka(e,t,s,n=new Set){const i=new Set(t.map(a=>`${a.sensorEntity}|${a.lastSeen}`)),o=Si(e,s,n).filter(a=>i.has(`${a.sensorEntity}|${a.lastSeen}`));return o.length===0?e:e.map((a,l)=>{const r=o.filter(d=>d.zoneIndex===l);if(r.length===0)return a;let c=a.room_sensors;for(const d of r)c=Ei(c,d.sensorEntity,d.lastSeen);return{...a,room_sensors:c}})}function Ei(e,t,s){return(e??[]).map(n=>{if(n==null||typeof n!="string"&&typeof n.entity!="string")return n;const i=typeof n=="string"?{entity:n}:n;return i.entity!==t?n:Xt({...i,last_seen:s??void 0})})}function Ai(e,t,s,n="on",i=6e4){const o=[...e].sort((d,h)=>d.t-h.t),a=[];let l="off";for(const d of o)if(d.t<=t)l=d.state;else break;let r=l===n?t:null;for(const d of o){if(d.t<=t||d.t>=s)continue;const h=d.state===n;h&&r==null&&(r=d.t),!h&&r!=null&&(a.push({start:r,end:d.t}),r=null)}r!=null&&a.push({start:r,end:s});const c=[];for(const d of a){const h=c[c.length-1];h&&d.start-h.end<=i?h.end=d.end:c.push({...d})}return c}function Sa(e){return e.reduce((t,s)=>t+(s.end-s.start),0)}function Ea(e){const t=[...e].sort((n,i)=>n.t-i.t),s=[];for(const n of t){const i=Number(n.state);if(!Number.isFinite(i))continue;const o=s[s.length-1];(!o||o.value!==i)&&s.push({t:n.t,value:i})}return s}function ee(e){if(!Number.isFinite(e)||e<0)return"\u2013";const t=Math.round(e*4)/4,s=Math.floor(t),n=t-s,i=n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":"";return s===0&&i?`${i} hr`:`${s}${i} hr`}function Aa(e,t,s){const n=s-t;return{left:(e.start-t)/n*100,width:(e.end-e.start)/n*100}}function za(e,t,s,n="on",i){const o=e.length?Math.min(...e.map(r=>r.t)):1/0,a=[],l=[];if(i)for(const r of i)l.push({...r,tagged:true});else for(let r=t-1;r>=0;r--){const c=new Date(s);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime(),tagged:false})}for(const r of l){const c=Math.min(r.end,s);if(c<=r.start)continue;const d=r.tagged?{start:r.start,end:r.end}:{};if(o>=c){a.push({day:r.day,...d,hours:0,coverage:"none"});continue}const h=Sa(Ai(e,r.start,c,n))/36e5;a.push({day:r.day,...d,hours:h,coverage:o>r.start?"partial":"complete"})}return a}function Ta(e,t){const s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(t-1)),s.getTime()}function Xs(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"){const t=Date.parse(e);return Number.isFinite(t)?t:void 0}}const Da=36e5;function zi(e){const t={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let s;try{s=new Intl.DateTimeFormat("en-US",{...t,timeZone:e})}catch{s=new Intl.DateTimeFormat("en-US",t)}return n=>{const i={};for(const a of s.formatToParts(n))i[a.type]=a.value;const o=Number(i.hour)%24;return{date:`${i.year}-${i.month}-${i.day}`,y:Number(i.year),m:Number(i.month),d:Number(i.day),hour:o,minute:Number(i.minute)}}}function Qs(e,t,s,n){const i=`${e}-${String(t).padStart(2,"0")}-${String(s).padStart(2,"0")}`;let o=Date.UTC(e,t-1,s);for(let l=0;l<3;l++){const r=n(o),c=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(e,t-1,s))/6e4+r.hour*60+r.minute;if(c===0)return o;o-=c*6e4}const a=15*6e4;for(let l=0;l<12&&n(o).date<i;l++)o+=a;for(let l=0;l<12&&n(o-a).date>=i;l++)o-=a;return o}function Ma(e,t,s){let n,i=true;try{s?new Intl.DateTimeFormat("en-US",{timeZone:s}):i=false}catch{i=false}if(!i){const l=[];for(let r=t-1;r>=0;r--){const c=new Date(e);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime()})}return l}n=zi(s);const o=n(e),a=[];for(let l=t-1;l>=0;l--){const r=new Date(Date.UTC(o.y,o.m-1,o.d-l)),c=r.getUTCFullYear(),d=r.getUTCMonth()+1,h=r.getUTCDate(),u=new Date(Date.UTC(c,d-1,h+1));a.push({day:new Date(c,d-1,h).getTime(),start:Qs(c,d,h,n),end:Qs(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),n)})}return a}function Ra(e,t,s){const n=zi(s),i=n(t).date,o=new Map;for(const l of e??[]){const r=Xs(l?.start);if(r===void 0)continue;const c=Xs(l?.end)??r+Da;if(c<=r||c>t)continue;const d=l?.max;if(typeof d!="number"||!Number.isFinite(d)||d<0)continue;const h=n(r);if(h.date>=i)continue;let u=o.get(h.date);u||(u={key:new Date(h.y,h.m-1,h.d,0,0,0,0).getTime(),buckets:[]},o.set(h.date,u)),u.buckets.push({start:r,hour:h.hour,max:d})}const a=[];for(const{key:l,buckets:r}of o.values()){const c=Math.min(...r.map(u=>u.start)),d=r.some(u=>u.start===c&&u.hour<=1)?c:void 0;let h;for(const u of r)u.start!==d&&(h===void 0||u.max>h)&&(h=u.max);h!==void 0&&a.push({day:l,hours:h})}return a.sort((l,r)=>l.day-r.day)}function Oa(e){if(!(e>0))return 1;for(const t of[1,2,4,6,8,12,16,24])if(e<=t)return t;return Math.ceil(e/12)*12}function Ca(e){if(!e.length)return null;let t=0,s=0;for(const n of e)t+=n.hours,n.hours>s&&(s=n.hours);return{count:e.length,avg:t/e.length,max:s,first:e[0].day,last:e[e.length-1].day}}const Na=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),La=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),Ia="(templated service)";function Ds(e){return e.includes("{{")||e.includes("{%")}function Pa(e){const t=typeof e.action=="string"?e.action:typeof e.service=="string"?e.service:typeof e.service_template=="string"?e.service_template:null;if(t==null)return null;if("service_template"in e||Ds(t)){const n=t.slice(0,t.search(/\{[{%]/)>=0?t.search(/\{[{%]/):t.length);return{service:null,templated:true,domain:(n.includes(".")?n.slice(0,n.indexOf(".")).trim().toLowerCase():null)||null}}const s=t.trim().toLowerCase();return s?{service:s,templated:false,domain:s.split(".")[0]??null}:null}function Fa(e){return typeof e.device_id!="string"||typeof e.domain!="string"||typeof e.type!="string"||typeof e.platform=="string"||typeof e.condition=="string"||typeof e.trigger=="string"?null:`${e.domain}.${e.type}`.trim().toLowerCase()}function pe(e,t,s){if(typeof e=="string"){if(Ds(e)){s.templated=true;return}if(e.includes(",")){for(const i of e.split(","))pe(i,t,s);return}const n=e.trim();if(!n||n==="none")return;if(n==="all"){s.all=true;return}t.push(n);return}if(Array.isArray(e))for(const n of e)pe(n,t,s)}function en(e){const t={all:false,templated:false},s=[],n=[],i=[],o=[],a=[],l=[e.target,e.data,e.data_template,e];for(const r of l){if(typeof r=="string"&&Ds(r)){t.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const c=r;pe(c.entity_id,s,t),pe(c.area_id,n,t),pe(c.device_id,i,t),pe(c.label_id,o,t),pe(c.floor_id,a,t)}return{entityIds:[...new Set(s)],areaIds:[...new Set(n)],deviceIds:[...new Set(i)],labelIds:[...new Set(o)],floorIds:[...new Set(a)],all:t.all,templated:t.templated}}const Ti=100;function is(e,t=0,s=[]){if(t>Ti||e==null||typeof e!="object")return s;if(Array.isArray(e)){for(const o of e)is(o,t+1,s);return s}const n=e,i=Pa(n);if(i)s.push({service:i.service,serviceTemplated:i.templated,serviceDomain:i.domain,target:en(n)});else{const o=Fa(n);o&&s.push({service:o,serviceTemplated:false,serviceDomain:o.split(".")[0]??null,target:en(n)})}for(const o in n)is(n[o],t+1,s);return s}function ja(e,t,s,n){return typeof e=="string"&&e.startsWith(`${s}_mzcs_`)&&t.includes(n)}const Wa=new Set(["climate","homeassistant"]);function Ha(e){if(e.service==null){const t=e.serviceDomain;return t==null||Wa.has(t)?"conflict":null}return Na.has(e.service)?"conflict":La.has(e.service)?"note":null}function Ua(e,t){return e.entityIds.includes(t.entityId)||t.registryId&&e.entityIds.includes(t.registryId)?"entity":e.all?"all":t.areaId&&e.areaIds.includes(t.areaId)?"area":t.deviceId&&e.deviceIds.includes(t.deviceId)?"device":(t.labels??[]).some(s=>e.labelIds.includes(s))?"label":null}function Ba(e,t){const s=e.target,n=[];for(const i of t){const o=Ua(s,i);o&&n.push({zone:i,via:o,confidence:"certain"})}return n.length===0&&(s.templated?n.push({zone:null,via:"template",confidence:"possible"}):s.floorIds.length>0?n.push({zone:null,via:"floor",confidence:"possible"}):s.entityIds.some(i=>i.startsWith("group."))?n.push({zone:null,via:"group",confidence:"possible"}):e.serviceTemplated&&n.push({zone:null,via:"template",confidence:"possible"})),n}function Di(e){return e!=null&&typeof e=="object"&&!Array.isArray(e)&&"use_blueprint"in e}function os(e,t=[],s=0){if(s>Ti||e==null)return t;if(typeof e=="string")return t.push(e),t;if(Array.isArray(e)){for(const n of e)os(n,t,s+1);return t}if(typeof e=="object"){const n=e;for(const i in n)os(n[i],t,s+1)}return t}function Ka(e,t){const s=[],n=new Set,i=o=>{const a=o.sourceId+"|"+o.service+"|"+o.zoneEntityId+"|"+o.via;n.has(a)||(n.add(a),s.push(o))};for(const o of e){if(Di(o.config)){const a=os(o.config.use_blueprint);for(const l of t)(a.includes(l.entityId)||l.registryId!=null&&a.includes(l.registryId))&&i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:o.enabled});continue}for(const a of is(o.config)){const l=Ha(a);if(l)for(const r of Ba(a,t)){const c=a.serviceTemplated||r.confidence==="possible"?"possible":"certain";i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:a.service??Ia,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:c,via:r.via,sourceEnabled:o.enabled})}}}return s}function qa(e,t,s){const n=Ka(e,t),i=e.filter(o=>Di(o.config)).length;return{...s,scanned:e.length-i,blueprints:i,conflicts:n.filter(o=>o.severity==="conflict"),notes:n.filter(o=>o.severity==="note")}}function Ot(e,t){const s=e.states[t];if(!s||s.state==="unavailable"||s.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const n=s.attributes,i=o=>typeof o=="number"?o:null;return{available:true,mode:s.state,action:typeof n.hvac_action=="string"?n.hvac_action:"",setpoint:i(n.temperature),targetLow:i(n.target_temp_low),targetHigh:i(n.target_temp_high),inside:i(n.current_temperature),humidity:i(n.current_humidity)}}function Za(e,t){const s=t.nowMs??Date.now(),n=e.states[t.running]?.state==="on",i=e.states[t.climate],o=t.power?e.states[t.power]:void 0;let a=null;if(o){const u=Number(o.state);Number.isFinite(u)&&(a=/^kw$/i.test(String(o.attributes.unit_of_measurement??"").trim())?u*1e3:u)}let l=null;if(o&&i&&i.state!=="off"&&i.state!=="unavailable"){const u=Date.parse(String(o.last_reported??o.last_updated??""));if(Number.isFinite(u)){const f=(s-u)/6e4;f>t.windowMinutes&&(l=Math.floor(f))}}if(!n||!i)return{reason:null,watts:a,staleMinutes:l};if(!t.power)return{reason:"hvac_action",watts:a,staleMinutes:l};if(a!==null&&a>t.thresholds.powerW)return{reason:"power",watts:a,staleMinutes:l};const r=Number(i.attributes.current_temperature),c=Number(i.attributes.temperature),d=t.trend?Number(e.states[t.trend]?.state):NaN,h=(Number.isFinite(d)?d:0)*(60/(t.windowMinutesForRate??t.windowMinutes));return i.state==="cool"&&Number.isFinite(r)&&Number.isFinite(c)&&r-c>=t.thresholds.deltaDeg&&h<=-t.thresholds.trendRate?{reason:"cooling",watts:a,staleMinutes:l}:i.state==="heat"&&Number.isFinite(r)&&Number.isFinite(c)&&c-r>=t.thresholds.deltaDeg&&h>=t.thresholds.trendRate?{reason:"heating",watts:a,staleMinutes:l}:{reason:null,watts:a,staleMinutes:l}}function Mi(e,t){return e.states[t]?.state==="active"}function j(e,t){return e.states[t]!==void 0}function Ri(e,t){const s=e.states[t]?.attributes.hvac_modes;return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}function Ya(e,t,s="eco"){const n=e.states[t]?.attributes.preset_modes;return Array.isArray(n)&&n.includes(s)}function He(e,t,s="eco"){return e.states[t]?.attributes.preset_mode===s}function Ct(e,t){const s=e.states[t];if(!s)return null;const n=Number(s.state);return Number.isFinite(n)?n:null}const Ga=Ss*60*60*1e3;function Nt(e,t){let s=0;for(const n of t){const i=e.states[n],o=i?.last_reported??i?.last_updated,a=o?Date.parse(o):NaN;Number.isFinite(a)&&a>s&&(s=a)}return s>0?s:Date.now()}const Va=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,Ja=300*1e3;function Lt(e,t,s=Date.now(),n){const i=e.states[t],o=typeof i?.attributes.friendly_name=="string"?i.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):t.split(".")[1]??t,a=i?Number(i.state):NaN,l=n?.staleMs??Ga,r=n?.lastSeenEntity?e.states[n.lastSeenEntity]:void 0,c=r?.state&&Va.test(r.state)?Date.parse(r.state):NaN,d=Number.isFinite(c)&&c-s<=Ja?c:NaN;let h;Number.isFinite(d)&&(h=Math.max(0,s-d));const u=i?.last_reported??i?.last_updated,f=u?Date.parse(u):NaN,y=Number.isFinite(d)&&s-d>l||Number.isFinite(f)&&s-f>l;return{entityId:t,name:o,temp:Number.isFinite(a)?a:null,stale:y,...h!==void 0?{ageMs:h}:{}}}function Oi(e,t,s){return e.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:s})}function rt(e,t,s,n="eco"){return e.callService("climate","set_preset_mode",{entity_id:t,preset_mode:s?n:"none"})}function Xa(e,t){const s=e.states[t]?.attributes.fan_modes;return Array.isArray(s)&&s.includes("on")}async function Ci(e,t,s,n){Xa(e,t)&&await e.callService("climate","set_fan_mode",{entity_id:t,fan_mode:"on"});const i=String(n%60).padStart(2,"0"),o=String(Math.floor(n/60)).padStart(2,"0");await e.callService("timer","start",{entity_id:s,duration:`${o}:${i}:00`})}function Qa(e,t,s,n){const i=typeof s=="number"?s:null,o=typeof n=="number"?n:null;return i!=null&&o!=null&&i<o&&t!=null&&t>=i&&t<=o?Math.min(o,Math.max(i,e)):e}const Ni=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function It(e,t){if(!e.callWS)return null;const s=t.split(".")[1];try{const i=(await e.callWS({type:"schedule/list"})).find(a=>a.id===s);if(!i)return null;const o={};for(const a of Ni)i[a]&&(o[a]=i[a]);return{id:String(i.id),name:typeof i.name=="string"?i.name:void 0,week:o}}catch{return null}}function tn(e,t,s,n){if(!e.callWS)return Promise.reject(new Error("callWS unavailable"));const o={type:"schedule/update",schedule_id:t.split(".")[1],name:n};for(const a of Ni)o[a]=s[a]??[];return e.callWS(o)}function er(e,t,s){return e.callService("input_number","set_value",{entity_id:t,value:s})}function tr(e,t,s){return e.callService("input_select","select_option",{entity_id:t,option:s})}async function sn(e,t,s,n){if(n)try{await e.callService("input_text","set_value",{entity_id:s,value:""})}catch{}await e.callService("input_boolean",n?"turn_on":"turn_off",{entity_id:t})}function Li(e,t){const s=[];for(const n of e){if(typeof n.lu!="number")continue;const i=n.lu*1e3;if(t){const o=n.a?.[t];if(o==null)continue;s.push({t:i,state:String(o)})}else typeof n.s=="string"&&s.push({t:i,state:n.s})}return s}async function nn(e,t,s,n,i){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const o=await e.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:!i,no_attributes:!i,significant_changes_only:false});return{ok:true,rows:Li(o?.[t]??[],i)}}catch(o){return{ok:false,error:Z(o)}}}async function on(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const i=Ma(n,s,e.config?.time_zone),o=i[0].start;try{const a=await e.callWS({type:"history/history_during_period",start_time:new Date(o).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=Li(a?.[t]??[]);return{ok:true,rows:za(l,s,n,"on",i)}}catch(a){return{ok:false,error:Z(a)}}}async function sr(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let i,o=false;try{const a=await e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]});o=Array.isArray(a)&&a.length>0}catch(a){i=Z(a)}try{const a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(Ta(n,s+2)).toISOString(),statistic_ids:[t],period:"hour",types:["max"]}),l=Ra(a?.[t]??[],n,e.config?.time_zone).slice(-s);return l.length>0&&(o=true),i!==void 0&&l.length===0?{ok:false,error:i}:{ok:true,rows:l,statsKnown:o}}catch(a){return{ok:false,error:Z(a)}}}function Z(e){try{return nr(e)}catch{return"Home Assistant gave no reason."}}function nr(e){if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const t=e;if(typeof t.message=="string"&&t.message)return t.message;if(t.message!=null&&String(t.message))return String(t.message);if(t.code!=null)return an(t.code)}return(typeof e=="number"||typeof e=="string")&&String(e)?an(e):"Home Assistant gave no reason."}function an(e){const t=String(e);return/connection|closed|lost|3/i.test(t)?`The connection to Home Assistant dropped (${t}).`:`Home Assistant reported error ${t}.`}async function ir(e,t,s){await e.callService("input_text","set_value",{entity_id:t,value:""}),await e.callService("automation","trigger",{entity_id:s})}function or(e,t,s){return e.callService("climate","set_temperature",{entity_id:t,temperature:s})}const rn=500,ar=6;async function rr(e,t,s){const n=new Array(e.length);let i=0;const o=async()=>{for(;;){const a=i++;if(a>=e.length)return;n[a]=await s(e[a])}};return await Promise.all(Array.from({length:Math.min(t,e.length)},o)),n}async function lr(e,t){const s=new Map;if(t.length===0)return s;if(!e.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,o);return s}async function cr(e,t,s){const n=t.some(l=>{const r=s.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let i=false,o=new Map;if(n&&e.callWS)try{const l=await e.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&o.set(r.id,r.area_id??null)}catch{o=new Map,i=true}return{refs:t.map(l=>{const r=s.get(l.entity),c=r?.area_id??(r?.device_id?o.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:c,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:i}}async function dr(e,t,s,n){if(!e.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const i=[],o=new Map;for(const _ in e.states){const S=e.states[_];if(!S)continue;const v=String(S.attributes.friendly_name??_);if(_.startsWith("automation.")){const $=S.attributes.id;o.set(_,$),i.push({entityId:_,name:v,kind:"automation",path:typeof $=="string"&&$?`config/automation/config/${$}`:null})}else if(_.startsWith("script.")){const $=_.slice(7);i.push({entityId:_,name:v,kind:"script",path:$?`config/script/config/${$}`:null})}}const a=await lr(e,[...n.map(_=>_.entity),...i.filter(_=>_.kind==="automation").map(_=>_.entityId)]),{refs:l,degraded:r}=await cr(e,n,a);let c=0;const d=[];for(const _ of i){if(_.kind==="automation"&&ja(o.get(_.entityId),a.get(_.entityId)?.labels??[],t,s)){c++;continue}d.push(_)}const h=d.length>rn,u=h?d.slice(0,rn):d;let f=0;const y=await rr(u,ar,async _=>{if(!_.path)return null;try{const S=await e.callApi("GET",_.path),v=e.states[_.entityId]?.state,$=_.kind==="automation"?v==="on"?true:v==="off"?false:void 0:void 0;return{id:_.entityId,name:_.name,kind:_.kind,enabled:$,config:S}}catch{return null}}),w=[];for(const _ of y)_?w.push(_):f++;return qa(w,l,{unreadable:f,skippedOwn:c,capped:h,degraded:r})}const as=60,ur=30;function hr(e){if(e===void 0||!Number.isFinite(e)||e<0)return null;const t=Math.floor(e/6e4),s=t<1?"now":t<60?`${t}m`:`${Math.floor(t/60)}h`,n=t>=as?"stale":t>=ur?"amber":"ok";return{label:s,level:n}}function Pt(e){return e==null?"\u2013":String(Math.round(e))}function pr(e,t,s=e.inside){if(!e.available)return{now:"\u2013",set:"",kind:"unavailable",active:""};const n=s==null?"\u2013":`${Math.round(s)}\xB0`,i=e.action==="heating"?"heat":e.action==="cooling"?"cool":"";return e.mode==="off"?{now:n,set:"Off",kind:"off",active:""}:e.mode==="dry"?{now:n,set:"Dry",kind:"off",active:""}:e.mode==="fan_only"||e.mode==="fan"?{now:n,set:"Fan",kind:"off",active:""}:t?{now:n,set:"Eco",kind:"eco",active:i}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{now:n,set:`Set ${Pt(e.targetLow)} \xB7 ${Pt(e.targetHigh)}`,kind:"temp",active:i}:{now:n,set:e.setpoint==null?"":`Set ${Pt(e.setpoint)}`,kind:"temp",active:i}}function fr(e,t){return e.mode==="off"?{caption:"",numbers:[],word:"OFF"}:e.mode==="dry"?{caption:"",numbers:[],word:"DRY"}:e.mode==="fan_only"||e.mode==="fan"?{caption:"",numbers:[],word:"FAN ONLY"}:t?{caption:"ECO TEMPERATURES",numbers:[],word:"ECO"}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{caption:"HEAT \xB7 COOL",numbers:[e.targetLow,e.targetHigh],word:""}:{caption:e.mode==="heat"?"HEAT SET TO":e.mode==="cool"?"COOL SET TO":e.mode==="auto"?"AUTO SET TO":"SET TO",numbers:e.setpoint!=null?[e.setpoint]:[],word:""}}const rs=-135,Ii=135;function Xe(e,t,s){const n=Math.max(t,Math.min(s,e));return rs+(n-t)/(s-t)*(Ii-rs)}function mr(e,t,s){const n=t??s,i=e?.min_temp,o=e?.max_temp;return typeof i=="number"&&typeof o=="number"&&i<o&&n!=null&&n>=i&&n<=o?{lo:i,hi:o}:n!=null&&n<45?{lo:10,hi:32}:{lo:50,hi:90}}function gr(e){const t=["heat","cool","heat_cool","off"],s=["auto","dry","fan_only"],n=t.filter(a=>e.includes(a)),i=s.filter(a=>e.includes(a)),o=e.filter(a=>!t.includes(a)&&!s.includes(a));return{main:n,extra:[...i,...o]}}const _r={heat:"Heat",cool:"Cool",heat_cool:"Heat \xB7 Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function Pi(e,t){const s=e?.preset_modes;return t!==null&&Array.isArray(s)&&s.includes(t)}function Fi(e,t){const s=e?.fan_modes;return Array.isArray(s)&&s.some(n=>typeof n=="string"&&n!=="auto"&&n!=="on"&&n!=="off")?"speed":t?"timer":"none"}function yr(e){const t=e?.fan_modes;return Array.isArray(t)?t.filter(s=>typeof s=="string"):[]}function ln(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function ji(e,t,s){const n=t.map(o=>{const a=hr(o.ageMs);return{key:o.key,name:o.name,temp:o.temp,chip:a,...o.ageMs!==void 0?{ageMs:o.ageMs}:{},stale:a?.level==="stale",inUse:false}}),i=n.find(o=>o.key===s&&!o.stale);return i&&(i.inUse=true),[{key:"",name:e.name,temp:e.temp,chip:{label:"now",level:"ok"},stale:false,inUse:!i},...n]}function br(e){const t=e.find(s=>s.inUse&&s.key!=="");return t?`Using ${t.name}`:""}function wr(e,t){const s=n=>{if(n.end!==void 0)return n.end;const i=new Date(n.day);return i.setDate(i.getDate()+1),i.getTime()};return e.filter(n=>n.coverage!=="none").map(n=>({day:n.day,label:new Date(n.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),hours:n.hours,partial:n.coverage==="partial",today:s(n)>t})).sort((n,i)=>i.day-n.day)}function $r(e){if(!Number.isFinite(e)||e<=0)return"No usage";const t=Math.round(e*4)/4;if(t<1)return`${Math.max(1,Math.round(e*60))} min`;const s=Math.floor(t),n=t-s;return`${s}${n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":""} hr`}function cn(e){return e?.layout==="nest"}function vr(e){const t=Math.max(0,Math.floor(e/6e4)),s=Math.floor(t/60),n=t%60;return s===0?`${n} min`:n===0?`${s} h`:`${s} h ${n} min`}const dn=[15,30,45,60,120,240,480,720];function _t(e,t){return M("fan_timer",e.prefix,C(t.name))}function Wi(e,t){const s=_t(e,t);if(!Mi(e.hass,s))return 0;const n=e.hass.states[s]?.attributes??{},i=typeof n.finishes_at=="string"?Date.parse(n.finishes_at):NaN;if(Number.isFinite(i))return Math.max(1,Math.ceil((i-Date.now())/6e4));const o=typeof n.remaining=="string"?/^(\d+):(\d+):(\d+)/.exec(n.remaining):null;return o?Math.max(1,Math.ceil((+o[1]*3600+ +o[2]*60+ +o[3])/60)):1}const xr=160,kr=160,ne=(e,t)=>{const s=e*Math.PI/180;return[+(xr+t*Math.sin(s)).toFixed(1),+(kr-t*Math.cos(s)).toFixed(1)]},Ft=(e,t,s,n,i)=>{const o=ne(e,t),a=ne(e,s);return he`<line x1=${o[0]} y1=${o[1]} x2=${a[0]} y2=${a[1]} stroke=${i} stroke-width=${n}></line>`},un=(e,t,s,n)=>{const i=ne(e,n),o=ne(t,n),a=ne(t,s),l=ne(e,s);return`M${i} A${n} ${n} 0 0 1 ${o} L${a} A${s} ${s} 0 0 0 ${l}Z`};function Sr(e,t,s,n,i){const o=e.hass.states[t.entity]?.attributes,{lo:a,hi:l}=mr(o,s.inside,s.setpoint??s.targetLow),r=fr(s,n),c=r.numbers.length===0,d=s.setpoint==null&&s.targetLow!=null&&s.targetHigh!=null,u=i.find(N=>N.inUse)?.temp??s.inside,f=[];for(let N=rs;N<=Ii+.01;N+=2.25)f.push(Ft(N,120,150,1.3,"#ffffff55"));const y=c?[]:r.numbers,w=c||d&&!e.state.sel,_=ne(201.5,135),S=ne(158.5,135),v=u!=null?ne(Xe(u,a,l)+(Xe(u,a,l)>0?-9:9),102):null,$=w?"chev dis":"chev",O=r.numbers.length===2;return p`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${f}
        ${u!=null&&!c?Ft(Xe(u,a,l),120,150,4,"#ffffff99"):m}
        ${v&&!c?he`<text x=${v[0]} y=${v[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(u)}</text>`:m}
        ${y.map(N=>Ft(Xe(N,a,l),112,154,6,"#fff"))}
        <path class=${$} d=${un(181,222,116,154)} @click=${()=>!w&&e.nudge(-1)}></path>
        <path class=${$} d=${un(138,179,116,154)} @click=${()=>!w&&e.nudge(1)}></path>
        <path d="M${_[0]-9} ${_[1]-4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${w?.35:1} pointer-events="none"></path>
        <path d="M${S[0]-9} ${S[1]+4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${w?.35:1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${r.caption}</div>
        ${r.word?p`<div class="n-big word ${n?"eco":""}">${r.word}</div>`:O?p`<div class="n-big pair">
                <button class=${e.state.sel==="low"?"on":""} aria-label="Heat target" @click=${()=>e.set({sel:e.state.sel==="low"?"":"low"})}>${r.numbers[0]}</button>·<button class=${e.state.sel==="high"?"on":""} aria-label="Cool target" @click=${()=>e.set({sel:e.state.sel==="high"?"":"high"})}>${r.numbers[1]}</button>
              </div>`:p`<div class="n-big">${r.numbers[0]??"\u2013"}</div>`}
        <div class="n-hint">${O?e.state.sel==="low"?"HEAT SELECTED":e.state.sel==="high"?"COOL SELECTED":"TAP TO SELECT":""}</div>
      </div>
    </div>
  `}function Er(e){return p`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${e.zones.map((t,s)=>{const n=e.summary(t),i=ji({name:t.name,temp:n.inside},e.rooms(t),e.using(t)).find(a=>a.inUse),o=pr(n,e.ecoOn(t),i?.temp??n.inside);return p`<button class="n-tile" @click=${()=>{e.selectZone(s),e.set({view:"zone",sel:"",page:"",sheet:""})}}>
            <span class="n-c ${o.kind} ${o.active}"><span class="n-now">${o.now}</span><span class="n-set">${o.set}</span></span>
            <span class="n-name">${t.name}${o.active?p`<i class="n-act ${o.active}">${o.active==="heat"?"Heating":"Cooling"}</i>`:m}</span>
          </button>`})}
      </div>
    </div>
  `}function Ar(e){const t=e.zones[e.zoneIndex],s=e.summary(t),n=e.ecoOn(t),i=t.name,o=ji({name:i,temp:s.inside},e.rooms(t),e.using(t)),a=br(o),l=s.action==="heating"?"heat":s.action==="cooling"?"cool":"";return p`
    <div class="n-screen n-zone ${l}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${()=>e.set({view:"home",sel:"",page:"",sheet:""})}>‹</button>
        <h1>${t.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button>
      </div>
      ${Sr(e,t,s,n,o)}
      <div class="n-using">${a}</div>
      ${zr(e,o)}
      ${Tr(e,t)}
    </div>
  `}function zr(e,t){if(t.length<2)return m;const s=n=>p`
    <span class="t"><span class="n">${n.name}</span>${n.stale&&n.ageMs!==void 0?p`<span class="d">No reading for ${vr(n.ageMs)}</span>`:m}</span>
    ${n.chip?p`<span class="n-age ${n.chip.level}">${n.chip.label}</span>`:m}
    <span class="v">${n.temp!=null?`${Math.round(n.temp)}\xB0`:"\u2013"}</span>
    <span class="n-radio ${n.inUse?"on":""}" aria-label=${n.inUse?"In use":""}></span>`;return p`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${t.map(n=>e.pick?p`<button class="n-row ${n.stale?"stale":""}" ?disabled=${!e.canPick.has(n.key)} @click=${()=>e.pick(n.key)}>${s(n)}</button>`:p`<div class="n-row ${n.stale?"stale":""}">${s(n)}</div>`)}
    </div>
    ${e.roomNotes.map(n=>p`<div class="n-note">${n}</div>`)}`}const Pe={mode:he`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,eco:he`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,fan:he`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,sched:he`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,hist:he`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`};function Tr(e,t){const s=e.hass.states[t.entity]?.attributes,n=Pi(s,e.ecoPreset),i=Fi(s,j(e.hass,_t(e,t))),o=Wi(e,t),a=l=>()=>e.set({sheet:l});return p`<div class="n-bar">
    <button @click=${a("mode")}>${Pe.mode}MODE</button>
    <button class=${n?He(e.hass,t.entity,e.ecoPreset)?"on":"":"hide"} @click=${a("eco")}>${Pe.eco}ECO</button>
    <button class=${i==="none"?"hide":o>0?"on":""} @click=${a("fan")}>${Pe.fan}FAN</button>
    <button @click=${()=>e.set({page:"schedule"})}>${Pe.sched}SCHEDULE</button>
    ${e.hasHistory(t)?p`<button @click=${()=>e.set({page:"history"})}>${Pe.hist}HISTORY</button>`:m}
  </div>`}function Dr(e,t){const s=e.state.sheet;if(!s)return m;const{hass:n}=e,i=n.states[t.entity]?.attributes,o=()=>e.set({sheet:""});let a=p``;if(s==="mode"){const l=n.states[t.entity]?.state,{main:r,extra:c}=gr(Ri(n,t.entity)),d=h=>p`<button class="opt" @click=${()=>{Oi(n,t.entity,h),o()}}>${_r[h]??ln(h)}${l===h?p`<span class="chk">✓</span>`:m}</button>`;a=p`<h2>Set thermostat to:</h2>${r.map(d)}${c.length?p`<div class="div"></div>${c.map(d)}`:m}`}else if(s==="eco"&&e.ecoPreset){const l=e.ecoPreset;if(He(n,t.entity,l))a=p`<h2>Eco Temperatures are on for ${t.name}.</h2><button class="opt go" @click=${()=>{rt(n,t.entity,false,l),o()}}>Stop Eco</button>`;else{const c=e.zones.filter(h=>h!==t&&Pi(n.states[h.entity]?.attributes,l)),d=()=>{for(const h of[t,...c])rt(n,h.entity,true,l);o()};a=p`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${()=>{rt(n,t.entity,true,l),o()}}>This one</button>
        ${c.length?p`<button class="opt" @click=${d}>All thermostats</button>`:m}`}}else if(s==="fan"){const l=Fi(i,j(n,_t(e,t)));if(l==="speed"){const r=i?.fan_mode;a=p`<h2>Fan speed:</h2>${yr(i).map(c=>p`<button class="opt" @click=${()=>{n.callService("climate","set_fan_mode",{entity_id:t.entity,fan_mode:c}),o()}}>${ln(c)}${r===c?p`<span class="chk">✓</span>`:m}</button>`)}`}else if(l==="timer"){const r=Wi(e,t),c=_t(e,t);if(r>0)a=p`<h2>Fan is running. Remaining time: ${r} min</h2><button class="opt go" @click=${()=>{n.callService("timer","finish",{entity_id:c}),o()}}>Stop</button>`;else{const d=e.fanDurations.length?[...new Set([...e.fanDurations,...dn])].sort((h,u)=>h-u):dn;a=p`<h2>Run fan for the next:</h2>
          <div class="durs">${d.map(h=>p`<button class=${e.state.fanDur===h?"on":""} @click=${()=>e.set({fanDur:h})}>${h<60?`${h} min`:`${h/60} hr`}</button>`)}</div>
          <button class="opt go" @click=${()=>{Ci(n,t.entity,c,e.state.fanDur),o()}}>Start</button>`}}}return p`<div class="n-scrim" @click=${o}><div class="n-asheet" @click=${l=>l.stopPropagation()}>${a}<button class="opt cancel" @click=${o}>Cancel</button></div></div>`}function Mr(e,t){const s=e.history(t);if(!s)return p`<p class="n-note">Loading…</p>`;if(s.error)return p`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${s.error}</p>`;const n=wr(s.rows,Date.now());if(n.length===0)return p`<p class="n-note">No recorded history for this zone yet.</p>`;const i=Math.max(...n.map(a=>a.hours),1),o=new Date(n[0].day).toLocaleDateString(void 0,{month:"long"});return p`<div class="n-month">${o}</div>
    ${n.map(a=>p`<button class="n-hrow ${a.today?"today":""}" @click=${()=>e.toggleDay(t,a.day)}>
        <span class="dl">${a.today?"Today":a.label}</span>
        <span class="hb">${a.hours>0?p`<span class="hbar" style="width:${Math.max(8,a.hours/i*70).toFixed(1)}%"></span>`:m}${a.partial?"\u2265 ":""}${$r(a.hours)}</span>
      </button>${e.isDayOpen(a.day)?e.renderDayDetail(a.day):m}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`}function Rr(e,t){const s=e.state.page==="schedule"?"Schedule":"Energy History";return p`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${()=>e.set({page:""})}>‹</button><h2>${t.name} · ${s}</h2></div>
    <div class="n-pbody ${e.state.page}">${e.state.page==="schedule"?e.renderSchedule(t):Mr(e,t)}</div>
  </div>`}function Or(e){const t=e.zones[e.zoneIndex],s=e.state.view==="zone"&&t,n=s?e.state.page?Rr(e,t):Ar(e):Er(e);return p`<ha-card><div class="n-root">${n}${s&&!e.state.page?Dr(e,t):m}</div></ha-card>`}const Cr=$t`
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
`,lt=e=>we(e);function we(e){const t=e.data;return{time:e.from.slice(0,5),name:t.block??"?",mode:t.mode??"cool",cool_temp:t.cool_temp??null,heat_temp:t.heat_temp??null}}function Hi(e,t){const s=we(e),n=we(t);return s.name===n.name&&s.mode===n.mode&&s.cool_temp===n.cool_temp&&s.heat_temp===n.heat_temp}function Qe(e){if(e.length===0)return[];const t=[...e].sort((a,l)=>a.from.localeCompare(l.from)),s=t[0],n=t[t.length-1];return(t.length>1&&s.from==="00:00:00"&&Hi(s,n)?t.slice(1):t).map(we)}function Nr(e){return JSON.stringify([...e].sort((t,s)=>t.from.localeCompare(s.from)).map(t=>[t.from,t.to,we(t)]))}const hn=["monday","tuesday","wednesday","thursday","friday"],pn=["saturday","sunday"];function fn(e){const t=P.map(a=>Nr(e[a]??[])),s=a=>t[P.indexOf(a)];if(t.every(a=>a===t[0]))return{granularity:"all",sets:{all:[...P]}};const i=hn.every(a=>s(a)===s("monday")),o=pn.every(a=>s(a)===s("saturday"));return i&&o?{granularity:"wdwe",sets:{wd:[...hn],we:[...pn]}}:{granularity:"days",sets:Object.fromEntries(P.map(a=>[a,[a]]))}}const mn=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function Lr(e){return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function Ir(e,t){return e.name===t.name&&e.mode===t.mode&&e.cool_temp===t.cool_temp&&e.heat_temp===t.heat_temp}function Pr(e,t){const s=t.getDay(),n=t.getHours()*60+t.getMinutes(),i=`${Lr(t)}:00`,o=new Map,a=r=>{const c=((s+r)%7+7)%7;let d=o.get(c);return d||(d=[...e[mn[c]]??[]].sort((h,u)=>h.from.localeCompare(u.from)),o.set(c,d)),d},l=r=>{for(let c=1;c<=7;c++){const d=a(r-c);if(d.length)return lt(d[d.length-1])}return null};for(let r=0;r<=7;r++){const c=a(r);for(let d=0;d<c.length;d++){const h=c[d];if(r===0&&h.from<=i)continue;if(r===7&&h.from>i)break;const u=d>0?lt(c[d-1]):l(r),f=lt(h);if(u&&Ir(u,f))continue;const[y,w]=h.from.slice(0,5).split(":").map(Number),_=r*1440+(y*60+w)-n;if(_<=0)continue;const S=mn[(s+r)%7];return{...f,day:S,minutesUntil:_}}}return null}function gn(e){for(const t of P){const s=[...e[t]??[]].sort((n,i)=>n.from.localeCompare(i.from));if(s.length===0||s[0].from!=="00:00:00")return true;for(let n=1;n<s.length;n++)if(s[n].from!==s[n-1].to)return true;if(s[s.length-1].to!=="24:00:00")return true}return false}function Fr(e){const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=[];let n=0;for(const i of t){const o=W(i.from.slice(0,5)),a=i.to==="24:00:00"?1440:W(i.to.slice(0,5));o>n&&s.push({block:null,fromMin:n,toMin:o}),s.push({block:lt(i),fromMin:o,toMin:a}),n=a}return n<1440&&s.push({block:null,fromMin:n,toMin:1440}),s}function Ui(e,t,s){const n={};for(const i of P){const o=e[i];o&&(n[i]=t.includes(i)?Wr(s):o)}return n}function W(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function ls(e){const t=Math.max(0,Math.min(1425,e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function jr(e){if(e.length===0)return[];const t=[...e].sort((i,o)=>i.time.localeCompare(o.time)),s=[],n=W(t[0].time);return n>0&&s.push({block:t[t.length-1],fromMin:0,toMin:n,wrap:true}),t.forEach((i,o)=>{s.push({block:i,fromMin:W(i.time),toMin:o<t.length-1?W(t[o+1].time):1440,wrap:false})}),s}function Wr(e){const t=[...e].sort((a,l)=>a.time.localeCompare(l.time));if(t.length===0)return[];const s=t[0],n=t[t.length-1],i=a=>({block:a.name,mode:a.mode,...a.cool_temp!=null?{cool_temp:a.cool_temp}:{},...a.heat_temp!=null?{heat_temp:a.heat_temp}:{}});if(t.length===1)return[{from:"00:00:00",to:"24:00:00",data:i(s)}];const o=[];s.time!=="00:00"&&o.push({from:"00:00:00",to:`${s.time}:00`,data:i(n)});for(let a=0;a<t.length;a++){const l=t[a],r=t[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:i(l)})}return o}function ve(e,t,s,n=[]){if(s.size===0)return false;const i=new Set(n);let o=e;const a=new Set;for(const[l,r]of Object.entries(t.sets)){const c=s.get(l);if(c&&(o=Ui(o,r,c)),i.has(l))for(const d of r)a.add(d)}for(const l of P){const r=_n(o[l]??[]),c=_n(e[l]??[]),d=a.has(l);if(!Hr(d?r:yn(r),d?c:yn(c)))return true}return false}function _n(e){return[...e].sort((t,s)=>t.from.localeCompare(s.from))}function yn(e){const t=[];for(const s of e){const n=t[t.length-1];n&&n.to===s.from&&Hi(n,s)?t[t.length-1]={...n,to:s.to}:t.push(s)}return t}function Hr(e,t){if(e.length!==t.length)return false;for(let s=0;s<e.length;s++){const n=e[s],i=t[s];if(n.from!==i.from||n.to!==i.to)return false;const o=we(n),a=we(i);if(o.time!==a.time||(o.name??"")!==(a.name??"")||(o.mode??null)!==(a.mode??null)||(o.cool_temp??null)!==(a.cool_temp??null)||(o.heat_temp??null)!==(a.heat_temp??null))return false}return true}const yt=15,Bi=1425;function St(e){return e.mode==="heat_cool"?["cool_temp","heat_temp"]:e.mode==="heat"?["heat_temp"]:e.mode==="cool"?["cool_temp"]:[]}function Ur(e,t){const s=(i,o)=>typeof i=="number"&&Number.isFinite(i)?i:o,n=t==="C";return{lo:s(e?.min_temp,n?5:45),hi:s(e?.max_temp,n?35:95),gap:de(t).gap}}function Ki(e){return Math.max(0,Math.min(Bi,Math.round(e/yt)*yt))}function qi(e,t,s){const n=e[t];if(!n||e.length<2)return e;const i=W(n.time),o=t>0?W(e[t-1].time)+yt:0,a=t<e.length-1?W(e[t+1].time)-yt:Math.max(Bi,i);if(o>a)return e;const l=Math.max(o,Math.min(a,Ki(s))),r=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;return e.map((c,d)=>d===t?{...c,time:r}:c)}function Zi(e,t,s,n){const i=e[t];if(i==null||s===0)return e;const o=Math.max(n.lo,Math.min(n.hi,i+s)),a={...e,[t]:o};return e.mode==="heat_cool"&&a.cool_temp!=null&&a.heat_temp!=null&&a.cool_temp-a.heat_temp<n.gap&&(t==="heat_temp"?(a.heat_temp=Math.min(o,n.hi-n.gap),a.cool_temp=a.heat_temp+n.gap):(a.cool_temp=Math.max(o,n.lo+n.gap),a.heat_temp=a.cool_temp-n.gap)),a}function Br(e,t){const s=Ki(t),n=ls(s);if(e.length===0||e.some(r=>r.time===n))return null;const i=e.filter(r=>W(r.time)<s),a={...i[i.length-1]??e[e.length-1],time:n,name:"New block"},l=[...e,a].sort((r,c)=>r.time.localeCompare(c.time));return{blocks:l,idx:l.indexOf(a)}}function Kr(e,t){return e.length<=1||!e[t]?null:e.filter((s,n)=>n!==t)}function qr(e,t){return P.filter(s=>s!==e).map(s=>[s,t.map(n=>({...n}))])}function Zr(e){const t=new Set(e.map(n=>n.mode));if(t.size!==1)return"Schedule";const[s]=t;return s==="heat_cool"?"Heat and cool schedule":s==="cool"?"Cool schedule":s==="heat"?"Heat schedule":"Schedule"}const Yi=e=>Date.now()-e.draggedAt<300,jt={sel:null,adding:false,drag:null,draggedAt:0},Wt=46,Yr=8,Gr=12,Vr=["12A","4A","8A","12P","4P","8P","12A"],ct=e=>e.charAt(0).toUpperCase()+e.slice(1),dt=e=>{const[t=0,s=0]=e.split(":").map(Number);return`${(t+11)%12+1}:${String(s).padStart(2,"0")} ${t<12?"AM":"PM"}`},Gi=e=>`${W(e)/1440*100}%`,Vi=e=>e==="cool_temp"?"cc":"hc",fe=e=>e.stopPropagation();function bn(e){const t=St(e);return t.length===2?p`<i class="cc">${e.cool_temp??"\u2013"}</i><i class="hc">${e.heat_temp??"\u2013"}</i>`:p`<i class=${t[0]?Vi(t[0]):"oc"}>${t[0]?e[t[0]]??"\u2013":"Off"}</i>`}const Ji=(e,t)=>`${ct(e)} ${dt(t.time)}${St(t).map(s=>`, ${s==="cool_temp"?"cool":"heat"} ${t[s]??"unset"}`).join("")}`;function Jr(e,t,s,n){return e.day(t).map((i,o)=>o===s?n:i)}function cs(e,t,s,n,i){const o=e.day(t)[s],a=Zi(o,n,i,e.lim);a!==o&&e.edit(t,Jr(e,t,s,a))}function wn(e,t,s,n){const i=e.day(t),o=qi(i,s,W(i[s].time)+n);o[s].time!==i[s].time&&e.edit(t,o)}function Xr(e,t,s,n,i){const o=St(i),a=o.length===2?168:84,l=Math.max(-s*Wt,Math.min(Wt/2-a/2,(P.length-s)*Wt-a)),r=(u,f)=>p`<button
    class="ar"
    aria-label="${u==="cool_temp"?"Cool":"Heat"} ${f>0?"up":"down"}"
    @click=${y=>{fe(y),cs(e,t,n,u,f)}}
  ><svg viewBox="0 0 16 16"><polyline points=${f>0?"3,11 8,5 13,11":"3,5 8,11 13,5"}></polyline></svg></button>`,c=u=>{const f=u.target;if(f.closest(".ar"))return;const y=u.currentTarget,w=f.closest(".cir");y.setPointerCapture?.(u.pointerId);const _=e.day(t);e.set({drag:{x0:u.clientX,y0:u.clientY,width:y.parentElement.getBoundingClientRect().width,field:o.length===2?w?.dataset.f??null:o[0]??null,axis:null,base:_,preview:_}})},d=u=>{const f=e.state().drag;if(!f)return;const y=u.clientX-f.x0,w=u.clientY-f.y0;let _=f.axis;if(!_){if(Math.max(Math.abs(y),Math.abs(w))<Yr)return;_=Math.abs(w)>Math.abs(y)&&f.field?"y":"x"}u.preventDefault();const S=f.base[n];let v=f.base;if(_==="x"){const $=y/f.width*1440;Math.round($/15)!==0&&(v=qi(f.base,n,W(S.time)+$))}else{const $=Zi(S,f.field,Math.round(-w/Gr),e.lim);v=f.base.map((O,N)=>N===n?$:O)}e.set({drag:{...f,axis:_,preview:v}})},h=()=>{const u=e.state().drag;if(!u)return;e.set({drag:null,...u.axis?{draggedAt:Date.now()}:{}});const f=u.base[n],y=u.preview[n];(f.time!==y.time||f.cool_temp!==y.cool_temp||f.heat_temp!==y.heat_temp)&&e.edit(t,u.preview,true)};return p`<div
    class="pill"
    role="group"
    aria-label=${Ji(t,i)}
    style="left:${Gi(i.time)};top:${l}px"
    @pointerdown=${c}
    @pointermove=${d}
    @pointerup=${h}
    @pointercancel=${()=>e.set({drag:null})}
    @click=${u=>{fe(u),Yi(e.state())||e.set({sel:null})}}
  >
    ${o.map((u,f)=>p`${f?p`<span class="gap"></span>`:m}${r(u,1)}<span class="cir ${Vi(u)}" data-f=${u}>${i[u]??"\u2013"}</span>${r(u,-1)}`)}
  </div>`}function Qr(e){const{sel:t,adding:s,drag:n}=e.state(),i=c=>n&&t?.day===c?n.preview:e.day(c),o=t?i(t.day)[t.idx]:void 0,a=c=>d=>{if(fe(d),!s)return e.set({sel:null});const h=d.currentTarget.getBoundingClientRect(),u=Br(e.day(c),(d.clientX-h.left)/h.width*1440);u&&(e.edit(c,u.blocks),e.set({sel:{day:c,idx:u.idx},adding:false}))},l=c=>{if(fe(c),!t)return;const d=Kr(e.day(t.day),t.idx);d&&(e.edit(t.day,d),e.set({sel:null}))},r=(c,d,h,u)=>p`<div class="stp">
    <span>${c}</span>
    <div>
      <button aria-label="${c} down" @click=${h}>−</button>
      <b>${d}</b>
      <button aria-label="${c} up" @click=${u}>+</button>
    </div>
  </div>`;return p`<div class="ns" @click=${()=>{t&&!Yi(e.state())&&e.set({sel:null})}}>
    <div class="grid">
      ${P.map((c,d)=>p`<div class="drow ${c===e.today?"today":""} ${t?.day===c?"sel":""}">
        <span class="dl">${ct(c).slice(0,3)}</span>
        <div class="trk ${s?"adding":""}" data-day=${c} @click=${a(c)}>
          ${i(c).map((h,u)=>t?.day===c&&t.idx===u?Xr(e,c,d,u,h):p`<button class="bub" style="left:${Gi(h.time)}" aria-label=${Ji(c,h)}
                  @click=${f=>{fe(f),e.set({sel:{day:c,idx:u},adding:false})}}>${bn(h)}</button>`)}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${Vr.map((c,d)=>p`<span style="left:calc(52px + (100% - 66px) * ${d/6})">${c}</span>`)}
      ${o?p`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${W(o.time)/1440})">${dt(o.time)}</div>`:m}
    </div>
    <div class="tools" @click=${fe}>
      ${t&&o?p`<span class="sx">
            <button class="a" @click=${()=>e.copyDay(t.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${bn(o)}</span>
            <span>${ct(t.day)} ${dt(o.time)}</span>
          </span>`:p`<span></span>`}
      <span class="acts">
        <button class="a ${s?"act":""}" aria-pressed=${s} @click=${()=>e.set({adding:!s,sel:null})}>Add</button>
        <button class="r" ?disabled=${!t||e.day(t.day).length<=1} @click=${l}>Remove</button>
      </span>
    </div>
    <p class="note">${s?"Tap a day row where the new change should go.":"Tap a bubble to change its time or temperature."} The last bubble of a day also covers that day’s early hours.</p>
    ${t&&o?p`<div class="editor" @click=${fe}>
          <h3>${ct(t.day)}</h3>
          ${r("Time",dt(o.time),()=>wn(e,t.day,t.idx,-15),()=>wn(e,t.day,t.idx,15))}
          ${[...St(o)].reverse().map(c=>r(c==="heat_temp"?"Heat to":"Cool to",`${o[c]??"\u2013"}\xB0`,()=>cs(e,t.day,t.idx,c,-1),()=>cs(e,t.day,t.idx,c,1)))}
          <button class="all" @click=${()=>e.copyDay(t.day)}>Copy this day to every day</button>
        </div>`:m}
  </div>`}const el=$t`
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
`;function $n(e,t){return{prefix:e.prefix,zones:e.zones.map(s=>({...s,climate:s.climate??`climate.${s.slug}`})),seasons:e.seasons,fanGuard:e.features.fan_guard,ecoPreset:Te(e.features),offPeakEntity:Q(e.features)?.entity??null,steering:e.features.steering===true,weatherEntity:e.weather_entity,units:e.units??"F",log:t}}const tl=new Set(["template","history_stats","statistics"]);async function Ht(e,t){const{objectId:s}=Ee(t);try{const i=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.unique_id;if(typeof i=="string"&&i)return i}catch{}return s}async function sl(e,t){try{const s=await e.callWS({type:"config_entries/get_single",entry_id:t}),n=s?.config_entry?.domain??s?.domain;if(typeof n=="string"&&n)return n}catch{}try{const s=await e.callWS({type:"config_entries/get"}),n=Array.isArray(s)?s.find(i=>i?.entry_id===t):void 0;if(typeof n?.domain=="string"&&n.domain)return n.domain}catch{}return null}const Ms=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function G(e){return e instanceof Error?e.message:e&&typeof e=="object"?JSON.stringify(e):String(e)}function Ve(e){const t=e,s=t?.status_code??t?.status;return s!=null?Number(s)===404:/\b404\b|not.found/i.test(G(e))}function nl(e){if(!Ve(e))return false;const t=e?.body,s=`${G(e)} ${typeof t=="string"?t:t?JSON.stringify(t):""}`;return/invalid entry/i.test(s)}async function il(e,t){if(!e.callApi)return true;try{return await e.callApi("GET",`states/${t}`),true}catch(s){return!ol(s)}}function ol(e){const t=e;if(!(t&&(t.status_code===404||t.status===404)))return false;const s=e?.body,n=`${G(e)} ${typeof s=="string"?s:s?JSON.stringify(s):""}`;return/entity not found/i.test(n)}function Ee(e){const t=e.indexOf(".");return{domain:e.slice(0,t),objectId:e.slice(t+1)}}function Xi(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function ut(e,t){const s=De(e,t.prefix,t.zones.map(n=>n.slug),[...q,...t.seasons.map(n=>n.key)]);return s?.zone?t.zones.find(n=>n.slug===s.zone)??null:null}async function et(e,t,s,n){const i=`${t}.${Xi(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.config_entry_id===n)return r}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}throw new Error(`Could not locate the entity created by flow entry ${n} (expected around ${i})`)}async function tt(e,t,s,n){if(t===s)return;let i;for(let o=0;o<3;o++)try{await e.callWS({type:"config/entity_registry/update",entity_id:t,new_entity_id:s}),n.log(`Renamed ${t} -> ${s}`);return}catch(a){i=a,await new Promise(l=>setTimeout(l,400*(o+1)))}throw new Error(`Could not rename ${t} to its contract id ${s} (${i instanceof Error?i.message:"registry error"})`)}async function al(e,t){try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),t.log("Created label mzcs")}catch{}}async function ds(e,t){try{const n=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.labels??[];n.includes("mzcs")||await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...n,"mzcs"]})}catch{}}async function us(e,t,s,n){const i=`automation.${Xi(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.unique_id===t){await ds(e,r);return}}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}n.log(`NOTE: could not resolve the entity for automation ${t} to label it - the next Apply adopts it`)}function rl(e,t){for(const s in e.states)if(s.startsWith("automation.")&&e.states[s]?.attributes.id===t)return s;return null}async function st(e,t,s,n){if(!e.callApi)throw new Error("callApi unavailable");let i=await e.callApi("POST","config/config_entries/flow",{handler:t,show_advanced_options:true});const o={...n};for(let a=0;a<8;a++){if(i.type==="create_entry"){const l=i.result?.entry_id;if(!l)throw new Error(`Flow ${t}: created an entry but returned no entry_id`);return l}if(i.type==="menu"){if(!s)throw new Error(`Flow ${t}: unexpected menu`);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,{next_step_id:s});continue}if(i.type==="form"){const l=(i.data_schema??[]).map(c=>c.name),r={};for(const c of l)c in o&&(r[c]=o[c],delete o[c]);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,r);continue}throw new Error(`Flow ${t}: unhandled step type ${i.type}`)}throw new Error(`Flow ${t}: did not complete`)}function ll(e,t,s,n){const{objectId:i}=Ee(e),o=String(t.name??i),a=s.prefix;if(e.startsWith("sensor.")&&t.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${String(t.source)}', 'current_temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(e.startsWith("binary_sensor.")&&t.source==="hvac_action"){const l=ut(e,s);if(!l)return null;const r=typeof t.power=="string"&&t.power?t.power:null,c=t.running??{},d=v=>typeof v=="number"&&Number.isFinite(v)?String(v):null,h=d(c.power_w)??`states('${I("run_power_w",a)}') | float(100)`,u=d(c.delta_deg)??`states('${I("run_delta_deg",a)}') | float(1)`,f=d(c.trend_rate)??`states('${I("run_trend_rate",a)}') | float(0.5)`,y=r?String(n?.states[r]?.attributes.unit_of_measurement??""):"",w=/^kw$/i.test(y.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,_=typeof t.trend_minutes=="number"&&t.trend_minutes>0?Math.round(t.trend_minutes):15,S=`(states('${M("room_trend",a,l.slug)}') | float(0)) * ${60/_}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:o,state:r?`{{ ${w} > (${h}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${u}) and ${S} <= -(${f})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${u}) and ${S} >= (${f})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(e.startsWith("sensor.")&&t.model==="runtime_mirror"){const l=ut(e,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ states('sensor.${a}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(e.startsWith("sensor.")&&t.model==="runtime_expected"){const l=ut(e,s);if(!l)return null;const r=s.units==="C"?"((tr | float) - 24) / 5":"((tr | float) - 75) / 10";return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set raw = states('input_text.${a}_${l.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${a}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${r} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,unit_of_measurement:"h",state_class:"measurement"}}}return e===`sensor.${a}_outdoor_temp`&&t.source==="weather"&&s.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${s.weatherEntity}', 'temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function ht(e,t){const s=t.prefix;if(e===`${s}_mzcs_engine`)return mi(s,t.zones,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.steering??false);const n=e.match(new RegExp(`^${s}_mzcs_room_(.+)$`));if(n){const o=t.zones.find(a=>a.slug===n[1]);return o?.rooms?.length?_i(s,o,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.units??"F"):null}if(e===`${s}_mzcs_watchdog`)return bi(s);if(e===`${s}_mzcs_runtime_learning`)return yi(s,t.zones,t.units??"F");if(e===`${s}_mzcs_runtime_alert`)return wi(s,t.zones);const i=e.match(new RegExp(`^${s}_mzcs_fan_timer_(.+)$`));if(i){const o=t.zones.find(a=>a.slug===i[1]);return o?gi(s,o,t.fanGuard):null}return null}const vn=e=>String(e??"").slice(0,5);async function cl(e,t,s,n){const i=await e.callWS({type:"schedule/list"}),o=Array.isArray(i)?i.find(l=>l.id===s):void 0;if(!o)throw new Error(`${t} was created but cannot be read back`);const a=l=>JSON.stringify((Array.isArray(l)?l:[]).map(r=>[vn(r.from),vn(r.to),Me(r.data??{})]));for(const l of Ms)if(a(o[l])!==a(n[l]))throw new Error(`${t} read back with a different ${l} than its seed`)}async function dl(e,t,s,n=()=>{},i=()=>{}){const o=c=>{const d={kind:"config_entry",entryId:c,registered:true};return n(d),d},a={...t.spec,...t.meta??{}};if(t.id.startsWith("automation:")){const c=t.id.slice(11),d=ht(c,s);if(!d)return s.log(`SKIP ${t.id} - no payload generator`),null;let h=null;try{h=await e.callApi("GET",`config/automation/config/${c}`)}catch(u){if(!Ve(u))throw new Error(`Could not verify whether ${t.id} already exists: ${G(u)}`);h=null}if(h){const u=re(h.description);return u&&Re(h)===u?(i(c,h),await e.callApi("POST",`config/automation/config/${c}`,d),await us(e,c,String(d.alias),s),s.log(`Recreated ${t.id} (existed in storage, pristine)`),{kind:"automation",automationId:c,preexisted:true}):(s.log(`KEEP ${t.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return n({kind:"automation",automationId:c,registered:true}),await e.callApi("POST",`config/automation/config/${c}`,d),await us(e,c,String(d.alias),s),{kind:"automation",automationId:c,registered:true}}const{domain:l,objectId:r}=Ee(t.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(l)){const c=String(a.name??r),d={};if(l==="timer"&&Object.assign(d,{restore:a.restore??true,duration:"0:30:00"}),l==="input_select"&&Object.assign(d,{options:a.options??["-"]}),l==="input_text"&&Object.assign(d,{max:typeof a.max=="number"?a.max:255}),l==="input_number"&&Object.assign(d,{min:a.min??0,max:a.max??100,step:a.step??1,...a.unit?{unit_of_measurement:a.unit}:{}}),l==="schedule"){const f=a.week;for(const y of Ms)d[y]=f?.[y]??[]}const u=(await e.callWS({type:`${l}/create`,...d,name:r}))?.id??r;if(u!==r){try{await e.callWS({type:`${l}/delete`,[`${l}_id`]:u})}catch{s.log(`WARN: could not remove stray ${l} item ${u}`)}throw new Error(`HA assigned id "${u}" instead of "${r}" for ${t.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(c!==u)try{await e.callWS({type:`${l}/update`,[`${l}_id`]:u,...d,name:c})}catch{s.log(`NOTE: created ${t.id} but could not set its display name to "${c}"`)}if(l==="input_number"&&typeof a.seed=="number")try{await e.callService("input_number","set_value",{entity_id:t.id,value:a.seed})}catch{s.log(`NOTE: created ${t.id} but could not seed its default value ${a.seed}`)}if(l==="input_boolean")try{await e.callService("input_boolean","turn_off",{entity_id:t.id})}catch{s.log(`NOTE: created ${t.id} but could not confirm it starts OFF - check the zone switch before enabling`)}return l==="schedule"?(n({kind:"collection",domain:l,itemId:u,registered:true}),await cl(e,t.id,u,d),{kind:"collection",domain:l,itemId:u,registered:true}):{kind:"collection",domain:l,itemId:u}}if(t.kind==="template_sensor"||t.kind==="stats_sensor"){if(t.kind==="stats_sensor"){const u=String(a.name??r);if(a.model==="statistics_mean"){if(!s.weatherEntity)return s.log(`SKIP ${t.id} - no weather entity configured (CDD learning stays off)`),null;const _=await st(e,"statistics",null,{name:u,entity_id:`sensor.${s.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),S=o(_);return await tt(e,await et(e,"sensor",u,_),t.id,s),S}const f=ut(t.id,s);if(!f)return s.log(`SKIP ${t.id} - no zone match`),null;if(a.model==="statistics_change"){const _=typeof a.minutes=="number"&&a.minutes>0?Math.round(a.minutes):15,S=await st(e,"statistics",null,{name:u,entity_id:M("room_temp",s.prefix,f.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(_/60),minutes:_%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),v=o(S);return await tt(e,await et(e,"sensor",u,S),t.id,s),v}const y=await st(e,"history_stats",null,{name:u,entity_id:`binary_sensor.${s.prefix}_${f.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),w=o(y);return await tt(e,await et(e,"sensor",u,y),t.id,s),w}const c=ll(t.id,a,s,e);if(!c)return a.source==="weather"&&!s.weatherEntity?s.log(`SKIP ${t.id} - no weather entity configured`):s.log(`SKIP ${t.id} - not flow-creatable`),null;const d=await st(e,c.handler,c.menu,c.fields),h=o(d);return await tt(e,await et(e,c.domain,String(c.fields.name),d),t.id,s),h}return s.log(`SKIP ${t.id} - unsupported kind ${t.kind}`),null}async function xn(e,t,s){let n=true;for(const i of[...t].reverse())try{i.kind==="collection"?await e.callWS({type:`${i.domain}/delete`,[`${i.domain}_id`]:i.itemId}):i.kind==="automation"?await e.callApi("DELETE",`config/automation/config/${i.automationId}`):i.kind==="config_entry"&&i.entryId&&await e.callApi("DELETE",`config/config_entries/entry/${i.entryId}`),s.log(`Rolled back ${i.itemId??i.automationId??i.entryId}`)}catch{if(i.kind==="automation"&&await me(e,i.automationId).catch(()=>{})===null)continue;n=false,s.log(`ROLLBACK FAILED for ${i.itemId??i.automationId??i.entryId} - remove manually`)}return n}async function ul(e,t,s,n){const i=Array.isArray(t.spec.options)?t.spec.options.map(String):null,o=Array.isArray(t.from?.options)?t.from.options.map(String):null,a=e.states[t.id]?.state;if(!i||typeof a!="string"||i.includes(a))return;const l=o?o.indexOf(a):-1,r=o?o.filter((c,d)=>c!==i[d]).length:1/0;if(o&&o.length===i.length&&l>=0&&r===1&&n)try{await e.callService("input_select","select_option",{entity_id:t.id,option:i[l]}),s.log(`Re-selected "${i[l]}" on ${t.id} (was "${a}") so the active season survives its rename`);return}catch{}s.log(`NOTE: ${t.id} was set to "${a}", which is no longer an option - Home Assistant falls back to "${i[0]}". Re-select the intended season.`)}async function me(e,t){try{return await e.callApi("GET",`config/automation/config/${t}`)}catch(s){if(Ve(s))return null;throw s}}function kn(e,t){const s=e.zones.map(n=>t.includes(n.slug)?{...n,rooms:n.rooms?.length?n.rooms:[{label:"",entity:""}]}:e.steering?n:{...n,rooms:void 0});return{...e,steering:true,zones:s}}async function hl(e,t,s,n){for(const[i,o]of[[`${n.prefix}_mzcs_engine`,false],[`${n.prefix}_mzcs_steering`,true],...s.map(a=>[a,false])]){let a;try{a=await me(e,i)}catch(r){return`${i} could not be read (${G(r)})`}if(!a)continue;const l=re(a.description);if(!(l&&Re(a)===l))return`${i} was customized and may write a thermostat that room control writes; restore or delete it, then run Apply again`;if(o&&!t.delete.some(r=>r.id===`automation:${i}`))return`${i} still exists and this plan does not remove it`}return null}async function bt(e,t,s,n=false){const i={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},o=[];let a=null,l=[];const r=`${s.prefix}_mzcs_engine`;let c=false;const d=async()=>{if(!a&&!y)return true;try{const x=[];for(const E of s.zones)E.rooms?.length&&await me(e,`${s.prefix}_mzcs_room_${E.slug}`).catch(()=>true)&&x.push(E.slug);const g=await me(e,r).catch(()=>"unreadable");s.log(`snapshot before restore ${r}: ${JSON.stringify(g)}`);const b=x.length>0||y||!a,k=b?ht(r,kn({...s,steering:false},x)):a;return await e.callApi("POST",`config/automation/config/${r}`,k),b&&!x.length?(s.log(`REGENERATED ${r}: it schedules every zone, since no room automation is live`),false):x.length?(s.log(`LEFTOVER ROOM AUTOMATIONS for ${x.join(", ")}: they still exist, so ${r} does NOT schedule those zones. It schedules the others. Run Apply again, or delete those automations.`),false):(c&&i.updated--,s.log(`RESTORED ${r} to its previous config; it schedules these zones again. Run Apply again to retry room control.`),true)}catch(x){return s.log(`RESTORE FAILED for ${r} (${G(x)}): check it, or zones with room sensors may have NO scheduled writes. Previous config: ${JSON.stringify(a)}`),false}};let h="create";const u=[];let f=0,y=false,w=false;const _=x=>x.id.startsWith(`automation:${s.prefix}_mzcs_room_`),S=x=>`${s.prefix}_mzcs_room_${x}`;l=t.create.filter(_).map(x=>x.id.slice(11));const v=l.length>0||[...t.adopt,...t.update,...t.noop].some(_),$=[...t.create,...t.update].some(x=>x.id===`automation:${r}`),O=v||$||(n?t.delete.some(x=>!_(x)):t.delete.length>0),N=new Map;for(const x of O?s.zones:[])try{const g=await me(e,S(x.slug));g&&N.set(x.slug,g)}catch(g){return s.log(`REFUSED: ${S(x.slug)} could not be read (${G(g)}), so it is unknown who writes that thermostat. Nothing was changed; run Apply again.`),{...i,ok:false}}await al(e,s);const z=async x=>(s.log(`REFUSED: ${x}. Two writers on one thermostat are never allowed; no room-control automation was created.`),await d(),{...i,ok:false});if(v){const x=await hl(e,t,l,s);if(x)return z(x)}if(O){const x=new Set([...t.delete.filter(_).map(E=>E.id.slice(`automation:${S("")}`.length)),...[...N.keys()].filter(E=>!(s.steering&&s.zones.find(R=>R.slug===E)?.rooms?.length))]),g=[];let b="",k=false;for(const E of x){let R=N.get(E);const L=t.delete.filter(F=>F.id===`automation:${S(E)}`);if(L.length){const F=await bt(e,{create:[],adopt:[],update:[],delete:L,noop:[]},s,true);F.deleted&&(y=true),i.deleted+=F.deleted,i.skipped+=F.skipped,i.ok&&=F.ok,t={...t,delete:t.delete.filter(X=>!L.includes(X))},R=await me(e,S(E)).catch(()=>{})}R!==null&&(g.push(E),R?b+=JSON.stringify(R):k=true)}if(g.length){w=true;const E=t.delete.filter(R=>!R.id.startsWith("automation:")&&(k||new RegExp(`${R.id}(?![a-z0-9_])`).test(b)));for(const R of E)s.log(`KEEP ${R.id} - its room automation still exists`);i.skipped+=E.length,t={...t,delete:t.delete.filter(R=>!E.includes(R))},s.log(v||$?`LEFTOVER ROOM AUTOMATIONS for ${g.join(", ")}: the engine does NOT schedule those zones. Delete them, then run Apply again.`:`LEFTOVER ROOM AUTOMATIONS for ${g.join(", ")}: this Apply does not rewrite the engine, so the engine AND the room automation may both be writing those zones. Delete them, then run Apply again.`),s=kn(s,g),i.ok=false}}if(v){const x=`automation:${r}`,g=`automation:${s.prefix}_mzcs_steering`;try{const k=ht(r,s),E=await me(e,r);(!E||re(E.description)!==re(k.description))&&(E?(a=E,s.log(`snapshot ${r}: ${JSON.stringify(E)}`)):(s.log(`snapshot ${r}: no engine before`),o.push({kind:"automation",automationId:r})),await e.callApi("POST",`config/automation/config/${r}`,k),E?(c=true,i.updated++,s.log(`Regenerated ${x} (room-control zones move to their own automations)`)):(await us(e,r,String(k.alias),s),i.created++,s.log(`Created ${x}`)))}catch(k){return z(`${r} could not be updated (${G(k)})`)}const b={create:[],adopt:[],update:[],delete:t.delete.filter(k=>k.id===g),noop:[]};if(b.delete.length){const k=await bt(e,b,s);if(i.deleted+=k.deleted,i.skipped+=k.skipped,!k.ok||k.deleted!==b.delete.length)return z("the old steering automation could not be removed")}t={...t,create:t.create.filter(k=>k.id!==x),update:t.update.filter(k=>k.id!==x),delete:t.delete.filter(k=>k.id!==g)}}try{for(const g of t.create){const b=await dl(e,g,s,k=>o.push(k),(k,E)=>u.push({uid:k,body:E,fromCreate:true}));if(b){if(!b.preexisted&&!b.registered&&o.push(b),i.created++,b.preexisted){const k=u.find(E=>E.fromCreate&&E.uid===b.automationId);k&&(k.counted=true)}s.log(`Created ${g.id}`),g.id.startsWith("automation:")||await ds(e,g.id)}else{if(l.includes(g.id.slice(11)))throw new Error(`${g.id} was not created`);(g.id===`automation:${r}`||_(g))&&(w=true),i.skipped++}}h="adopt";for(const g of t.adopt){const b=g.id.startsWith("automation:")?rl(e,g.id.slice(11)):g.id;b&&await ds(e,b),i.adopted++,s.log(`Adopted ${g.id}`)}h="update";for(const g of t.update)if(g.kind==="helper"){const{domain:b}=Ee(g.id),{unit:k,...E}=g.spec,R={...E,...k?{unit_of_measurement:k}:{}};try{const L=await Ht(e,g.id);if(await e.callWS({type:`${b}/update`,[`${b}_id`]:L,...R}),i.updated++,s.log(`Updated ${g.id}`),b==="input_select"){const F=![...t.create,...t.delete].some(X=>X.id.startsWith("schedule."));await ul(e,g,s,F)}}catch{i.skipped++,s.log(`SKIP update ${g.id} - not updatable`)}}else if(g.kind==="automation"&&e.callApi){const b=g.id.slice(11),k=ht(b,s);if(!k)i.skipped++,(b===r||_(g))&&(w=true),s.log(`KEEP ${g.id} - no generator for this automation`);else{let E;try{E=await e.callApi("GET",`config/automation/config/${b}`)}catch(L){if(!Ve(L))throw new Error(`${g.id} could not be read (${G(L)})`);E=null}const R=re(E?.description);if(!E)i.skipped++,(b===r||_(g))&&(w=true),s.log(`KEEP ${g.id} - it has no stored config (YAML, or removed); the next dry-run plans it again`);else if(R&&Re(E)===R){u.push({uid:b,body:E}),s.log(`snapshot ${b}: ${JSON.stringify(E)}`);try{await e.callApi("POST",`config/automation/config/${b}`,k)}catch(L){throw new Error(`${g.id} could not be written (${G(L)})`)}i.updated++,u[u.length-1].counted=true,s.log(`Regenerated ${g.id} (config changed; automation was untouched)`)}else i.skipped++,(b===r||_(g))&&(w=true),s.log(`KEEP ${g.id} - customized since generation; review it manually`)}}else if((g.kind==="template_sensor"||g.kind==="stats_sensor")&&e.callWS)try{await e.callWS({type:"config/entity_registry/update",entity_id:g.id,name:String(g.spec.name??"")}),i.updated++,s.log(`Renamed ${g.id} to "${String(g.spec.name)}"`)}catch{i.skipped++,s.log(`SKIP update ${g.id} - could not set its display name`)}else if(g.kind==="schedule"&&e.callWS){const{objectId:b}=Ee(g.id);try{const k=await Ht(e,g.id),R=(await e.callWS({type:"schedule/list"})).find(F=>F.id===k);if(!R)throw new Error(`no storage item "${k}"`);const L={};for(const F of Ms)L[F]=R[F]??[];await e.callWS({type:"schedule/update",schedule_id:k,name:String(g.spec.name??b),...L}),i.updated++,s.log(`Renamed ${g.id} to "${String(g.spec.name)}" (blocks preserved)`)}catch(k){i.skipped++,s.log(`SKIP update ${g.id} - could not rename without touching its blocks (${G(k)})`)}}else i.skipped++,s.log(`KEEP ${g.id} - ${g.kind} updates never overwrite existing content`);h="delete";const x=g=>g.id.startsWith("automation:");t={...t,delete:[...t.delete.filter(x),...t.delete.filter(g=>!x(g))]};for(const g of t.delete){if(f++,w&&!x(g)){i.skipped++,i.ok=false,s.log(`KEEP ${g.id} - a customized schedule automation was kept and may still read it`);continue}if(g.id.startsWith("automation:")){const b=g.id.slice(11);let k=null;try{k=await e.callApi("GET",`config/automation/config/${b}`)}catch{k=null}if(!k){i.skipped++,s.log(`SKIP delete ${g.id} - config not readable`);continue}const E=re(k.description);if(!(E&&Re(k)===E)){i.skipped++,(b===r||_(g))&&(w=true),s.log(`KEEP ${g.id} - customized or unsigned; delete it manually if intended`);continue}s.log(`snapshot ${b}: ${JSON.stringify(k)}`),await e.callApi("DELETE",`config/automation/config/${b}`)}else if(g.kind==="template_sensor"||g.kind==="stats_sensor"){let b,k=false;try{b=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[g.id]}))?.[g.id]?.config_entry_id,k=true}catch{b=void 0}if(!b){if(k&&!await il(e,g.id)){i.deleted++,s.log(`Already removed ${g.id} - Home Assistant deleted it together with its source helper`);continue}i.skipped++,s.log(`SKIP delete ${g.id} - no owning config entry found; remove it manually`);continue}const E=await sl(e,b);if(!E||!tl.has(E)){i.skipped++,s.log(`KEEP ${g.id} - its config entry ${b} belongs to "${E??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}s.log(`snapshot ${g.id}: config entry ${b} (${E})`);try{await e.callApi("DELETE",`config/config_entries/entry/${b}`)}catch(R){if(!nl(R))throw R;i.deleted++,s.log(`Already removed ${g.id} - config entry ${b} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:b}=Ee(g.id),k=await Ht(e,g.id),E=De(g.id,s.prefix,s.zones.map(R=>R.slug),[...q,...s.seasons.map(R=>R.key)]);if(E?.cls==="room_override_timer"&&E.zone){try{await e.callService("timer","cancel",{entity_id:g.id})}catch{}try{await e.callService("input_text","set_value",{entity_id:M("applied_block_marker",s.prefix,E.zone),value:""}),s.log(`Released steering override for ${E.zone} before deleting its timer`)}catch{s.log(`NOTE: could not clear ${E.zone}'s applied-block marker before deleting its timer`)}}if(b==="schedule")try{const L=(await e.callWS({type:"schedule/list"})).find(F=>F.id===k);L&&s.log(`snapshot ${k}: ${JSON.stringify(L)}`)}catch{s.log(`NOTE: could not snapshot ${g.id} before delete`)}else{const R=e.states[g.id];s.log(`snapshot ${g.id}: state=${JSON.stringify(R?.state??null)} attributes=${JSON.stringify(R?.attributes??{})}`)}await e.callWS({type:`${b}/delete`,[`${b}_id`]:k})}i.deleted++,s.log(`Deleted ${g.id}`)}}catch(x){if(i.ok=false,h==="delete"){const E=t.delete.slice(f-1).map(R=>R.id);return s.log(`ERROR during delete: ${x instanceof Error?x.message:String(x)} - stopped deleting. Everything created and updated in this run is KEPT. Not deleted: ${E.join(", ")}. Run the dry-run again to retry them.`),i}s.log(`ERROR during ${h}: ${x instanceof Error?x.message:String(x)} - rolling back this run: updated automations go back to their previous config and this run's creates are removed. Helper and sensor renames are NOT reverted.`);let g=!y;y&&s.log("KEPT the new automations: room automations were removed earlier in this run");for(const{uid:E,body:R,counted:L,fromCreate:F}of[...u].reverse()){if(y)break;try{await e.callApi("POST",`config/automation/config/${E}`,R),L&&(F?i.created--:i.updated--),s.log(`RESTORED ${E} to its previous config`)}catch(X){g=false,s.log(`RESTORE FAILED for ${E} (${G(X)}). Previous config: ${JSON.stringify(R)}`)}}const b=o.filter(E=>E.kind==="automation"),k=o.filter(E=>E.kind!=="automation");g&&!await xn(e,b,s)&&(g=false),await d()||(g=false),g?await xn(e,k,s):s.log("KEPT this run's creates: an automation that reads them is still the new one. Nothing was deleted. Run the dry-run again.")}return i}const pl=1e3,Qi=3e4,Ut=(e,t)=>e!==null&&t!==null&&Math.abs(e-t)<.05,fl=(e,t)=>t.setpoint!==null?Ut(e.setpoint,t.setpoint):Ut(e.targetLow,t.targetLow)&&Ut(e.targetHigh,t.targetHigh);function eo(e,t,s,n){return!!t&&t.entity===s&&t.mode===e.mode&&n-t.at<=Qi&&!fl(e,t)}function ml(e,t,s,n){return eo(e,t,s,n)?t.setpoint!==null?{...e,setpoint:t.setpoint}:{...e,targetLow:t.targetLow,targetHigh:t.targetHigh}:e}const Sn=5;function gl(e,t,s,n,i,o=true){if(!o)return{status:"noweather",label:"no weather entity"};if(i.samples<Sn||!Number.isFinite(t)||t<=0){const d=Math.max(0,Sn-i.samples);return{status:"learning",label:d>0?`learning \xB7 ${d} more ${d===1?"day":"days"}`:"learning"}}if(!Number.isFinite(e)||n<6)return{status:"pending",label:""};const a=Math.min(n,24)/24,l=t*a,r=l*(1+s/100),c=Math.max(.5,3*(Number.isFinite(i.scale)?i.scale:0)*a);return e>r&&e-l>c?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const to=1,Bt={v:to,w:0,st:0,sy:0,stt:0,sty:0,n:0,sc:0,ch:0,cl:0,d:"",y:0,e:0,z:0,a:"",s:""};function K(e,t=0){const s=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(s)?s:t}function _l(e){if(typeof e!="string"||!e.startsWith("{"))return{...Bt};let t;try{t=JSON.parse(e)}catch{return{...Bt}}if(!t||typeof t!="object")return{...Bt};const s=t.a;return{v:K(t.v,to),w:K(t.w),st:K(t.st),sy:K(t.sy),stt:K(t.stt),sty:K(t.sty),n:Math.max(0,Math.round(K(t.n))),sc:K(t.sc),ch:K(t.ch),cl:K(t.cl),d:typeof t.d=="string"?t.d:"",y:K(t.y),e:K(t.e),z:K(t.z),a:s==="spike"||s==="drift_up"||s==="drift_down"?s:"",s:typeof t.s=="string"?t.s:""}}const En=/^([01]\d|2[0-3]):[0-5]\d$/,ce=1440;function Kt(e){const[t,s]=e.split(":").map(Number);return t*60+s}function An(e){if(e>=ce)return"24:00:00";const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:00`}function zn(e){const t=String(e??""),s=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(t);if(!s)return;const n=Number(s[1]),i=Number(s[2]);if(n===24&&i===0)return ce;if(!(n>23||i>59))return n*60+i}function le(e){const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Tn(e,t){return`${le(e)}-${t>=ce?"24:00":le(t)}`}function yl(e){for(const i of e){if(!En.test(i.from))throw new Error(`Bad start time "${i.from}".`);const o=(i.to??"").trim();if(o&&!En.test(o))throw new Error(`Bad end time "${o}".`);if(o&&o===i.from)throw new Error(`A daypart starting at ${i.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=new Set;for(const i of t){if(s.has(i.from))throw new Error("Two dayparts start at the same time - give each its own start.");s.add(i.from)}const n=[];for(let i=0;i<t.length;i++){const o=t[i],a=Kt(o.from),l=(o.to??"").trim();if(!l){const c=t[i+1],d=c?Kt(c.from):ce;n.push({start:a,end:d,sensor:o.sensor,row:Tn(a,d)});continue}const r=l==="00:00"?ce:Kt(l);if(r>a)n.push({start:a,end:r,sensor:o.sensor,row:Tn(a,r)});else{const c=`${le(a)}-${le(r)}`;n.push({start:a,end:ce,sensor:o.sensor,row:c}),n.push({start:0,end:r,sensor:o.sensor,row:c})}}n.sort((i,o)=>i.start-o.start||i.end-o.end);for(let i=1;i<n.length;i++){const o=n[i-1],a=n[i];if(a.start<o.end)throw new Error(`Dayparts overlap: ${o.row} and ${a.row}. Shorten one of them so no minute belongs to two dayparts.`)}return n.map(i=>({from:An(i.start),to:An(i.end),data:{sensor:i.sensor}}))}function bl(e){const t=[];for(const a of e??[]){const l=zn(a?.from),r=zn(a?.to);l===void 0||r===void 0||r<=l||t.push({start:l,end:r,sensor:String(a?.data?.sensor??"thermostat")})}t.sort((a,l)=>a.start-l.start);const s=t.find(a=>a.start===0),n=t.find(a=>a.end===ce),i=[];let o;s&&n&&s!==n&&s.sensor===n.sensor&&s.end<n.start&&(i.push({from:le(n.start),to:le(s.end),sensor:s.sensor}),o=s);for(const a of t)o&&(a===s||a===n)||i.push({from:le(a.start),...a.end>=ce?{}:{to:le(a.end)},sensor:a.sensor});return i.sort((a,l)=>a.from.localeCompare(l.from))}const wl=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function $l(e){const t={};for(const s of wl)t[s]=e;return t}const Rs={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},hs={cobalt:{label:"Cobalt",tokens:Rs},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},qt="cobalt",ps=/^#[0-9a-f]{6}$/i,wt=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function Dn(e){return`custom:${wt.map(t=>e[t]).join(",")}`}function vl(e){return wt.every(s=>ps.test(e[s]))?{...e}:{...Rs}}function Mn(e){const t={presetKey:qt,tokens:hs[qt].tokens};if(!e)return t;const s=e==="nest-blue"?qt:e,n=hs[s];if(n)return{presetKey:s,tokens:n.tokens};if(e.startsWith("custom:")){const i=e.slice(7).split(",");if(i.length===5&&i.every(o=>ps.test(o.trim()))){const[o,a,l,r,c]=i.map(d=>d.trim().toLowerCase());return{presetKey:"custom",tokens:{...Rs,accent:o,accentBright:a,good:l,warn:r,bad:c}}}if(i.length===wt.length&&i.every(o=>ps.test(o.trim())))return{presetKey:"custom",tokens:Object.fromEntries(wt.map((a,l)=>[a,i[l].trim().toLowerCase()]))}}return t}const so=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Rn(e){const t={};for(const s of so)Array.isArray(e[s])&&(t[s]=e[s]);return t}async function xl(e,t,s,n,i){const o=Y(t,s,n),a=V(t,s,n);if(!vi(i))return{status:"custom",id:o};if(!e.callWS)return{status:"error",id:o,error:"Home Assistant connection unavailable."};try{const l=await e.callWS({type:"schedule/list"}),r=l.find(u=>u.id===a.split(".")[1]),c=l.find(u=>u.id===o.split(".")[1]);if(!c)return{status:"absent",id:o};if(!r)throw new Error(`the schedule (${a}) could not be read`);const d=Xo(Rn(r),i);if(!d)return{status:"custom",id:o};if(Qo(d,Rn(c)))return{status:"unchanged",id:o};const h={type:"schedule/update",schedule_id:String(c.id),name:String(c.name??o.split(".")[1])};for(const u of so)h[u]=d[u]??[];return await e.callWS(h),{status:"written",id:o}}catch(l){return{status:"error",id:o,error:l instanceof Error?l.message:String(l)}}}async function Zt(e,t,s){const n=[];for(const{zone:i,mode:o}of s){const a=e.states[M("holiday_source",t,i)]?.state??_e;n.push(await xl(e,t,i,o,a))}return n}function Yt(e){const t=e.filter(a=>a.status==="written").length,s=e.filter(a=>a.status==="unchanged").length,n=e.filter(a=>a.status==="custom").length,i=e.filter(a=>a.status==="error");if(!t&&!s&&!n&&!i.length)return null;const o=[];return t&&o.push(`${t} holiday schedule${t===1?"":"s"} updated`),s&&o.push(`${s} unchanged`),n&&o.push(`${n} ${se.toLowerCase()} (left as edited)`),i.length&&o.push(`${i.length} could not be synced: ${i.map(a=>a.error).join("; ")}`),o.join(", ")}const no=2,io=4;function kl(e,t=no,s=io){const n=Math.abs(e);return n<=t?"green":n<=s?"amber":"red"}function Gt(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function Sl(e){const t=Math.round(e);return`${t>0?"+":""}${t}\xB0`}function El(e,t){let s=e!=null&&e>0?e:no,n=t!=null&&t>0?t:io;return n<=s&&(n=s+1),{greenMax:s,amberMax:n}}const oo=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function On(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function Al(e,t){let s=0;for(const n of oo)for(const i of e[n]??[])i?.data?.mode===t&&(s+=Math.max(0,On(i.to)-On(i.from)));return s}const Cn=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0;function Nn(e,t){const s={};let n=0;for(const i of oo){const o=e[i];if(o){s[i]=[];for(const a of o){const l=Cn(a?.data?.heat_temp),r=Cn(a?.data?.cool_temp);if(!(!(a?.data?.mode==="off")&&(t==="heat"?l!==void 0:(t==="cool"||l!==void 0)&&r!==void 0))){n++;continue}s[i].push({from:a.from,to:a.to,data:{block:String(a.data.block??""),mode:t,...t!=="cool"?{heat_temp:l}:{},...t!=="heat"?{cool_temp:r}:{}}})}}}return{week:s,dropped:n}}function zl(e,t){const s=n=>{let i=null,o=0;for(const a of e){const l=Al(a.week,n);l>o&&(o=l,i=a.key)}return i};return s(t)??(t==="heat_cool"?null:s("heat_cool"))}function Tl(e,t,s,n){const i={},o=[];for(const a of s){const l=n.map(r=>({key:String(r.key),name:r.name??String(r.key),week:e.get(V(t,a.slug,String(r.key)))})).filter(r=>!!r.week);if(l.length)for(const r of H(a)){if(l.some(_=>_.key===r)){o.push(`${a.name} ${te[r]}: kept the old season schedule keyed "${r}" as it is`);continue}const c=zl(l,r),d=`${a.name} ${te[r]}: starts from the default (one Day block all week)`;if(!c){o.push(`${d}: no old season ran this mode`);continue}const h=l.find(_=>_.key===c),u=Nn(h.week,r),f=_=>Object.values(_).some(S=>S?.length),y=e.get(Y(t,a.slug,c)),w=y?Nn(y,r).week:void 0;if(w&&f(w)&&((i[a.slug]??={})[`${r}_holiday`]=w),!f(u.week)){o.push(`${d}: every row of ${h.name} was dropped (no ${te[r].toLowerCase()} temperature, or off)`);continue}(i[a.slug]??={})[r]=u.week,o.push(`${a.name} ${te[r]}: seeded from ${h.name}`),u.dropped&&o.push(`${a.name} ${te[r]}: ${u.dropped} row(s) dropped (no ${te[r].toLowerCase()} temperature, or off)`)}}return{seedWeeks:i,notes:o}}function nt(e,t){const s=new Map;for(const o of t)o.week&&s.set(o.id,o.week);const{seedWeeks:n,notes:i}=Tl(s,e.prefix,e.zones,e.seasons);return{...e,seedWeeks:n,seedNotes:i}}const ao="mzcs-apply-snapshot",Ln=["schedule","input_select","input_number","input_text","input_boolean","timer"];async function Dl(e,t,s){const n=t.filter(r=>r.managed),i=n.filter(r=>!r.id.startsWith("automation:")).map(r=>r.id),o=i.length?await e.callWS({type:"config/entity_registry/get_entries",entity_ids:i}):{},a=new Map;for(const r of Ln){if(!i.some(d=>d.startsWith(`${r}.`)))continue;const c=await e.callWS({type:`${r}/list`});if(!Array.isArray(c))throw new Error(`${r}/list did not return a list`);a.set(r,c)}const l=[];for(const r of n){if(r.id.startsWith("automation:")){const u=r.id.slice(11);let f;try{f=await e.callApi("GET",`config/automation/config/${u}`)}catch(y){if(!Ve(y))throw y;l.push({id:r.id,kind:r.kind,not_stored:true});continue}if(!f||typeof f!="object")throw new Error(`${r.id} could not be read`);l.push({id:r.id,kind:r.kind,config:f});continue}const c=r.id.slice(0,r.id.indexOf(".")),d=e.states[r.id],h={state:d?.state??null,attributes:{...d?.attributes??{}}};if(Ln.includes(c)){const u=o?.[r.id]?.unique_id??r.id.slice(c.length+1),f=a.get(c)?.find(y=>y.id===u);if(!f)throw new Error(`${r.id} has no ${c} storage item "${u}"`);l.push({id:r.id,kind:r.kind,config:f,...h})}else{const u=o?.[r.id]?.config_entry_id;l.push({id:r.id,kind:r.kind,...h,...u?{config_entry_id:u}:{}})}}return{format:ao,version:1,created:(s.now??new Date).toISOString(),card_version:s.cardVersion,prefix:s.prefix,card_config:s.cardConfig,objects:l}}function Ml(e,t=new Date(e.created)){const s=i=>String(i).padStart(2,"0"),n=`${t.getFullYear()}${s(t.getMonth()+1)}${s(t.getDate())}-${s(t.getHours())}${s(t.getMinutes())}${s(t.getSeconds())}`;return`mzcs-snapshot-${e.prefix}-${n}.json`}const ro=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Rl=new Set(["zone_schedule","zone_holiday_schedule","season_select","season_mode","season_confirm_days","season_dwell_days"]),Ol=["schedule","input_select","input_number"],oe=e=>!!e&&typeof e=="object"&&!Array.isArray(e),In=/^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$|^24:00(:00)?$/,Cl=/^mdi:[a-z0-9-]{1,64}$/,Nl=/^[a-z_]{1,40}$/;function fs(e,t=255){return typeof e=="string"&&e.length>0&&e.length<=t}function Ll(e,t,s){const n={};if(t.icon!==void 0){if(typeof t.icon!="string"||!Cl.test(t.icon))return"icon is not an mdi icon";n.icon=t.icon}if(e==="schedule"){for(const a of ro){const l=t[a]??[];if(!Array.isArray(l)||l.length>96)return`${a} is not a list of rows`;const r=[];for(const c of l){if(!oe(c)||typeof c.from!="string"||typeof c.to!="string"||!In.test(c.from)||!In.test(c.to))return`${a} has a row without a valid from/to time`;const d={from:c.from,to:c.to};if(c.data!==void 0){if(!oe(c.data)||Object.keys(c.data).length>20)return`${a} has row data that is not a small object`;for(const[h,u]of Object.entries(c.data)){if(!Nl.test(h))return`${a} has a row data key "${h.slice(0,40)}" outside a-z and _`;if(!(u===null||typeof u=="number"||typeof u=="boolean"||typeof u=="string"&&u.length<=255))return`${a} row data "${h}" is not a plain value`}d.data={...c.data}}r.push(d)}n[a]=r}return{body:n}}if(e==="input_select"){const a=t.options;return!Array.isArray(a)||a.length===0||a.length>50||!a.every(l=>fs(l))?"options are not 1 to 50 names":(n.options=[...a],{body:n,...typeof s=="string"&&a.includes(s)?{state:s}:{}})}const i=a=>typeof a=="number"&&Number.isFinite(a);if(!i(t.min)||!i(t.max)||!i(t.step)||t.min>=t.max||t.step<=0)return"min, max and step are not valid numbers";if(Object.assign(n,{min:t.min,max:t.max,step:t.step}),t.mode!==void 0){if(t.mode!=="box"&&t.mode!=="slider")return"mode is not box or slider";n.mode=t.mode}if(t.unit_of_measurement!==void 0){if(!fs(t.unit_of_measurement,20))return"unit is not a short text";n.unit_of_measurement=t.unit_of_measurement}const o=typeof s=="string"?Number(s):NaN;return{body:n,...Number.isFinite(o)&&o>=t.min&&o<=t.max?{state:String(o)}:{}}}async function ms(e,t){const s=await e.callWS({type:`${t}/list`});if(!Array.isArray(s))throw new Error(`${t}/list did not return a list`);return s}async function Il(e,t,s){if(!oe(t)||t.format!==ao)throw new Error("This file is not an MZCS Apply snapshot.");if(t.version!==1)throw new Error(`Snapshot format version ${String(t.version)} is not supported (only 1).`);if(t.prefix!==s.prefix)throw new Error(`This snapshot belongs to the install with prefix "${String(t.prefix).slice(0,40)}", not "${s.prefix}".`);if(!Array.isArray(t.objects))throw new Error("The snapshot has no object list.");const n=oe(t.card_config)?t.card_config:{},i=Array.isArray(n.zones)?n.zones.map(h=>oe(h)&&typeof h.name=="string"?h.name:"").filter(Boolean):s.zoneNames,o=[...new Set(i.map(h=>C(h)))],a=(Array.isArray(n.seasons)?n.seasons.map(h=>oe(h)?String(h.key):""):Ge().map(h=>String(h.key))).filter(h=>h&&!q.includes(h)),l=new Map;for(const h of Ol)l.set(h,new Set((await ms(e,h)).map(u=>String(u.id))));const r=[],c=new Set;let d=0;for(const h of t.objects){const u=oe(h)&&typeof h.id=="string"?h.id:"",f=/^(schedule|input_select|input_number)\.([a-z0-9_]{1,200})$/.exec(u),y=f?De(u,s.prefix,o,a):null;if(!f||!y||!Rl.has(y.cls)){d++;continue}const w=f[1],_=f[2],S=h,v={id:u,domain:w,objectId:_,name:_,body:{}};if(c.has(u)){r.push({...v,status:"refused",reason:"listed twice in the file"});continue}if(c.add(u),!oe(S.config)){r.push({...v,status:"refused",reason:"no saved configuration"});continue}const $=Ll(w,S.config,S.state);if(typeof $=="string"){r.push({...v,status:"refused",reason:$});continue}const O=fs(S.config.name)?S.config.name:_,N=!!e.states[u]||l.get(w).has(_);r.push({id:u,domain:w,objectId:_,name:O,body:$.body,...$.state!==void 0?{state:$.state}:{},status:N?"exists":"ready",...N?{reason:"already exists, not overwritten"}:{}})}return{prefix:s.prefix,created:typeof t.created=="string"?t.created.slice(0,40):"",cardVersion:typeof t.card_version=="string"?t.card_version.slice(0,40):"",items:r,ignored:d}}const Pn=e=>String(e??"").slice(0,5),Fn=e=>JSON.stringify((Array.isArray(e)?e:[]).map(t=>[Pn(t.from),Pn(t.to),t.data??{}]));function Pl(e,t,s){if(e==="schedule"){for(const n of ro)if(Fn(t[n])!==Fn(s[n]))return n;return null}for(const n of Object.keys(s))if(JSON.stringify(t[n])!==JSON.stringify(s[n]))return n;return null}async function lo(e,t){return(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]??null}async function Fl(e,t,s){for(let n=0;n<4;n++){try{const i=await lo(e,t);if(i&&i.unique_id!==void 0&&i.unique_id!==s)return"not-ours";if(i&&i.unique_id===s){const o=i.labels??[];if(o.includes("mzcs"))return"ok";await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...o,"mzcs"]});continue}}catch{}await new Promise(i=>setTimeout(i,300*(n+1)))}return"failed"}async function jl(e,t,s,n=o=>e.states[o]?.state,i=()=>null){const o={restored:[],kept:[],failed:[]};try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"})}catch{}let a=null;for(const l of t.items){if(a??=i(),a){o.failed.push({id:l.id,reason:`not attempted: ${a}`}),s(`STOPPED ${l.id} - not attempted: ${a}`);continue}if(l.status==="refused"){o.failed.push({id:l.id,reason:`refused: ${l.reason}`}),s(`REFUSED ${l.id} - ${l.reason}`);continue}const r=d=>{o.failed.push({id:l.id,reason:d}),s(`FAILED ${l.id} - ${d}`)};let c=false;try{const d=await ms(e,l.domain);if(l.status==="exists"||e.states[l.id]||d.some(v=>v.id===l.objectId)){o.kept.push(l.id),s(`KEEP ${l.id} - already exists, not overwritten`);continue}if(await lo(e,l.id)){o.kept.push(l.id),s(`KEEP ${l.id} - an entity with this id is in the registry (it may be disabled); not touched`);continue}const h=await e.callWS({type:`${l.domain}/create`,...l.body,name:l.objectId});c=true;const u=h?.id??l.objectId;if(u!==l.objectId){r(`Home Assistant stored it as "${u}", not "${l.objectId}" (an object with that id may exist hidden); check it by hand`);continue}l.name!==l.objectId&&await e.callWS({type:`${l.domain}/update`,[`${l.domain}_id`]:u,...l.body,name:l.name});const f=[],y=await Fl(e,l.id,u);if(y==="not-ours"){r(`created as storage item ${u}, but ${l.id} belongs to another entity; nothing was labelled or set, check it by hand`);continue}y==="failed"&&f.push("the mzcs label could not be set (beta.6 would not see it as its own)");let w=n(l.id);for(let v=0;v<10&&w===void 0;v++)await new Promise($=>setTimeout($,300)),w=n(l.id);w===void 0&&f.push("its entity did not appear"),l.state!==void 0&&w!==void 0&&(l.domain==="input_select"?await e.callService("input_select","select_option",{entity_id:l.id,option:l.state}):await e.callService("input_number","set_value",{entity_id:l.id,value:Number(l.state)}));const _=(await ms(e,l.domain)).find(v=>v.id===u),S=_?Pl(l.domain,_,l.body):"item";if(S&&f.push(`read back with a different ${S} than the snapshot`),_&&String(_.name??"")!==l.name&&f.push("read back with a different name"),l.state!==void 0){const v=O=>l.domain==="input_number"?Number(O)===Number(l.state):O===l.state;let $=n(l.id);for(let O=0;O<5&&!v($);O++)await new Promise(N=>setTimeout(N,300)),$=n(l.id);v($)||f.push(`its state reads "${$??"unknown"}", not the saved "${l.state}"`)}if(f.length){r(`created, but ${f.join("; ")}`);continue}o.restored.push(l.id),s(`Restored ${l.id}${l.state!==void 0?` (state ${l.state})`:""}`)}catch(d){const h=d instanceof Error?d.message:String(d);r(c?`created, then stopped: ${h}; check it by hand`:`not created: ${h}`)}}return o}const Fe="Thermostat";function jn(e){try{const t=JSON.parse(e??"");return t&&typeof t=="object"?t:{}}catch{return{}}}function Wl(e,t,s,n=Date.now()/1e3){const i=mt(s.room_sensors);if(!s.name)return null;const o=C(s.name),a=e.states[M("room_state",t,o)];if(!a)return null;const l=M("target_room_select",t,o),r=M("room_hold",t,o),c=jn(a.state),d=jn(e.states[r]?.state),h=(d.until??0)>n?d:{},u=String(c.k??"").split("|"),f=e.states[M("zone_enabled",t,o)]?.state==="on",y=f&&u.length>=3,w=e.states[s.entity],_=y?u[0]:String(w?.state??""),S=_==="heat_cool",v=w?.attributes??{},$=y?u.slice(1,-1).map(Number):(S?[v.target_temp_low,v.target_temp_high]:[v.temperature]).map(Number),O=f&&["heat","cool","heat_cool"].includes(_)&&!["off","eco","guard","noblock"].includes(c.x??"");return{selectId:l,holdId:r,selected:e.states[l]?.state??Fe,labels:new Map(i.map(N=>[N.entity,N.label])),st:c,hold:h,enabled:f,controlled:y,holds:O,mode:_,heat:_==="cool"?null:(y?h.h:null)??$[0],cool:_==="heat"?null:(y?h.c:null)??$[$.length-1]}}function Hl(e,t){if(!t?.controlled)return e;const s=t.mode==="heat_cool";return{...e,setpoint:s?null:t.mode==="heat"?t.heat:t.cool,targetLow:s?t.heat:null,targetHigh:s?t.cool:null}}function Wn(e){if(!e?.controlled||e.st.x==="silent"||e.st.x==="range")return"";for(const[t,s]of e.labels)if(s===e.selected)return t;return""}function Ul(e,t,s,n,i){const o={h:e.hold.h??null,c:e.hold.c??null,[t]:s,until:n};if(e.mode==="heat_cool"){const a=t==="h"?s:e.heat;if((t==="c"?s:e.cool)-a<de(i).gap)return null}return JSON.stringify(o)}function Hn(e){const t=[],s=e.selected,n=e.st.x;if(n==="gap"&&t.push("Heat and cool targets are too close together to apply."),n==="nodata"&&t.push("Nothing to write: the schedule block has no temperature for the thermostat's mode, or the thermostat's setpoint is unreadable."),n==="limit"&&t.push("The target is outside what the thermostat can reach."),e.enabled&&!e.holds){const l={off:"The schedule block or the thermostat is off",eco:"Eco is on",guard:"The guard entity is on",noblock:"No schedule block is in force"}[n??""]??"The thermostat is not in a mode that takes a target";l&&t.push(`${l}, so + and - are unavailable.`)}if(!e.controlled)return t;n==="silent"?t.push(`${s} has not reported. Using the thermostat until it does.`):n==="range"?t.push(`${s} reads out of range. Using the thermostat.`):n==="capped"?t.push("The adjustment for this room is at its limit."):n==="error"&&t.push("The thermostat did not confirm the last change.");const i=[e.heat,e.cool].filter(a=>a!==null),o=e.st.c??[];return o.length&&o.join()!==i.join()&&t.push(`Thermostat set to ${o.join(" \xB7 ")}\xB0.`),t}const Un=e=>e?"On":"Off";function Bl(e){let t;try{t=kt(e)}catch{t=e}const s=(t.zones??[]).map(u=>{const f=B(u.room_sensors),y=f.length===0?"no room sensors":f.map($=>`${$.name??$.entity}${$.last_seen?" (last-seen \u2713)":""}`).join(", "),w=typeof u.power_entity=="string"?u.power_entity.trim():"",_=typeof u.guard_entity=="string"?u.guard_entity.trim():"",S=w?Ts(u.running):null,v=S?` \xB7 running: ${[S.power_w!=null?`${S.power_w} W`:null,S.delta_deg!=null?`${S.delta_deg}\xB0`:null,S.trend_rate!=null?`${S.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:u.name,value:u.entity,detail:`${y}${w?` \xB7 power: ${w}`:""}${v}${_?` \xB7 guard: ${_}`:""}${Array.isArray(u.modes)?` \xB7 modes: ${u.modes.length?u.modes.join(", "):"none"}`:""}`}}),n=t.seasons??Ge(),i=t.seasons===void 0,o=n.map(u=>({label:`${u.name||"(unnamed)"}${i?" (default)":""}`,value:"upgrade only",detail:`key: ${String(u.key)}. Its old schedules seed the mode schedules once, then are deleted.`})),a=t.features??{},l=Te(a),r=Q(a),c=[{label:"Fan timer presets",value:a.fan_timer===void 0?"15 / 30 / 60 min (default)":a.fan_timer.length>0?`${a.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:Un(a.anomaly_alerts??true)},{label:"Fan guard helper",value:a.fan_guard??"none"},{label:"Standby preset stand-down",value:l===null?"Off - HA owns standby":`'${l}'${a.eco_preset===void 0?" (default)":""}`},{label:"Off-peak holidays",value:r?r.entity:"Off",...r?{detail:"which rows each zone follows is in the gear settings"}:{}},{label:"Comfort steering",value:Un(a.steering===true)},{label:"Room-trend window (power zones)",value:Ze(a.run_trend_minutes)!==null?`${Ze(a.run_trend_minutes)} min`:`${gt} min (default)`}],d=ye(t.display),h=[{label:"Last-seen age on room rows",value:d.lastSeen},{label:"Ageing threshold",value:`${d.ageingMs/6e4} min${d.ageingMs===oi*6e4&&t.display?.ageing_minutes===void 0?" (default)":""}`},{label:"Stale after",value:`${d.staleMs/36e5} h${d.staleMs===Ss*36e5&&t.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:t.prefix??"climate"},{label:"Temperature units",value:t.units==="C"||t.units==="F"?`\xB0${t.units}`:"Home Assistant's (default)"},{label:"Weather entity",value:t.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:s},{key:"seasons",label:"Old seasons (upgrade only)",rows:o},{key:"features",label:"Features",rows:c},{key:"display",label:"Display & Advanced",rows:h}]}const Kl=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Bn={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",room_state:"helper",room_hold:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",runtime_expected:"template_sensor",runtime_model:"helper",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function it(e,t){if(!e.callWS)return[];try{const s=await e.callWS({type:`${t}/list`});return Array.isArray(s)?s:[]}catch(s){throw new Error(`Could not read the ${t} list from Home Assistant: ${s instanceof Error?s.message:String(s)}`)}}const ql=new Set(["template","history_stats","statistics"]);async function Zl(e,t){const s=new Map;if(!e.callWS||t.size===0)return s;try{const n=await e.callWS({type:"config_entries/get"});if(!Array.isArray(n))return s;for(const i of n)typeof i?.entry_id=="string"&&t.has(i.entry_id)&&typeof i.domain=="string"&&i.domain&&s.set(i.entry_id,i.domain)}catch{}return s}async function Kn(e,t){const s=new Map;if(!e.callWS||t.length===0)return s;try{const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,{labels:o.labels??[],...typeof o.unique_id=="string"&&o.unique_id?{uniqueId:o.unique_id}:{},...typeof o.config_entry_id=="string"&&o.config_entry_id?{configEntryId:o.config_entry_id}:{}})}catch{}return s}async function Yl(e,t){const s={read:false,zones:[],schedules:new Set};if(!e.callApi)return s;try{const n=await e.callApi("GET",`config/automation/config/${t}_mzcs_engine`),i=new Set,o=new Set,a=new Set,l=new Set,r=d=>{if(Array.isArray(d)){d.forEach(r);return}if(d&&typeof d=="object"){const h=d,u=h.repeat;if(u&&Array.isArray(u.for_each))for(const y of u.for_each){const w=y?.zone;if(typeof w!="string"||!/^[a-z0-9_]+$/.test(w))continue;i.add(w);const _=y.modes;if(Array.isArray(_))for(const S of _)q.includes(S)&&(a.add(`schedule.${t}_${w}_${S}`),a.add(`schedule.${t}_${w}_${S}_holiday`))}const f=h.variables?.season;if(typeof f=="string"&&f.includes(".get("))for(const y of f.matchAll(/: '([a-z0-9_]+)'/g))o.add(y[1]);if(h.trigger==="state"&&Array.isArray(h.entity_id))for(const y of h.entity_id)typeof y=="string"&&y.startsWith(`schedule.${t}_`)&&l.add(y);Object.values(h).forEach(r)}};r(n);for(const d of i)for(const h of o)a.add(`schedule.${t}_${d}_${h}`),a.add(`schedule.${t}_${d}_${h}_holiday`);const c=new Set([...l].filter(d=>a.has(d)));return{read:true,zones:[...i],schedules:c}}catch{return s}}async function Gl(e,t,s,n){n=[...new Set([...q,...n])];const i=[],o=new Set;for(const z in e.states){const x=De(z,t,s,n);if(!x)continue;const g=Bn[x.cls];g&&(i.push({id:z,kind:g}),o.add(z))}const a=(z,x)=>{o.has(z)||(i.push({id:z,kind:x}),o.add(z))},l=await Yl(e,t);for(const z of l.schedules)e.states[z]&&a(z,"schedule");const r=l.zones.filter(z=>!s.includes(z));if(r.length)for(const z in e.states){const x=De(z,t,r,n);x?.zone&&a(z,Bn[x.cls])}const[c,d,h,u,f]=await Promise.all([it(e,"timer"),it(e,"input_select"),it(e,"input_number"),it(e,"schedule"),Kn(e,i.map(z=>z.id))]),y=(z,x)=>{const g=new Map;for(const b of z)b.id&&g.set(`${x}.${b.id}`,b);return g},w=new Map([...y(c,"timer"),...y(d,"input_select"),...y(h,"input_number"),...y(u,"schedule")]),_=[];for(const z of i){const x=f.get(z.id)?.uniqueId,g=z.id.slice(0,z.id.indexOf(".")),b=x?w.get(`${g}.${x}`):w.get(z.id),k=e.states[z.id];let E={},R;if(z.id.startsWith("input_number.")&&b){const L=b.unit_of_measurement;E={name:b.name,min:b.min,max:b.max,step:b.step,...L!=null?{unit:L}:{}}}else if(z.id.startsWith("input_select.")&&b)E={name:b.name,options:b.options};else if(z.id.startsWith("timer.")&&b)E={name:b.name,restore:b.restore??false};else if(z.id.startsWith("schedule.")&&b)E={name:b.name},R=Object.fromEntries(Kl.filter(L=>Array.isArray(b[L])).map(L=>[L,b[L]]));else if(z.id.startsWith("input_text.")&&k){const L=k.attributes.max;E={name:k.attributes.friendly_name??z.id,...typeof L=="number"&&Number.isFinite(L)?{max:L}:{}}}else k&&(E={name:k.attributes.friendly_name??z.id});_.push({id:z.id,kind:z.kind,spec:E,managed:(f.get(z.id)?.labels??[]).includes(ss),...R?{week:R}:{}})}const S=new Set;for(const z of _)if((z.kind==="template_sensor"||z.kind==="stats_sensor")&&z.managed){const x=f.get(z.id)?.configEntryId;x&&S.add(x)}const v=await Zl(e,S);for(const z of _){if(z.kind!=="template_sensor"&&z.kind!=="stats_sensor")continue;const x=f.get(z.id)?.configEntryId,g=x?v.get(x):void 0;g!==void 0&&(z.foreignEntry=!ql.has(g))}const $=[];for(const z in e.states){if(!z.startsWith("automation."))continue;const x=e.states[z];if(!x)continue;const g=x.attributes.id;typeof g=="string"&&g.startsWith(`${t}_mzcs_`)&&$.push({cfgId:g,entityId:z,alias:String(x.attributes.friendly_name??g)})}const[O,N]=await Promise.all([Promise.all($.map(async({cfgId:z})=>{if(!e.callApi)return{sig:"unknown",pristine:void 0};try{const x=await e.callApi("GET",`config/automation/config/${z}`),g=re(x?.description);return{sig:g??"unknown",pristine:g?Re(x)===g:false}}catch{return{sig:"unknown",pristine:void 0}}})),Kn(e,$.map(z=>z.entityId))]);return $.forEach(({cfgId:z,entityId:x,alias:g},b)=>{_.push({id:`automation:${z}`,kind:"automation",spec:{alias:g,sig:O[b].sig},managed:(N.get(x)?.labels??[]).includes(ss),pristine:O[b].pristine})}),_}var Vl=Object.defineProperty,Jl=Object.getOwnPropertyDescriptor,D=(e,t,s,n)=>{for(var i=n>1?void 0:n?Jl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&Vl(t,s,i),i};const Xl=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],Ql=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / mode label / high)"},{key:"bad",label:"Alert (out of range)"}];function ec(e,t,s){return!s.some(n=>n.name&&j(e,M("zone_enabled",t,C(n.name))))}const tc=["fan_timer","running_sensor","runtime_today","runtime_expected","runtime_model","runtime_mirror","applied_block_marker","zone_enabled","room_trend","target_room_select","room_state","room_hold","sensor_schedule","holiday_source"],sc=["theme","off_peak_paused_on","outdoor_daily_mean"],qn=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"steer_max_offset",label:"Room control \xB7 largest correction (\xB0)"}];function ot(e,t,s){const n=s>t?Math.max(0,Math.min(1,(e-t)/(s-t))):.5,i=[41,121,230],o=[226,122,49];return`rgb(${i.map((a,l)=>Math.round(a+(o[l]-a)*n)).join(",")})`}function Zn(e){const[t,s]=e.split(":");let n=Number(t);const i=n>=12?"PM":"AM";return n=n%12===0?12:n%12,`${n}:${s} ${i}`}const Yn={all:"Every day",wd:"Weekdays",we:"Weekend"};function nc(e,t){const s=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n=document.createElement("a");n.href=s,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),3e4)}const gs={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function Gn(e){const t=gs[e];if(t)return t;const s=e.replace(/_/g," ").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):e}console.info(`%c ${ni} %c v${Jt}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");let A=class extends Se{constructor(){super(...arguments),this._zoneIndex=0,this._nest={view:"home",sel:"",sheet:"",page:"",fanDur:15},this._ctrlOpen=false,this._setupOpen=false,this._schedOpen=false,this._schedName="",this._schedBusy=false,this._schedDrafts=new Map,this._schedEdited=new Set,this._schedTarget="rows",this._modeTab=new Map,this._rtOpen=false,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._restoreRunning=false,this._restoreLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._schedTab="temp",this._ns=jt,this._setPending=null,this._nsChain=Promise.resolve(),this._dpSaving=false,this._dpNonUniform=false,this._dpDirty=false}setConfig(e){const t=kt(e);this._config=t,this._zoneIndex>=Math.max(t.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._restorePreview=void 0,this._restoreError=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>rc),document.createElement(ii)}static getStubConfig(){return{prefix:"climate",zones:[]}}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){return this._config?.zones[this._zoneIndex]}_roomControl(e){return this.hass?Wl(this.hass,this._prefix,e):null}_summary(e){const t=this._roomControl(e),s=Hl(Ot(this.hass,e.entity),t);return t?.enabled?s:ml(s,this._setPending,e.entity,Date.now())}_queueSet(e,t,s){this._setPending&&!this._setPending.sent&&this._setPending.entity!==e&&this._sendSet(),this._setPending={entity:e,mode:t,...s,at:Date.now()},this.requestUpdate(),clearTimeout(this._setTimer),this._setTimer=setTimeout(()=>this._sendSet(),pl)}_sendSet(){clearTimeout(this._setTimer);const e=this._setPending;if(!e||e.sent||!this.hass)return;const t=this._config?.zones.find(i=>i.entity===e.entity);if(!t||this._roomControl(t)?.enabled||Ot(this.hass,e.entity).mode!==e.mode){this._setPending=null,this.requestUpdate();return}const s={...e,at:Date.now(),sent:true};this._setPending=s,setTimeout(()=>this.requestUpdate(),Qi+100),(e.setpoint!=null?or(this.hass,e.entity,e.setpoint):this.hass.callService("climate","set_temperature",{entity_id:e.entity,target_temp_low:e.targetLow,target_temp_high:e.targetHigh})).catch(()=>{this._setPending===s&&(this._setPending=null,this.requestUpdate())})}_nudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint==null)return;const i=this.hass.states[t.entity]?.attributes,o=Qa(n.setpoint+e,n.setpoint,i?.min_temp,i?.max_temp);if(o!==n.setpoint){if(s?.enabled)return s.holds?this._hold(t,s,s.mode==="heat"?"h":"c",o):void 0;this._queueSet(t.entity,n.mode,{setpoint:o,targetLow:null,targetHigh:null})}}_hold(e,t,s,n){const i=Ul(t,s,n,this._nextChange(e),this._units());i!==null&&this.hass.callService("input_text","set_value",{entity_id:t.holdId,value:i})}_nextChange(e){const t=this._liveMode(e),s=C(e.name),n=t?this._inForce(e).holidayRows?Y(this._prefix,s,t):V(this._prefix,s,t):"",i=Date.parse(String(this.hass?.states[n]?.attributes.next_event??""));return Math.floor((Number.isFinite(i)?i:Date.now()+12*36e5)/1e3)}_pickRoom(e,t){this.hass?.callService("input_select","select_option",{entity_id:e.selectId,option:t})}_roomOk(e,t){const s=this.hass?.states[e.entityId],n=s?.last_reported??s?.last_updated,i=e.ageMs??(n?Math.max(0,t-Date.parse(n)):void 0);return!e.stale&&Po(e.temp,i,this._units())}_provisionInput(){const e=this._config,t=e.seasons??Ge(),s=Io(e.zones.map(n=>C(n.name)));return ha({...e,prefix:this._prefix,seasons:t,units:Ks(e)},s,C)}_units(){return Ks(this._config)}_metricHint(){return this._config?.units===void 0&&Oo(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(e){return Gl(this.hass,e.prefix,e.zones.map(t=>t.slug),e.seasons.map(t=>String(t.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning||this._restoreRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e);this._dryRun=$e(Ie(nt(e,t)),t),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const e=(this._config?.zones??[]).filter(t=>t.entity);return e.length===0?null:`${this._prefix}|${e.map(t=>t.entity).join(",")}`}async _runCompetingScan(e=false){if(!this.hass||!this._config||this._cwScanning)return;const t=this._config.zones.filter(i=>i.entity),s=this._cwKey();if(!s||!e&&this._cwScannedFor===s&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let n=false;try{const i=await dr(this.hass,this._prefix,ss,t);this._cwKey()===s?(this._cwScan=i,this._cwScannedFor=s):n=true}catch(i){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===s?this._cwError=i instanceof Error?i.message:String(i):n=true}finally{this._cwScanning=false}n&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e),s=$e([],t),n={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(s.delete.sort((i,o)=>(n[i.kind]??9)-(n[o.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=s,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}}}async _runTeardown(){const e=this.hass,t=this._config,s=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!e||!t||!s||this._tdRunning||this._restoreRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==t||this._dryRun!==s){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const o=$e([],i),a={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(o.delete.sort((c,d)=>(a[c.kind]??9)-(a[d.kind]??9)),Je(o)!==Je(s)){this._dryRun=o,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const c of n.zones){const d=M("zone_enabled",n.prefix,c.slug);if(j(e,d))try{await e.callService("input_boolean","turn_off",{entity_id:d}),this._execLog=[...this._execLog,`Disabled scheduling for ${c.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${d}`]}}const l=await bt(e,o,$n(n,c=>{this._execLog=[...this._execLog,c]}));this._execResult=l;const r=await this._fetchExistingFor(n);this._dryRun=$e(Ie(nt(n,r)),r),this._dryRunKind="setup"}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._tdRunning=false}}}async _runApply(){const e=this.hass,t=this._config,s=this._dryRun;if(!(!e||!t||!s||this._execRunning||this._restoreRunning)){if(!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const o=nt(n,i),a=$e(Ie(o),i);if(Je(a)!==Je(s)){this._dryRun=a,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}if(a.update.length||a.delete.length){try{const c=await Dl(e,i,{prefix:n.prefix,cardVersion:Jt,cardConfig:t}),d=Ml(c);nc(d,c),this._execLog=[`Snapshot downloaded: ${d} (${c.objects.length} objects). Keep it until a dry-run is all Unchanged.`]}catch(c){this._execLog=[`Apply refused: the pre-Apply snapshot could not be built or downloaded (${c instanceof Error?c.message:String(c)}). Nothing was changed.`];return}if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=[...this._execLog,"Apply cancelled: the panel changed while the snapshot was being read. Run the dry-run again."];return}}if(a.create.some(c=>c.kind==="schedule"))for(const c of o.seedNotes)this._execLog=[...this._execLog,`Seed: ${c}`];const l=await bt(e,a,$n(n,c=>{this._execLog=[...this._execLog,c]}));if(this._execResult=l,l.ok){const c=await this._syncAllHolidays("Holiday schedules");c&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${c}`])}const r=await this._fetchExistingFor(n);this._dryRun=$e(Ie(nt(n,r)),r)}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(e){e!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=e,e==="objects"&&this._loadObjects(),e==="zones"&&this._syncAllHolidays("Drift check"))}_openSetup(){this._setupOpen=true,this._setupTab="zones",this._syncAllHolidays("Drift check")}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(e=false){if(!this.hass||this._objectsLoading)return;const t=`${this._prefix}|${(this._config?.zones??[]).map(s=>s.name).join(",")}`;if(!(!e&&this._objectsLoadedFor===t&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const s=this._provisionInput(),n=await this._fetchExistingFor(s),i=Ie(s),o=new Map(n.map(r=>[r.id,r])),a=new Set(i.map(r=>r.id)),l=i.map(r=>{const c=o.get(r.id),d=c?c.managed?c.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:d}});for(const r of n)r.managed&&!a.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=t}catch(s){this._objectsError=s instanceof Error?s.message:String(s)}finally{this._objectsLoading=false}}}_renderSetup(){const e=this._setupTab,t={zones:"Settings",appearance:"Appearance",advanced:"Advanced",setup:"Setup and health",objects:"Objects and diagnostics",config:"Card configuration",danger:"Remove everything"},s=e==="appearance"||e==="advanced"?"zones":"advanced",n=(i,o,a)=>p`
      <button class="setrow ${i==="danger"?"danger":""}" @click=${()=>this._setSetupTab(i)}>
        <span><span class="l">${o}</span><span class="d">${a}</span></span>
        <span aria-hidden="true">›</span>
      </button>
    `;return p`
      <div class="setup">
        <div class="setuphead">
          ${e==="zones"?m:p`<button class="chip" aria-label="Back" @click=${()=>this._setSetupTab(s)}>‹</button>`}
          <p class="setup-title">${t[e]}</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        ${e==="zones"?p`
              ${this._renderZonesTab()}
              ${this._config&&cn(this._config)?p`<p class="setline">Airwave: managed on the thermostat</p>`:m}
              ${n("appearance","Appearance","Theme presets and colours")}
              ${n("advanced","Advanced","Limits, setup and health, configuration, remove")}
            `:m}
        ${e==="advanced"?p`
              <p class="sethead">Limits</p>
              ${this._renderTuningTab()}
              ${n("setup","Setup and health","Preview, Apply, other automations")}
              ${n("objects","Objects and diagnostics","Everything the card manages, bug report")}
              ${n("config","Card configuration","Read-only view of the card editor settings")}
              ${n("danger","Remove everything","Deletes what this card created")}
            `:m}
        ${e==="objects"?this._renderObjectsTab():m}
        ${e==="setup"?this._renderSetupTab():m}
        ${e==="config"?this._renderConfigTab():m}
        ${e==="appearance"?this._renderThemePicker():m}
        ${e==="danger"?this._renderTeardown():m}
      </div>
    `}_renderConfigTab(){if(!this._config)return m;const e=Bl(this._config),t=e.find(s=>s.key===this._configTab)??e[0];return p`
      <div>
        <p class="cfgcallout">
          These settings are <b>read-only here</b>. To change any of them, edit the dashboard,
          then use the edit wizard on this card (the pencil icon on the card itself).
        </p>
        <div class="cfgtabs">
          ${e.map(s=>p`
              <button
                class=${s.key===t.key?"cfgtab on":"cfgtab"}
                @click=${()=>this._configTab=s.key}
              >
                ${s.label}
              </button>
            `)}
        </div>
        ${t.rows.map(s=>p`
            <div class="cfgrow">
              <div class="cfgmain">
                <span class="cfglabel">${s.label}</span>
                <span class="cfgvalue">${s.value}</span>
              </div>
              ${s.detail?p`<p class="cfgdetail">${s.detail}</p>`:m}
            </div>
          `)}
      </div>
    `}_renderSetupTab(){const e=this._dryRunKind==="setup"?this._dryRun:void 0;return p`
      <div>
        <p class="setup-sub">
          Preview first, then apply. Nothing is written until you confirm; existing schedules and
          customized automations are never overwritten.
        </p>
        <button
          class="chip"
          .disabled=${this._dryRunning||this._execRunning||this._execConfirm||this._restoreRunning}
          @click=${()=>void this._runDryRun()}
        >
          ${this._dryRunning?"Reading registry\u2026":"Run dry-run preview"}
        </button>
        ${this._dryRunError?p`<p class="setup-err">${this._dryRunError}</p>`:m}
        ${this._renderCompetingWriters()}
        ${e?p`
              <div class="planwrap">
                ${[["Create",e.create,""],["Adopt",e.adopt,""],["Update",e.update,""],["Delete",e.delete,"del"],["Unchanged",e.noop,"quiet"]].map(([t,s,n])=>p`
                    <p class="plan-h ${n}">${t} (${s.length})</p>
                    ${s.length>0&&t!=="Unchanged"?p`<ul class="plan-list ${n}">
                          ${s.map(i=>p`<li>${i.id}</li>`)}
                        </ul>`:t==="Unchanged"&&s.some(i=>"kept"in i&&i.kept)?p`<ul class="plan-list ${n}">
                            ${s.filter(i=>"kept"in i&&i.kept).map(i=>p`<li>${i.id} · kept (${"kept"in i?i.kept:""})</li>`)}
                          </ul>`:m}
                  `)}
              </div>
              ${this._renderApply(e)}
            `:m}
        ${this._renderRestore()}
      </div>
    `}async _loadRestoreFile(e){const t=e.target,s=t.files?.[0];t.value="",this._restorePreview=void 0,this._restoreError=void 0,this._restoreLog=[];const n=this._config;if(!s||!this.hass)return;if(s.size>5e6){this._restoreError="That file is too large to be an MZCS snapshot.";return}let i;try{i=JSON.parse(await s.text())}catch{this._restoreError="That file is not valid JSON.";return}try{const o=await Il(this.hass,i,{prefix:this._prefix,zoneNames:(n?.zones??[]).map(a=>a.name).filter(a=>!!a)});this._config===n&&(this._restorePreview=o)}catch(o){this._config===n&&(this._restoreError=o instanceof Error?o.message:String(o))}}_zonesUnderControl(){return(this._config?.zones??[]).filter(e=>e.name&&this.hass?.states[M("zone_enabled",this._prefix,C(e.name))]?.state==="on").map(e=>e.name)}async _runRestore(){const e=this._restorePreview;if(!e||!this.hass||this._restoreRunning||this._execRunning||this._tdRunning||this._dryRunning)return;const t=this._config;if(e.prefix!==this._prefix){this._restorePreview=void 0,this._restoreError="The card prefix changed since the file was checked. Load it again.";return}if(!this._zonesUnderControl().length){this._restoreRunning=true,this._restoreLog=[];try{const s=await jl(this.hass,e,n=>this._restoreLog=[...this._restoreLog,n],n=>this.hass?.states[n]?.state,()=>{if(this._config!==t)return"the card config changed";const n=this._zonesUnderControl();return n.length?`Card control was turned on for ${n.join(", ")}`:null});this._restoreLog=[...this._restoreLog,`Done: ${s.restored.length} restored, ${s.kept.length} already there (kept), ${s.failed.length} not restored.`]}finally{this._restoreRunning=false,this._restorePreview=void 0}}}_renderRestore(){const e=this._restorePreview,t=e?.items.filter(n=>n.status==="ready")??[],s=this._zonesUnderControl();return p`
      <details class="restore">
        <summary>Restore old season objects from a snapshot</summary>
        <p class="setup-sub">
          Only for going back to beta.6. Load the snapshot this card downloaded before the beta.7 Apply. It creates
          the season schedules, their holiday rows, the season select and its 3 settings as saved. It never changes or
          removes anything, never touches automations or thermostats, and keeps any object that already exists.
        </p>
        ${s.length?p`<p class="setup-err">Card control is on for ${s.join(", ")}. Turn it off first.</p>`:m}
        <input
          type="file"
          accept=".json,application/json"
          .disabled=${this._restoreRunning||this._execRunning||this._tdRunning}
          @change=${n=>void this._loadRestoreFile(n)}
        />
        ${this._restoreError?p`<p class="setup-err">${this._restoreError}</p>`:m}
        ${e?p`
              <p class="setup-sub">
                Snapshot from ${e.created||"an unknown time"}${e.cardVersion?` (card ${e.cardVersion})`:""}:
                ${t.length} to create, ${e.items.filter(n=>n.status==="exists").length} already there (kept),
                ${e.items.filter(n=>n.status==="refused").length} refused. ${e.ignored} other objects in the
                file are not part of a restore.
              </p>
              <div class="planwrap">
                <ul class="plan-list">
                  ${e.items.map(n=>p`<li class=${n.status==="refused"?"del":n.status==="exists"?"quiet":""}>
                        ${n.id}${n.status==="ready"?n.state!==void 0?` \xB7 ${n.state}`:"":` \xB7 ${n.reason}`}
                      </li>`)}
                </ul>
              </div>
              <button
                class="chip"
                .disabled=${t.length===0||this._restoreRunning||this._execRunning||this._tdRunning||this._dryRunning||s.length>0}
                @click=${()=>void this._runRestore()}
              >
                ${this._restoreRunning?"Restoring\u2026":`Restore ${t.length} objects`}
              </button>
            `:m}
        ${this._restoreLog.length?p`<ul class="plan-list exec-log">
              ${this._restoreLog.map(n=>p`<li class=${/^(FAILED|REFUSED)/.test(n)?"del":""}>${n}</li>`)}
            </ul>`:m}
      </details>
    `}_cwRow(e){const t=e.zoneName??"a scheduled zone",s=e.via==="area"?` on ${t} (targets its area)`:e.via==="device"?` on ${t} (targets its device)`:e.via==="label"?` on ${t} (targets a label it carries)`:e.via==="all"?` on every entity, including ${t}`:e.via==="template"?" on a templated target that may be a scheduled zone":e.via==="floor"?" on a floor target that may include a scheduled zone":e.via==="group"?" on a group that may contain a scheduled zone":e.via==="blueprint"?` - ${t} is one of its configured inputs`:` on ${t}`,n=e.service==="(templated service)"?"a templated service":e.service==="(blueprint)"?"a blueprint automation":e.service,i=e.sourceEnabled===false?" - currently off":"";return p`
      <li>
        <span class="cw-src">${e.sourceName}</span>
        <span class="cw-det">${n}${s}${i}</span>
      </li>
    `}_renderCompetingWriters(){if(this._cwScanning)return p`<p class="setup-sub">Checking for other automations that control these thermostats…</p>`;if(this._cwError)return p`
        <p class="setup-err">
          Could not check for competing automations: ${this._cwError} Apply is not blocked by this
          check.
        </p>
      `;const e=this._cwScan;if(!e)return m;const t=p`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,s=[`Scanned ${e.scanned} automation${e.scanned===1?"":"s"} and scripts`,e.skippedOwn>0?`, excluding ${e.skippedOwn} of this card's own`:"",e.blueprints>0?`. ${e.blueprints} blueprint automation${e.blueprints===1?" was":"s were"} checked by ${e.blueprints===1?"its":"their"} configured inputs only`:"",e.unreadable>0?`. ${e.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",e.capped?". Coverage was capped, so some were not scanned":"",e.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),n=e.conflicts.length===0&&e.notes.length===0,i=n&&!e.capped&&e.unreadable===0&&!e.degraded&&e.blueprints===0;return p`
      <div class="cwwrap">
        ${i?p`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:m}
        ${n&&!i?p`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:m}
        ${e.conflicts.length>0?p`
              <p class="cw-h bad">Something else also writes to these thermostats (${e.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${e.conflicts.map(o=>this._cwRow(o))}</ul>
            `:m}
        ${e.notes.length>0?p`
              <p class="cw-h warn">Also worth knowing (${e.notes.length})</p>
              <p class="setup-sub">
                These do not fight the setpoint, but they change how the engine behaves. Something
                else writing the standby preset can make the schedule quietly stop applying, because
                the engine stands down while that preset is on.
              </p>
              <ul class="cw-list">${e.notes.map(o=>this._cwRow(o))}</ul>
            `:m}
        <p class="cw-foot">${s} This check is advisory and never blocks Apply.</p>
        ${t}
      </div>
    `}_renderTeardown(){const e=this._dryRunKind==="teardown"?this._dryRun:void 0,t=this._prefix,s=this._tdConfirm.trim()===t,n=this._dryRunning||this._execRunning;return p`
      <p class="setup-sub danger-lead">
        This removes every helper, schedule, sensor and automation this card created. Your
        thermostats keep working and hold their last setting. Do this
        <em>before</em> deleting the card or uninstalling from HACS, because these objects
        keep running without it.
      </p>
      ${!this._tdAsk&&!this._tdArmed&&!this._tdRunning?p`
            <button class="chip danger" .disabled=${n} @click=${()=>this._tdAsk=true}>
              Remove everything this card manages…
            </button>
          `:m}
      ${this._tdAsk&&!this._tdArmed?p`
            <p class="setup-sub"><strong>Are you sure?</strong> Nothing is deleted yet - the next
            step shows you the exact list first.</p>
            <div class="applyrow">
              <button class="chip danger" .disabled=${n} @click=${()=>void this._armTeardown()}>
                Yes, show me what will be deleted
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:m}
      ${this._tdArmed&&e?p`
            <div class="planwrap">
              <p class="plan-h del">Will be deleted (${e.delete.length})</p>
              <ul class="plan-list del">
                ${e.delete.map(i=>p`<li>${i.id}</li>`)}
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
          `:m}
      ${this._tdRunning?p`<p class="setup-sub">Removing…</p>`:m}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?p`<ul class="plan-list exec-log">
            ${this._execLog.map(i=>p`<li>${i}</li>`)}
          </ul>`:m}
    `}_buildDiag(){const e=this.hass,t=this._config;if(!e||!t)return;const s=(t.zones??[]).map((i,o)=>{const a=M("zone_enabled",this._prefix,C(i.name));return{zone:i.name,index:o,state:j(e,a)?e.states[a]?.state??"unknown":"not provisioned"}}),n=this._dryRun;this._diagText=wa({cardVersion:Jt,haVersion:e.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:t,plan:n?{create:n.create.length,adopt:n.adopt.length,update:n.update.length,delete:n.delete.length,noop:n.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(i=>i.status):null,zoneEnabled:s,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(e){const t=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t),this._diagStatus="copied";return}}catch{}e.readOnly=false,e.focus(),e.setSelectionRange(0,t.length),e.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const e=this._objects,t=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],s={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply in Setup and health."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return p`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?p`<p class="setup-err">${this._objectsError}</p>`:m}
      ${e?p`
            ${t.map(n=>{const i=e.filter(o=>n.kinds.includes(o.kind));return i.length===0?m:p`
                <p class="plan-h">${n.label} (${i.length})</p>
                ${i.map(o=>{const a=s[o.status];return p`
                    <div class="objrow" title=${a.hint} @click=${()=>this._moreInfo(o.id)}>
                      <span class="objname">${o.name}</span>
                      <span class="objid">${o.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${a.cls}">${a.label}</span>
                    </div>
                  `})}
              `})}
          `:this._objectsLoading?m:p`<p class="setup-sub">Nothing loaded yet.</p>`}
      ${this._renderDiagnostics()}
    `}_renderDiagnostics(){return p`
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
      ${this._diagText?p`
            <textarea class="diagbox" readonly .value=${this._diagText} @focus=${e=>e.target.select()}></textarea>
            <button
              class="chip"
              @click=${()=>{const e=this.renderRoot.querySelector(".diagbox");e&&this._copyDiag(e)}}
            >
              ${this._diagStatus==="copied"?"Copied":"Copy"}
            </button>
            ${this._diagStatus==="selected"?p`<p class="setup-sub">
                  This browser will not let a page write to the clipboard, which is normal when
                  Home Assistant is served over plain http. The report is selected above - copy it
                  yourself.
                </p>`:m}
            ${this._diagTextHasIds?p`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:m}
          `:m}
    `}_moreInfo(e){if(e.startsWith("automation:")){const t=e.slice(11),s=this.hass;let n;if(s){for(const i in s.states)if(i.startsWith("automation.")&&s.states[i]?.attributes.id===t){n=i;break}}if(!n)return;e=n}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:true,composed:true}))}_renderApply(e){const t=da(e).length,s=this._execResult;return p`
      ${t>0&&!this._execRunning&&!s&&!this._tdArmed&&!this._tdRunning?this._execConfirm?p`
              <div class="applyrow">
                <button class="chip danger" @click=${()=>void this._runApply()}>
                  Confirm: apply ${t} change${t===1?"":"s"}
                </button>
                <button class="chip" @click=${()=>this._execConfirm=false}>Cancel</button>
              </div>
            `:p`
              <button class="chip" .disabled=${this._dryRunning} @click=${()=>this._execConfirm=true}>
                Apply ${t} change${t===1?"":"s"}…
              </button>
            `:m}
      ${this._execRunning?p`<p class="setup-sub">Applying…</p>`:m}
      ${this._execLog.length>0?p`<ul class="plan-list exec-log">
            ${this._execLog.map(n=>p`<li>${n}</li>`)}
          </ul>`:m}
      ${s?p`<p class="setup-sub ${s.ok?"":"setup-err"}">
            ${s.ok?`Done - ${s.created} created, ${s.adopted} adopted, ${s.updated} updated, ${s.deleted} deleted${s.skipped?`, ${s.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:"Apply failed - created objects from this run were rolled back. See the log above."}
          </p>`:m}
    `}_renderZonesTab(){const e=this.hass;if(!e)return m;if(ec(e,this._prefix,this._config?.zones??[]))return p`<p class="setup-sub">Zone switches appear here once the card is provisioned.</p>`;const t=(this._config?.zones??[]).map(i=>{const o=C(i.name);return{name:i.name,enableId:M("zone_enabled",this._prefix,o),markerId:M("applied_block_marker",this._prefix,o),rooms:this._config?.features?.steering===true&&mt(i.room_sensors).length>0}}).filter(i=>j(e,i.enableId)),s=t.length>0&&t.every(i=>e.states[i.enableId]?.state==="on"),n=t.some(i=>e.states[i.enableId]?.state==="on");return p`
      ${t.length>0?p`
            <div class="managerow master">
              <span>Card control · all zones</span>
              <button
                class=${s?"chip togg on":"chip togg"}
                @click=${()=>{for(const i of t)sn(e,i.enableId,i.markerId,!n)}}
              >
                ${s?"On":n?"Mixed":"Off"}
              </button>
            </div>
            ${t.map(i=>{const o=e.states[i.enableId]?.state==="on";return p`
                <div class="managerow zonerow">
                  <span>${i.name}</span>
                  <button
                    class=${o?"chip togg on":"chip togg"}
                    aria-label="${i.name} card control"
                    aria-pressed=${o?"true":"false"}
                    @click=${()=>void sn(e,i.enableId,i.markerId,!o)}
                  >
                    ${o?"On":"Off"}
                  </button>
                </div>
                <p class="zstatus">
                  ${o?`The card is running this zone. Keep the thermostat's own schedule empty${i.rooms?" and its sensor on the thermostat itself":""}.`:"Off. The thermostat holds its last setting."}
                </p>
              `})}
            <p class="muted" style="font-size:11px;margin:6px 0 2px;">
              Turn a zone On only once its schedule here is complete and the thermostat's own
              schedule is empty - otherwise the two will fight. Zones, room sensors and their labels
              are added in the dashboard card editor (edit the dashboard, then the pencil on this
              card).
            </p>
          `:m}
      ${this._metricHint()?p`<p class="muted" style="font-size:11px;margin:6px 0 2px;">
            Your Home Assistant is set to °C, but this card provisions in °F (the default). To
            get Celsius helpers, set Temperature units to °C in the card editor (Advanced) and
            re-apply; the degree-valued helpers are re-ranged and their current values clamped.
          </p>`:m}
      ${this._renderHolidaySection()}
    `}async _setHolidaySource(e,t){const s=this.hass;if(!s||!e.name)return;const n=M("holiday_source",this._prefix,C(e.name));if(s.states[n]?.state===se&&t!==se&&!this._confirmLeaveCustom(e,t)){this.requestUpdate();return}try{await tr(s,n,t)}catch(c){this._holidayNotice=`Could not change ${e.name}: ${Z(c)}`;return}const i=C(e.name),o={...s,states:{...s.states,[n]:{state:t,attributes:s.states[n]?.attributes??{}}}},a=await Zt(o,this._prefix,H(e).map(c=>({zone:i,mode:c}))),l=Yt(a.filter(c=>c.status!=="unchanged"));this._holidayNotice=l?`${e.name} now follows ${t}: ${l}.`:`${e.name} now follows ${t}.`,t!==se&&this._schedTarget==="holiday"&&(this._schedTarget="rows");const r=this._zone();r&&C(r.name)===i&&this._loadWeek(r)}_renderHolidaySection(){const e=this.hass,t=this._config;if(!e||!t||!Q(t.features))return m;const s=t.zones.filter(n=>n.name).map(n=>({z:n,id:M("holiday_source",this._prefix,C(n.name))})).filter(n=>j(e,n.id));return s.length===0?m:p`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${s.map(({z:n,id:i})=>{const o=e.states[i]?.state??_e;return p`
          <div class="managerow">
            <span>${n.name}</span>
            <select
              class="holsel"
              .value=${o}
              @change=${a=>void this._setHolidaySource(n,a.target.value)}
            >
              ${zs.map(a=>p`<option .value=${a} ?selected=${a===o}>${a}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?p`<p class="unsavedhint">${this._holidayNotice}</p>`:m}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${_e} = the rows of the weekday the holiday falls on, unchanged. Any
        other choice runs those rows on a holiday instead. Either way the rows run exactly as
        written. ${se} gives the zone its own holiday rows, edited from the
        schedule drawer.
      </p>
    `}_renderTuningTab(){const e=this.hass;if(!e)return m;const t=qn.map(n=>({...n,id:I(n.cls,this._prefix)})).filter(n=>j(e,n.id));if(t.length===0)return p`<p class="setup-sub">Tuning helpers appear here once the card is provisioned.</p>`;const s=t.some(n=>n.cls==="run_power_w");return p`
      ${s?p`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:m}
      ${t.map(n=>p`
          <div class="managerow">
            <span>${n.label}</span>
            <input
              type="number"
              .value=${e.states[n.id]?.state??""}
              @change=${i=>{const o=i.target,a=o.value.trim(),l=Number(a);if(a===""||!Number.isFinite(l)){o.value=e.states[n.id]?.state??"";return}er(e,n.id,l).catch(()=>{o.value=e.states[n.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see Card configuration.
      </p>
    `}_renderThemePicker(){const e=this.hass;if(!e)return m;const t=I("theme",this._prefix);if(!j(e,t))return m;const{presetKey:s,tokens:n}=Mn(e.states[t]?.state),i=o=>{this._themeError=void 0,e.callService("input_text","set_value",{entity_id:t,value:o}).catch(a=>{const l=Number(e.states[t]?.attributes.max),r=o.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${o.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${t}).`:"";this._themeError=`Could not save the theme: ${Z(a)}.${r}`})};return p`
      <div class="chips">
        ${Object.entries(hs).map(([o,a])=>p`
            <button
              class=${s===o?"chip mode-on":"chip"}
              @click=${()=>i(o)}
            >
              <span class="swatch" style="background:${a.tokens.accent}"></span>${a.label}
            </button>
          `)}
        <button
          class=${s==="custom"?"chip mode-on":"chip"}
          @click=${()=>i(Dn(vl(n)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?p`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:m}
      ${s==="custom"?p`
            ${Ql.map(o=>p`
                <div class="managerow">
                  <span>${o.label}</span>
                  <input
                    type="color"
                    .value=${n[o.key]}
                    @change=${a=>{const l={...n,[o.key]:a.target.value};i(Dn(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:m}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0,this._nsFlush(),this._sendSet()}_applyTheme(){const e=this.hass?.states[I("theme",this._prefix)]?.state,t=`${this._prefix}|${e??""}`;if(t===this._appliedTheme)return;this._appliedTheme=t;const{tokens:s}=Mn(e);for(const[n,i]of Xl)this.style.setProperty(i,s[n])}_watchedEntities(){const e=this._config;if(!e)return[];const t=`${this._prefix}|${JSON.stringify(e.zones)}|${Q(e.features)?.entity??""}`;if(this._watchedIds?.key===t)return this._watchedIds.ids;const s=this._prefix,n=[];for(const o of e.zones??[]){o.entity&&n.push(o.entity);for(const l of B(o.room_sensors))n.push(l.entity),l.last_seen&&n.push(l.last_seen);if(!o.name)continue;const a=C(o.name);for(const l of tc)n.push(M(l,s,a));for(const l of H(o))n.push(V(s,a,l)),n.push(Y(s,a,l))}for(const o of sc)n.push(I(o,s));for(const o of qn)n.push(I(o.cls,s));const i=Q(e.features);return i&&n.push(i.entity),this._watchedIds={key:t,ids:n},n}willUpdate(e){const t=this._setPending;if(t?.sent&&this.hass&&!eo(Ot(this.hass,t.entity),t,t.entity,Date.now())&&(this._setPending=null),!e.has("hass")||!this.hass)return;const s=e.get("hass"),n=this._schedLoadedFor;if(!s||!n||this._schedBusy||this._schedDrafts.size>0||s.states[n]===this.hass.states[n])return;const i=this._zone();i&&this._scheduleEntityId(i)===n&&queueMicrotask(()=>void this._loadWeek(i))}shouldUpdate(e){if(e.size>1||!e.has("hass"))return true;const t=e.get("hass"),s=this.hass;if(!t||!s)return true;const n=Math.floor(Date.now()/6e4);if(n!==this._renderedMinute)return this._renderedMinute=n,true;for(const i of this._watchedEntities())if(t.states[i]!==s.states[i])return true;return false}render(){if(!this._config||!this.hass)return m;this._applyTheme();const e=this._zone();if(!e||!e.entity||!e.entity.startsWith("climate."))return p`<ha-card>
        <div class="wrap"><p class="muted pad">Pick a thermostat for each zone in the card editor to get started.</p></div>
      </ha-card>`;if(this._setupOpen)return p`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`;if(cn(this._config))return this._renderNestLayout();const t=this._summary(e),s=Mi(this.hass,M("fan_timer",this._prefix,C(e.name))),n=t.action==="cooling",i=t.action==="heating",o=t.targetLow!=null&&t.targetHigh!=null?`${t.targetLow}\u2013${t.targetHigh}`:null,a=t.setpoint??o??"\u2013",l=t.available?n?`Cooling to ${a}`:i?`Heating to ${a}`:t.mode==="off"?"Off":`Idle \xB7 set ${a}`:"Unavailable";return p`
      <ha-card>
        <div class="wrap">
          <div class="tabs" role="tablist">
            ${this._config.zones.map((r,c)=>p`
                <button
                  role="tab"
                  aria-selected=${c===this._zoneIndex}
                  class=${c===this._zoneIndex?"tab on":"tab"}
                  @click=${()=>{this._zoneIndex!==c&&(this._zoneIndex=c,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)}}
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
                ${l}${t.inside!=null?` \xB7 inside ${t.inside}\xB0`:""}${t.humidity!=null?` \xB7 ${t.humidity}% RH`:""}${s?p`<span class="fan"> · fan on</span>`:""}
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
    `}_renderNestLayout(){const e=this.hass,t=this._config,s=t.zones.filter(d=>d.entity?.startsWith("climate.")),n=this._zone(),i=Te(t.features),o=ye(t.display),a=this._roomControl(n),l=new Set(a?[""]:[]),r=d=>{const h=B(d.room_sensors);return[d.entity,...h.map(u=>u.entity),...h.flatMap(u=>u.last_seen?[u.last_seen]:[])]},c=a?Math.min(o.staleMs,as*6e4):o.staleMs;if(a){const d=Nt(e,r(n));for(const h of B(n.room_sensors))this._roomOk(Lt(e,h.entity,d,{staleMs:c,lastSeenEntity:h.last_seen}),d)&&l.add(h.entity)}return Or({hass:e,zones:s,zoneIndex:Math.max(0,s.indexOf(n)),state:this._nest,using:d=>Wn(this._roomControl(d)),summary:d=>this._summary(d),canPick:l,...a?{pick:d=>this._pickRoom(a,d===""?Fe:a.labels.get(d))}:{},roomNotes:a?Hn(a):[t.features?.steering===true?"Run Apply in setup to choose rooms here.":"Choose in Google Home"],ecoOn:d=>i!==null&&He(e,d.entity,i),rooms:d=>{const h=B(d.room_sensors),u=Nt(e,r(d));return h.map(f=>{const y=Lt(e,f.entity,u,{staleMs:c,lastSeenEntity:f.last_seen});return{key:f.entity,name:f.name?.trim()||y.name,temp:y.temp,ageMs:y.ageMs}})},set:d=>{d.sheet&&this._sendSet(),d.page!==void 0&&d.page!=="schedule"&&(this._nsClose(),this._schedTab="temp"),this._nest={...this._nest,...d}},selectZone:d=>{const h=s[d],u=h?t.zones.indexOf(h):-1;u>=0&&u!==this._zoneIndex&&(this._zoneIndex=u,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)},openSetup:()=>this._openSetup(),nudge:d=>this._nestNudge(d),prefix:this._prefix,ecoPreset:i,fanDurations:t.features?.fan_timer??[],renderSchedule:d=>this._renderNestSchedule(d),hasHistory:d=>j(e,M("runtime_today",this._prefix,C(d.name))),history:d=>this._nestHistory(d),isDayOpen:d=>this._rtDaysOpen.has(d),toggleDay:(d,h)=>void this._openDay(d,h),renderDayDetail:d=>this._renderDayDetail(d)})}_sensorSchedule(e){if(!this.hass||this._config?.features?.steering!==true||!e.name)return null;const t=C(e.name),s=mt(e.room_sensors);return s.length===0||!j(this.hass,M("sensor_schedule",this._prefix,t))?null:{slug:t,rooms:s}}_renderSchedTabs(e){if(!e)return m;const t=(s,n)=>p`<button
      role="tab"
      aria-selected=${this._schedTab===s?"true":"false"}
      class=${this._schedTab===s?"on":""}
      @click=${()=>{this._schedTab!==s&&(this._nsClose(),s==="sensors"&&!this._dpDirty&&(this._dpZone=void 0),this._schedTab=s)}}
    >${n}</button>`;return p`<div class="schedtabs" role="tablist">${t("temp","Temperature")}${t("sensors","Sensors")}</div>`}_renderModeTabs(e,t=true){const s=H(e);if(!e.name||s.length===0)return m;const n=C(e.name),i=this._liveMode(e),o=this._viewMode(e),a=this.hass?.states[e.entity]?.state,l=!a||a==="unavailable"||a==="unknown"?"unavailable":Gn(a),r=c=>p`<button
      role="tab"
      aria-selected=${o===c?"true":"false"}
      class=${o===c?"on":""}
      @click=${()=>{if(o===c)return;const d=this._schedWeek;if(t&&d&&ve(d,this._activeDet(d),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching mode.";return}this._nsClose(),this._modeTab=new Map(this._modeTab).set(n,c)}}
    >${gs[c]}${i===c?p`<span class="nowdot" title="The thermostat is in this mode: these rows run now"></span>`:m}</button>`;return p`<div class="modetabs" role="tablist" aria-label="Schedule per thermostat mode">${s.map(r)}</div>
      ${i?m:p`<p class="modenote">Not in use while the thermostat is ${l}. The schedule for its mode runs once it is in one of these modes.</p>`}`}_renderNoSchedule(){return p`<p class="modenote">No schedule for this zone. Its card config has <code>modes: []</code>, so the card
      never sets its temperature. Add a mode in the card settings to schedule it.</p>`}_renderNestSchedule(e){const t=this._sensorSchedule(e);return p`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?p`<div class="n-pad">${this._renderDayparts(t)}</div>`:H(e).length===0?p`<div class="n-pad">${this._renderNoSchedule()}</div>`:p`${this._renderModeTabs(e)}${this._renderNestWeek(e)}`}`}_renderNestWeek(e){const t=this.hass,s=this._scheduleEntityId(e);if(!s||!j(t,s))return p`<p class="n-note">No schedule for this zone yet.</p>`;this._schedLoadedFor!==s&&(this._nsFlush(),this._ns=jt,this._schedLoadedFor=s,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const n=this._schedWeek;if(!n)return p`<p class="n-note">${this._schedError??"Loading\u2026"}</p>`;if(gn(n))return p`<div class="n-pad">${this._renderScheduleBody(e)}</div>`;const i=r=>(this._nsPending?.schedId===s?this._nsPending.days.get(r):void 0)??Qe(this._schedWeek?.[r]??[]),o=this._holidayEditable(e),a=this._holidaySource(e),l=(r,c)=>p`<button
      class=${this._schedTarget===r?"on":""}
      @click=${()=>{this._nsClose(),this._switchSchedTarget(r)}}
    >${c}</button>`;return p`<div class="n-sched">
      <p class="n-stitle">
        ${Zr(P.flatMap(i))}${o&&this._schedTarget==="holiday"?" \xB7 holiday rows":""}
      </p>
      ${o?p`<div class="n-starget">${l("rows","Schedule rows")}${l("holiday","Off-peak holiday rows")}</div>`:m}
      ${a&&(o||this._offPeakState()?.active)?p`<p class="n-swarn">${this._holidayExplain(e,a)}</p>`:m}
      ${this._schedError?p`<p class="n-swarn err">Not saved: ${this._schedError}</p>`:m}
      ${Qr({day:i,today:P[(new Date().getDay()+6)%7],state:()=>this._ns,lim:Ur(t.states[e.entity]?.attributes,this._units()),set:r=>this._ns={...this._ns,...r},edit:(r,c,d)=>this._nsEdit(r,c,d),copyDay:r=>{const c=r.charAt(0).toUpperCase()+r.slice(1);if(window.confirm(`Copy ${c} to every day? This replaces the other six days.`)){for(const[d,h]of qr(r,i(r)))this._nsEdit(d,h);this._nsFlush()}}})}
    </div>`}_nsEdit(e,t,s=false){const n=this._schedLoadedFor;n&&(this._nsPending?.schedId!==n&&(this._nsPending={schedId:n,days:new Map}),this._nsPending.days.set(e,t),this._schedError=void 0,this.requestUpdate(),clearTimeout(this._nsTimer),s?this._nsFlush():this._nsTimer=setTimeout(()=>this._nsFlush(),700))}_nsFlush(){clearTimeout(this._nsTimer);const e=this._nsPending,t=this._schedWeek;if(!e||e.days.size===0||!t||this._schedLoadedFor!==e.schedId)return;const{schedId:s,days:n}=e,i=[...n],o=this._schedName;this._nsChain=this._nsChain.then(async()=>{const a=i.filter(([r,c])=>n.get(r)===c);if(a.length===0)return;const l=()=>{for(const[r,c]of a)n.get(r)===c&&n.delete(r)};try{const r=await this._commitSchedule(s,a.map(([c,d])=>[[c],d]),t,o);this._schedLoadedFor===s&&(this._schedWeek=r),l(),await this._syncHolidayFor(s)}catch(r){l(),this._schedError=Z(r)}this.requestUpdate()})}_nsClose(){this._nsFlush(),this._ns=jt}_nestHistory(e){const t=this.hass;if(!t)return;const s=M("running_sensor",this._prefix,C(e.name)),n=new Date;n.setHours(0,0,0,0);const i=n.getTime();(this._rtLoadedFor!==s||this._rtLoadedDay!==i)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==i&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=s,this._rtLoadedDay=i,this._rtDays=void 0,queueMicrotask(()=>void on(t,s,10).then(a=>{this._rtLoadedFor===s&&(this._rtDays=a)})));const o=this._rtDays;if(o)return o.ok?{rows:o.rows}:{rows:[],error:o.error}}_nestNudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint!=null)return this._nudge(e);const i=this._nest.sel;if(!i||n.targetLow==null||n.targetHigh==null)return;const o=i==="low"?n.targetLow+e:n.targetLow,a=i==="high"?n.targetHigh+e:n.targetHigh;if(s?.enabled)return s.holds?this._hold(t,s,i==="low"?"h":"c",i==="low"?o:a):void 0;a-o<de(this._units()).gap||this._queueSet(t.entity,n.mode,{setpoint:null,targetLow:o,targetHigh:a})}_renderRuntime(e){if(!this.hass)return m;const t=this.hass,s=C(e.name),n=M("runtime_today",this._prefix,s);if(!j(t,n))return m;const i=Number(t.states[n]?.state),o=Number.isFinite(i)?ee(i):"\u2013",a=M("running_sensor",this._prefix,s),l=new Date;l.setHours(0,0,0,0);const r=l.getTime();(this._rtLoadedFor!==a||this._rtLoadedDay!==r)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==r&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=a,this._rtLoadedDay=r,this._rtDays=void 0,queueMicrotask(()=>void on(t,a,10).then(b=>{this._rtLoadedFor===a&&(this._rtDays=b)})));const c=new Date;c.setHours(0,0,0,0);const d=this._rtDays?.ok?this._rtDays.rows:[],h=b=>{if(b.end!==void 0)return b.end;const k=new Date(b.day);return k.setDate(k.getDate()+1),k.getTime()},u=Date.now(),f=d.filter(b=>h(b)<=u&&b.coverage!=="none").sort((b,k)=>k.day-b.day),y=d.filter(b=>h(b)<=u&&b.coverage==="none").length,_=d.find(b=>h(b)>u)?.start??c.getTime(),S=Number(t.states[M("runtime_expected",this._prefix,s)]?.state),v=Ct(t,I("runtime_alert_margin",this._prefix))??20,$=(Date.now()-_)/36e5,O=_l(t.states[M("runtime_model",this._prefix,s)]?.state),N=t.states[I("outdoor_daily_mean",this._prefix)]?.state,z=N!=null&&Number.isFinite(Number(N)),x=gl(i,S,v,$,{samples:O.n,scale:O.sc},z),g=this._runningExplain(e);return p`
      <button class="schedrow" @click=${()=>this._rtOpen=!this._rtOpen}>
        <span
          >Runtime · Today <b class="rt-b">${o}</b>${x.label?p` <span class="verdict ${x.status}">· ${x.label}</span>`:m}${g?.reason?p` <span class="runchip" title=${g.title}>· ${g.label}</span>`:m}${g?.stale?p` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${g.stale}</span>`:m}</span
        >
        <span aria-hidden="true">${this._rtOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${this._rtOpen?p`
            <div class="schedbody">
              <div class="chips" style="margin-bottom:6px;">
                <button class=${this._rtRange===10?"chip mode-on":"chip"} @click=${()=>this._rtRange=10}>
                  10 days
                </button>
                <button class=${this._rtRange===30?"chip mode-on":"chip"} @click=${()=>this._rtRange=30}>
                  30 days
                </button>
              </div>
              ${this._rtRange===30?this._render30(e,r):p`
              ${this._renderPill(e,"Today",Number.isFinite(i)?i:0,_,true)}
              ${f.map(b=>this._renderPill(e,new Date(b.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),b.hours,b.day,false,b.coverage==="partial"))}
              ${this._rtDays&&!this._rtDays.ok?p`<p class="rt-fail">
                    Could not read history from Home Assistant, so this is not "no
                    runtime yet" - it is unknown. ${this._rtDays.error}
                  </p>`:this._rtDays&&f.length===0?p`<p class="muted" style="font-size:11px;margin:6px 0;">
                      No recorded history for this zone yet - past days appear as the
                      recorder collects them.
                    </p>`:m}
              ${y>0&&f.length>0?p`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                    Recorded history covers the last ${f.length+1} days - older days
                    are gone once the recorder purges them.
                  </p>`:f.some(b=>b.coverage==="partial")?p`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                      The oldest day shows ≥ because the recorder has already trimmed
                      its start.
                    </p>`:m}
              <p class="muted" style="font-size:10px;margin:6px 0 0;">
                Tap a day for its run segments and setpoint changes.
              </p>
                  `}
            </div>
          `:m}
    `}_render30(e,t){const s=this.hass;if(!s)return m;const n=M("runtime_mirror",this._prefix,C(e.name));if(!j(s,n))return p`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==n||this._rt30LoadedDay!==t)&&(this._rt30LoadedFor=n,this._rt30LoadedDay=t,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void sr(s,n,30).then(f=>{this._rt30LoadedFor===n&&this._rt30LoadedDay===t&&(this._rt30=f)})));const i=this._rt30;if(!i)return p`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!i.ok)return p`<p class="rt-fail">
        Could not read long-term statistics, so the 30-day view is unknown rather than empty.
        ${i.error}
        <button
          class="chip"
          style="margin-left:6px;"
          @click=${()=>{this._rt30LoadedFor=void 0,this._rt30=void 0}}
        >
          Retry
        </button>
      </p>`;if(!i.statsKnown)return p`<p class="muted" style="font-size:11px;margin:6px 0;">
        Home Assistant holds no long-term statistics for this zone's runtime mirror yet. It
        writes them hourly once the sensor exists with <code>state_class: measurement</code>;
        if this persists past a day, check the sensor under Developer tools.
      </p>`;const o=Ca(i.rows);if(!o)return p`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const a=Oa(o.max),l=f=>Math.max(0,Math.min(100,f/a*100)),r=f=>new Date(f).toLocaleDateString(void 0,{month:"short",day:"numeric"}),c=i.rows.length,d=this._rt30Sel===void 0?-1:i.rows.findIndex(f=>f.day===this._rt30Sel),h=d>=0?i.rows[d]:void 0,u=d<0?"":d<4?"left":d>c-5?"right":"center";return p`
      <div class="chart30">
        ${h?p`<div
              class="bubble30 ${u}"
              style="left: calc((100% - 30px) * ${((d+.5)/Math.max(c,1)).toFixed(4)})"
              role="status"
            >
              ${r(h.day)} · ${ee(h.hours)}
            </div>`:m}
        <div class="cols" role="group" aria-label="Daily runtime, last ${o.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${ee(a)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${ee(a/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(o.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${i.rows.map(f=>p`<button
              class="col ${this._rt30Sel===f.day?"sel":""}"
              title="${r(f.day)}: ${ee(f.hours)}"
              aria-label="${r(f.day)}: ${ee(f.hours)}"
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
        ${o.count} of 30 days · Avg <b class="rt-b">${ee(o.avg)}</b> ·
        Max <b class="rt-b">${ee(o.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${o.count<30?p` · statistics begin ${r(o.first)}`:m}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(e,t){if(this._rtDaysOpen.has(t)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(a=>a!==t)),this._rtDayErr.has(t)){const a=new Map(this._rtDayErr);a.delete(t),this._rtDayErr=a}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(t);const s=this._rtDays?.ok?this._rtDays.rows.find(a=>a.day===t):void 0,n=new Date(t);n.setDate(n.getDate()+1);const i=s?.start??t,o=s?.end??n.getTime();if(!(this._rtDayCache.has(t)&&o<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(t);try{const a=C(e.name),l=M("running_sensor",this._prefix,a),r=Math.min(o,Date.now()),[c,d]=await Promise.all([nn(this.hass,l,i,r),nn(this.hass,e.entity,i,r,"temperature")]),h=i;if(!c.ok){this._rtDaysOpen.has(t)&&(this._rtDayErr=new Map(this._rtDayErr).set(t,c.error));return}const u=c.rows,f=d.ok?d.rows:[],y={segs:Ai(u,h,r),bubs:Ea(f),start:h,end:o};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(t,y)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(a=>a!==t))}}}_renderPill(e,t,s,n,i,o=false){const a=Math.min(100,Math.max(0,s/24*100)),l=this._rtDaysOpen.has(n);return p`
      <button
        class="pillrow"
        title=${o?"The recorder has trimmed the start of this day; its total is at least this much.":m}
        @click=${()=>void this._openDay(e,n)}
      >
        <span class="pill-label">${t}</span>
        <span class="pill-track">
          <span
            class="pill-fill ${i||l?"today-fill":""}"
            style="width: ${a.toFixed(1)}%"
          ></span>
        </span>
        <span class="pill-hours">${o?"\u2265 ":""}${ee(s)}</span>
      </button>
      ${l?this._renderDayDetail(n):m}
    `}_renderDayDetail(e){if(this._rtDayLoading.has(e))return p`<p class="muted" style="font-size:11px;">Loading day…</p>`;const t=this._rtDayErr.get(e);if(t!==void 0)return p`<p class="rt-fail">
        Could not read this day's history, so it is unknown rather than a day with no
        runs. ${t}
      </p>`;const s=this._rtDayCache.get(e);return s?p`
      <div class="daydetail">
        <div class="bubblerow">
          ${s.bubs.slice(0,12).map(n=>{const i=(n.t-s.start)/(s.end-s.start)*100;return p`<span class="bubble" style="left: ${i.toFixed(1)}%"
              >${Math.round(n.value)}</span
            >`})}
        </div>
        <div class="segtrack">
          ${s.segs.map(n=>{const{left:i,width:o}=Aa(n,s.start,s.end);return p`<span
              class="seg"
              style="left: ${i.toFixed(2)}%; width: ${Math.max(.4,o).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:m}_liveMode(e){const t=this.hass?.states[e.entity]?.state;return H(e).find(s=>s===t)??null}_viewMode(e){const t=H(e),s=e.name?this._modeTab.get(C(e.name)):void 0;if(s&&t.includes(s))return s;const n=this._schedLoadedFor;if(n&&e.name&&(this._schedDrafts.size>0||this._schedEdited.size>0||this._nsPending?.schedId===n&&this._nsPending.days.size>0)){const i=C(e.name),o=t.find(a=>n===V(this._prefix,i,a)||n===Y(this._prefix,i,a));if(o)return o}return this._liveMode(e)??t[0]??null}_scheduleEntityId(e){const t=this._viewMode(e);if(!t||!e.name)return null;const s=C(e.name);return this._schedTarget==="holiday"&&this._holidayEditable(e)?Y(this._prefix,s,t):V(this._prefix,s,t)}_holidayExplain(e,t){const s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=!!this._offPeakState()?.active;return n&&this._holidayInUse(e)?p`Today is an off-peak holiday, so this zone is running its <b>${t}</b>
        below, as written - not the rows for ${s}.`:n&&ke(t)?p`Today is an off-peak holiday. This zone is set to <b>${t}</b>, but that
        holiday schedule has no rows right now, so it runs its normal ${s} rows.`:n?p`Today is an off-peak holiday. This zone is on <b>${t}</b>, so it runs its
        normal ${s} rows below, as written - working as intended.`:ke(t)?p`On off-peak holidays this zone follows its ${t}, as written.`:p`On off-peak holidays this zone runs the rows of the weekday it falls on (${t}), as written.`}static _describeSource(e){return e===se?"its custom holiday rows":e.endsWith(" rows")?`the ${e.toLowerCase()}`:`${e}'s rows`}_holidaySource(e){if(!this.hass||!e.name)return;const t=M("holiday_source",this._prefix,C(e.name)),s=this.hass.states[t]?.state;return typeof s=="string"?s:void 0}_holidayEditable(e){const t=this._viewMode(e);return!this.hass||!t||!e.name?false:this._holidaySource(e)===se&&j(this.hass,Y(this._prefix,C(e.name),t))}_inForce(e){const t={holidayRows:false,block:null,setpoint:null},s=this._liveMode(e);if(!this.hass||!s||!e.name)return t;const n=C(e.name);return Vo({offPeakActive:!!this._offPeakState()?.active,source:this._holidaySource(e),holiday:this.hass.states[Y(this._prefix,n,s)]?.attributes,rows:this.hass.states[V(this._prefix,n,s)]?.attributes})}_holidayInUse(e){return this._inForce(e).holidayRows}async _loadWeek(e){if(!this.hass)return;const t=this._scheduleEntityId(e);if(!t||!j(this.hass,t)){this._schedWeek=void 0;return}this._schedBusy=true;try{const s=await It(this.hass,t);if(this._schedLoadedFor!==t)return;this._schedWeek=s?.week??void 0,this._schedName=s?.name??"",this._schedError=s?void 0:"Could not load schedule config.";const n=this._viewMode(e),i=n&&e.name?Y(this._prefix,C(e.name),n):null;if(i&&t!==i&&j(this.hass,i)){const o=await It(this.hass,i);if(this._schedLoadedFor!==t)return;this._holidayWeek=o?.week??void 0}else this._holidayWeek=t===i?s?.week:void 0}catch(s){this._schedLoadedFor===t&&(this._schedError=Z(s))}finally{this._schedBusy=false}}_setBlocks(e,t,s){return this._schedDrafts.get(t)??Qe(e[s[0]]??[])}_mutateDraft(e,t,s){if(!this._schedWeek)return;const n=this._schedDrafts.get(e)??Qe(this._schedWeek[t[0]]??[]).map(o=>({...o}));s(n);const i=new Map(this._schedDrafts);i.set(e,n),this._schedDrafts=i,this._schedEdited.add(e),this._schedNotice=void 0}_clearSchedEdit(){this._schedDrafts=new Map,this._schedEdited=new Set,this._schedSel=void 0,this._schedGran=void 0,this._schedNotice=void 0}_activeDet(e){if(!this._schedGran)return fn(e);const t=this._schedGran,s=t==="all"?["all"]:t==="wdwe"?["wd","we"]:[...P];return{granularity:t,sets:Object.fromEntries(s.map(n=>[n,ci(t,n)]))}}_switchGranularity(e){const t=this._schedWeek;if(!t||this._activeDet(t).granularity===e)return;const s=fn(t);if(this._activeDet(t).granularity!==s.granularity&&this._schedEdited.size>0){if(ve(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching how days are grouped.";return}this._schedEdited=new Set([...this._schedEdited].filter(l=>l in s.sets))}const n={};for(const[a,l]of Object.entries(s.sets)){const r=this._schedEdited.has(a)?this._schedDrafts.get(a):void 0;n[a]=(r??Qe(t[l[0]]??[])).map(c=>({...c}))}const i=Uo(s.granularity,e,n),o=new Map;for(const[a,l]of Object.entries(i))o.set(a,l.map(r=>({...r})));this._schedDrafts=o,this._schedGran=e,this._schedSel=void 0,this._schedNotice=void 0}async _saveSchedDrafts(){const e=this._schedLoadedFor;if(!this.hass||!this._schedWeek||this._schedDrafts.size===0||!e)return;const t=this._activeDet(this._schedWeek);this._schedBusy=true;try{const s=[];for(const[i,o]of this._schedDrafts){const a=t.sets[i];a&&s.push([a,o])}const n=await this._commitSchedule(e,s,this._schedWeek,this._schedName);this._schedLoadedFor===e&&(this._schedWeek=n,this._clearSchedEdit(),this._schedError=void 0),await this._syncHolidayFor(e)}catch(s){this._schedError=Z(s)}finally{this._schedBusy=false}}async _commitSchedule(e,t,s,n){const i=await It(this.hass,e);let o=i?.week??s;for(const[a,l]of t)o=Ui(o,a,l);return await tn(this.hass,e,o,i?.name??n),o}async _syncHolidayFor(e){const t=this._config;if(!this.hass||!t||!Q(t.features))return;const s=De(e,this._prefix,t.zones.map(o=>C(o.name)),[...q]);if(s?.cls!=="zone_schedule"||!s.zone||!s.season)return;const n=await Zt(this.hass,this._prefix,[{zone:s.zone,mode:s.season}]),i=Yt(n.filter(o=>o.status!=="unchanged"));i&&this._schedLoadedFor===e&&(this._schedNotice=`Off-peak holiday rows: ${i}.`),this._schedLoadedFor===e&&await this._loadWeek(this._zone())}_holidayPairs(){const e=this._config;if(!e||!Q(e.features))return[];let t;try{t=this._provisionInput().zones}catch{return[]}return t.flatMap(s=>H(s).map(n=>({zone:s.slug,mode:n})))}async _syncAllHolidays(e){if(!this.hass)return null;const t=this._holidayPairs();if(t.length===0)return null;const s=await Zt(this.hass,this._prefix,t),n=Yt(s.filter(i=>i.status!=="unchanged"&&i.status!=="custom"));return this._holidayNotice=n?`${e}: ${n}.`:void 0,n}_offPeakState(){const e=Q(this._config?.features);if(!e||!this.hass)return null;const t=this.hass.states[e.entity]?.state==="on",s=Date.parse(this.hass.states[I("off_peak_paused_on",this._prefix)]?.state??""),n=Number.isFinite(s)&&new Date(s).toDateString()===new Date().toDateString();return{on:t,paused:n,active:t&&!n}}async _toggleOffPeakPause(e){if(!this.hass)return;const t=I("off_peak_paused_on",this._prefix);if(j(this.hass,t)&&!(!e&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:t,value:e?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(e,t){const s=`Replace ${e.name}'s custom holiday rows?

Switching to ${t} rewrites its holiday schedules from the schedule rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(s)}catch{return true}}_confirmPause(){const t=(this._config?.zones??[]).filter(o=>o.name&&ke(this._holidaySource(o))).map(o=>`${o.name} (following ${A._describeSource(this._holidaySource(o)??"")})`),s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=t.length===0?`Off-peak pauses for every zone until midnight. No zone is following holiday rows right now, so the thermostats keep their normal ${s} rows either way.`:t.length===1?`Off-peak pauses for every zone until midnight: ${t[0]} goes back to its normal ${s} rows.`:`Off-peak pauses for every zone until midnight: ${t.join(", ")} go back to their normal ${s} rows.`,i=`Treat today as a normal ${s}?

${n}

Tap the chip again to resume.`;try{return window.confirm(i)}catch{return true}}_dpEdit(e){this._dpRows=e,this._dpDirty=true}async _fetchDaypartItem(e){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const t=M("sensor_schedule",this._prefix,e).split(".")[1],n=(await this.hass.callWS({type:"schedule/list"})).find(i=>i.id===t);if(!n)throw new Error(`The sensor schedule (${t}) could not be read - not saving anything.`);return n}async _loadDayparts(e){this._dpZone=e,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false,this._dpNotice=this._dpDirty?"Unsaved sensor schedule edits for the other zone were discarded.":void 0,this._dpDirty=false;try{const t=await this._fetchDaypartItem(e),s=i=>JSON.stringify(t[i]??[]),n=bl(t.monday??[]);if(this._dpZone!==e)return;this._dpRows=n,this._dpNonUniform=["tuesday","wednesday","thursday","friday","saturday","sunday"].some(i=>s(i)!==s("monday"))}catch(t){this._dpZone===e&&(this._dpError=Z(t))}}async _saveDayparts(e){if(!this.hass||!this._dpRows)return;let t;try{t=$l(yl(this._dpRows))}catch(n){this._dpError=Z(n);return}this._dpSaving=true,this._dpError=void 0;const s=this._dpRows;try{const n=await this._fetchDaypartItem(e),i=M("sensor_schedule",this._prefix,e);await tn(this.hass,i,t,String(n.name??i.split(".")[1])),this._dpRows===s&&(this._dpNonUniform=false,this._dpDirty=false)}catch(n){this._dpError=Z(n)}finally{this._dpSaving=false}}_renderDayparts({slug:e,rooms:t}){return this._dpZone!==e?(queueMicrotask(()=>{this._dpZone!==e&&this._loadDayparts(e)}),p`<p class="muted pad">Loading…</p>`):this._dpRows?p`
      <p class="setup-sub">
        Room by time of day. When a daypart starts, the zone runs on that room; outside every
        daypart it uses the thermostat. A pick on the main screen lasts until the next daypart.
      </p>
      ${this._dpNotice?p`<p class="unsavedhint">${this._dpNotice}</p>`:m}
    <div class="dprows">
      ${this._dpError?p`<p class="steerrefusal">${this._dpError}</p>`:m}
      ${this._dpNonUniform?p`<p class="steerrefusal">
            This schedule currently differs between days (edited outside the card).
            Saving applies the rows below to EVERY day.
          </p>`:m}
      ${this._dpRows.map((s,n)=>p`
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
              ${t.map(i=>p`<option .value=${i.entity} ?selected=${s.sensor===i.entity}>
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
    `:this._dpError?p`<p class="steerrefusal">${this._dpError}</p>`:p`<p class="muted pad">Loading…</p>`}_runningExplain(e){const t=this.hass,s=typeof e.power_entity=="string"&&e.power_entity.trim()?e.power_entity.trim():void 0;if(!t||!s||!e.name)return null;const n=C(e.name),i=(u,f)=>{const y=Number(t.states[u]?.state);return Number.isFinite(y)?y:f},o=Ts(e.running)??{},a=Ze(this._config?.features?.run_trend_minutes)??gt,l=Za(t,{running:M("running_sensor",this._prefix,n),climate:e.entity,power:s,trend:M("room_trend",this._prefix,n),windowMinutesForRate:a,thresholds:{powerW:o.power_w??i(I("run_power_w",this._prefix),100),deltaDeg:o.delta_deg??i(I("run_delta_deg",this._prefix),1),trendRate:o.trend_rate??i(I("run_trend_rate",this._prefix),.5)},windowMinutes:a}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",c=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",d=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",h=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:c,title:d,stale:h}}_renderSchedule(e){if(!this.hass)return m;const t=this._scheduleEntityId(e);if(H(e).length===0)return p`<div class="pad">${this._renderNoSchedule()}</div>`;if(!t||!j(this.hass,t))return p`${this._renderModeTabs(e,false)}<p class="muted pad">No schedule for this mode yet. Run Apply in the card settings.</p>`;this._schedLoadedFor!==t&&(this._schedNotice=this._schedWeek&&ve(this._schedWeek,this._activeDet(this._schedWeek),this._schedDrafts,this._schedEdited)?"Unsaved schedule edits were discarded (zone or mode changed).":void 0,this._schedLoadedFor=t,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const s=this._viewMode(e),n=(s?gs[s]:"")+(s&&s!==this._liveMode(e)?" (not running)":"")+(this._schedTarget==="holiday"&&this._holidayEditable(e)?" \xB7 holiday rows":""),i=this._schedTarget==="holiday"&&this._holidayEditable(e),o=!!s&&s===this._liveMode(e),a=!i&&this._holidayInUse(e),l=o&&a,r=this._holidaySource(e),c=l?this._holidayWeek:this._schedWeek,d=c?Pr(c,new Date):null,h=d?d.cool_temp??d.heat_temp:null,u=this._offPeakState(),f=d?`Next \xB7 ${Zn(d.time)} ${d.name}${h!=null?` \u2192 ${h}\xB0`:""}`:"Schedule",y=this._schedWeek,w=y?ve(y,this._activeDet(y),this._schedDrafts,this._schedEdited):false;return p`
      <button
        class="schedrow ${w?"unsaved":""}"
        @click=${()=>{this._schedOpen=!this._schedOpen,this._schedTab="temp",this._schedWeek||this._loadWeek(e)}}
      >
        <span class="schedrow-main">
          <span class="schedrow-next">${f} <span class="modelbl">· ${n}</span></span>
          <span class="schedrow-chips">
          ${u?.on?p`<span
                class="opchip ${u.paused?"paused":""}"
                role="button"
                title=${u.paused?"Off-peak is paused for today - tap to resume":a?`Off-peak day: following ${A._describeSource(r??"")} - tap to run today as a normal day`:ke(r)?`Off-peak day: this zone is set to ${r}, but those holiday rows have no block right now, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`:`Off-peak day: this zone is on ${r??_e}, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`}
                @click=${_=>{_.stopPropagation(),this._toggleOffPeakPause(u.paused)}}
                >${u.paused?"Off-peak paused":u.active&&r?`Off-peak \xB7 ${a||!ke(r)?r:_e}`:"Off-peak"}</span
              >`:m}
          ${w?p`<span class="unsavedchip">unsaved</span>`:m}
          </span>
        </span>
        <span aria-hidden="true">${this._schedOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${!this._schedOpen&&this._schedNotice?p`<p class="unsavedhint">${this._schedNotice}</p>`:m}
      ${!this._schedOpen&&w?p`<p class="unsavedhint">
            This schedule has changes you have not saved. They are not running - open the
            schedule to save or discard them.
          </p>`:m}
      ${this._schedOpen?this._renderSchedulePanel(e):m}
    `}_renderSchedulePanel(e){const t=this._sensorSchedule(e);return p`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?this._renderDayparts(t):H(e).length===0?this._renderNoSchedule():p`${this._renderModeTabs(e)}${this._renderScheduleBody(e)}`}`}_renderScheduleBody(e){if(this._schedBusy&&!this._schedWeek)return p`<p class="muted pad">Loading…</p>`;const t=this._schedWeek;if(!t)return this._schedError?p`<p class="schederr pad">${this._schedError}</p>`:p`<p class="muted pad">No schedule data.</p>`;const s=this._activeDet(t),n=Object.entries(s.sets),i=new Date().getDay(),o=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][i],a=this._schedTarget==="rows"&&!!this._offPeakState()?.active&&this._viewMode(e)===this._liveMode(e),l=this._holidaySource(e),r=a&&this._holidayInUse(e)?Jo(l,o):o,c=a?"today \xB7 holiday":"today",d=[];for(const[v,$]of n)for(const O of this._setBlocks(t,v,$))O.cool_temp!=null&&d.push(O.cool_temp),O.heat_temp!=null&&d.push(O.heat_temp);let h=d.length?Math.min(...d):70,u=d.length?Math.max(...d):80;if(u-h<6){const v=(u+h)/2;h=v-3,u=v+3}const f=s.granularity==="days",y=ve(t,this._activeDet(t),this._schedDrafts,this._schedEdited);if(gn(t))return p`
        <div class="schedbody">
          ${n.map(([v,$],O)=>{const N=Fr(t[$[0]]??[]),z=r!=null&&$.includes(r),x=Yn[v]??v.charAt(0).toUpperCase()+v.slice(1);return p`
              <p class="sethead">${x}${z?p` <span class="today">${c}</span>`:m}</p>
              <div class="sstrip ${f?"small":""}">
                ${N.map(g=>{const b=(g.toMin-g.fromMin)/1440*100,k=g.block?g.block.cool_temp??g.block.heat_temp:null;return p`<span
                    class="sseg ro"
                    style="width:${b}%;background:${g.block&&k!=null?ot(k,h,u):"var(--mzcs-track)"}"
                  >
                    <span class="segt">${g.block?`${k??"\u2013"}\xB0`:"Off"}</span>
                  </span>`})}
              </div>
              ${!f||O===n.length-1?p`<div class="saxis">
                    <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                  </div>`:m}
            `})}
          <p class="muted pad">
            This schedule has inactive (off) periods set in Home Assistant's own editor. Edit it
            there - the card leaves it untouched to preserve those periods.
          </p>
        </div>
      `;const _=this._holidayEditable(e),S=this._holidaySource(e);return p`
      <div class="schedbody">
        ${_?p`<div class="chips granchips holtarget">
              <span class="muted" style="font-size:11px;">Editing</span>
              ${[["rows","Schedule rows"],["holiday","Off-peak holiday rows"]].map(([v,$])=>p`
                  <button
                    class=${this._schedTarget===v?"chip mode-on":"chip"}
                    .disabled=${this._schedBusy}
                    @click=${()=>this._switchSchedTarget(v)}
                  >
                    ${$}
                  </button>
                `)}
              ${S?p`<p class="muted" style="font-size:11px;margin:6px 0 0;">
                    ${this._holidayExplain(e,S)}
                  </p>`:m}
            </div>`:S?p`<p class="muted" style="font-size:11px;margin:0 0 6px;">
                ${this._holidayExplain(e,S)}
              </p>`:m}
        <div class="chips granchips">
          ${[["all","Every day"],["wdwe","Weekday \xB7 Weekend"],["days","Individual days"]].map(([v,$])=>p`
              <button
                class=${s.granularity===v?"chip mode-on":"chip"}
                .disabled=${this._schedBusy}
                @click=${()=>this._switchGranularity(v)}
              >
                ${$}
              </button>
            `)}
        </div>
        ${n.map(([v,$],O)=>{const N=this._setBlocks(t,v,$),z=jr(N),x=r!=null&&$.includes(r),g=N.some(R=>R.mode==="heat_cool"),b=Yn[v]??v.charAt(0).toUpperCase()+v.slice(1),k=p`
            <div class="sstrip ${f?"small":""} ${g?"hc":""}">
              ${z.map(R=>{const L=N.indexOf(R.block),F=!R.wrap&&this._schedSel?.setKey===v&&this._schedSel?.idx===L,X=(R.toMin-R.fromMin)/1440*100,Os=()=>{this._schedSel={setKey:v,idx:L}};if(g){const At=R.block.cool_temp,zt=R.block.heat_temp;return p`
                    <button class="sseg hcseg ${F?"sel":""}" style="width:${X}%" @click=${Os}>
                      <span class="hchalf" style="background:${At!=null?ot(At,h,u):"var(--mzcs-track)"}">
                        <span class="segt">${At??"\u2013"}°</span>
                        ${X>15&&!f?p`<span class="segn">${R.block.name}</span>`:m}
                      </span>
                      <span class="hchalf" style="background:${zt!=null?ot(zt,h,u):"var(--mzcs-track)"}">
                        <span class="segt">${zt??"\u2013"}°</span>
                      </span>
                    </button>
                  `}const Et=R.block.cool_temp??R.block.heat_temp;return p`
                  <button
                    class="sseg ${F?"sel":""}"
                    style="width:${X}%;background:${Et!=null?ot(Et,h,u):"var(--mzcs-track)"}"
                    @click=${Os}
                  >
                    <span class="segt">${Et??"\u2013"}°</span>
                    ${X>9&&!f?p`<span class="segn">${R.block.name}</span>`:m}
                  </button>
                `})}
            </div>
          `,E=!f||O===n.length-1;return p`
            <p class="sethead">
              ${b}${x?p` <span class="today">${c}</span>`:m}
            </p>
            ${g?p`<div class="hcwrap">
                  <div class="hcgutter"><span class="gc">Cool</span><span class="gh">Heat</span></div>
                  ${k}
                </div>`:k}
            ${E?p`<div class="saxis ${g?"indent":""}">
                  <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                </div>`:m}
          `})}
        ${this._renderBlockEditor(s)}
        ${this._schedNotice?p`<p class="muted pad">${this._schedNotice}</p>`:m}
        ${this._schedError?p`<p class="schederr pad">${this._schedError}</p>`:m}
        <div class="schedactions">
          ${y?p`
                <button class="chip save" .disabled=${this._schedBusy}
                  @click=${()=>void this._saveSchedDrafts()}>
                  ${this._schedBusy?"Saving\u2026":"Save changes"}
                </button>
                <button class="chip" .disabled=${this._schedBusy} @click=${()=>this._clearSchedEdit()}>
                  Discard
                </button>
              `:p`
                <button
                  class="chip"
                  .disabled=${this._schedBusy}
                  @click=${()=>{const v=M("applied_block_marker",this._prefix,C(e.name));ir(this.hass,v,Co(this._prefix,"engine"))}}
                >
                  Apply now
                </button>
                <span class="muted">Tap a block to edit. Changes apply at the next block; Apply now re-asserts immediately.</span>
              `}
        </div>
      </div>
    `}_switchSchedTarget(e){if(e===this._schedTarget)return;const t=this._schedWeek;if(t&&ve(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching between schedule and holiday rows.";return}this._schedTarget=e}_renderBlockEditor(e){const t=this._schedSel,s=this._schedWeek;if(!t||!s)return m;const n=e.sets[t.setKey];if(!n)return m;const i=this._setBlocks(s,t.setKey,n),o=i[t.idx];if(!o)return m;const a=d=>this._mutateDraft(t.setKey,n,d),l=d=>{a(h=>{const u=h[t.idx],f=W(u.time),y=f+d,w=t.idx>0?W(h[t.idx-1].time)+15:0,_=t.idx<h.length-1?W(h[t.idx+1].time)-15:Math.max(1425,f);u.time=ls(Math.max(w,Math.min(_,y)))})},r=(d,h)=>{a(u=>{const f=u[t.idx],w=(f[d]??f.cool_temp??f.heat_temp??72)<45,_=(f[d]??(w?22:72))+h;let S=w?5:45,v=w?35:95;if(f.mode==="heat_cool"){const $=de(w?"C":"F").gap;d==="cool_temp"&&f.heat_temp!=null&&(S=f.heat_temp+$),d==="heat_temp"&&f.cool_temp!=null&&(v=f.cool_temp-$)}f[d]=Math.max(S,Math.min(v,_))})},c=(d,h,u,f)=>p`
      <div class="managerow">
        <span>${d}</span>
        <span class="stepgrp">
          <button class="stepbtn" @click=${u}>−</button>
          <span class="stepval">${h}</span>
          <button class="stepbtn" @click=${f}>+</button>
        </span>
      </div>
    `;return p`
      <div class="bedit">
        <div class="managerow">
          <span>Block name</span>
          <input
            class="bname-in"
            type="text"
            maxlength="40"
            .value=${o.name}
            @change=${d=>a(h=>{h[t.idx].name=d.target.value.slice(0,40)})}
          />
        </div>
        ${c("Starts",Zn(o.time),()=>l(-15),()=>l(15))}
        ${o.mode==="heat_cool"?p`
              ${c("Cool to",`${o.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
              ${c("Heat to",`${o.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1))}
            `:o.mode==="heat"?c("Heat to",`${o.heat_temp??"\u2013"}\xB0`,()=>r("heat_temp",-1),()=>r("heat_temp",1)):c("Cool to",`${o.cool_temp??"\u2013"}\xB0`,()=>r("cool_temp",-1),()=>r("cool_temp",1))}
        <div class="bedit-actions">
          <button
            class="chip danger"
            .disabled=${i.length<=1}
            @click=${()=>{a(d=>{d.splice(t.idx,1)}),this._schedSel=void 0}}
          >
            Remove
          </button>
          <button
            class="chip"
            @click=${()=>{const d=t.idx<i.length-1?W(i[t.idx+1].time):1440,h=W(o.time);if(d-h<45)return;const u=ls(Math.round((h+Math.max(30,(d-h)/2))/15)*15);a(f=>{f.splice(t.idx+1,0,{time:u,name:"New block",mode:o.mode,cool_temp:o.cool_temp,heat_temp:o.heat_temp})}),this._schedSel={setKey:t.setKey,idx:t.idx+1}}}
          >
            Add block after
          </button>
          <button class="chip" @click=${()=>this._schedSel=void 0}>Close</button>
        </div>
      </div>
    `}_renderControls(e){if(!this.hass)return m;const t=this.hass,s=this._zone();if(!s)return m;const n=Ri(t,e),i=t.states[e]?.state,o=Te(this._config?.features),a=o!==null&&Ya(t,e,o),l=o==="eco"?"Eco":(o??"").charAt(0).toUpperCase()+(o??"").slice(1),r=M("fan_timer",this._prefix,C(s.name)),c=this._config?.features?.fan_timer??[15,30,60],d=j(t,r);return p`
      <button class="expander" @click=${()=>this._ctrlOpen=!this._ctrlOpen}>
        <span>Mode</span>
        <span aria-hidden="true">${this._ctrlOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${this._ctrlOpen?p`
            <div class="ctrl">
              <div class="chips">
                ${n.map(h=>p`
                    <button
                      class=${i===h?"chip mode-on":"chip"}
                      @click=${()=>{this._sendSet(),Oi(t,e,h)}}
                    >
                      ${Gn(h)}
                    </button>
                  `)}
                ${a?p`
                      <button
                        class=${He(t,e,o)?"chip eco eco-on":"chip eco"}
                        @click=${()=>void rt(t,e,!He(t,e,o),o)}
                      >
                        ${l}
                      </button>
                    `:m}
              </div>
              ${d?p`
                    <div class="chips fanrow">
                      <span class="fanlbl">Fan</span>
                      ${c.map(h=>p`
                          <button
                            class="chip"
                            @click=${()=>void Ci(t,e,r,h)}
                          >
                            ${h}m
                          </button>
                        `)}
                    </div>
                  `:m}
            </div>
          `:m}
    `}_renderRooms(e,t){if(!this.hass||!e.room_sensors||e.room_sensors.length===0)return m;const s=this.hass,{greenMax:n,amberMax:i}=El(Ct(s,I("dev_green_max",this._prefix)),Ct(s,I("dev_amber_max",this._prefix))),o=B(e.room_sensors),a=ye(this._config?.display),l=Nt(s,[e.entity,...o.map(f=>f.entity),...o.flatMap(f=>f.last_seen?[f.last_seen]:[])]),r=this._roomControl(e),c=r?Math.min(a.staleMs,as*6e4):a.staleMs,d=Wn(r),h=f=>y=>{y.key!=="Enter"&&y.key!==" "||(y.preventDefault(),f())},u=()=>r&&this._pickRoom(r,Fe);return p`
      <div class="rooms">
        ${r?p`<div
              class="room pickable ${r.selected===Fe?"picked":""}"
              role="button"
              tabindex="0"
              @click=${u}
              @keydown=${h(u)}
            >
              <span class="rname">Thermostat</span>
              <span>${r.selected===Fe?p`<span class="usechip">selected</span>`:m}</span>
            </div>`:m}
        ${o.map(f=>{const y=Lt(s,f.entity,l,{staleMs:c,lastSeenEntity:f.last_seen}),w={...y,name:f.name?.trim()||y.name},_=$a(a.lastSeen,w.ageMs,a.ageingMs)?p`<span
                class="agechip ${va(w.ageMs,a.ageingMs)?"ageing":""}"
                title="Last seen ${Rt(w.ageMs)}${Rt(w.ageMs)==="now"?"":" ago"} - the device's own last report time."
                >${Rt(w.ageMs)}</span
              >`:m,S=r?.labels.get(f.entity),v=S!==void 0&&S===r?.selected,$=S!==void 0&&this._roomOk(y,l),O=()=>{$&&this._pickRoom(r,S)},N=v?p`<span class="usechip">${d===f.entity?"in use":"selected"}</span>`:m;return p`<div
            class="room ${v?"picked":""} ${$?"pickable":""}"
            role=${$?"button":m}
            tabindex=${$?"0":m}
            title=${w.stale?"This sensor has not reported recently - the reading below may be out of date.":m}
            @click=${O}
            @keydown=${h(O)}
          >
            <span class="rname">${w.name}</span>
            ${w.temp==null||t==null||w.stale?p`<span class="rtemp muted">
                  ${N}${_}${w.temp==null?"\u2014":w.stale?p`<span class="stalechip">stale</span>${Gt(w.temp)}°`:`${Gt(w.temp)}\xB0`}
                </span>`:p`<span>
                  ${N}${_}<span class="badge ${kl(Math.round(w.temp-t),n,i)}"
                    >${Sl(Math.round(w.temp-t))}</span
                  >
                  <span class="rtemp">${Gt(w.temp)}°</span>
                </span>`}
          </div>`})}
        ${r?Hn(r).map(f=>p`<p class="roomnote">${f}</p>`):this._config?.features?.steering===true?p`<p class="roomnote">Run Apply in setup to choose rooms here.</p>`:m}
      </div>
    `}};A.styles=[Cr,el,$t`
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
    details.restore {
      width: 100%;
      margin-top: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    details.restore summary {
      cursor: pointer;
      font-size: 13px;
    }
    details.restore input[type='file'] {
      font-size: 12px;
      max-width: 100%;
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
    .modelbl {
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
    .modetabs {
      display: flex;
      gap: 6px;
      margin: 8px 0;
    }
    .modetabs button {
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
    .modetabs button.on {
      opacity: 1;
      border-color: currentColor;
      font-weight: 500;
    }
    .nowdot {
      display: inline-block;
      width: 7px;
      height: 7px;
      margin-left: 6px;
      border-radius: 50%;
      background: var(--mzcs-good);
      vertical-align: middle;
    }
    .modenote {
      font-size: 12px;
      line-height: 1.45;
      opacity: 0.8;
      margin: 4px 0 8px;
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
  `];D([xs({attribute:false})],A.prototype,"hass",2);D([T()],A.prototype,"_config",2);D([T()],A.prototype,"_zoneIndex",2);D([T()],A.prototype,"_nest",2);D([T()],A.prototype,"_ctrlOpen",2);D([T()],A.prototype,"_setupOpen",2);D([T()],A.prototype,"_schedOpen",2);D([T()],A.prototype,"_schedWeek",2);D([T()],A.prototype,"_schedError",2);D([T()],A.prototype,"_schedBusy",2);D([T()],A.prototype,"_schedSel",2);D([T()],A.prototype,"_schedDrafts",2);D([T()],A.prototype,"_schedNotice",2);D([T()],A.prototype,"_schedGran",2);D([T()],A.prototype,"_schedTarget",2);D([T()],A.prototype,"_modeTab",2);D([T()],A.prototype,"_holidayWeek",2);D([T()],A.prototype,"_holidayNotice",2);D([T()],A.prototype,"_rtOpen",2);D([T()],A.prototype,"_rtRange",2);D([T()],A.prototype,"_rt30",2);D([T()],A.prototype,"_rt30Sel",2);D([T()],A.prototype,"_rtDays",2);D([T()],A.prototype,"_rtDayErr",2);D([T()],A.prototype,"_rtDaysOpen",2);D([T()],A.prototype,"_rtDayLoading",2);D([T()],A.prototype,"_dryRun",2);D([T()],A.prototype,"_dryRunError",2);D([T()],A.prototype,"_dryRunning",2);D([T()],A.prototype,"_cwScan",2);D([T()],A.prototype,"_cwScanning",2);D([T()],A.prototype,"_cwError",2);D([T()],A.prototype,"_execConfirm",2);D([T()],A.prototype,"_execRunning",2);D([T()],A.prototype,"_execLog",2);D([T()],A.prototype,"_restorePreview",2);D([T()],A.prototype,"_restoreError",2);D([T()],A.prototype,"_restoreRunning",2);D([T()],A.prototype,"_restoreLog",2);D([T()],A.prototype,"_execResult",2);D([T()],A.prototype,"_tdArmed",2);D([T()],A.prototype,"_tdRunning",2);D([T()],A.prototype,"_setupTab",2);D([T()],A.prototype,"_tdAsk",2);D([T()],A.prototype,"_tdConfirm",2);D([T()],A.prototype,"_diagText",2);D([T()],A.prototype,"_diagTextHasIds",2);D([T()],A.prototype,"_diagIds",2);D([T()],A.prototype,"_diagStatus",2);D([T()],A.prototype,"_objects",2);D([T()],A.prototype,"_objectsLoading",2);D([T()],A.prototype,"_objectsError",2);D([T()],A.prototype,"_configTab",2);D([T()],A.prototype,"_themeError",2);D([T()],A.prototype,"_schedTab",2);D([T()],A.prototype,"_ns",2);D([T()],A.prototype,"_dpZone",2);D([T()],A.prototype,"_dpRows",2);D([T()],A.prototype,"_dpSaving",2);D([T()],A.prototype,"_dpError",2);D([T()],A.prototype,"_dpNonUniform",2);D([T()],A.prototype,"_dpNotice",2);A=D([si(ks)],A);window.customCards=window.customCards??[];window.customCards.push({type:ks,name:ni,description:"Multi-zone climate view for 1-4 zones with per-mode scheduling, fan timers, and runtime history."});var ic=Object.defineProperty,oc=Object.getOwnPropertyDescriptor,Ne=(e,t,s,n)=>{for(var i=n>1?void 0:n?oc(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&ic(t,s,i),i};let Vt=null;function ac(){return Vt||(Vt=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),Vt}let ie=class extends Se{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(e){let t;try{t=kt(e)}catch{t=e}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...t,type:e.type,prefix:t.prefix??"climate",zones:t.zones??[],weather_entity:t.weather_entity,features:{...t.features,fan_timer:t.features?.fan_timer??[15,30,60],anomaly_alerts:t.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),ac().then(()=>{this._ready=true})}_emit(e){this._config&&(this._config={...this._config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_renderZoneModes(e,t){const s=H(t);return p`<div class="moderow">
      <span>Schedules for</span>
      ${q.map(n=>p`<label
          ><input
            type="checkbox"
            .checked=${s.includes(n)}
            @change=${i=>{const o=this._config?.zones?.[e];if(!o)return;const a=new Set(H(o));i.target.checked?a.add(n):a.delete(n);const l=q.filter(r=>a.has(r));this._setZone(e,{modes:l.length===q.length?void 0:l})}}
          />${te[n]}</label
        >`)}
      ${s.length===0?p`<p class="hint">No schedules: the card never sets this zone's temperature.</p>`:m}
    </div>`}_setZone(e,t){const s=(this._config?.zones??[]).map((n,i)=>i===e?{...n,...t}:n);this._emit({zones:s})}_selector(e,t,s,n){if(!this._ready||!customElements.get("ha-selector")){const i=!!e.entity?.multiple;return p`<input
        .value=${Array.isArray(t)?t.join(", "):typeof t=="string"?t:""}
        placeholder=${n??""}
        @change=${o=>{const a=o.target.value;s(i?a.split(",").map(l=>l.trim()).filter(Boolean):a)}}
      />`}return p`<ha-selector
      .hass=${this.hass}
      .selector=${e}
      .value=${t}
      .label=${n}
      @value-changed=${i=>s(i.detail.value)}
    ></ha-selector>`}_applyLastSeen(e,t,s){const n=this._config?.zones?.[e];n&&(s?this._clearedLastSeen.delete(t):this._clearedLastSeen.add(t),this._setZone(e,{room_sensors:Ei(n.room_sensors,t,s)}))}_renderLastSeenField(e,t,s){const n=!s&&this.hass?ki(this.hass,t):null;return p`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},s??"",i=>this._applyLastSeen(e,t,String(i??"").trim()||null),"Last-seen entity (optional)")}
        ${n?p`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(e,t,n)}
            >
              Use ${n}
            </button>`:m}
      </div>
    `}_renderBulkLastSeen(e){const t=this.hass;return!t||e.every(s=>B(s.room_sensors).length===0)?m:this._bulkLastSeen===null?p`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=Si(e,t,this._clearedLastSeen)}}
      >
        Find last-seen entities
      </button>`:this._bulkLastSeen.length===0?p`<p class="muted">
        No matching last-seen entities for the unassigned room sensors.
        <button class="link" @click=${()=>this._bulkLastSeen=null}>Close</button>
      </p>`:p`
      <div class="bulkpreview">
        <p class="muted">Applying will set:</p>
        ${this._bulkLastSeen.map(s=>p`<p class="bulkrow">${s.sensorEntity} &rarr; ${s.lastSeen}</p>`)}
        <span>
          <button class="link" @click=${()=>this._applyBulkLastSeen()}>Apply</button>
          <button class="link danger" @click=${()=>this._bulkLastSeen=null}>Cancel</button>
        </span>
      </div>
    `}_applyBulkLastSeen(){const e=this._bulkLastSeen??[],t=this.hass;this._bulkLastSeen=null,!(!t||e.length===0)&&this._emit({zones:ka(this._config?.zones??[],e,t,this._clearedLastSeen)})}render(){const e=this._config;if(!e)return m;const t=e.zones??[];return p`
      <div class="ed">
        <h4>Zones (1-4)</h4>
        ${t.map((s,n)=>p`
            <div class="zone">
              <div class="zonehead">
                <span>Zone ${n+1}</span>
                <button
                  class="link danger"
                  @click=${()=>{this._zoneNameErr=new Map,this._emit({zones:(this._config?.zones??[]).filter((i,o)=>o!==n)})}}
                >
                  Remove
                </button>
              </div>
              ${this._selector({entity:{domain:"climate"}},s.entity,i=>this._setZone(n,{entity:String(i??"")}),"Thermostat")}
              <input
                class="namefield"
                .value=${s.name??""}
                placeholder="Display name"
                @change=${i=>{const o=i.target,a=o.value;if(ai.has(C(a))){o.value=this._config?.zones?.[n]?.name??"";const l=new Map(this._zoneNameErr);l.set(n,`"${a}" is reserved for the card's own entities - pick another name.`),this._zoneNameErr=l;return}if(this._zoneNameErr.has(n)){const l=new Map(this._zoneNameErr);l.delete(n),this._zoneNameErr=l}this._setZone(n,{name:a})}}
              />
              ${this._zoneNameErr.has(n)?p`<p class="bad">${this._zoneNameErr.get(n)}</p>`:m}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},B(s.room_sensors).map(i=>i.entity),i=>{const o=(i??[]).filter(Boolean),a=new Map(B(this._config?.zones?.[n]?.room_sensors).map(l=>[l.entity,l]));this._setZone(n,{room_sensors:o.map(l=>Xt(a.get(l)??{entity:l}))})},"Room sensors")}
              ${B(s.room_sensors).map(i=>p`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[i.entity]?.attributes.friendly_name??i.entity}</span
                    >
                    <input
                      .value=${i.name??""}
                      placeholder="Label on card (optional)"
                      @change=${o=>{const a=o.target.value.trim();this._setZone(n,{room_sensors:B(this._config?.zones?.[n]?.room_sensors).map(l=>Xt(l.entity===i.entity?{...l,name:a||void 0}:l))})}}
                    />
                  </label>
                  ${this._renderLastSeenField(n,i.entity,i.last_seen)}
                `)}
              ${this._renderZoneModes(n,s)}
              ${this._selector({entity:{domain:"sensor",device_class:"power"}},s.power_entity??"",i=>{const o=typeof i=="string"?i.trim():"";this._setZone(n,{power_entity:o||void 0})},"Power sensor (optional)")}
              ${this._selector({entity:{domain:["input_boolean","binary_sensor"]}},s.guard_entity??"",i=>{const o=typeof i=="string"?i.trim():"";this._setZone(n,{guard_entity:o||void 0})},"Guard entity (optional)")}
              ${s.guard_entity?.trim()?p`<p class="muted">
                    While the guard entity is on, the schedule engine stands down for this zone
                    and leaves the thermostat as it is - for an external writer that is not a
                    thermostat preset (a demand-response bump, a presence flag). It resumes at
                    its next trigger once the guard is off.
                  </p>`:m}
              ${s.power_entity?.trim()?p`<p class="muted">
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
                    ${[["power_w","Power above (W)",100],["delta_deg","Room past setpoint (\xB0)",1],["trend_rate","Moving at least (\xB0/h)",.5]].map(([i,o,a])=>p`
                        <label class="fieldrow">
                          <span>${o}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            placeholder=${String(a)}
                            .value=${s.running?.[i]!=null?String(s.running[i]):""}
                            @change=${l=>{const r=l.target.value.trim(),c=r===""?NaN:Number(r),d={...s.running??{}};Number.isFinite(c)&&c>=0?d[i]=c:delete d[i],this._setZone(n,{running:Object.keys(d).length?d:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:m}
            </div>
          `)}
        ${t.length<4?p`<button
              class="link"
              @click=${()=>{const s=this._config?.zones??[];this._emit({zones:[...s,{entity:"",name:`Zone ${s.length+1}`}]})}}
            >
              + Add zone
            </button>`:m}
        ${this._renderBulkLastSeen(t)}

        ${this._selector({entity:{domain:"weather"}},e.weather_entity,s=>this._emit({weather_entity:String(s??"")||void 0}),"Weather entity (outdoor temperature for runtime learning)")}

        <h4>Features</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${(e.features?.fan_timer?.length??0)>0}
            @change=${s=>this._emit({features:{...this._config?.features,fan_timer:s.target.checked?[15,30,60]:[]}})}
          />
          Fan timer buttons (15/30/60)
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.anomaly_alerts??true}
            @change=${s=>this._emit({features:{...this._config?.features,anomaly_alerts:s.target.checked}})}
          />
          Runtime anomaly alerts
        </label>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.eco_preset!==false}
            @change=${s=>{const n=s.target.checked,i={...this._config?.features};n?delete i.eco_preset:i.eco_preset=false,this._emit({features:i})}}
          />
          Stand down while a standby preset is active
        </label>
        ${e.features?.eco_preset!==false?p`
              <label class="fieldrow">
                Standby preset name
                <input
                  .value=${typeof e.features?.eco_preset=="string"?e.features.eco_preset:"eco"}
                  @change=${s=>{const n=s.target,i=n.value.replace(/['"\\]/g,"").trim()||"eco";n.value=i;const o={...this._config?.features};i==="eco"?delete o.eco_preset:o.eco_preset=i,this._emit({features:o})}}
                />
              </label>
              <p class="muted">
                The engine leaves a zone alone while its thermostat reports this preset.
                'eco' is the most common name; other brands may use 'away', 'sleep', or similar - check
                the thermostat's preset list in Home Assistant.
              </p>
            `:p`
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
            @change=${s=>{const n=s.target.checked,i={...this._config?.features};n?i.steering=true:delete i.steering,this._emit({features:i})}}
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
            @change=${s=>{const n=s.target,i=n.value.trim();n.value=i;const o={...this._config?.features};i?o.off_peak_entity=i:delete o.off_peak_entity,delete o.off_peak_offset,this._emit({features:o})}}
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
            @change=${s=>{const n=s.target.value.trim(),i=n===""?NaN:Math.round(Math.min(240,Math.max(1,Number(n)))),o={...this._config?.features};Number.isFinite(i)&&i!==15?o.run_trend_minutes=i:delete o.run_trend_minutes,this._emit({features:o})}}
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
            .value=${ye(e.display).lastSeen}
            @change=${s=>this._emit({display:{...this._config?.display,last_seen:s.target.value}})}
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
            .value=${String(ye(e.display).ageingMs/6e4)}
            @change=${s=>{const n=Number(s.target.value),i={...this._config?.display};Number.isFinite(n)&&n>0?i.ageing_minutes=n:delete i.ageing_minutes,this._emit({display:i})}}
          />
        </label>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(ye(e.display).staleMs/36e5)}
            @change=${s=>{const n=Number(s.target.value),i={...this._config?.display};Number.isFinite(n)&&n>0?i.stale_hours=n:delete i.stale_hours,this._emit({display:i})}}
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
            @change=${s=>{const n=s.target.value;this._emit({units:n==="C"||n==="F"?n:void 0})}}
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
            @change=${s=>{const n=s.target,i=C(n.value)||"climate";n.value=i,this._emit({prefix:i})}}
          />
        </label>
      </div>
    `}};ie.styles=$t`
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
  `;Ne([xs({attribute:false})],ie.prototype,"hass",2);Ne([T()],ie.prototype,"_config",2);Ne([T()],ie.prototype,"_ready",2);Ne([T()],ie.prototype,"_bulkLastSeen",2);Ne([T()],ie.prototype,"_zoneNameErr",2);ie=Ne([si(ii)],ie);const rc=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return ie}},Symbol.toStringTag,{value:"Module"}));export{A as MzcsCard};
