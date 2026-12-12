"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ge=globalThis,Gt=Ge.ShadowRoot&&(Ge.ShadyCSS===void 0||Ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vt=Symbol(),ms=new WeakMap;let yn=class{constructor(t,s,n){if(this._$cssResult$=true,n!==Vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(Gt&&t===void 0){const n=s!==void 0&&s.length===1;n&&(t=ms.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ms.set(s,t))}return t}toString(){return this.cssText}};const xi=e=>new yn(typeof e=="string"?e:e+"",void 0,Vt),ct=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((n,i,o)=>n+(a=>{if(a._$cssResult$===true)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new yn(s,e,Vt)},ki=(e,t)=>{if(Gt)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const n=document.createElement("style"),i=Ge.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=s.cssText,e.appendChild(n)}},fs=Gt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const n of t.cssRules)s+=n.cssText;return xi(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Si,defineProperty:Ei,getOwnPropertyDescriptor:zi,getOwnPropertyNames:Ai,getOwnPropertySymbols:Ti,getPrototypeOf:Di}=Object,dt=globalThis,gs=dt.trustedTypes,Mi=gs?gs.emptyScript:"",Ci=dt.reactiveElementPolyfillSupport,Ee=(e,t)=>e,tt={toAttribute(e,t){switch(t){case Boolean:e=e?Mi:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},Jt=(e,t)=>!Si(e,t),_s={attribute:true,type:String,converter:tt,reflect:false,useDefault:false,hasChanged:Jt};Symbol.metadata??=Symbol("metadata"),dt.litPropertyMetadata??=new WeakMap;let pe=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=_s){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,s);i!==void 0&&Ei(this.prototype,t,i)}}static getPropertyDescriptor(t,s,n){const{get:i,set:o}=zi(this.prototype,t)??{get(){return this[s]},set(a){this[s]=a}};return{get:i,set(a){const l=i?.call(this);o?.call(this,a),this.requestUpdate(t,l,n)},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??_s}static _$Ei(){if(this.hasOwnProperty(Ee("elementProperties")))return;const t=Di(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ee("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(Ee("properties"))){const s=this.properties,n=[...Ai(s),...Ti(s)];for(const i of n)this.createProperty(i,s[i])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[n,i]of s)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[s,n]of this.elementProperties){const i=this._$Eu(s,n);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)s.unshift(fs(i))}else t!==void 0&&s.push(fs(t));return s}static _$Eu(t,s){const n=s.attribute;return n===false?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const n of s.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ki(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,n){this._$AK(t,n)}_$ET(t,s){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===true){const o=(n.converter?.toAttribute!==void 0?n.converter:tt).toAttribute(s,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,s){const n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=n.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:tt;this._$Em=i;const l=a.fromAttribute(s,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,s,n,i=false,o){if(t!==void 0){const a=this.constructor;if(i===false&&(o=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??Jt)(o,s)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,s,n)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(t,s,{useDefault:n,reflect:i,wrapped:o},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??s??this[t]),o!==true||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(s=void 0),this._$AL.set(t,s)),i===true&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,o]of n){const{wrapped:a}=o,l=this[i];a!==true||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(s)):this._$EM()}catch(n){throw t=false,this._$EM(),n}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return true}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};pe.elementStyles=[],pe.shadowRootOptions={mode:"open"},pe[Ee("elementProperties")]=new Map,pe[Ee("finalized")]=new Map,Ci?.({ReactiveElement:pe}),(dt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Xt=globalThis,ys=e=>e,st=Xt.trustedTypes,bs=st?st.createPolicy("lit-html",{createHTML:e=>e}):void 0,bn="$lit$",J=`lit$${Math.random().toFixed(9).slice(2)}$`,wn="?"+J,Oi=`<${wn}>`,de=document,De=()=>de.createComment(""),Me=e=>e===null||typeof e!="object"&&typeof e!="function",Qt=Array.isArray,Ri=e=>Qt(e)||typeof e?.[Symbol.iterator]=="function",_t=`[ 	
\f\r]`,ve=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ws=/-->/g,$s=/>/g,se=RegExp(`>|${_t}(?:([^\\s"'>=/]+)(${_t}*=${_t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vs=/'/g,xs=/"/g,$n=/^(?:script|style|textarea|title)$/i,vn=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),h=vn(1),ne=vn(2),_e=Symbol.for("lit-noChange"),f=Symbol.for("lit-nothing"),ks=new WeakMap,ae=de.createTreeWalker(de,129);function xn(e,t){if(!Qt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return bs!==void 0?bs.createHTML(t):t}const Ni=(e,t)=>{const s=e.length-1,n=[];let i,o=t===2?"<svg>":t===3?"<math>":"",a=ve;for(let l=0;l<s;l++){const r=e[l];let c,d,p=-1,u=0;for(;u<r.length&&(a.lastIndex=u,d=a.exec(r),d!==null);)u=a.lastIndex,a===ve?d[1]==="!--"?a=ws:d[1]!==void 0?a=$s:d[2]!==void 0?($n.test(d[2])&&(i=RegExp("</"+d[2],"g")),a=se):d[3]!==void 0&&(a=se):a===se?d[0]===">"?(a=i??ve,p=-1):d[1]===void 0?p=-2:(p=a.lastIndex-d[2].length,c=d[1],a=d[3]===void 0?se:d[3]==='"'?xs:vs):a===xs||a===vs?a=se:a===ws||a===$s?a=ve:(a=se,i=void 0);const m=a===se&&e[l+1].startsWith("/>")?" ":"";o+=a===ve?r+Oi:p>=0?(n.push(c),r.slice(0,p)+bn+r.slice(p)+J+m):r+J+(p===-2?l:m)}return[xn(e,o+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class Ce{constructor({strings:t,_$litType$:s},n){let i;this.parts=[];let o=0,a=0;const l=t.length-1,r=this.parts,[c,d]=Ni(t,s);if(this.el=Ce.createElement(c,n),ae.currentNode=this.el.content,s===2||s===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=ae.nextNode())!==null&&r.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(bn)){const u=d[a++],m=i.getAttribute(p).split(J),g=/([.?@])?(.*)/.exec(u);r.push({type:1,index:o,name:g[2],strings:m,ctor:g[1]==="."?Li:g[1]==="?"?Fi:g[1]==="@"?Pi:ut}),i.removeAttribute(p)}else p.startsWith(J)&&(r.push({type:6,index:o}),i.removeAttribute(p));if($n.test(i.tagName)){const p=i.textContent.split(J),u=p.length-1;if(u>0){i.textContent=st?st.emptyScript:"";for(let m=0;m<u;m++)i.append(p[m],De()),ae.nextNode(),r.push({type:2,index:++o});i.append(p[u],De())}}}else if(i.nodeType===8)if(i.data===wn)r.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(J,p+1))!==-1;)r.push({type:7,index:o}),p+=J.length-1}o++}}static createElement(t,s){const n=de.createElement("template");return n.innerHTML=t,n}}function ye(e,t,s=e,n){if(t===_e)return t;let i=n!==void 0?s._$Co?.[n]:s._$Cl;const o=Me(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(false),o===void 0?i=void 0:(i=new o(e),i._$AT(e,s,n)),n!==void 0?(s._$Co??=[])[n]=i:s._$Cl=i),i!==void 0&&(t=ye(e,i._$AS(e,t.values),i,n)),t}class Ii{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:n}=this._$AD,i=(t?.creationScope??de).importNode(s,true);ae.currentNode=i;let o=ae.nextNode(),a=0,l=0,r=n[0];for(;r!==void 0;){if(a===r.index){let c;r.type===2?c=new Fe(o,o.nextSibling,this,t):r.type===1?c=new r.ctor(o,r.name,r.strings,this,t):r.type===6&&(c=new Wi(o,this,t)),this._$AV.push(c),r=n[++l]}a!==r?.index&&(o=ae.nextNode(),a++)}return ae.currentNode=de,i}p(t){let s=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,s),s+=n.strings.length-2):n._$AI(t[s])),s++}}class Fe{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,n,i){this.type=2,this._$AH=f,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??true}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=ye(this,t,s),Me(t)?t===f||t==null||t===""?(this._$AH!==f&&this._$AR(),this._$AH=f):t!==this._$AH&&t!==_e&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ri(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==f&&Me(this._$AH)?this._$AA.nextSibling.data=t:this.T(de.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Ce.createElement(xn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(s);else{const o=new Ii(i,this),a=o.u(this.options);o.p(s),this.T(a),this._$AH=o}}_$AC(t){let s=ks.get(t.strings);return s===void 0&&ks.set(t.strings,s=new Ce(t)),s}k(t){Qt(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let n,i=0;for(const o of t)i===s.length?s.push(n=new Fe(this.O(De()),this.O(De()),this,this.options)):n=s[i],n._$AI(o),i++;i<s.length&&(this._$AR(n&&n._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const n=ys(t).nextSibling;ys(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class ut{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,n,i,o){this.type=1,this._$AH=f,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=f}_$AI(t,s=this,n,i){const o=this.strings;let a=false;if(o===void 0)t=ye(this,t,s,0),a=!Me(t)||t!==this._$AH&&t!==_e,a&&(this._$AH=t);else{const l=t;let r,c;for(t=o[0],r=0;r<o.length-1;r++)c=ye(this,l[n+r],s,r),c===_e&&(c=this._$AH[r]),a||=!Me(c)||c!==this._$AH[r],c===f?t=f:t!==f&&(t+=(c??"")+o[r+1]),this._$AH[r]=c}a&&!i&&this.j(t)}j(t){t===f?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Li extends ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===f?void 0:t}}class Fi extends ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==f)}}class Pi extends ut{constructor(t,s,n,i,o){super(t,s,n,i,o),this.type=5}_$AI(t,s=this){if((t=ye(this,t,s,0)??f)===_e)return;const n=this._$AH,i=t===f&&n!==f||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==f&&(n===f||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class Wi{constructor(t,s,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){ye(this,t)}}const ji=Xt.litHtmlPolyfillSupport;ji?.(Ce,Fe),(Xt.litHtmlVersions??=[]).push("3.3.3");const Hi=(e,t,s)=>{const n=s?.renderBefore??t;let i=n._$litPart$;if(i===void 0){const o=s?.renderBefore??null;n._$litPart$=i=new Fe(t.insertBefore(De(),o),o,void 0,s??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const es=globalThis;class fe extends pe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Hi(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return _e}}fe._$litElement$=true,fe.finalized=true,es.litElementHydrateSupport?.({LitElement:fe});const Ui=es.litElementPolyfillSupport;Ui?.({LitElement:fe});(es.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const kn=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Bi={attribute:true,type:String,converter:tt,reflect:false,hasChanged:Jt},Ki=(e=Bi,t,s)=>{const{kind:n,metadata:i}=s;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),n==="setter"&&((e=Object.create(e)).wrapped=true),o.set(s.name,e),n==="accessor"){const{name:a}=s;return{set(l){const r=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,r,e,true,l)},init(l){return l!==void 0&&this.C(a,void 0,e,l),l}}}if(n==="setter"){const{name:a}=s;return function(l){const r=this[a];t.call(this,l),this.requestUpdate(a,r,e,true,l)}}throw Error("Unsupported decorator location: "+n)};function ts(e){return(t,s)=>typeof s=="object"?Ki(e,t,s):((n,i,o)=>{const a=i.hasOwnProperty(o);return i.constructor.createProperty(o,n),a?Object.getOwnPropertyDescriptor(i,o):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function x(e){return ts({...e,state:true,attribute:false})}const Sn="0.8.0-beta.3",ss="multizone-climate-scheduler-card",En="Multi-Zone Climate Scheduler Card",zn=`${ss}-editor`;function H(e){return(e??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t&&typeof t.entity=="string"&&t.entity!=="").map(t=>{const s=t.last_seen;if(!("last_seen"in t))return t;if(typeof s=="string"&&s.trim()&&s.length<=255){const o=s.trim();return o===s?t:{...t,last_seen:o}}const{last_seen:n,...i}=t;return i})}function Nt(e){const t={entity:e.entity};return e.name?.trim()&&(t.name=e.name),typeof e.last_seen=="string"&&e.last_seen.trim()&&(t.last_seen=e.last_seen),t.name||t.last_seen?t:e.entity}const ns=3,An=45;function le(e){const t=e?.last_seen,s=Number(e?.ageing_minutes),n=Number(e?.stale_hours);return{lastSeen:t==="off"||t==="ageing"||t==="always"?t:"always",ageingMs:Number.isFinite(s)&&s>0?s*6e4:An*6e4,staleMs:Number.isFinite(n)&&n>0?n*36e5:ns*36e5}}function Ss(e){return e?.units==="C"?"C":"F"}function qi(e){return typeof e=="string"&&/c/i.test(e)}function ce(e){const t=e?.eco_preset;return t===false?null:typeof t=="string"&&t.trim()?t.trim():"eco"}function U(e){const t=e?.off_peak_entity;return typeof t!="string"||!t.trim()?null:{entity:t.trim()}}function ht(e){if(!e||!Array.isArray(e.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const t=e.zones??[];if(t.length>4)throw new Error("A maximum of 4 zones is supported.");if(e.seasons!==void 0&&!Array.isArray(e.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(e.seasons)&&e.seasons.some(o=>!o||typeof o!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');t.forEach((o,a)=>{if(!o||typeof o!="object")throw new Error(`Zone ${a+1} must be a { entity, name } item.`);if(o.room_sensors!==void 0&&!Array.isArray(o.room_sensors))throw new Error(`Zone ${a+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`)});const s=t.map(o=>({...o,name:typeof o.name=="string"&&o.name.trim()?o.name:o.entity?o.entity.split(".")[1].replace(/_/g," "):"Zone"})),n=e.features?.fan_timer,i=e.features?{...e.features,fan_timer:Array.isArray(n)?n:typeof n=="number"?[n]:void 0}:void 0;return{...e,zones:s,...i?{features:i}:{}}}const is={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},runtime_expected:{domain:"sensor",suffix:"runtime_expected"},runtime_model:{domain:"input_text",suffix:"runtime_model"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},os={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},It=new Set([...Object.values(is).map(e=>e.suffix),...Object.values(os).map(e=>e.suffix)]);function M(e){return e.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function w(e,t,s){const n=is[e];return`${n.domain}.${t}_${s}_${n.suffix}`}function X(e,t,s){return`schedule.${e}_${t}_${s}`}const Lt="_holiday";function Z(e,t,s){return`${X(e,t,s)}${Lt}`}function Zi(e,t){const s=e?.find(n=>n?.name===t);return s?String(s.key):M(t)}function A(e,t){const s=os[e];return`${s.domain}.${t}_${s.suffix}`}function P(e,t){return`${e}_mzcs_${t}`}function Yi(e,t,s){return`automation.${B(e,t,s).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function B(e,t,s){const n=e.charAt(0).toUpperCase()+e.slice(1);return{engine:`${n}: schedule engine`,fan_timer:`${n}: ${s??"?"} fan timer finished`,season_recommender:`${n}: season recommender`,runtime_alert:`${n}: runtime anomaly alert`,runtime_learning:`${n}: runtime learning`,watchdog:`${n}: engine watchdog`,steering:`${n}: comfort steering`}[t]??`${n}: ${t}`}const Gi=Object.entries(os),Vi=Object.entries(is);function Oe(e,t,s,n){const i=e.indexOf(".");if(i<0)return null;const o=e.slice(0,i),a=e.slice(i+1);if(a!==t&&!a.startsWith(`${t}_`))return null;const l=a.slice(t.length+1);for(const[c,d]of Gi)if(o===d.domain&&l===d.suffix)return{cls:c};const r=[...s].sort((c,d)=>d.length-c.length);for(const c of r){if(l!==c&&!l.startsWith(`${c}_`))continue;const d=l.slice(c.length+1);for(const[p,u]of Vi)if(o===u.domain&&d===u.suffix)return{cls:p,zone:c};if(o==="schedule"&&n.includes(d))return{cls:"zone_schedule",zone:c,season:d};if(o==="schedule"&&d.endsWith(Lt)){const p=d.slice(0,-Lt.length);if(n.includes(p))return{cls:"zone_holiday_schedule",zone:c,season:p}}}return null}function Ji(e,t,s){if(!s)return false;const n=`schedule.${t}_`,i=`_${s}`;for(const o of e)if(o.startsWith(n)&&o.endsWith(i)&&o.length>n.length+i.length)return true;return false}const N=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Tn=["monday","tuesday","wednesday","thursday","friday"],Xi=["saturday","sunday"];function Qi(e){const t=[];e.length===0&&t.push("A day needs at least one block.");const s=new Set;for(const n of e)/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)||t.push(`Bad time "${n.time}".`),s.has(n.time)&&t.push(`Duplicate block time ${n.time}.`),s.add(n.time),n.mode==="cool"&&n.cool_temp==null&&t.push(`${n.name}: cool needs cool_temp.`),n.mode==="heat"&&n.heat_temp==null&&t.push(`${n.name}: heat needs heat_temp.`),n.mode==="heat_cool"&&(n.cool_temp==null||n.heat_temp==null)&&t.push(`${n.name}: heat_cool needs both cool_temp and heat_temp.`),n.cool_temp!=null&&n.heat_temp!=null&&n.heat_temp>=n.cool_temp&&t.push(`${n.name}: heat_temp must be below cool_temp.`);return t}function yt(e){return{block:e.name,mode:e.mode,...e.cool_temp!=null?{cool_temp:e.cool_temp}:{},...e.heat_temp!=null?{heat_temp:e.heat_temp}:{}}}function eo(e){const t=Qi(e);if(t.length>0)throw new Error(t.join(" "));const s=[...e].sort((a,l)=>a.time.localeCompare(l.time)),n=s[0],i=s[s.length-1];if(s.length===1)return[{from:"00:00:00",to:"24:00:00",data:yt(n)}];const o=[];n.time!=="00:00"&&o.push({from:"00:00:00",to:`${n.time}:00`,data:yt(i)});for(let a=0;a<s.length;a++){const l=s[a],r=s[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:yt(l)})}return o}function Dn(e,t){if(e==="all"&&t==="all")return N;if(e==="wdwe"&&t==="wd")return Tn;if(e==="wdwe"&&t==="we")return Xi;if(e==="days"&&N.includes(t.toLowerCase()))return[t.toLowerCase()];throw new Error(`Unknown set "${t}" for granularity "${e}".`)}function to(e,t){const s={};for(const[n,i]of Object.entries(t)){const o=eo(i);for(const a of Dn(e,n))s[a]=o}for(const n of N)if(!s[n])throw new Error(`No block set covers ${n}.`);return s}function so(e,t,s){if(e===t)return s;const n=i=>{const o=s[i];if(!o)throw new Error(`Missing set "${i}" for transition ${e}\u2192${t}.`);return o.map(a=>({...a}))};if(e==="all"&&t==="wdwe")return{wd:n("all"),we:n("all")};if(e==="all"&&t==="days")return Object.fromEntries(N.map(i=>[i,n("all")]));if(e==="wdwe"&&t==="days")return Object.fromEntries(N.map(i=>[i,Tn.includes(i)?n("wd"):n("we")]));if(e==="wdwe"&&t==="all")return{all:n("wd")};if(e==="days"&&t==="wdwe")return{wd:n("monday"),we:n("saturday")};if(e==="days"&&t==="all")return{all:n("monday")};throw new Error(`Unsupported transition ${e}\u2192${t}.`)}const be="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function as(e){return`{${e.map(t=>`${no(t.name)}: '${t.key}'`).join(", ")}}`}function no(e){return e.includes("'")?`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`:`'${e}'`}function Re(e){if(Array.isArray(e))return`[${e.map(Re).join(",")}]`;if(e!==null&&typeof e=="object"){const t=e;return`{${Object.keys(t).sort().map(s=>`${JSON.stringify(s)}:${Re(t[s])}`).join(",")}}`}return JSON.stringify(e)}function io(e){const t=Re(e);let s=5381;for(let n=0;n<t.length;n++)s=(s<<5)+s+t.charCodeAt(n)>>>0;return s.toString(16).padStart(8,"0")}const Mn=/\[mzcs-sig:([0-9a-f]{8})\]/;function Ne(e){const t=typeof e=="string"?e.match(Mn):null;return t?t[1]:null}function Ie(e){const t=String(e.description??"").replace(Mn,"").trimEnd();return io({...e,description:t})}function we(e){const t=Ie(e);return{...e,description:`${String(e.description??"")} [mzcs-sig:${t}]`}}function oo(e,t,s,n,i="eco",o=null,a=false,l="F"){const r=d=>Ne(d.description),c={[P(e,"engine")]:r(On(e,t,s,i,o,a)),[P(e,"watchdog")]:r(Ln(e)),[P(e,"runtime_learning")]:r(In(e,t,l)),[P(e,"runtime_alert")]:r(Fn(e,t))};a&&(c[P(e,"steering")]=r(Nn(e,t,s,i,o,l)));for(const d of t)c[P(e,`fan_timer_${d.slug}`)]=r(Rn(e,d,n));return c}const ao="season ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",ro=`{{ ${ao} }}`,nt=e=>`'schedule.${e}_' ~ repeat.item.zone ~ '_' ~ season`;function it(e){return e===null?"":e.replace(/['"\\]/g,"").trim()}function Cn(e,t,s){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${t}', 'on') and ((states('${s}') | as_datetime) is none or (states('${s}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${nt(e)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${nt(e)} }}`}}}function lo(e,t){const s={resolve:null,schedExpr:nt(e),step:{alias:"Compute the applied-block marker",variables:{mark:ro}},coolExpr:"{{ blk_cool }}",heatExpr:"{{ blk_heat }}",singleExpr:"{{ blk_heat if blk_mode == 'heat' else (blk_cool if blk_cool is not none else blk_heat) }}",markerExpr:"mark"},n=it(t);if(!n)return s;const i=A("off_peak_paused_on",e);return{...s,resolve:Cn(e,n,i),schedExpr:"sched"}}function co(e,t,s){const n=s.map(i=>` and ${i}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${e} != states(repeat.item.marker)${t}${n} }}`}function On(e,t,s,n="eco",i=null,o=false){const a=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=a===null?"":a==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${a}' preset is active.`,r=a===null?"Skip when zone disabled, already applied, or no block data":a==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",c=a===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${a}'`,d=lo(e,i),p=t.flatMap(b=>s.map(C=>X(e,b.slug,C.key))),u=d.resolve?t.flatMap(b=>s.map(C=>Z(e,b.slug,C.key))):[],m=t.map(b=>w("zone_enabled",e,b.slug)),g=as(s),E=d.resolve?' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule. Nothing is offset.':" On off-peak days (per the configured entity) applied setpoints shift toward comfort by the off-peak offset helper.",y=o?" Comfort steering owns a zone while its room-override timer is active; this engine skips it until the steering automation reverts.":"",S=t.some(b=>b.guard),_=S?" A zone stands down while its guard entity is on.":"";return we({id:P(e,"engine"),alias:B(e,"engine"),description:`${be} Applies the active season's schedule block to each ENABLED zone at block transitions. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${l} heat_cool blocks apply dual setpoints.${E}${y}${_}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...p,...u],alias:"Any zone schedule changed"},{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:A("season_select",e),alias:"Season changed"},{trigger:"state",entity_id:m,to:"on",alias:"Zone re-enabled"},...o?[{trigger:"state",entity_id:t.map(b=>w("applied_block_marker",e,b.slug)),to:"",alias:"Steering released a zone"}]:[]],conditions:[],actions:[{alias:"Resolve the active season key",variables:{season:`{{ ${g}.get(states('${A("season_select",e)}'), states('${A("season_select",e)}') | lower) }}`}},{alias:"Apply per zone",repeat:{for_each:t.map(b=>({zone:b.slug,climate:b.climate,marker:w("applied_block_marker",e,b.slug),enabled:w("zone_enabled",e,b.slug),...d.resolve?{holiday_source:w("holiday_source",e,b.slug)}:{},...o?{override_timer:w("room_override_timer",e,b.slug)}:{},...b.guard?{guard:b.guard}:{}})),sequence:[...d.resolve?[d.resolve]:[],{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${d.schedExpr}, 'block') }}`,blk_mode:`{{ state_attr(${d.schedExpr}, 'mode') }}`,blk_cool:`{{ state_attr(${d.schedExpr}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${d.schedExpr}, 'heat_temp') }}`}},...d.step?[d.step]:[],{alias:r,condition:"template",value_template:co(d.markerExpr,c,[...o?["not (is_state(repeat.item.override_timer, 'active') and blk_mode == 'cool' and is_state(repeat.item.climate, 'cool'))"]:[],...S?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[]])},{alias:"Apply the block (dual range, off, or single target)",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ blk_mode == 'heat_cool' }}"}],sequence:[{alias:"Apply heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:d.coolExpr,target_temp_low:d.heatExpr,hvac_mode:"heat_cool"}}]},{conditions:[{condition:"template",value_template:"{{ blk_mode == 'off' }}"}],sequence:[{alias:"Turn the zone off",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"off"}}]},{conditions:[{condition:"template",value_template:"{{ blk_cool is not none or blk_heat is not none }}"}],sequence:[{alias:"Set the mode first when the thermostat is not already in it",if:[{condition:"template",value_template:"{{ blk_mode is not none and not is_state(repeat.item.climate, blk_mode) }}"}],then:[{alias:"Switch the mode",action:"climate.set_hvac_mode",target:{entity_id:"{{ repeat.item.climate }}"},data:{hvac_mode:"{{ blk_mode }}"}},{alias:"Wait for the thermostat to report the new mode",wait_template:"{{ is_state(repeat.item.climate, blk_mode) }}",timeout:"00:00:15",continue_on_timeout:true}]},{alias:"Apply single target (temperature only)",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:d.singleExpr}}]}],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:`{{ ${d.markerExpr} }}`}}]}}]})}function Rn(e,t,s){return we({id:P(e,`fan_timer_${t.slug}`),alias:B(e,"fan_timer",t.name),description:`${be} Turns the ${t.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:w("fan_timer",e,t.slug)},alias:`${t.name} fan timer finished`}],conditions:s?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:s,state:"off"}]:[],actions:[{alias:`Turn the ${t.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${it(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${it(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function Nn(e,t,s,n="eco",i=null,o="F"){const a=n===null?null:n.replace(/['"\\]/g,"").trim()||"eco",l=o==="C"?{lo:10,hi:35,smin:20,smax:29,moff:3}:{lo:50,hi:95,smin:68,smax:85,moff:5},r=it(i),c=r?Cn(e,r,A("off_peak_paused_on",e)):null,d=c?"sched":nt(e),p=a===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${a}'`,u=_=>w("room_override_timer",e,_.slug),m=_=>`states(${_}) | float(-999) > -900 and states[${_}] is not none and now() - states[${_}].last_reported < timedelta(hours=3) and (repeat.item.seens.get(${_}) is none or ((states(repeat.item.seens.get(${_})) | as_datetime) is not none and now() - (states(repeat.item.seens.get(${_})) | as_datetime) < timedelta(hours=3)))`,g=t.filter(_=>(_.rooms??[]).length>0),E=[...new Set(g.flatMap(_=>(_.rooms??[]).map(b=>b.entity)))],y=`{${t.map(_=>`'${u(_)}': '${w("applied_block_marker",e,_.slug)}'`).join(", ")}}`,S=A("season_select",e);return we({id:P(e,"steering"),alias:B(e,"steering"),description:`${be} Drives a zone's thermostat so the SELECTED ROOM reaches the override target while the room-override timer runs (cool only). Commanded setpoint = thermostat reading minus how far the room is above target, clamped to the steering band and to the max offset from the scheduled block. When the timer ends or is cancelled, the applied-block marker is cleared so the schedule engine re-asserts the block on its next trigger.`,mode:"queued",max:25,triggers:[...E.length?[{trigger:"state",entity_id:E,alias:"A steered room reading changed"}]:[],...g.length?[{trigger:"state",entity_id:g.map(_=>w("sensor_schedule",e,_.slug)),alias:"A daypart boundary passed"}]:[],{trigger:"state",entity_id:t.map(_=>u(_)),to:"active",alias:"An override started"},...t.map(_=>({trigger:"event",event_type:"timer.finished",event_data:{entity_id:u(_)},alias:`${_.name} override timer finished`})),...t.map(_=>({trigger:"event",event_type:"timer.cancelled",event_data:{entity_id:u(_)},alias:`${_.name} override cancelled`})),{trigger:"time_pattern",minutes:"/5",alias:"Safety tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"Revert on a timer event, steer otherwise",choose:[{conditions:[{condition:"template",value_template:"{{ trigger.platform == 'event' }}"}],sequence:[{alias:"Resolve which zone's override ended",variables:{marker:`{{ ${y}.get(trigger.event.data.entity_id) }}`}},{alias:"Only timers this card manages",condition:"template",value_template:"{{ marker is not none }}"},{alias:"Clear the applied-block marker so the engine re-asserts the schedule",action:"input_text.set_value",target:{entity_id:"{{ marker }}"},data:{value:""}}]}],default:[{alias:"Resolve the active season key",variables:{season:`{{ ${as(s)}.get(states('${S}'), states('${S}') | lower) }}`}},{alias:"Steer each zone with an active override",repeat:{for_each:g.map(_=>({zone:_.slug,climate:_.climate,timer:u(_),select:w("target_room_select",e,_.slug),target:w("steer_target",e,_.slug),enabled:w("zone_enabled",e,_.slug),sensor_schedule:w("sensor_schedule",e,_.slug),...c?{holiday_source:w("holiday_source",e,_.slug)}:{},rooms:Object.fromEntries((_.rooms??[]).map(b=>[b.label,b.entity])),labels:Object.fromEntries((_.rooms??[]).map(b=>[b.entity,b.label])),seens:Object.fromEntries((_.rooms??[]).filter(b=>b.seen).map(b=>[b.entity,b.seen]))})),sequence:[...c?[c]:[],{alias:"Resolve this zone's steering inputs",variables:{room:"{{ repeat.item.rooms.get(states(repeat.item.select)) }}",blk_mode:`{{ state_attr(${d}, 'mode') }}`,blk_cool:`{{ state_attr(${d}, 'cool_temp') }}`,dp_label:"{{ repeat.item.labels.get(state_attr(repeat.item.sensor_schedule, 'sensor')) }}",dp_room:"{{ repeat.item.rooms.get(dp_label) }}",dp_fresh:`{{ dp_room is not none and ${m("dp_room")} }}`}},{alias:"Daypart pilot - start the scheduled steer when no override is running",choose:[{conditions:[{condition:"template",value_template:`{{ dp_label is not none and is_state(repeat.item.timer, 'idle') and is_state(repeat.item.enabled, 'on') and blk_mode == 'cool' and blk_cool is not none and blk_cool | float(0) >= ${l.lo} and blk_cool | float(0) <= ${l.hi} and dp_fresh${p} }}`}],sequence:[{alias:"Point the zone at the daypart room",continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ dp_label }}"}},{alias:"Target the scheduled setpoint at that room",continue_on_error:true,action:"input_number.set_value",target:{entity_id:"{{ repeat.item.target }}"},data:{value:"{{ blk_cool | float }}"}},{alias:"Run the override until the daypart ends",continue_on_error:true,action:"timer.start",target:{entity_id:"{{ repeat.item.timer }}"},data:{duration:"{{ [ ((state_attr(repeat.item.sensor_schedule, 'next_event') - now()).total_seconds() | int) if state_attr(repeat.item.sensor_schedule, 'next_event') is not none else 1800, 300 ] | max }}"}}]}],default:[]},{alias:"Cancel the override if its zone was disabled mid-override",choose:[{conditions:[{condition:"template",value_template:"{{ is_state(repeat.item.timer, 'active') and not is_state(repeat.item.enabled, 'on') }}"}],sequence:[{alias:"Cancel this override - the kill switch outranks steering",continue_on_error:true,action:"timer.cancel",target:{entity_id:"{{ repeat.item.timer }}"}}]}],default:[]},{alias:"Steer only an enabled zone with an active override on a cooling block",condition:"template",value_template:`{{ is_state(repeat.item.timer, 'active') and is_state(repeat.item.enabled, 'on') and room is not none and blk_mode == 'cool' and blk_cool is not none${p} }}`},{alias:"Read the room, the thermostat and the target",variables:{t_room:"{{ states(room) | float(-999) }}",room_fresh:`{{ ${m("room")} }}`,t_thermo:"{{ state_attr(repeat.item.climate, 'current_temperature') }}",t_target:"{{ states(repeat.item.target) | float(-999) }}"}},{alias:"Refuse stale or unreadable inputs - the last commanded value stands",condition:"template",value_template:"{{ room_fresh and t_target > -900 and t_thermo is not none and state_attr(repeat.item.climate, 'temperature') is not none }}"},{alias:"Compute the commanded setpoint, clamped to the band and the block offset",variables:{smin:`{{ states('${A("steer_min_setpoint",e)}') | float(${l.smin}) }}`,smax:`{{ states('${A("steer_max_setpoint",e)}') | float(${l.smax}) }}`,moff:`{{ states('${A("steer_max_offset",e)}') | float(${l.moff}) }}`,commanded:"{{ [ [ [ [ (t_thermo | float) - (t_room - t_target), (blk_cool | float) - moff ] | max, (blk_cool | float) + moff ] | min, smin ] | max, smax ] | min | round(1) }}"}},{alias:"Skip a write smaller than half a degree",condition:"template",value_template:"{{ (commanded - (state_attr(repeat.item.climate, 'temperature') | float(-999))) | abs >= 0.5 }}"},{alias:"Steer the zone toward the target room",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ commanded }}"}}]}}]}]})}const ze="{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";function In(e,t,s="F"){const n=s==="C"?"((t_raw | float) - 24) / 5":"((t_raw | float) - 75) / 10",i=ze+`{% set season = states('${A("season_select",e)}') %}{% set reset = m.get('s', '') != '' and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ${n} %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}`;return we({id:P(e,"runtime_learning"),alias:B(e,"runtime_learning"),description:`${be} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Read today's outdoor mean and the tuning helpers",variables:{t_raw:`{{ states('sensor.${e}_outdoor_daily_mean') }}`,lam:`{{ 1 - 2 / ((states('${A("runtime_learn_days",e)}') | float(30)) + 1) }}`,margin:`{{ states('${A("runtime_alert_margin",e)}') | float(20) }}`,today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Skip the night when the outdoor mean is unavailable",condition:"template",value_template:"{{ is_number(t_raw) }}"},{alias:"Score and update each zone",repeat:{for_each:t.map(o=>({name:o.name,model:w("runtime_model",e,o.slug),runtime:w("runtime_today",e,o.slug)})),sequence:[{alias:"Skip a day already learned, or a runtime that is unknown",condition:"template",value_template:ze+"{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}"},{alias:"Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",continue_on_error:true,action:"input_text.set_value",target:{entity_id:"{{ repeat.item.model }}"},data:{value:i}}]}}]})}function Ln(e){const t="automation."+B(e,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return we({id:P(e,"watchdog"),alias:B(e,"watchdog"),description:`${be} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:t,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function Fn(e,t){const s=ze+"{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";return we({id:P(e,"runtime_alert"),alias:B(e,"runtime_alert"),description:`${be} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:59:00",alias:"After the nightly close"}],conditions:[],actions:[{alias:"Today's date",variables:{today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Check each zone",repeat:{for_each:t.map(n=>({name:n.name,slug:n.slug,model:w("runtime_model",e,n.slug)})),sequence:[{alias:"Read the zone's verdict",variables:{verdict:ze+"{{ m.get('a', '') }}",learned:ze+"{{ m.get('d', '') }}"}},{alias:"Only tonight, and only when the close raised something",condition:"template",value_template:"{{ learned == today and verdict != '' }}"},{alias:"Notify",action:"persistent_notification.create",data:{notification_id:`${e}_runtime_{{ repeat.item.slug }}`,title:"{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",message:s+"{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}"}}]}}]})}const rs=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],re="Weekday rows",Y="Custom";function Pn(e){return typeof e=="string"&&rs.includes(e)}function Wn(e){return Pn(e)&&e!==Y}function me(e){return Pn(e)&&e!==re}const Es=e=>{if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null},zs=e=>e&&typeof e.block=="string"&&e.block!==""?e.block:null;function uo(e){const t=e.offPeakActive&&me(e.source)&&zs(e.holiday)!==null,s=(t?e.holiday:e.season)??{},n=zs(s);if(n===null)return{holidayRows:t,block:null,setpoint:null};const i=typeof s.mode=="string"?s.mode:"cool";if(i==="off"||i==="heat_cool")return{holidayRows:t,block:n,setpoint:null};const o=Es(s.cool_temp),a=Es(s.heat_temp);return{holidayRows:t,block:n,setpoint:i==="heat"?a:o??a}}const jn={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function ho(e,t){return e===Y?null:e==="Weekend rows"?"saturday":jn[String(e??"")]??t}function po(e,t){if(!Wn(t))return null;const s=o=>(o??[]).map(a=>({...a,data:{...a.data}}));if(t===re){const o={};for(const a of N)o[a]=s(e[a]);return o}const n=t==="Weekend rows"?"saturday":jn[t],i={};for(const o of N)i[o]=s(e[n]);return i}function mo(e,t){const s=n=>JSON.stringify(N.map(i=>[...n[i]??[]].map(o=>({from:o.from,to:o.to,data:fo(o.data??{})})).sort((o,a)=>o.from.localeCompare(a.from))));return s(e)===s(t)}function fo(e){return Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]]))}const Ft="mzcs",As="r1";function Pt(e){const t=new Set(["thermostat"]),s=new Set,n=[];for(const i of H(e)){if(s.has(i.entity))continue;s.add(i.entity);let o=i.name??i.entity;t.has(o.trim().toLowerCase())&&(o=i.entity),t.add(o.trim().toLowerCase()),n.push({label:o,entity:i.entity,...i.last_seen?{seen:i.last_seen}:{}})}return n}function go(e){const t=e==="C";return[{cls:"season_confirm_days",min:1,max:14,step:1,initial:3},{cls:"season_dwell_days",min:1,max:60,step:1,initial:14},t?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},t?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:20,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30}]}function _o(e){const t=e==="C";return[{cls:"override_minutes",min:15,max:240,step:15,initial:60},t?{cls:"steer_min_setpoint",min:10,max:27,step:1,initial:20}:{cls:"steer_min_setpoint",min:50,max:80,step:1,initial:68},t?{cls:"steer_max_setpoint",min:21,max:35,step:1,initial:29}:{cls:"steer_max_setpoint",min:70,max:95,step:1,initial:85},t?{cls:"steer_max_offset",min:1,max:6,step:1,initial:3}:{cls:"steer_max_offset",min:1,max:10,step:1,initial:5}]}const yo=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function Ts(e){return to(e.granularity,e.sets)}function bo(e){e.forEach((t,s)=>{if(typeof t?.name=="string")return;const n=t?.key!=null?` (key: ${String(t.key)})`:"";throw new Error(`Season ${s+1}${n} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function wo(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{const o=String(n?.key),a=s.get(o)??[];a.push({s:n,i}),s.set(o,a)});for(const[n,i]of s){if(i.length<2)continue;if(i.every(({s:a})=>a?.key==null||String(a.key).trim()==="")){const[a]=i,l=typeof a.s?.name=="string"&&a.s.name.trim(),r=l?`"${a.s.name}"`:`at position ${a.i+1}`,c=(l?a.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${a.i+1}`;throw new Error(`${i.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${c}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${i.length} seasons share the key "${n}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function $o(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{if(typeof n?.name!="string")return;const o=s.get(n.name);if(o!==void 0)throw new Error(`Seasons ${o+1} and ${i+1} share the display name "${n.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);s.set(n.name,i)})}function vo(e,t){const s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const n of e){if(n.id.startsWith("automation:")||s.test(n.id))continue;const i=t.seasons.find(a=>a?.key!=null&&!/^[a-z0-9_]+$/.test(String(a.key))),o=/^[a-z0-9_]+$/.test(t.prefix)?i?`The season key "${String(i.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${t.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${n.id}" is not an entity id Home Assistant can create. ${o}`)}}function xe(e){bo(e.seasons),wo(e.seasons,e.zones.length),$o(e.seasons,e.zones.length);const t=[],s=e.prefix,n=s.charAt(0).toUpperCase()+s.slice(1),i=U(e.features)!==null;for(const u of e.zones){e.features.fan_timer&&t.push({id:w("fan_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} fan`,restore:true}}),t.push({id:w("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:e.features.run_trend_minutes??ot}:{}}}),u.power&&(t.push({id:w("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),t.push({id:w("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} room trend`},meta:{model:"statistics_change",minutes:e.features.run_trend_minutes??ot}})),t.push({id:w("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} runtime today`},meta:{model:"history_stats"}}),t.push({id:w("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),t.push({id:w("runtime_model",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} runtime model`,max:255}}),t.push({id:w("runtime_expected",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} expected runtime`},meta:{model:"runtime_expected"}}),t.push({id:w("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} applied block`,max:255}}),t.push({id:w("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} enabled`}}),e.features.steering&&(t.push({id:w("target_room_select",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(m=>m.label)]}}),t.push({id:w("room_override_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room override`,restore:true}}),t.push({id:w("steer_target",s,u.slug),kind:"helper",spec:(e.units??"F")==="C"?{name:`${n} ${u.name} steer target`,min:10,max:35,step:1}:{name:`${n} ${u.name} steer target`,min:50,max:95,step:1}}),t.push({id:w("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${n} ${u.name} sensor schedule`}}));for(const m of e.seasons){const g=e.schedules[u.slug]?.[m.key];if(!g)throw new Error(`Missing schedule for ${u.slug}/${m.key}.`);t.push({id:X(s,u.slug,m.key),kind:"schedule",spec:{name:`${n} ${u.name} ${m.name}`},meta:{week:Ts(g)}}),i&&t.push({id:Z(s,u.slug,m.key),kind:"schedule",spec:{name:`${n} ${u.name} ${m.name} holiday`},meta:{week:Ts(g)}})}i&&t.push({id:w("holiday_source",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} holiday source`,options:[...rs]}})}t.push({id:A("season_select",s),kind:"helper",spec:{name:`${n} season`,options:e.seasons.map(u=>u.name)}}),t.push({id:A("season_mode",s),kind:"helper",spec:{name:`${n} season mode`,options:["Manual","Semi-auto","Full-auto"]}});for(const u of go(e.units??"F"))t.push({id:A(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(e.features.steering)for(const u of _o(e.units??"F"))t.push({id:A(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(e.zones.some(u=>u.power))for(const u of yo)t.push({id:A(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const o=U(e.features);o&&t.push({id:A("off_peak_paused_on",s),kind:"helper",spec:{name:`${n} off peak paused on`,max:255}}),t.push({id:A("next_block_sensor",s),kind:"template_sensor",spec:{name:`${n} next block`}});const a=e.weather_entity?{}:{conditional:true};t.push({id:A("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${n} outdoor temp`},meta:{source:"weather"},...a}),t.push({id:A("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${n} outdoor daily mean`},meta:{model:"statistics_mean"},...a}),t.push({id:A("theme",s),kind:"helper",spec:{name:`${n} theme`,max:255}});const l=e.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),r=oo(s,l,e.seasons,e.features.fan_guard,ce(e.features),o?.entity??null,e.features.steering,e.units??"F"),c=(u,m)=>{const g=P(s,u);return{id:`automation:${g}`,kind:"automation",spec:{alias:B(s,u,m),sig:r[g]??As}}};if(t.push(c("engine")),t.push(c("watchdog")),t.push(c("runtime_learning")),e.features.anomaly_alerts&&t.push(c("runtime_alert")),e.features.fan_timer)for(const u of e.zones){const m=P(s,`fan_timer_${u.slug}`);t.push({id:`automation:${m}`,kind:"automation",spec:{alias:B(s,"fan_timer",u.name),sig:r[m]??As}})}e.features.steering&&t.push(c("steering"));const d=new Set,p=e.seasons.find(u=>It.has(String(u?.key)));for(const u of t){if(d.has(u.id)){if(p&&u.id.endsWith(`_${String(p.key)}`)){const m=String(p.key),g=typeof p.name=="string"&&p.name?p.name:m;throw new Error(`Season "${g}" uses the key "${m}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${m}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}d.add(u.id)}return vo(t,e),t}function xo(e,t){return Re(e)===Re(t)}function he(e,t){const s={create:[],adopt:[],update:[],delete:[],noop:[]},n=new Map(t.map(o=>[o.id,o])),i=new Set(e.map(o=>o.id));for(const o of e){const a=n.get(o.id);if(a)a.managed?xo(a.spec,o.spec)?s.noop.push({op:"noop",id:o.id,kind:o.kind}):s.update.push({op:"update",id:o.id,kind:o.kind,spec:o.spec,from:a.spec}):s.adopt.push({op:"adopt",id:o.id,kind:o.kind,spec:o.spec});else{if(o.conditional)continue;s.create.push({op:"create",id:o.id,kind:o.kind,spec:o.spec,...o.meta?{meta:o.meta}:{}})}}for(const o of n.values())o.managed&&!i.has(o.id)&&(o.foreignEntry?s.noop.push({op:"noop",id:o.id,kind:o.kind,kept:"foreign integration"}):s.delete.push({op:"delete",id:o.id,kind:o.kind}));return s}function ko(e){return[...e.create,...e.adopt,...e.update,...e.delete]}function je(e){return JSON.stringify([e.create.map(t=>t.id).sort(),e.adopt.map(t=>t.id).sort(),e.update.map(t=>t.id).sort(),e.delete.map(t=>t.id).sort()])}const So=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function Q(){return So.map(e=>({...e}))}function Eo(e,t,s){const n=e.features?.steering===true;return{prefix:e.prefix??"climate",units:e.units==="C"?"C":"F",zones:e.zones.map(i=>{const o=typeof i.power_entity=="string"&&i.power_entity.trim()?i.power_entity.trim():void 0,a=o?ls(i.running):null;return{slug:s(i.name),name:i.name,climate:i.entity,...n?{rooms:Pt(i.room_sensors)}:{},...o?{power:o}:{},...a?{running:a}:{},...typeof i.guard_entity=="string"&&i.guard_entity.replace(/['"\\]/g,"").trim()?{guard:i.guard_entity.replace(/['"\\]/g,"").trim()}:{}}}),seasons:e.seasons??Q(),schedules:t,features:{fan_timer:(e.features?.fan_timer?.length??3)>0,anomaly_alerts:e.features?.anomaly_alerts??true,steering:n,fan_guard:e.features?.fan_guard,eco_preset:e.features?.eco_preset,off_peak_entity:e.features?.off_peak_entity,...Le(e.features?.run_trend_minutes)!==null?{run_trend_minutes:Le(e.features?.run_trend_minutes)}:{}},weather_entity:e.weather_entity}}function ls(e){if(!e||typeof e!="object")return null;const t=e,s={};for(const n of["power_w","delta_deg","trend_rate"]){const i=t[n];if(i==null||i==="")continue;const o=Number(i);Number.isFinite(o)&&o>=0&&(s[n]=o)}return Object.keys(s).length?s:null}function Le(e){const t=Number(e);return e==null||e===""||!Number.isFinite(t)?null:Math.round(Math.min(240,Math.max(1,t)))}const ot=15,Wt="climate",zo=["cool","heat","heat_cool","off"],Ao=["manual","semi","full"];function Ds(e,t){return typeof e=="string"&&t.includes(e)?e:"<invalid>"}function To(e){if(!e)return"unknown";const t=o=>o.test(e),s=t(/\bEdg\//)?"Edge":t(/\bOPR\//)?"Opera":t(/\bFirefox\//)?"Firefox":t(/\bChrome\//)?"Chrome":t(/\bSafari\//)?"Safari":"other browser",n=t(/Android/)?"Android":t(/iPhone|iPad|iPod/)?"iOS":t(/Windows/)?"Windows":t(/Macintosh|Mac OS/)?"macOS":t(/Linux/)?"Linux":"unknown platform",i=t(/HomeAssistant/)?" (HA companion app)":"";return s+" on "+n+i}function Do(e){const t={};for(const s of e)t[s]=(t[s]??0)+1;return t}function Mo(e,t){return t?e:e===Wt?Wt:"<custom>"}function Co(e,t){return e?e==="unknown"||e==="unavailable"||e==="none"||t?e:"set":"not read"}function Oo(e,t){if(e.eco_preset===false)return"disabled";const s=ce(e)??"eco";return t?s:s==="eco"?"eco (default)":"<custom>"}function Ro(e){const t=e.identifiers===true;let s=e.config,n;try{s=ht(e.config)}catch(d){n=d instanceof Error?d.message:String(d)}const i=typeof s.prefix=="string"&&s.prefix.trim()||Wt,o=Array.isArray(s.seasons)?s.seasons:s.seasons==null?Q():[],a=s.features??{},l=(s.zones??[]).map((d,p)=>{const u=H(d.room_sensors);return{name:t?d.name:`Zone ${p+1}`,climate:t?d.entity:`climate.<zone_${p+1}>`,room_sensors:t?u.map(m=>({entity:m.entity,...m.name?{name:m.name}:{},...m.last_seen?{last_seen:m.last_seen}:{}})):u.map((m,g)=>({entity:`sensor.<zone_${p+1}_room_${g+1}>`,...m.last_seen?{last_seen:`sensor.<zone_${p+1}_room_${g+1}_last_seen>`}:{}})),room_sensor_count:u.length,room_sensors_labelled:u.filter(m=>!!m.name?.trim()).length,room_sensors_with_last_seen:u.filter(m=>!!m.last_seen).length}}),r=(e.zoneEnabled??[]).map((d,p)=>({zone:t?d.zone:`Zone ${(d.index??p)+1}`,scheduling:d.state})),c={card_version:e.cardVersion,ha_version:e.haVersion??"unknown",identifiers_included:t,user_agent:To(e.userAgent),...n?{config_rejected:n}:{},config:{prefix:Mo(i,t),zone_count:l.length,zones:l,seasons_defaulted:s.seasons==null,seasons:o.filter(d=>d!=null).map((d,p)=>{const u=typeof d.name=="string"?d.name:"";return{name:t?u:`Season ${p+1}`,key_matches_name_slug:d.key===u.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:Ds(d.default_mode,zo)}}),active_season:Co(e.activeSeason,t),weather_entity:t?s.weather_entity??null:s.weather_entity?"set":null,season_switch:s.season_switch===void 0?"manual":Ds(s.season_switch,Ao),features:{fan_timer:Array.isArray(a.fan_timer)?a.fan_timer.filter(d=>typeof d=="number"&&Number.isFinite(d)):null,anomaly_alerts:a.anomaly_alerts!==false,fan_guard:t?a.fan_guard??null:a.fan_guard?"set":null,eco_preset:Oo(a,t)},display:{configured:s.display!=null,...le(s.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:e.plan?{kind:e.planKind??"setup",create:e.plan.create,adopt:e.plan.adopt,update:e.plan.update,delete:e.plan.delete,unchanged:e.plan.noop,settled:e.plan.create+e.plan.adopt+e.plan.update+e.plan.delete===0,...s.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, runtime learning off"}}:"not run",managed_objects:e.objectStatuses?{total:e.objectStatuses.length,by_status:Do(e.objectStatuses)}:"not loaded"};return JSON.stringify(c,null,2)}function bt(e){if(!Number.isFinite(e)||e<0)return"";const t=Math.floor(e/1e3);if(t<60)return"now";const s=Math.floor(t/60);if(s<60)return`${s}m`;const n=Math.floor(s/60);return n<24?`${n}h`:`${Math.floor(n/24)}d`}function No(e,t,s){return t===void 0||e==="off"?false:e==="always"?true:t>=s}function Io(e,t){return e!==void 0&&e>=t}function Lo(e){return/_temperature$/.test(e)?e.replace(/_temperature$/,"_last_seen"):null}function Hn(e,t){const s=Lo(t);if(!s)return null;const n=e.states[s];return!n||n.attributes.device_class!=="timestamp"||n.state==="unavailable"||n.state==="unknown"||!n.state?null:s}function Un(e,t,s=new Set){const n=[];return e.forEach((i,o)=>{for(const a of H(i.room_sensors)){if(a.last_seen||s.has(a.entity))continue;const l=Hn(t,a.entity);l&&n.push({zoneIndex:o,sensorEntity:a.entity,lastSeen:l})}}),n}function Fo(e,t,s,n=new Set){const i=new Set(t.map(a=>`${a.sensorEntity}|${a.lastSeen}`)),o=Un(e,s,n).filter(a=>i.has(`${a.sensorEntity}|${a.lastSeen}`));return o.length===0?e:e.map((a,l)=>{const r=o.filter(d=>d.zoneIndex===l);if(r.length===0)return a;let c=a.room_sensors;for(const d of r)c=Bn(c,d.sensorEntity,d.lastSeen);return{...a,room_sensors:c}})}function Bn(e,t,s){return(e??[]).map(n=>{if(n==null||typeof n!="string"&&typeof n.entity!="string")return n;const i=typeof n=="string"?{entity:n}:n;return i.entity!==t?n:Nt({...i,last_seen:s??void 0})})}function Kn(e,t,s,n="on",i=6e4){const o=[...e].sort((d,p)=>d.t-p.t),a=[];let l="off";for(const d of o)if(d.t<=t)l=d.state;else break;let r=l===n?t:null;for(const d of o){if(d.t<=t||d.t>=s)continue;const p=d.state===n;p&&r==null&&(r=d.t),!p&&r!=null&&(a.push({start:r,end:d.t}),r=null)}r!=null&&a.push({start:r,end:s});const c=[];for(const d of a){const p=c[c.length-1];p&&d.start-p.end<=i?p.end=d.end:c.push({...d})}return c}function Po(e){return e.reduce((t,s)=>t+(s.end-s.start),0)}function Wo(e){const t=[...e].sort((n,i)=>n.t-i.t),s=[];for(const n of t){const i=Number(n.state);if(!Number.isFinite(i))continue;const o=s[s.length-1];(!o||o.value!==i)&&s.push({t:n.t,value:i})}return s}function q(e){if(!Number.isFinite(e)||e<0)return"\u2013";const t=Math.round(e*4)/4,s=Math.floor(t),n=t-s,i=n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":"";return s===0&&i?`${i} hr`:`${s}${i} hr`}function jo(e,t,s){const n=s-t;return{left:(e.start-t)/n*100,width:(e.end-e.start)/n*100}}function Ho(e,t,s,n="on",i){const o=e.length?Math.min(...e.map(r=>r.t)):1/0,a=[],l=[];if(i)for(const r of i)l.push({...r,tagged:true});else for(let r=t-1;r>=0;r--){const c=new Date(s);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime(),tagged:false})}for(const r of l){const c=Math.min(r.end,s);if(c<=r.start)continue;const d=r.tagged?{start:r.start,end:r.end}:{};if(o>=c){a.push({day:r.day,...d,hours:0,coverage:"none"});continue}const p=Po(Kn(e,r.start,c,n))/36e5;a.push({day:r.day,...d,hours:p,coverage:o>r.start?"partial":"complete"})}return a}function Uo(e,t){const s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(t-1)),s.getTime()}function Ms(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"){const t=Date.parse(e);return Number.isFinite(t)?t:void 0}}const Bo=36e5;function qn(e){const t={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let s;try{s=new Intl.DateTimeFormat("en-US",{...t,timeZone:e})}catch{s=new Intl.DateTimeFormat("en-US",t)}return n=>{const i={};for(const a of s.formatToParts(n))i[a.type]=a.value;const o=Number(i.hour)%24;return{date:`${i.year}-${i.month}-${i.day}`,y:Number(i.year),m:Number(i.month),d:Number(i.day),hour:o,minute:Number(i.minute)}}}function Cs(e,t,s,n){const i=`${e}-${String(t).padStart(2,"0")}-${String(s).padStart(2,"0")}`;let o=Date.UTC(e,t-1,s);for(let l=0;l<3;l++){const r=n(o),c=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(e,t-1,s))/6e4+r.hour*60+r.minute;if(c===0)return o;o-=c*6e4}const a=15*6e4;for(let l=0;l<12&&n(o).date<i;l++)o+=a;for(let l=0;l<12&&n(o-a).date>=i;l++)o-=a;return o}function Ko(e,t,s){let n,i=true;try{s?new Intl.DateTimeFormat("en-US",{timeZone:s}):i=false}catch{i=false}if(!i){const l=[];for(let r=t-1;r>=0;r--){const c=new Date(e);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime()})}return l}n=qn(s);const o=n(e),a=[];for(let l=t-1;l>=0;l--){const r=new Date(Date.UTC(o.y,o.m-1,o.d-l)),c=r.getUTCFullYear(),d=r.getUTCMonth()+1,p=r.getUTCDate(),u=new Date(Date.UTC(c,d-1,p+1));a.push({day:new Date(c,d-1,p).getTime(),start:Cs(c,d,p,n),end:Cs(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),n)})}return a}function qo(e,t,s){const n=qn(s),i=n(t).date,o=new Map;for(const l of e??[]){const r=Ms(l?.start);if(r===void 0)continue;const c=Ms(l?.end)??r+Bo;if(c<=r||c>t)continue;const d=l?.max;if(typeof d!="number"||!Number.isFinite(d)||d<0)continue;const p=n(r);if(p.date>=i)continue;let u=o.get(p.date);u||(u={key:new Date(p.y,p.m-1,p.d,0,0,0,0).getTime(),buckets:[]},o.set(p.date,u)),u.buckets.push({start:r,hour:p.hour,max:d})}const a=[];for(const{key:l,buckets:r}of o.values()){const c=Math.min(...r.map(u=>u.start)),d=r.some(u=>u.start===c&&u.hour<=1)?c:void 0;let p;for(const u of r)u.start!==d&&(p===void 0||u.max>p)&&(p=u.max);p!==void 0&&a.push({day:l,hours:p})}return a.sort((l,r)=>l.day-r.day)}function Zo(e){if(!(e>0))return 1;for(const t of[1,2,4,6,8,12,16,24])if(e<=t)return t;return Math.ceil(e/12)*12}function Yo(e){if(!e.length)return null;let t=0,s=0;for(const n of e)t+=n.hours,n.hours>s&&(s=n.hours);return{count:e.length,avg:t/e.length,max:s,first:e[0].day,last:e[e.length-1].day}}const Go=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),Vo=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),Jo="(templated service)";function cs(e){return e.includes("{{")||e.includes("{%")}function Xo(e){const t=typeof e.action=="string"?e.action:typeof e.service=="string"?e.service:typeof e.service_template=="string"?e.service_template:null;if(t==null)return null;if("service_template"in e||cs(t)){const n=t.slice(0,t.search(/\{[{%]/)>=0?t.search(/\{[{%]/):t.length);return{service:null,templated:true,domain:(n.includes(".")?n.slice(0,n.indexOf(".")).trim().toLowerCase():null)||null}}const s=t.trim().toLowerCase();return s?{service:s,templated:false,domain:s.split(".")[0]??null}:null}function Qo(e){return typeof e.device_id!="string"||typeof e.domain!="string"||typeof e.type!="string"||typeof e.platform=="string"||typeof e.condition=="string"||typeof e.trigger=="string"?null:`${e.domain}.${e.type}`.trim().toLowerCase()}function ie(e,t,s){if(typeof e=="string"){if(cs(e)){s.templated=true;return}if(e.includes(",")){for(const i of e.split(","))ie(i,t,s);return}const n=e.trim();if(!n||n==="none")return;if(n==="all"){s.all=true;return}t.push(n);return}if(Array.isArray(e))for(const n of e)ie(n,t,s)}function Os(e){const t={all:false,templated:false},s=[],n=[],i=[],o=[],a=[],l=[e.target,e.data,e.data_template,e];for(const r of l){if(typeof r=="string"&&cs(r)){t.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const c=r;ie(c.entity_id,s,t),ie(c.area_id,n,t),ie(c.device_id,i,t),ie(c.label_id,o,t),ie(c.floor_id,a,t)}return{entityIds:[...new Set(s)],areaIds:[...new Set(n)],deviceIds:[...new Set(i)],labelIds:[...new Set(o)],floorIds:[...new Set(a)],all:t.all,templated:t.templated}}const Zn=100;function jt(e,t=0,s=[]){if(t>Zn||e==null||typeof e!="object")return s;if(Array.isArray(e)){for(const o of e)jt(o,t+1,s);return s}const n=e,i=Xo(n);if(i)s.push({service:i.service,serviceTemplated:i.templated,serviceDomain:i.domain,target:Os(n)});else{const o=Qo(n);o&&s.push({service:o,serviceTemplated:false,serviceDomain:o.split(".")[0]??null,target:Os(n)})}for(const o in n)jt(n[o],t+1,s);return s}function ea(e,t,s,n){return typeof e=="string"&&e.startsWith(`${s}_mzcs_`)&&t.includes(n)}const ta=new Set(["climate","homeassistant"]);function sa(e){if(e.service==null){const t=e.serviceDomain;return t==null||ta.has(t)?"conflict":null}return Go.has(e.service)?"conflict":Vo.has(e.service)?"note":null}function na(e,t){return e.entityIds.includes(t.entityId)||t.registryId&&e.entityIds.includes(t.registryId)?"entity":e.all?"all":t.areaId&&e.areaIds.includes(t.areaId)?"area":t.deviceId&&e.deviceIds.includes(t.deviceId)?"device":(t.labels??[]).some(s=>e.labelIds.includes(s))?"label":null}function ia(e,t){const s=e.target,n=[];for(const i of t){const o=na(s,i);o&&n.push({zone:i,via:o,confidence:"certain"})}return n.length===0&&(s.templated?n.push({zone:null,via:"template",confidence:"possible"}):s.floorIds.length>0?n.push({zone:null,via:"floor",confidence:"possible"}):s.entityIds.some(i=>i.startsWith("group."))?n.push({zone:null,via:"group",confidence:"possible"}):e.serviceTemplated&&n.push({zone:null,via:"template",confidence:"possible"})),n}function Yn(e){return e!=null&&typeof e=="object"&&!Array.isArray(e)&&"use_blueprint"in e}function Ht(e,t=[],s=0){if(s>Zn||e==null)return t;if(typeof e=="string")return t.push(e),t;if(Array.isArray(e)){for(const n of e)Ht(n,t,s+1);return t}if(typeof e=="object"){const n=e;for(const i in n)Ht(n[i],t,s+1)}return t}function oa(e,t){const s=[],n=new Set,i=o=>{const a=o.sourceId+"|"+o.service+"|"+o.zoneEntityId+"|"+o.via;n.has(a)||(n.add(a),s.push(o))};for(const o of e){if(Yn(o.config)){const a=Ht(o.config.use_blueprint);for(const l of t)(a.includes(l.entityId)||l.registryId!=null&&a.includes(l.registryId))&&i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:o.enabled});continue}for(const a of jt(o.config)){const l=sa(a);if(l)for(const r of ia(a,t)){const c=a.serviceTemplated||r.confidence==="possible"?"possible":"certain";i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:a.service??Jo,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:c,via:r.via,sourceEnabled:o.enabled})}}}return s}function aa(e,t,s){const n=oa(e,t),i=e.filter(o=>Yn(o.config)).length;return{...s,scanned:e.length-i,blueprints:i,conflicts:n.filter(o=>o.severity==="conflict"),notes:n.filter(o=>o.severity==="note")}}function Ae(e,t){const s=e.states[t];if(!s||s.state==="unavailable"||s.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const n=s.attributes,i=o=>typeof o=="number"?o:null;return{available:true,mode:s.state,action:typeof n.hvac_action=="string"?n.hvac_action:"",setpoint:i(n.temperature),targetLow:i(n.target_temp_low),targetHigh:i(n.target_temp_high),inside:i(n.current_temperature),humidity:i(n.current_humidity)}}function ra(e,t){const s=t.nowMs??Date.now(),n=e.states[t.running]?.state==="on",i=e.states[t.climate],o=t.power?e.states[t.power]:void 0;let a=null;if(o){const u=Number(o.state);Number.isFinite(u)&&(a=/^kw$/i.test(String(o.attributes.unit_of_measurement??"").trim())?u*1e3:u)}let l=null;if(o&&i&&i.state!=="off"&&i.state!=="unavailable"){const u=Date.parse(String(o.last_reported??o.last_updated??""));if(Number.isFinite(u)){const m=(s-u)/6e4;m>t.windowMinutes&&(l=Math.floor(m))}}if(!n||!i)return{reason:null,watts:a,staleMinutes:l};if(!t.power)return{reason:"hvac_action",watts:a,staleMinutes:l};if(a!==null&&a>t.thresholds.powerW)return{reason:"power",watts:a,staleMinutes:l};const r=Number(i.attributes.current_temperature),c=Number(i.attributes.temperature),d=t.trend?Number(e.states[t.trend]?.state):NaN,p=(Number.isFinite(d)?d:0)*(60/(t.windowMinutesForRate??t.windowMinutes));return i.state==="cool"&&Number.isFinite(r)&&Number.isFinite(c)&&r-c>=t.thresholds.deltaDeg&&p<=-t.thresholds.trendRate?{reason:"cooling",watts:a,staleMinutes:l}:i.state==="heat"&&Number.isFinite(r)&&Number.isFinite(c)&&c-r>=t.thresholds.deltaDeg&&p>=t.thresholds.trendRate?{reason:"heating",watts:a,staleMinutes:l}:{reason:null,watts:a,staleMinutes:l}}function Gn(e,t){return e.states[t]?.state==="active"}function R(e,t){return e.states[t]!==void 0}function Vn(e,t){const s=e.states[t]?.attributes.hvac_modes;return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}function la(e,t,s="eco"){const n=e.states[t]?.attributes.preset_modes;return Array.isArray(n)&&n.includes(s)}function Te(e,t,s="eco"){return e.states[t]?.attributes.preset_mode===s}function wt(e,t){const s=e.states[t];if(!s)return null;const n=Number(s.state);return Number.isFinite(n)?n:null}const ca=ns*60*60*1e3;function Rs(e,t){let s=0;for(const n of t){const i=e.states[n],o=i?.last_reported??i?.last_updated,a=o?Date.parse(o):NaN;Number.isFinite(a)&&a>s&&(s=a)}return s>0?s:Date.now()}const da=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,ua=300*1e3;function Ns(e,t,s=Date.now(),n){const i=e.states[t],o=typeof i?.attributes.friendly_name=="string"?i.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):t.split(".")[1]??t,a=i?Number(i.state):NaN,l=n?.staleMs??ca,r=n?.lastSeenEntity?e.states[n.lastSeenEntity]:void 0,c=r?.state&&da.test(r.state)?Date.parse(r.state):NaN,d=Number.isFinite(c)&&c-s<=ua?c:NaN;let p;Number.isFinite(d)&&(p=Math.max(0,s-d));const u=i?.last_reported??i?.last_updated,m=u?Date.parse(u):NaN,g=Number.isFinite(d)&&s-d>l||Number.isFinite(m)&&s-m>l;return{entityId:t,name:o,temp:Number.isFinite(a)?a:null,stale:g,...p!==void 0?{ageMs:p}:{}}}function Jn(e,t,s){return e.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:s})}function Ve(e,t,s,n="eco"){return e.callService("climate","set_preset_mode",{entity_id:t,preset_mode:s?n:"none"})}function ha(e,t){const s=e.states[t]?.attributes.fan_modes;return Array.isArray(s)&&s.includes("on")}async function Xn(e,t,s,n){ha(e,t)&&await e.callService("climate","set_fan_mode",{entity_id:t,fan_mode:"on"});const i=String(n%60).padStart(2,"0"),o=String(Math.floor(n/60)).padStart(2,"0");await e.callService("timer","start",{entity_id:s,duration:`${o}:${i}:00`})}function pa(e,t,s,n){const i=typeof s=="number"?s:null,o=typeof n=="number"?n:null;return i!=null&&o!=null&&i<o&&t!=null&&t>=i&&t<=o?Math.min(o,Math.max(i,e)):e}const Qn=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function $t(e,t){if(!e.callWS)return null;const s=t.split(".")[1];try{const i=(await e.callWS({type:"schedule/list"})).find(a=>a.id===s);if(!i)return null;const o={};for(const a of Qn)i[a]&&(o[a]=i[a]);return{id:String(i.id),name:typeof i.name=="string"?i.name:void 0,week:o}}catch{return null}}function Is(e,t,s,n){if(!e.callWS)return Promise.reject(new Error("callWS unavailable"));const o={type:"schedule/update",schedule_id:t.split(".")[1],name:n};for(const a of Qn)o[a]=s[a]??[];return e.callWS(o)}function ma(e,t,s){return e.callService("input_number","set_value",{entity_id:t,value:s})}function Ls(e,t,s){return e.callService("input_select","select_option",{entity_id:t,option:s})}async function Fs(e,t,s,n){if(n)try{await e.callService("input_text","set_value",{entity_id:s,value:""})}catch{}await e.callService("input_boolean",n?"turn_on":"turn_off",{entity_id:t})}function ei(e,t){const s=[];for(const n of e){if(typeof n.lu!="number")continue;const i=n.lu*1e3;if(t){const o=n.a?.[t];if(o==null)continue;s.push({t:i,state:String(o)})}else typeof n.s=="string"&&s.push({t:i,state:n.s})}return s}async function Ps(e,t,s,n,i){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const o=await e.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:!i,no_attributes:!i,significant_changes_only:false});return{ok:true,rows:ei(o?.[t]??[],i)}}catch(o){return{ok:false,error:j(o)}}}async function Ws(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const i=Ko(n,s,e.config?.time_zone),o=i[0].start;try{const a=await e.callWS({type:"history/history_during_period",start_time:new Date(o).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=ei(a?.[t]??[]);return{ok:true,rows:Ho(l,s,n,"on",i)}}catch(a){return{ok:false,error:j(a)}}}async function fa(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let i,o=false;try{const a=await e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]});o=Array.isArray(a)&&a.length>0}catch(a){i=j(a)}try{const a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(Uo(n,s+2)).toISOString(),statistic_ids:[t],period:"hour",types:["max"]}),l=qo(a?.[t]??[],n,e.config?.time_zone).slice(-s);return l.length>0&&(o=true),i!==void 0&&l.length===0?{ok:false,error:i}:{ok:true,rows:l,statsKnown:o}}catch(a){return{ok:false,error:j(a)}}}function j(e){try{return ga(e)}catch{return"Home Assistant gave no reason."}}function ga(e){if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const t=e;if(typeof t.message=="string"&&t.message)return t.message;if(t.message!=null&&String(t.message))return String(t.message);if(t.code!=null)return js(t.code)}return(typeof e=="number"||typeof e=="string")&&String(e)?js(e):"Home Assistant gave no reason."}function js(e){const t=String(e);return/connection|closed|lost|3/i.test(t)?`The connection to Home Assistant dropped (${t}).`:`Home Assistant reported error ${t}.`}async function _a(e,t,s){await e.callService("input_text","set_value",{entity_id:t,value:""}),await e.callService("automation","trigger",{entity_id:s})}function ya(e,t,s){return e.callService("climate","set_temperature",{entity_id:t,temperature:s})}const Hs=500,ba=6;async function wa(e,t,s){const n=new Array(e.length);let i=0;const o=async()=>{for(;;){const a=i++;if(a>=e.length)return;n[a]=await s(e[a])}};return await Promise.all(Array.from({length:Math.min(t,e.length)},o)),n}async function $a(e,t){const s=new Map;if(t.length===0)return s;if(!e.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,o);return s}async function va(e,t,s){const n=t.some(l=>{const r=s.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let i=false,o=new Map;if(n&&e.callWS)try{const l=await e.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&o.set(r.id,r.area_id??null)}catch{o=new Map,i=true}return{refs:t.map(l=>{const r=s.get(l.entity),c=r?.area_id??(r?.device_id?o.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:c,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:i}}async function xa(e,t,s,n){if(!e.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const i=[],o=new Map;for(const y in e.states){const S=e.states[y];if(!S)continue;const _=String(S.attributes.friendly_name??y);if(y.startsWith("automation.")){const b=S.attributes.id;o.set(y,b),i.push({entityId:y,name:_,kind:"automation",path:typeof b=="string"&&b?`config/automation/config/${b}`:null})}else if(y.startsWith("script.")){const b=y.slice(7);i.push({entityId:y,name:_,kind:"script",path:b?`config/script/config/${b}`:null})}}const a=await $a(e,[...n.map(y=>y.entity),...i.filter(y=>y.kind==="automation").map(y=>y.entityId)]),{refs:l,degraded:r}=await va(e,n,a);let c=0;const d=[];for(const y of i){if(y.kind==="automation"&&ea(o.get(y.entityId),a.get(y.entityId)?.labels??[],t,s)){c++;continue}d.push(y)}const p=d.length>Hs,u=p?d.slice(0,Hs):d;let m=0;const g=await wa(u,ba,async y=>{if(!y.path)return null;try{const S=await e.callApi("GET",y.path),_=e.states[y.entityId]?.state,b=y.kind==="automation"?_==="on"?true:_==="off"?false:void 0:void 0;return{id:y.entityId,name:y.name,kind:y.kind,enabled:b,config:S}}catch{return null}}),E=[];for(const y of g)y?E.push(y):m++;return aa(E,l,{unreadable:m,skippedOwn:c,capped:p,degraded:r})}const ka=60,Sa=30;function Ea(e){if(e===void 0||!Number.isFinite(e)||e<0)return null;const t=Math.floor(e/6e4),s=t<1?"now":t<60?`${t}m`:`${Math.floor(t/60)}h`,n=t>=ka?"stale":t>=Sa?"amber":"ok";return{label:s,level:n}}function vt(e){return e==null?"\u2013":String(Math.round(e))}function za(e,t){if(!e.available)return{text:"\u2013",kind:"unavailable",active:""};const s=e.action==="heating"?"heat":e.action==="cooling"?"cool":"";return e.mode==="off"?{text:"OFF",kind:"off",active:""}:e.mode==="dry"?{text:"DRY",kind:"off",active:""}:e.mode==="fan_only"||e.mode==="fan"?{text:"FAN",kind:"off",active:""}:t?{text:"ECO",kind:"eco",active:s}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{text:`${vt(e.targetLow)} \xB7 ${vt(e.targetHigh)}`,kind:"pair",active:s}:{text:vt(e.setpoint),kind:"single",active:s}}function Aa(e,t){return e.mode==="off"?{caption:"",numbers:[],word:"OFF"}:e.mode==="dry"?{caption:"",numbers:[],word:"DRY"}:e.mode==="fan_only"||e.mode==="fan"?{caption:"",numbers:[],word:"FAN ONLY"}:t?{caption:"ECO TEMPERATURES",numbers:[],word:"ECO"}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{caption:"HEAT \xB7 COOL",numbers:[e.targetLow,e.targetHigh],word:""}:{caption:e.mode==="heat"?"HEAT SET TO":e.mode==="cool"?"COOL SET TO":e.mode==="auto"?"AUTO SET TO":"SET TO",numbers:e.setpoint!=null?[e.setpoint]:[],word:""}}const Ut=-135,ti=135;function He(e,t,s){const n=Math.max(t,Math.min(s,e));return Ut+(n-t)/(s-t)*(ti-Ut)}function Ta(e,t,s){const n=t??s,i=e?.min_temp,o=e?.max_temp;return typeof i=="number"&&typeof o=="number"&&i<o&&n!=null&&n>=i&&n<=o?{lo:i,hi:o}:n!=null&&n<45?{lo:10,hi:32}:{lo:50,hi:90}}function Da(e){const t=["heat","cool","heat_cool","off"],s=["auto","dry","fan_only"],n=t.filter(a=>e.includes(a)),i=s.filter(a=>e.includes(a)),o=e.filter(a=>!t.includes(a)&&!s.includes(a));return{main:n,extra:[...i,...o]}}const Ma={heat:"Heat",cool:"Cool",heat_cool:"Heat \xB7 Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function si(e,t){const s=e?.preset_modes;return t!==null&&Array.isArray(s)&&s.includes(t)}function ni(e,t){const s=e?.fan_modes;return Array.isArray(s)&&s.some(n=>typeof n=="string"&&n!=="auto"&&n!=="on"&&n!=="off")?"speed":t?"timer":"none"}function Ca(e){const t=e?.fan_modes;return Array.isArray(t)?t.filter(s=>typeof s=="string"):[]}function Us(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function Oa(e,t,s){const n=t.map(o=>{const a=Ea(o.ageMs);return{key:o.key,name:o.name,temp:o.temp,chip:a,...o.ageMs!==void 0?{ageMs:o.ageMs}:{},stale:a?.level==="stale",inUse:false}}),i=n.find(o=>o.key===s&&!o.stale);return i&&(i.inUse=true),[{key:"",name:e.name,temp:e.temp,chip:{label:"now",level:"ok"},stale:false,inUse:!i},...n]}function Ra(e){const t=e.find(s=>s.inUse&&s.key!=="");return t?`Using ${t.name}`:""}function Na(e,t){const s=n=>{if(n.end!==void 0)return n.end;const i=new Date(n.day);return i.setDate(i.getDate()+1),i.getTime()};return e.filter(n=>n.coverage!=="none").map(n=>({day:n.day,label:new Date(n.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),hours:n.hours,partial:n.coverage==="partial",today:s(n)>t})).sort((n,i)=>i.day-n.day)}function Ia(e){if(!Number.isFinite(e)||e<=0)return"No usage";const t=Math.round(e*4)/4;if(t<1)return`${Math.max(1,Math.round(e*60))} min`;const s=Math.floor(t),n=t-s;return`${s}${n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":""} hr`}function La(e){return e?.layout==="nest"}function Fa(e){const t=Math.max(0,Math.floor(e/6e4)),s=Math.floor(t/60),n=t%60;return s===0?`${n} min`:n===0?`${s} h`:`${s} h ${n} min`}const Bs=[15,30,45,60,120,240,480,720];function at(e,t){return w("fan_timer",e.prefix,M(t.name))}function ii(e,t){const s=at(e,t);if(!Gn(e.hass,s))return 0;const n=e.hass.states[s]?.attributes??{},i=typeof n.finishes_at=="string"?Date.parse(n.finishes_at):NaN;if(Number.isFinite(i))return Math.max(1,Math.ceil((i-Date.now())/6e4));const o=typeof n.remaining=="string"?/^(\d+):(\d+):(\d+)/.exec(n.remaining):null;return o?Math.max(1,Math.ceil((+o[1]*3600+ +o[2]*60+ +o[3])/60)):1}const Pa=160,Wa=160,G=(e,t)=>{const s=e*Math.PI/180;return[+(Pa+t*Math.sin(s)).toFixed(1),+(Wa-t*Math.cos(s)).toFixed(1)]},xt=(e,t,s,n,i)=>{const o=G(e,t),a=G(e,s);return ne`<line x1=${o[0]} y1=${o[1]} x2=${a[0]} y2=${a[1]} stroke=${i} stroke-width=${n}></line>`},Ks=(e,t,s,n)=>{const i=G(e,n),o=G(t,n),a=G(t,s),l=G(e,s);return`M${i} A${n} ${n} 0 0 1 ${o} L${a} A${s} ${s} 0 0 0 ${l}Z`};function ja(e,t,s,n,i){const o=e.hass.states[t.entity]?.attributes,{lo:a,hi:l}=Ta(o,s.inside,s.setpoint??s.targetLow),r=Aa(s,n),c=r.numbers.length===0,d=s.setpoint==null&&s.targetLow!=null&&s.targetHigh!=null,u=i.find(O=>O.inUse)?.temp??s.inside,m=[];for(let O=Ut;O<=ti+.01;O+=2.25)m.push(xt(O,120,150,1.3,"#ffffff55"));const g=c?[]:r.numbers,E=c||d&&!e.state.sel,y=G(201.5,135),S=G(158.5,135),_=u!=null?G(He(u,a,l)+(He(u,a,l)>0?-9:9),102):null,b=E?"chev dis":"chev",C=r.numbers.length===2;return h`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${m}
        ${u!=null&&!c?xt(He(u,a,l),120,150,4,"#ffffff99"):f}
        ${_&&!c?ne`<text x=${_[0]} y=${_[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(u)}</text>`:f}
        ${g.map(O=>xt(He(O,a,l),112,154,6,"#fff"))}
        <path class=${b} d=${Ks(181,222,116,154)} @click=${()=>!E&&e.nudge(-1)}></path>
        <path class=${b} d=${Ks(138,179,116,154)} @click=${()=>!E&&e.nudge(1)}></path>
        <path d="M${y[0]-9} ${y[1]-4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${E?.35:1} pointer-events="none"></path>
        <path d="M${S[0]-9} ${S[1]+4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${E?.35:1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${r.caption}</div>
        ${r.word?h`<div class="n-big word ${n?"eco":""}">${r.word}</div>`:C?h`<div class="n-big pair">
                <button class=${e.state.sel==="low"?"on":""} aria-label="Heat target" @click=${()=>e.set({sel:e.state.sel==="low"?"":"low"})}>${r.numbers[0]}</button>·<button class=${e.state.sel==="high"?"on":""} aria-label="Cool target" @click=${()=>e.set({sel:e.state.sel==="high"?"":"high"})}>${r.numbers[1]}</button>
              </div>`:h`<div class="n-big">${r.numbers[0]??"\u2013"}</div>`}
        <div class="n-hint">${C?e.state.sel==="low"?"HEAT SELECTED":e.state.sel==="high"?"COOL SELECTED":"TAP TO SELECT":""}</div>
      </div>
    </div>
  `}function Ha(e){return h`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${e.zones.map((t,s)=>{const n=Ae(e.hass,t.entity),i=za(n,e.ecoOn(t));return h`<button class="n-tile" @click=${()=>{e.selectZone(s),e.set({view:"zone",sel:"",page:"",sheet:""})}}>
            <span class="n-c ${i.kind} ${i.active}">${i.text}</span>
            <span class="n-name">${t.name}${i.active?h`<i class="n-dot ${i.active}"></i>`:f}</span>
          </button>`})}
      </div>
    </div>
  `}function Ua(e){const t=e.zones[e.zoneIndex],s=Ae(e.hass,t.entity),n=e.ecoOn(t),i=t.name,o=Oa({name:i,temp:s.inside},e.rooms(t),e.usingEntity),a=Ra(o),l=s.action==="heating"?"heat":s.action==="cooling"?"cool":"";return h`
    <div class="n-screen n-zone ${l}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${()=>e.set({view:"home",sel:"",page:"",sheet:""})}>‹</button>
        <h1>${t.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button>
      </div>
      ${ja(e,t,s,n,o)}
      <div class="n-using">${a}</div>
      ${Ba(o)}
      ${Ka(e,t)}
    </div>
  `}function Ba(e){return e.length<2?f:h`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${e.map(t=>h`<div class="n-row ${t.stale?"stale":""}">
        <span class="t"><span class="n">${t.name}</span>${t.stale&&t.ageMs!==void 0?h`<span class="d">No reading for ${Fa(t.ageMs)}</span>`:f}</span>
        ${t.chip?h`<span class="n-age ${t.chip.level}">${t.chip.label}</span>`:f}
        <span class="v">${t.temp!=null?`${Math.round(t.temp)}\xB0`:"\u2013"}</span>
        <span class="n-radio ${t.inUse?"on":""}" aria-label=${t.inUse?"In use":""}></span>
      </div>`)}
    </div>
    <div class="n-note">Choose in Google Home</div>`}const ke={mode:ne`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,eco:ne`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,fan:ne`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,sched:ne`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,hist:ne`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`};function Ka(e,t){const s=e.hass.states[t.entity]?.attributes,n=si(s,e.ecoPreset),i=ni(s,R(e.hass,at(e,t))),o=ii(e,t),a=l=>()=>e.set({sheet:l});return h`<div class="n-bar">
    <button @click=${a("mode")}>${ke.mode}MODE</button>
    <button class=${n?Te(e.hass,t.entity,e.ecoPreset)?"on":"":"hide"} @click=${a("eco")}>${ke.eco}ECO</button>
    <button class=${i==="none"?"hide":o>0?"on":""} @click=${a("fan")}>${ke.fan}FAN</button>
    <button @click=${()=>e.set({page:"schedule"})}>${ke.sched}SCHEDULE</button>
    ${e.hasHistory(t)?h`<button @click=${()=>e.set({page:"history"})}>${ke.hist}HISTORY</button>`:f}
  </div>`}function qa(e,t){const s=e.state.sheet;if(!s)return f;const{hass:n}=e,i=n.states[t.entity]?.attributes,o=()=>e.set({sheet:""});let a=h``;if(s==="mode"){const l=n.states[t.entity]?.state,{main:r,extra:c}=Da(Vn(n,t.entity)),d=p=>h`<button class="opt" @click=${()=>{Jn(n,t.entity,p),o()}}>${Ma[p]??Us(p)}${l===p?h`<span class="chk">✓</span>`:f}</button>`;a=h`<h2>Set thermostat to:</h2>${r.map(d)}${c.length?h`<div class="div"></div>${c.map(d)}`:f}`}else if(s==="eco"&&e.ecoPreset){const l=e.ecoPreset;if(Te(n,t.entity,l))a=h`<h2>Eco Temperatures are on for ${t.name}.</h2><button class="opt go" @click=${()=>{Ve(n,t.entity,false,l),o()}}>Stop Eco</button>`;else{const c=e.zones.filter(p=>p!==t&&si(n.states[p.entity]?.attributes,l)),d=()=>{for(const p of[t,...c])Ve(n,p.entity,true,l);o()};a=h`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${()=>{Ve(n,t.entity,true,l),o()}}>This one</button>
        ${c.length?h`<button class="opt" @click=${d}>All thermostats</button>`:f}`}}else if(s==="fan"){const l=ni(i,R(n,at(e,t)));if(l==="speed"){const r=i?.fan_mode;a=h`<h2>Fan speed:</h2>${Ca(i).map(c=>h`<button class="opt" @click=${()=>{n.callService("climate","set_fan_mode",{entity_id:t.entity,fan_mode:c}),o()}}>${Us(c)}${r===c?h`<span class="chk">✓</span>`:f}</button>`)}`}else if(l==="timer"){const r=ii(e,t),c=at(e,t);if(r>0)a=h`<h2>Fan is running. Remaining time: ${r} min</h2><button class="opt go" @click=${()=>{n.callService("timer","finish",{entity_id:c}),o()}}>Stop</button>`;else{const d=e.fanDurations.length?[...new Set([...e.fanDurations,...Bs])].sort((p,u)=>p-u):Bs;a=h`<h2>Run fan for the next:</h2>
          <div class="durs">${d.map(p=>h`<button class=${e.state.fanDur===p?"on":""} @click=${()=>e.set({fanDur:p})}>${p<60?`${p} min`:`${p/60} hr`}</button>`)}</div>
          <button class="opt go" @click=${()=>{Xn(n,t.entity,c,e.state.fanDur),o()}}>Start</button>`}}}return h`<div class="n-scrim" @click=${o}><div class="n-asheet" @click=${l=>l.stopPropagation()}>${a}<button class="opt cancel" @click=${o}>Cancel</button></div></div>`}function Za(e,t){const s=e.history(t);if(!s)return h`<p class="n-note">Loading…</p>`;if(s.error)return h`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${s.error}</p>`;const n=Na(s.rows,Date.now());if(n.length===0)return h`<p class="n-note">No recorded history for this zone yet.</p>`;const i=Math.max(...n.map(a=>a.hours),1),o=new Date(n[0].day).toLocaleDateString(void 0,{month:"long"});return h`<div class="n-month">${o}</div>
    ${n.map(a=>h`<button class="n-hrow ${a.today?"today":""}" @click=${()=>e.toggleDay(t,a.day)}>
        <span class="dl">${a.today?"Today":a.label}</span>
        <span class="hb">${a.hours>0?h`<span class="hbar" style="width:${Math.max(8,a.hours/i*70).toFixed(1)}%"></span>`:f}${a.partial?"\u2265 ":""}${Ia(a.hours)}</span>
      </button>${e.isDayOpen(a.day)?e.renderDayDetail(a.day):f}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`}function Ya(e,t){const s=e.state.page==="schedule"?"Schedule":"Energy History";return h`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${()=>e.set({page:""})}>‹</button><h2>${t.name} · ${s}</h2></div>
    <div class="n-pbody ${e.state.page}">${e.state.page==="schedule"?e.renderSchedule(t):Za(e,t)}</div>
  </div>`}function Ga(e){const t=e.zones[e.zoneIndex],s=e.state.view==="zone"&&t,n=s?e.state.page?Ya(e,t):Ua(e):Ha(e);return h`<ha-card><div class="n-root">${n}${s&&!e.state.page?qa(e,t):f}</div></ha-card>`}const Va=ct`
  .n-root { color: #fff; font-family: -apple-system, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif; overflow: hidden; border-radius: inherit; }
  .n-root button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
  .n-screen { min-height: 520px; transition: background 0.5s; padding-bottom: 16px; }
  .n-home { background: linear-gradient(#141c2b, #27344a 60%, #34435a); display: flex; flex-direction: column; align-items: center; padding: 12px 16px 36px; }
  .n-top { width: 100%; display: flex; justify-content: space-between; align-items: center; height: 40px; }
  .n-icon { font-size: 24px; line-height: 1; min-width: 40px; height: 40px; }
  .n-tiles { display: flex; flex-wrap: wrap; justify-content: center; gap: 36px 0; margin-top: 48px; width: 100%; max-width: 340px; }
  .n-tile { flex: 0 0 50%; display: flex; flex-direction: column; align-items: center; gap: 12px; font-size: 16px; }
  .n-c { width: 124px; height: 124px; border-radius: 50%; background: linear-gradient(#4b525c, #262b33); box-shadow: 0 2px 6px #0006; display: grid; place-items: center; font-size: 44px; font-weight: 500; transition: background 0.4s; }
  .n-c.pair { font-size: 26px; }
  .n-c.heat { background: linear-gradient(#f58220, #d95f00); }
  .n-c.cool { background: linear-gradient(#2d7bff, #0a4fd0); }
  .n-c.eco { color: #6fe04a; font-size: 24px; }
  .n-c.off, .n-c.unavailable { font-size: 24px; color: #aab; }
  .n-name { display: inline-flex; align-items: center; gap: 6px; }
  .n-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
  .n-dot.heat { background: #f58220; }
  .n-dot.cool { background: #2d7bff; }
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
`,Je=e=>ue(e);function ue(e){const t=e.data;return{time:e.from.slice(0,5),name:t.block??"?",mode:t.mode??"cool",cool_temp:t.cool_temp??null,heat_temp:t.heat_temp??null}}function oi(e,t){const s=ue(e),n=ue(t);return s.name===n.name&&s.mode===n.mode&&s.cool_temp===n.cool_temp&&s.heat_temp===n.heat_temp}function Ue(e){if(e.length===0)return[];const t=[...e].sort((a,l)=>a.from.localeCompare(l.from)),s=t[0],n=t[t.length-1];return(t.length>1&&s.from==="00:00:00"&&oi(s,n)?t.slice(1):t).map(ue)}function Ja(e){return JSON.stringify([...e].sort((t,s)=>t.from.localeCompare(s.from)).map(t=>[t.from,t.to,ue(t)]))}const qs=["monday","tuesday","wednesday","thursday","friday"],Zs=["saturday","sunday"];function Ys(e){const t=N.map(a=>Ja(e[a]??[])),s=a=>t[N.indexOf(a)];if(t.every(a=>a===t[0]))return{granularity:"all",sets:{all:[...N]}};const i=qs.every(a=>s(a)===s("monday")),o=Zs.every(a=>s(a)===s("saturday"));return i&&o?{granularity:"wdwe",sets:{wd:[...qs],we:[...Zs]}}:{granularity:"days",sets:Object.fromEntries(N.map(a=>[a,[a]]))}}const Gs=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function Xa(e){return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function Qa(e,t){return e.name===t.name&&e.mode===t.mode&&e.cool_temp===t.cool_temp&&e.heat_temp===t.heat_temp}function er(e,t){const s=t.getDay(),n=t.getHours()*60+t.getMinutes(),i=`${Xa(t)}:00`,o=new Map,a=r=>{const c=((s+r)%7+7)%7;let d=o.get(c);return d||(d=[...e[Gs[c]]??[]].sort((p,u)=>p.from.localeCompare(u.from)),o.set(c,d)),d},l=r=>{for(let c=1;c<=7;c++){const d=a(r-c);if(d.length)return Je(d[d.length-1])}return null};for(let r=0;r<=7;r++){const c=a(r);for(let d=0;d<c.length;d++){const p=c[d];if(r===0&&p.from<=i)continue;if(r===7&&p.from>i)break;const u=d>0?Je(c[d-1]):l(r),m=Je(p);if(u&&Qa(u,m))continue;const[g,E]=p.from.slice(0,5).split(":").map(Number),y=r*1440+(g*60+E)-n;if(y<=0)continue;const S=Gs[(s+r)%7];return{...m,day:S,minutesUntil:y}}}return null}function Vs(e){for(const t of N){const s=[...e[t]??[]].sort((n,i)=>n.from.localeCompare(i.from));if(s.length===0||s[0].from!=="00:00:00")return true;for(let n=1;n<s.length;n++)if(s[n].from!==s[n-1].to)return true;if(s[s.length-1].to!=="24:00:00")return true}return false}function tr(e){const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=[];let n=0;for(const i of t){const o=F(i.from.slice(0,5)),a=i.to==="24:00:00"?1440:F(i.to.slice(0,5));o>n&&s.push({block:null,fromMin:n,toMin:o}),s.push({block:Je(i),fromMin:o,toMin:a}),n=a}return n<1440&&s.push({block:null,fromMin:n,toMin:1440}),s}function ai(e,t,s){const n={};for(const i of N){const o=e[i];o&&(n[i]=t.includes(i)?nr(s):o)}return n}function F(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function Bt(e){const t=Math.max(0,Math.min(1425,e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function sr(e){if(e.length===0)return[];const t=[...e].sort((i,o)=>i.time.localeCompare(o.time)),s=[],n=F(t[0].time);return n>0&&s.push({block:t[t.length-1],fromMin:0,toMin:n,wrap:true}),t.forEach((i,o)=>{s.push({block:i,fromMin:F(i.time),toMin:o<t.length-1?F(t[o+1].time):1440,wrap:false})}),s}function nr(e){const t=[...e].sort((a,l)=>a.time.localeCompare(l.time));if(t.length===0)return[];const s=t[0],n=t[t.length-1],i=a=>({block:a.name,mode:a.mode,...a.cool_temp!=null?{cool_temp:a.cool_temp}:{},...a.heat_temp!=null?{heat_temp:a.heat_temp}:{}});if(t.length===1)return[{from:"00:00:00",to:"24:00:00",data:i(s)}];const o=[];s.time!=="00:00"&&o.push({from:"00:00:00",to:`${s.time}:00`,data:i(n)});for(let a=0;a<t.length;a++){const l=t[a],r=t[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:i(l)})}return o}function Se(e,t,s,n=[]){if(s.size===0)return false;const i=new Set(n);let o=e;const a=new Set;for(const[l,r]of Object.entries(t.sets)){const c=s.get(l);if(c&&(o=ai(o,r,c)),i.has(l))for(const d of r)a.add(d)}for(const l of N){const r=Js(o[l]??[]),c=Js(e[l]??[]),d=a.has(l);if(!ir(d?r:Xs(r),d?c:Xs(c)))return true}return false}function Js(e){return[...e].sort((t,s)=>t.from.localeCompare(s.from))}function Xs(e){const t=[];for(const s of e){const n=t[t.length-1];n&&n.to===s.from&&oi(n,s)?t[t.length-1]={...n,to:s.to}:t.push(s)}return t}function ir(e,t){if(e.length!==t.length)return false;for(let s=0;s<e.length;s++){const n=e[s],i=t[s];if(n.from!==i.from||n.to!==i.to)return false;const o=ue(n),a=ue(i);if(o.time!==a.time||(o.name??"")!==(a.name??"")||(o.mode??null)!==(a.mode??null)||(o.cool_temp??null)!==(a.cool_temp??null)||(o.heat_temp??null)!==(a.heat_temp??null))return false}return true}const rt=15,ri=1425;function pt(e){return e.mode==="heat_cool"?["cool_temp","heat_temp"]:e.mode==="heat"?["heat_temp"]:e.mode==="cool"?["cool_temp"]:[]}function or(e,t){const s=(i,o)=>typeof i=="number"&&Number.isFinite(i)?i:o,n=t==="C";return{lo:s(e?.min_temp,n?5:45),hi:s(e?.max_temp,n?35:95),gap:n?2:3}}function li(e){return Math.max(0,Math.min(ri,Math.round(e/rt)*rt))}function ci(e,t,s){const n=e[t];if(!n||e.length<2)return e;const i=F(n.time),o=t>0?F(e[t-1].time)+rt:0,a=t<e.length-1?F(e[t+1].time)-rt:Math.max(ri,i);if(o>a)return e;const l=Math.max(o,Math.min(a,li(s))),r=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;return e.map((c,d)=>d===t?{...c,time:r}:c)}function di(e,t,s,n){const i=e[t];if(i==null||s===0)return e;const o=Math.max(n.lo,Math.min(n.hi,i+s)),a={...e,[t]:o};return e.mode==="heat_cool"&&a.cool_temp!=null&&a.heat_temp!=null&&a.cool_temp-a.heat_temp<n.gap&&(t==="heat_temp"?(a.heat_temp=Math.min(o,n.hi-n.gap),a.cool_temp=a.heat_temp+n.gap):(a.cool_temp=Math.max(o,n.lo+n.gap),a.heat_temp=a.cool_temp-n.gap)),a}function ar(e,t){const s=li(t),n=Bt(s);if(e.length===0||e.some(r=>r.time===n))return null;const i=e.filter(r=>F(r.time)<s),a={...i[i.length-1]??e[e.length-1],time:n,name:"New block"},l=[...e,a].sort((r,c)=>r.time.localeCompare(c.time));return{blocks:l,idx:l.indexOf(a)}}function rr(e,t){return e.length<=1||!e[t]?null:e.filter((s,n)=>n!==t)}function lr(e,t){return N.filter(s=>s!==e).map(s=>[s,t.map(n=>({...n}))])}function cr(e){const t=new Set(e.map(n=>n.mode));if(t.size!==1)return"Schedule";const[s]=t;return s==="heat_cool"?"Heat and cool schedule":s==="cool"?"Cool schedule":s==="heat"?"Heat schedule":"Schedule"}const ui=e=>Date.now()-e.draggedAt<300,kt={sel:null,adding:false,drag:null,draggedAt:0},St=46,dr=8,ur=12,hr=["12A","4A","8A","12P","4P","8P","12A"],Xe=e=>e.charAt(0).toUpperCase()+e.slice(1),Qe=e=>{const[t=0,s=0]=e.split(":").map(Number);return`${(t+11)%12+1}:${String(s).padStart(2,"0")} ${t<12?"AM":"PM"}`},hi=e=>`${F(e)/1440*100}%`,pi=e=>e==="cool_temp"?"cc":"hc",oe=e=>e.stopPropagation();function Qs(e){const t=pt(e);return t.length===2?h`<i class="cc">${e.cool_temp??"\u2013"}</i><i class="hc">${e.heat_temp??"\u2013"}</i>`:h`<i class=${t[0]?pi(t[0]):"oc"}>${t[0]?e[t[0]]??"\u2013":"Off"}</i>`}const mi=(e,t)=>`${Xe(e)} ${Qe(t.time)}${pt(t).map(s=>`, ${s==="cool_temp"?"cool":"heat"} ${t[s]??"unset"}`).join("")}`;function pr(e,t,s,n){return e.day(t).map((i,o)=>o===s?n:i)}function Kt(e,t,s,n,i){const o=e.day(t)[s],a=di(o,n,i,e.lim);a!==o&&e.edit(t,pr(e,t,s,a))}function en(e,t,s,n){const i=e.day(t),o=ci(i,s,F(i[s].time)+n);o[s].time!==i[s].time&&e.edit(t,o)}function mr(e,t,s,n,i){const o=pt(i),a=o.length===2?168:84,l=Math.max(-s*St,Math.min(St/2-a/2,(N.length-s)*St-a)),r=(u,m)=>h`<button
    class="ar"
    aria-label="${u==="cool_temp"?"Cool":"Heat"} ${m>0?"up":"down"}"
    @click=${g=>{oe(g),Kt(e,t,n,u,m)}}
  ><svg viewBox="0 0 16 16"><polyline points=${m>0?"3,11 8,5 13,11":"3,5 8,11 13,5"}></polyline></svg></button>`,c=u=>{const m=u.target;if(m.closest(".ar"))return;const g=u.currentTarget,E=m.closest(".cir");g.setPointerCapture?.(u.pointerId);const y=e.day(t);e.set({drag:{x0:u.clientX,y0:u.clientY,width:g.parentElement.getBoundingClientRect().width,field:o.length===2?E?.dataset.f??null:o[0]??null,axis:null,base:y,preview:y}})},d=u=>{const m=e.state().drag;if(!m)return;const g=u.clientX-m.x0,E=u.clientY-m.y0;let y=m.axis;if(!y){if(Math.max(Math.abs(g),Math.abs(E))<dr)return;y=Math.abs(E)>Math.abs(g)&&m.field?"y":"x"}u.preventDefault();const S=m.base[n];let _=m.base;if(y==="x"){const b=g/m.width*1440;Math.round(b/15)!==0&&(_=ci(m.base,n,F(S.time)+b))}else{const b=di(S,m.field,Math.round(-E/ur),e.lim);_=m.base.map((C,O)=>O===n?b:C)}e.set({drag:{...m,axis:y,preview:_}})},p=()=>{const u=e.state().drag;if(!u)return;e.set({drag:null,...u.axis?{draggedAt:Date.now()}:{}});const m=u.base[n],g=u.preview[n];(m.time!==g.time||m.cool_temp!==g.cool_temp||m.heat_temp!==g.heat_temp)&&e.edit(t,u.preview,true)};return h`<div
    class="pill"
    role="group"
    aria-label=${mi(t,i)}
    style="left:${hi(i.time)};top:${l}px"
    @pointerdown=${c}
    @pointermove=${d}
    @pointerup=${p}
    @pointercancel=${()=>e.set({drag:null})}
    @click=${u=>{oe(u),ui(e.state())||e.set({sel:null})}}
  >
    ${o.map((u,m)=>h`${m?h`<span class="gap"></span>`:f}${r(u,1)}<span class="cir ${pi(u)}" data-f=${u}>${i[u]??"\u2013"}</span>${r(u,-1)}`)}
  </div>`}function fr(e){const{sel:t,adding:s,drag:n}=e.state(),i=c=>n&&t?.day===c?n.preview:e.day(c),o=t?i(t.day)[t.idx]:void 0,a=c=>d=>{if(oe(d),!s)return e.set({sel:null});const p=d.currentTarget.getBoundingClientRect(),u=ar(e.day(c),(d.clientX-p.left)/p.width*1440);u&&(e.edit(c,u.blocks),e.set({sel:{day:c,idx:u.idx},adding:false}))},l=c=>{if(oe(c),!t)return;const d=rr(e.day(t.day),t.idx);d&&(e.edit(t.day,d),e.set({sel:null}))},r=(c,d,p,u)=>h`<div class="stp">
    <span>${c}</span>
    <div>
      <button aria-label="${c} down" @click=${p}>−</button>
      <b>${d}</b>
      <button aria-label="${c} up" @click=${u}>+</button>
    </div>
  </div>`;return h`<div class="ns" @click=${()=>{t&&!ui(e.state())&&e.set({sel:null})}}>
    <div class="grid">
      ${N.map((c,d)=>h`<div class="drow ${c===e.today?"today":""} ${t?.day===c?"sel":""}">
        <span class="dl">${Xe(c).slice(0,3)}</span>
        <div class="trk ${s?"adding":""}" data-day=${c} @click=${a(c)}>
          ${i(c).map((p,u)=>t?.day===c&&t.idx===u?mr(e,c,d,u,p):h`<button class="bub" style="left:${hi(p.time)}" aria-label=${mi(c,p)}
                  @click=${m=>{oe(m),e.set({sel:{day:c,idx:u},adding:false})}}>${Qs(p)}</button>`)}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${hr.map((c,d)=>h`<span style="left:calc(52px + (100% - 66px) * ${d/6})">${c}</span>`)}
      ${o?h`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${F(o.time)/1440})">${Qe(o.time)}</div>`:f}
    </div>
    <div class="tools" @click=${oe}>
      ${t&&o?h`<span class="sx">
            <button class="a" @click=${()=>e.copyDay(t.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${Qs(o)}</span>
            <span>${Xe(t.day)} ${Qe(o.time)}</span>
          </span>`:h`<span></span>`}
      <span class="acts">
        <button class="a ${s?"act":""}" aria-pressed=${s} @click=${()=>e.set({adding:!s,sel:null})}>Add</button>
        <button class="r" ?disabled=${!t||e.day(t.day).length<=1} @click=${l}>Remove</button>
      </span>
    </div>
    <p class="note">${s?"Tap a day row where the new change should go.":"Tap a bubble to change its time or temperature."} The last bubble of a day also covers that day’s early hours.</p>
    ${t&&o?h`<div class="editor" @click=${oe}>
          <h3>${Xe(t.day)}</h3>
          ${r("Time",Qe(o.time),()=>en(e,t.day,t.idx,-15),()=>en(e,t.day,t.idx,15))}
          ${[...pt(o)].reverse().map(c=>r(c==="heat_temp"?"Heat to":"Cool to",`${o[c]??"\u2013"}\xB0`,()=>Kt(e,t.day,t.idx,c,-1),()=>Kt(e,t.day,t.idx,c,1)))}
          <button class="all" @click=${()=>e.copyDay(t.day)}>Copy this day to every day</button>
        </div>`:f}
  </div>`}const gr=ct`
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
`;function tn(e,t){return{prefix:e.prefix,zones:e.zones.map(s=>({...s,climate:s.climate??`climate.${s.slug}`})),seasons:e.seasons,fanGuard:e.features.fan_guard,ecoPreset:ce(e.features),offPeakEntity:U(e.features)?.entity??null,steering:e.features.steering===true,weatherEntity:e.weather_entity,units:e.units??"F",log:t}}const _r=new Set(["template","history_stats","statistics"]);async function Et(e,t){const{objectId:s}=ge(t);try{const i=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.unique_id;if(typeof i=="string"&&i)return i}catch{}return s}async function yr(e,t){try{const s=await e.callWS({type:"config_entries/get_single",entry_id:t}),n=s?.config_entry?.domain??s?.domain;if(typeof n=="string"&&n)return n}catch{}try{const s=await e.callWS({type:"config_entries/get"}),n=Array.isArray(s)?s.find(i=>i?.entry_id===t):void 0;if(typeof n?.domain=="string"&&n.domain)return n.domain}catch{}return null}const fi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Pe(e){return e instanceof Error?e.message:e&&typeof e=="object"?JSON.stringify(e):String(e)}function gi(e){const t=e;return t&&(t.status_code===404||t.status===404)?true:/\b404\b|not.found/i.test(Pe(e))}function br(e){if(!gi(e))return false;const t=e?.body,s=`${Pe(e)} ${typeof t=="string"?t:t?JSON.stringify(t):""}`;return/invalid entry/i.test(s)}async function wr(e,t){if(!e.callApi)return true;try{return await e.callApi("GET",`states/${t}`),true}catch(s){return!$r(s)}}function $r(e){const t=e;if(!(t&&(t.status_code===404||t.status===404)))return false;const s=e?.body,n=`${Pe(e)} ${typeof s=="string"?s:s?JSON.stringify(s):""}`;return/entity not found/i.test(n)}function ge(e){const t=e.indexOf(".");return{domain:e.slice(0,t),objectId:e.slice(t+1)}}function _i(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function et(e,t){const s=Oe(e,t.prefix,t.zones.map(n=>n.slug),t.seasons.map(n=>n.key));return s?.zone?t.zones.find(n=>n.slug===s.zone)??null:null}async function Be(e,t,s,n){const i=`${t}.${_i(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.config_entry_id===n)return r}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}throw new Error(`Could not locate the entity created by flow entry ${n} (expected around ${i})`)}async function Ke(e,t,s,n){if(t===s)return;let i;for(let o=0;o<3;o++)try{await e.callWS({type:"config/entity_registry/update",entity_id:t,new_entity_id:s}),n.log(`Renamed ${t} -> ${s}`);return}catch(a){i=a,await new Promise(l=>setTimeout(l,400*(o+1)))}throw new Error(`Could not rename ${t} to its contract id ${s} (${i instanceof Error?i.message:"registry error"})`)}async function vr(e,t){try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),t.log("Created label mzcs")}catch{}}async function qt(e,t){try{const n=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.labels??[];n.includes("mzcs")||await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...n,"mzcs"]})}catch{}}async function sn(e,t,s,n){const i=`automation.${_i(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.unique_id===t){await qt(e,r);return}}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}n.log(`NOTE: could not resolve the entity for automation ${t} to label it - the next Apply adopts it`)}function xr(e,t){for(const s in e.states)if(s.startsWith("automation.")&&e.states[s]?.attributes.id===t)return s;return null}async function qe(e,t,s,n){if(!e.callApi)throw new Error("callApi unavailable");let i=await e.callApi("POST","config/config_entries/flow",{handler:t,show_advanced_options:true});const o={...n};for(let a=0;a<8;a++){if(i.type==="create_entry"){const l=i.result?.entry_id;if(!l)throw new Error(`Flow ${t}: created an entry but returned no entry_id`);return l}if(i.type==="menu"){if(!s)throw new Error(`Flow ${t}: unexpected menu`);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,{next_step_id:s});continue}if(i.type==="form"){const l=(i.data_schema??[]).map(c=>c.name),r={};for(const c of l)c in o&&(r[c]=o[c],delete o[c]);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,r);continue}throw new Error(`Flow ${t}: unhandled step type ${i.type}`)}throw new Error(`Flow ${t}: did not complete`)}function kr(e,t,s,n){const{objectId:i}=ge(e),o=String(t.name??i),a=s.prefix;if(e.startsWith("sensor.")&&t.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${String(t.source)}', 'current_temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(e.startsWith("binary_sensor.")&&t.source==="hvac_action"){const l=et(e,s);if(!l)return null;const r=typeof t.power=="string"&&t.power?t.power:null,c=t.running??{},d=_=>typeof _=="number"&&Number.isFinite(_)?String(_):null,p=d(c.power_w)??`states('${A("run_power_w",a)}') | float(100)`,u=d(c.delta_deg)??`states('${A("run_delta_deg",a)}') | float(1)`,m=d(c.trend_rate)??`states('${A("run_trend_rate",a)}') | float(0.5)`,g=r?String(n?.states[r]?.attributes.unit_of_measurement??""):"",E=/^kw$/i.test(g.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,y=typeof t.trend_minutes=="number"&&t.trend_minutes>0?Math.round(t.trend_minutes):15,S=`(states('${w("room_trend",a,l.slug)}') | float(0)) * ${60/y}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:o,state:r?`{{ ${E} > (${p}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${u}) and ${S} <= -(${m})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${u}) and ${S} >= (${m})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(e.startsWith("sensor.")&&t.model==="runtime_mirror"){const l=et(e,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ states('sensor.${a}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(e.startsWith("sensor.")&&t.model==="runtime_expected"){const l=et(e,s);if(!l)return null;const r=s.units==="C"?"((tr | float) - 24) / 5":"((tr | float) - 75) / 10";return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set raw = states('input_text.${a}_${l.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${a}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${r} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,unit_of_measurement:"h",state_class:"measurement"}}}if(e===`sensor.${a}_next_block`){const l=`input_select.${a}_season`,r=`[${s.seasons.map(c=>`'${String(c.key)}'`).join(", ")}]`;return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set season = ${as(s.seasons)}.get(states('${l}'), states('${l}') | lower) %}{% set others = ${r} | reject('eq', season) | select('search', '_' ~ season ~ '$') | list %}{% set ns = namespace(ids=states.schedule | selectattr('entity_id', 'search', '^schedule\\.${a}_[a-z0-9_]+_' ~ season ~ '$') | list) %}{% if others %}{% set ns.ids = ns.ids | rejectattr('entity_id', 'search', '_(' ~ (others | join('|')) ~ ')$') | list %}{% endif %}{% set evs = ns.ids | map(attribute='attributes.next_event') | reject('none') | list %}{{ evs | min if evs | count > 0 else 'unknown' }}`}}}return e===`sensor.${a}_outdoor_temp`&&t.source==="weather"&&s.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${s.weatherEntity}', 'temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function yi(e,t){const s=t.prefix;if(e===`${s}_mzcs_engine`)return On(s,t.zones,t.seasons,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.steering??false);if(e===`${s}_mzcs_steering`)return Nn(s,t.zones,t.seasons,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.units??"F");if(e===`${s}_mzcs_watchdog`)return Ln(s);if(e===`${s}_mzcs_runtime_learning`)return In(s,t.zones,t.units??"F");if(e===`${s}_mzcs_runtime_alert`)return Fn(s,t.zones);const n=e.match(new RegExp(`^${s}_mzcs_fan_timer_(.+)$`));if(n){const i=t.zones.find(o=>o.slug===n[1]);return i?Rn(s,i,t.fanGuard):null}return null}async function Sr(e,t,s,n=()=>{}){const i=r=>{const c={kind:"config_entry",entryId:r,registered:true};return n(c),c},o={...t.spec,...t.meta??{}};if(t.id.startsWith("automation:")){const r=t.id.slice(11),c=yi(r,s);if(!c)return s.log(`SKIP ${t.id} - no payload generator`),null;let d=null;try{d=await e.callApi("GET",`config/automation/config/${r}`)}catch(p){if(!gi(p))throw new Error(`Could not verify whether ${t.id} already exists: ${Pe(p)}`);d=null}if(d){const p=Ne(d.description);return p&&Ie(d)===p?(await e.callApi("POST",`config/automation/config/${r}`,c),await sn(e,r,String(c.alias),s),s.log(`Recreated ${t.id} (existed in storage, pristine)`),{kind:"automation",automationId:r,preexisted:true}):(s.log(`KEEP ${t.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return await e.callApi("POST",`config/automation/config/${r}`,c),await sn(e,r,String(c.alias),s),{kind:"automation",automationId:r}}const{domain:a,objectId:l}=ge(t.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(a)){const r=String(o.name??l),c={};if(a==="timer"&&Object.assign(c,{restore:o.restore??true,duration:"0:30:00"}),a==="input_select"&&Object.assign(c,{options:o.options??["-"]}),a==="input_text"&&Object.assign(c,{max:typeof o.max=="number"?o.max:255}),a==="input_number"&&Object.assign(c,{min:o.min??0,max:o.max??100,step:o.step??1,...o.unit?{unit_of_measurement:o.unit}:{}}),a==="schedule"){const u=o.week;for(const m of fi)c[m]=u?.[m]??[]}const p=(await e.callWS({type:`${a}/create`,...c,name:l}))?.id??l;if(p!==l){try{await e.callWS({type:`${a}/delete`,[`${a}_id`]:p})}catch{s.log(`WARN: could not remove stray ${a} item ${p}`)}throw new Error(`HA assigned id "${p}" instead of "${l}" for ${t.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(r!==p)try{await e.callWS({type:`${a}/update`,[`${a}_id`]:p,...c,name:r})}catch{s.log(`NOTE: created ${t.id} but could not set its display name to "${r}"`)}if(a==="input_number"&&typeof o.seed=="number")try{await e.callService("input_number","set_value",{entity_id:t.id,value:o.seed})}catch{s.log(`NOTE: created ${t.id} but could not seed its default value ${o.seed}`)}if(a==="input_boolean")try{await e.callService("input_boolean","turn_off",{entity_id:t.id})}catch{s.log(`NOTE: created ${t.id} but could not confirm it starts OFF - check the zone switch before enabling`)}return{kind:"collection",domain:a,itemId:p}}if(t.kind==="template_sensor"||t.kind==="stats_sensor"){if(t.kind==="stats_sensor"){const p=String(o.name??l);if(o.model==="statistics_mean"){if(!s.weatherEntity)return s.log(`SKIP ${t.id} - no weather entity configured (CDD learning stays off)`),null;const E=await qe(e,"statistics",null,{name:p,entity_id:`sensor.${s.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),y=i(E);return await Ke(e,await Be(e,"sensor",p,E),t.id,s),y}const u=et(t.id,s);if(!u)return s.log(`SKIP ${t.id} - no zone match`),null;if(o.model==="statistics_change"){const E=typeof o.minutes=="number"&&o.minutes>0?Math.round(o.minutes):15,y=await qe(e,"statistics",null,{name:p,entity_id:w("room_temp",s.prefix,u.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(E/60),minutes:E%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),S=i(y);return await Ke(e,await Be(e,"sensor",p,y),t.id,s),S}const m=await qe(e,"history_stats",null,{name:p,entity_id:`binary_sensor.${s.prefix}_${u.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),g=i(m);return await Ke(e,await Be(e,"sensor",p,m),t.id,s),g}const r=kr(t.id,o,s,e);if(!r)return o.source==="weather"&&!s.weatherEntity?s.log(`SKIP ${t.id} - no weather entity configured`):s.log(`SKIP ${t.id} - not flow-creatable`),null;const c=await qe(e,r.handler,r.menu,r.fields),d=i(c);return await Ke(e,await Be(e,r.domain,String(r.fields.name),c),t.id,s),d}return s.log(`SKIP ${t.id} - unsupported kind ${t.kind}`),null}async function Er(e,t,s){for(const n of[...t].reverse())try{n.kind==="collection"?await e.callWS({type:`${n.domain}/delete`,[`${n.domain}_id`]:n.itemId}):n.kind==="automation"?await e.callApi("DELETE",`config/automation/config/${n.automationId}`):n.kind==="config_entry"&&n.entryId&&await e.callApi("DELETE",`config/config_entries/entry/${n.entryId}`),s.log(`Rolled back ${n.itemId??n.automationId??n.entryId}`)}catch{s.log(`ROLLBACK FAILED for ${n.itemId??n.automationId??n.entryId} - remove manually`)}}async function zr(e,t,s,n){const i=Array.isArray(t.spec.options)?t.spec.options.map(String):null,o=Array.isArray(t.from?.options)?t.from.options.map(String):null,a=e.states[t.id]?.state;if(!i||typeof a!="string"||i.includes(a))return;const l=o?o.indexOf(a):-1,r=o?o.filter((c,d)=>c!==i[d]).length:1/0;if(o&&o.length===i.length&&l>=0&&r===1&&n)try{await e.callService("input_select","select_option",{entity_id:t.id,option:i[l]}),s.log(`Re-selected "${i[l]}" on ${t.id} (was "${a}") so the active season survives its rename`);return}catch{}s.log(`NOTE: ${t.id} was set to "${a}", which is no longer an option - Home Assistant falls back to "${i[0]}". Re-select the intended season.`)}async function nn(e,t,s){const n={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},i=[];let o="create";await vr(e,s);try{for(const a of t.create){const l=await Sr(e,a,s,r=>i.push(r));l?(!l.preexisted&&!l.registered&&i.push(l),n.created++,s.log(`Created ${a.id}`),a.id.startsWith("automation:")||await qt(e,a.id)):n.skipped++}o="adopt";for(const a of t.adopt){const l=a.id.startsWith("automation:")?xr(e,a.id.slice(11)):a.id;l&&await qt(e,l),n.adopted++,s.log(`Adopted ${a.id}`)}o="update";for(const a of t.update)if(a.kind==="helper"){const{domain:l}=ge(a.id),{unit:r,...c}=a.spec,d={...c,...r?{unit_of_measurement:r}:{}};try{const p=await Et(e,a.id);if(await e.callWS({type:`${l}/update`,[`${l}_id`]:p,...d}),n.updated++,s.log(`Updated ${a.id}`),l==="input_select"){const u=![...t.create,...t.delete].some(m=>m.id.startsWith("schedule."));await zr(e,a,s,u)}}catch{n.skipped++,s.log(`SKIP update ${a.id} - not updatable`)}}else if(a.kind==="automation"&&e.callApi){const l=a.id.slice(11),r=yi(l,s);if(!r)n.skipped++,s.log(`KEEP ${a.id} - no generator for this automation`);else try{const c=await e.callApi("GET",`config/automation/config/${l}`),d=Ne(c?.description);d&&Ie(c)===d?(await e.callApi("POST",`config/automation/config/${l}`,r),n.updated++,s.log(`Regenerated ${a.id} (config changed; automation was untouched)`)):(n.skipped++,s.log(`KEEP ${a.id} - customized since generation; review it manually`))}catch{n.skipped++,s.log(`KEEP ${a.id} - could not read its config to verify`)}}else if((a.kind==="template_sensor"||a.kind==="stats_sensor")&&e.callWS)try{await e.callWS({type:"config/entity_registry/update",entity_id:a.id,name:String(a.spec.name??"")}),n.updated++,s.log(`Renamed ${a.id} to "${String(a.spec.name)}"`)}catch{n.skipped++,s.log(`SKIP update ${a.id} - could not set its display name`)}else if(a.kind==="schedule"&&e.callWS){const{objectId:l}=ge(a.id);try{const r=await Et(e,a.id),d=(await e.callWS({type:"schedule/list"})).find(u=>u.id===r);if(!d)throw new Error(`no storage item "${r}"`);const p={};for(const u of fi)p[u]=d[u]??[];await e.callWS({type:"schedule/update",schedule_id:r,name:String(a.spec.name??l),...p}),n.updated++,s.log(`Renamed ${a.id} to "${String(a.spec.name)}" (blocks preserved)`)}catch(r){n.skipped++,s.log(`SKIP update ${a.id} - could not rename without touching its blocks (${Pe(r)})`)}}else n.skipped++,s.log(`KEEP ${a.id} - ${a.kind} updates never overwrite existing content`);o="delete";for(const a of t.delete){if(a.id.startsWith("automation:")){const l=a.id.slice(11);let r=null;try{r=await e.callApi("GET",`config/automation/config/${l}`)}catch{r=null}if(!r){n.skipped++,s.log(`SKIP delete ${a.id} - config not readable`);continue}const c=Ne(r.description);if(!(c&&Ie(r)===c)){n.skipped++,s.log(`KEEP ${a.id} - customized or unsigned; delete it manually if intended`);continue}s.log(`snapshot ${l}: ${JSON.stringify(r)}`),await e.callApi("DELETE",`config/automation/config/${l}`)}else if(a.kind==="template_sensor"||a.kind==="stats_sensor"){let l,r=false;try{l=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[a.id]}))?.[a.id]?.config_entry_id,r=true}catch{l=void 0}if(!l){if(r&&!await wr(e,a.id)){n.deleted++,s.log(`Already removed ${a.id} - Home Assistant deleted it together with its source helper`);continue}n.skipped++,s.log(`SKIP delete ${a.id} - no owning config entry found; remove it manually`);continue}const c=await yr(e,l);if(!c||!_r.has(c)){n.skipped++,s.log(`KEEP ${a.id} - its config entry ${l} belongs to "${c??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}s.log(`snapshot ${a.id}: config entry ${l} (${c})`);try{await e.callApi("DELETE",`config/config_entries/entry/${l}`)}catch(d){if(!br(d))throw d;n.deleted++,s.log(`Already removed ${a.id} - config entry ${l} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:l}=ge(a.id),r=await Et(e,a.id),c=Oe(a.id,s.prefix,s.zones.map(d=>d.slug),s.seasons.map(d=>d.key));if(c?.cls==="room_override_timer"&&c.zone){try{await e.callService("timer","cancel",{entity_id:a.id})}catch{}try{await e.callService("input_text","set_value",{entity_id:w("applied_block_marker",s.prefix,c.zone),value:""}),s.log(`Released steering override for ${c.zone} before deleting its timer`)}catch{s.log(`NOTE: could not clear ${c.zone}'s applied-block marker before deleting its timer`)}}if(l==="schedule")try{const p=(await e.callWS({type:"schedule/list"})).find(u=>u.id===r);p&&s.log(`snapshot ${r}: ${JSON.stringify(p)}`)}catch{s.log(`NOTE: could not snapshot ${a.id} before delete`)}else{const d=e.states[a.id];s.log(`snapshot ${a.id}: state=${JSON.stringify(d?.state??null)} attributes=${JSON.stringify(d?.attributes??{})}`)}await e.callWS({type:`${l}/delete`,[`${l}_id`]:r})}n.deleted++,s.log(`Deleted ${a.id}`)}}catch(a){n.ok=false,s.log(`ERROR during ${o}: ${a instanceof Error?a.message:String(a)} - rolling back this run's creates. Already-applied updates/deletes from this run are NOT reverted; see the log above for what landed.`),await Er(e,i,s)}return n}const on=5;function Ar(e,t,s,n,i,o=true){if(!o)return{status:"noweather",label:"no weather entity"};if(i.samples<on||!Number.isFinite(t)||t<=0){const d=Math.max(0,on-i.samples);return{status:"learning",label:d>0?`learning \xB7 ${d} more ${d===1?"day":"days"}`:"learning"}}if(!Number.isFinite(e)||n<6)return{status:"pending",label:""};const a=Math.min(n,24)/24,l=t*a,r=l*(1+s/100),c=Math.max(.5,3*(Number.isFinite(i.scale)?i.scale:0)*a);return e>r&&e-l>c?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const bi=1,zt={v:bi,w:0,st:0,sy:0,stt:0,sty:0,n:0,sc:0,ch:0,cl:0,d:"",y:0,e:0,z:0,a:"",s:""};function W(e,t=0){const s=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(s)?s:t}function Tr(e){if(typeof e!="string"||!e.startsWith("{"))return{...zt};let t;try{t=JSON.parse(e)}catch{return{...zt}}if(!t||typeof t!="object")return{...zt};const s=t.a;return{v:W(t.v,bi),w:W(t.w),st:W(t.st),sy:W(t.sy),stt:W(t.stt),sty:W(t.sty),n:Math.max(0,Math.round(W(t.n))),sc:W(t.sc),ch:W(t.ch),cl:W(t.cl),d:typeof t.d=="string"?t.d:"",y:W(t.y),e:W(t.e),z:W(t.z),a:s==="spike"||s==="drift_up"||s==="drift_down"?s:"",s:typeof t.s=="string"?t.s:""}}const an=/^([01]\d|2[0-3]):[0-5]\d$/,te=1440;function At(e){const[t,s]=e.split(":").map(Number);return t*60+s}function rn(e){if(e>=te)return"24:00:00";const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:00`}function ln(e){const t=String(e??""),s=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(t);if(!s)return;const n=Number(s[1]),i=Number(s[2]);if(n===24&&i===0)return te;if(!(n>23||i>59))return n*60+i}function ee(e){const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function cn(e,t){return`${ee(e)}-${t>=te?"24:00":ee(t)}`}function Dr(e){for(const i of e){if(!an.test(i.from))throw new Error(`Bad start time "${i.from}".`);const o=(i.to??"").trim();if(o&&!an.test(o))throw new Error(`Bad end time "${o}".`);if(o&&o===i.from)throw new Error(`A daypart starting at ${i.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=new Set;for(const i of t){if(s.has(i.from))throw new Error("Two dayparts start at the same time - give each its own start.");s.add(i.from)}const n=[];for(let i=0;i<t.length;i++){const o=t[i],a=At(o.from),l=(o.to??"").trim();if(!l){const c=t[i+1],d=c?At(c.from):te;n.push({start:a,end:d,sensor:o.sensor,row:cn(a,d)});continue}const r=l==="00:00"?te:At(l);if(r>a)n.push({start:a,end:r,sensor:o.sensor,row:cn(a,r)});else{const c=`${ee(a)}-${ee(r)}`;n.push({start:a,end:te,sensor:o.sensor,row:c}),n.push({start:0,end:r,sensor:o.sensor,row:c})}}n.sort((i,o)=>i.start-o.start||i.end-o.end);for(let i=1;i<n.length;i++){const o=n[i-1],a=n[i];if(a.start<o.end)throw new Error(`Dayparts overlap: ${o.row} and ${a.row}. Shorten one of them so no minute belongs to two dayparts.`)}return n.map(i=>({from:rn(i.start),to:rn(i.end),data:{sensor:i.sensor}}))}function Mr(e){const t=[];for(const a of e??[]){const l=ln(a?.from),r=ln(a?.to);l===void 0||r===void 0||r<=l||t.push({start:l,end:r,sensor:String(a?.data?.sensor??"thermostat")})}t.sort((a,l)=>a.start-l.start);const s=t.find(a=>a.start===0),n=t.find(a=>a.end===te),i=[];let o;s&&n&&s!==n&&s.sensor===n.sensor&&s.end<n.start&&(i.push({from:ee(n.start),to:ee(s.end),sensor:s.sensor}),o=s);for(const a of t)o&&(a===s||a===n)||i.push({from:ee(a.start),...a.end>=te?{}:{to:ee(a.end)},sensor:a.sensor});return i.sort((a,l)=>a.from.localeCompare(l.from))}const Cr=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Or(e){const t={};for(const s of Cr)t[s]=e;return t}const ds={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},Zt={cobalt:{label:"Cobalt",tokens:ds},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},Tt="cobalt",Yt=/^#[0-9a-f]{6}$/i,lt=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function dn(e){return`custom:${lt.map(t=>e[t]).join(",")}`}function Rr(e){return lt.every(s=>Yt.test(e[s]))?{...e}:{...ds}}function un(e){const t={presetKey:Tt,tokens:Zt[Tt].tokens};if(!e)return t;const s=e==="nest-blue"?Tt:e,n=Zt[s];if(n)return{presetKey:s,tokens:n.tokens};if(e.startsWith("custom:")){const i=e.slice(7).split(",");if(i.length===5&&i.every(o=>Yt.test(o.trim()))){const[o,a,l,r,c]=i.map(d=>d.trim().toLowerCase());return{presetKey:"custom",tokens:{...ds,accent:o,accentBright:a,good:l,warn:r,bad:c}}}if(i.length===lt.length&&i.every(o=>Yt.test(o.trim())))return{presetKey:"custom",tokens:Object.fromEntries(lt.map((a,l)=>[a,i[l].trim().toLowerCase()]))}}return t}const wi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function hn(e){const t={};for(const s of wi)Array.isArray(e[s])&&(t[s]=e[s]);return t}async function Nr(e,t,s,n,i){const o=Z(t,s,n),a=X(t,s,n);if(!Wn(i))return{status:"custom",id:o};if(!e.callWS)return{status:"error",id:o,error:"Home Assistant connection unavailable."};try{const l=await e.callWS({type:"schedule/list"}),r=l.find(u=>u.id===a.split(".")[1]),c=l.find(u=>u.id===o.split(".")[1]);if(!c)return{status:"absent",id:o};if(!r)throw new Error(`the season schedule (${a}) could not be read`);const d=po(hn(r),i);if(!d)return{status:"custom",id:o};if(mo(d,hn(c)))return{status:"unchanged",id:o};const p={type:"schedule/update",schedule_id:String(c.id),name:String(c.name??o.split(".")[1])};for(const u of wi)p[u]=d[u]??[];return await e.callWS(p),{status:"written",id:o}}catch(l){return{status:"error",id:o,error:l instanceof Error?l.message:String(l)}}}async function Dt(e,t,s){const n=[];for(const{zone:i,season:o}of s){const a=e.states[w("holiday_source",t,i)]?.state??re;n.push(await Nr(e,t,i,o,a))}return n}function Mt(e){const t=e.filter(a=>a.status==="written").length,s=e.filter(a=>a.status==="unchanged").length,n=e.filter(a=>a.status==="custom").length,i=e.filter(a=>a.status==="error");if(!t&&!s&&!n&&!i.length)return null;const o=[];return t&&o.push(`${t} holiday schedule${t===1?"":"s"} updated`),s&&o.push(`${s} unchanged`),n&&o.push(`${n} ${Y.toLowerCase()} (left as edited)`),i.length&&o.push(`${i.length} could not be synced: ${i.map(a=>a.error).join("; ")}`),o.join(", ")}const $i=2,vi=4;function Ir(e,t=$i,s=vi){const n=Math.abs(e);return n<=t?"green":n<=s?"amber":"red"}function Ct(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function Lr(e){const t=Math.round(e);return`${t>0?"+":""}${t}\xB0`}function Fr(e,t){let s=e!=null&&e>0?e:$i,n=t!=null&&t>0?t:vi;return n<=s&&(n=s+1),{greenMax:s,amberMax:n}}function Pr(e){const t=e.default_mode;return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:t,cool_temp:t==="heat"?null:t==="heat_cool"?84:78,heat_temp:t==="heat"?68:t==="heat_cool"?66:null}]}}}function Wr(e,t){const s={};for(const n of e){s[n]={};for(const i of t)s[n][i.key]=Pr(i)}return s}const pn=e=>e?"On":"Off";function jr(e){let t;try{t=ht(e)}catch{t=e}const s=(t.zones??[]).map(u=>{const m=H(u.room_sensors),g=m.length===0?"no room sensors":m.map(b=>`${b.name??b.entity}${b.last_seen?" (last-seen \u2713)":""}`).join(", "),E=typeof u.power_entity=="string"?u.power_entity.trim():"",y=typeof u.guard_entity=="string"?u.guard_entity.trim():"",S=E?ls(u.running):null,_=S?` \xB7 running: ${[S.power_w!=null?`${S.power_w} W`:null,S.delta_deg!=null?`${S.delta_deg}\xB0`:null,S.trend_rate!=null?`${S.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:u.name,value:u.entity,detail:`${g}${E?` \xB7 power: ${E}`:""}${_}${y?` \xB7 guard: ${y}`:""}`}}),n=t.seasons??Q(),i=t.seasons===void 0,o=n.map(u=>({label:`${u.name||"(unnamed)"}${i?" (default)":""}`,value:u.default_mode,detail:`key: ${String(u.key)}`}));o.push({label:"Season switching",value:t.season_switch??"manual",detail:"Only Manual does anything today; the auto modes are the planned recommender."});const a=t.features??{},l=ce(a),r=U(a),c=[{label:"Fan timer presets",value:a.fan_timer===void 0?"15 / 30 / 60 min (default)":a.fan_timer.length>0?`${a.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:pn(a.anomaly_alerts??true)},{label:"Fan guard helper",value:a.fan_guard??"none"},{label:"Standby preset stand-down",value:l===null?"Off - HA owns standby":`'${l}'${a.eco_preset===void 0?" (default)":""}`},{label:"Off-peak holidays",value:r?r.entity:"Off",...r?{detail:"which rows each zone follows is on the Zones tab"}:{}},{label:"Comfort steering",value:pn(a.steering===true)},{label:"Room-trend window (power zones)",value:Le(a.run_trend_minutes)!==null?`${Le(a.run_trend_minutes)} min`:`${ot} min (default)`}],d=le(t.display),p=[{label:"Last-seen age on room rows",value:d.lastSeen},{label:"Ageing threshold",value:`${d.ageingMs/6e4} min${d.ageingMs===An*6e4&&t.display?.ageing_minutes===void 0?" (default)":""}`},{label:"Stale after",value:`${d.staleMs/36e5} h${d.staleMs===ns*36e5&&t.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:t.prefix??"climate"},{label:"Temperature units",value:t.units==="C"||t.units==="F"?`\xB0${t.units}`:"Home Assistant's (default)"},{label:"Weather entity",value:t.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:s},{key:"seasons",label:"Seasons",rows:o},{key:"features",label:"Features",rows:c},{key:"display",label:"Display & Advanced",rows:p}]}const mn={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",runtime_expected:"template_sensor",runtime_model:"helper",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function Ze(e,t){if(!e.callWS)return[];try{const s=await e.callWS({type:`${t}/list`});return Array.isArray(s)?s:[]}catch(s){throw new Error(`Could not read the ${t} list from Home Assistant: ${s instanceof Error?s.message:String(s)}`)}}const Hr=new Set(["template","history_stats","statistics"]);async function Ur(e,t){const s=new Map;if(!e.callWS||t.size===0)return s;try{const n=await e.callWS({type:"config_entries/get"});if(!Array.isArray(n))return s;for(const i of n)typeof i?.entry_id=="string"&&t.has(i.entry_id)&&typeof i.domain=="string"&&i.domain&&s.set(i.entry_id,i.domain)}catch{}return s}async function fn(e,t){const s=new Map;if(!e.callWS||t.length===0)return s;try{const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,{labels:o.labels??[],...typeof o.unique_id=="string"&&o.unique_id?{uniqueId:o.unique_id}:{},...typeof o.config_entry_id=="string"&&o.config_entry_id?{configEntryId:o.config_entry_id}:{}})}catch{}return s}async function Br(e,t){const s={read:false,zones:[],schedules:new Set};if(!e.callApi)return s;try{const n=await e.callApi("GET",`config/automation/config/${t}_mzcs_engine`),i=new Set,o=new Set,a=new Set,l=d=>{if(Array.isArray(d)){d.forEach(l);return}if(d&&typeof d=="object"){const p=d,u=p.repeat;if(u&&Array.isArray(u.for_each))for(const g of u.for_each){const E=g?.zone;typeof E=="string"&&/^[a-z0-9_]+$/.test(E)&&i.add(E)}const m=p.variables?.season;if(typeof m=="string"&&m.includes(".get("))for(const g of m.matchAll(/: '([a-z0-9_]+)'/g))o.add(g[1]);if(p.trigger==="state"&&Array.isArray(p.entity_id))for(const g of p.entity_id)typeof g=="string"&&g.startsWith(`schedule.${t}_`)&&a.add(g);Object.values(p).forEach(l)}};l(n);const r=new Set;for(const d of i)for(const p of o)r.add(`schedule.${t}_${d}_${p}`),r.add(`schedule.${t}_${d}_${p}_holiday`);const c=new Set([...a].filter(d=>r.has(d)));return{read:true,zones:[...i],schedules:c}}catch{return s}}async function Kr(e,t,s,n){const i=[],o=new Set;for(const v in e.states){const D=Oe(v,t,s,n);if(!D)continue;const T=mn[D.cls];T&&(i.push({id:v,kind:T}),o.add(v))}const a=(v,D)=>{o.has(v)||(i.push({id:v,kind:D}),o.add(v))},l=await Br(e,t);for(const v of l.schedules)e.states[v]&&a(v,"schedule");const r=l.zones.filter(v=>!s.includes(v));if(r.length)for(const v in e.states){const D=Oe(v,t,r,n);D?.zone&&a(v,mn[D.cls])}const[c,d,p,u,m]=await Promise.all([Ze(e,"timer"),Ze(e,"input_select"),Ze(e,"input_number"),Ze(e,"schedule"),fn(e,i.map(v=>v.id))]),g=(v,D)=>{const T=new Map;for(const z of v)z.id&&T.set(`${D}.${z.id}`,z);return T},E=new Map([...g(c,"timer"),...g(d,"input_select"),...g(p,"input_number"),...g(u,"schedule")]),y=[];for(const v of i){const D=m.get(v.id)?.uniqueId,T=v.id.slice(0,v.id.indexOf(".")),z=D?E.get(`${T}.${D}`):E.get(v.id),I=e.states[v.id];let K={};if(v.id.startsWith("input_number.")&&z){const L=z.unit_of_measurement;K={name:z.name,min:z.min,max:z.max,step:z.step,...L!=null?{unit:L}:{}}}else if(v.id.startsWith("input_select.")&&z)K={name:z.name,options:z.options};else if(v.id.startsWith("timer.")&&z)K={name:z.name,restore:z.restore??false};else if(v.id.startsWith("schedule.")&&z)K={name:z.name};else if(v.id.startsWith("input_text.")&&I){const L=I.attributes.max;K={name:I.attributes.friendly_name??v.id,...typeof L=="number"&&Number.isFinite(L)?{max:L}:{}}}else I&&(K={name:I.attributes.friendly_name??v.id});y.push({id:v.id,kind:v.kind,spec:K,managed:(m.get(v.id)?.labels??[]).includes(Ft)})}const S=new Set;for(const v of y)if((v.kind==="template_sensor"||v.kind==="stats_sensor")&&v.managed){const D=m.get(v.id)?.configEntryId;D&&S.add(D)}const _=await Ur(e,S);for(const v of y){if(v.kind!=="template_sensor"&&v.kind!=="stats_sensor")continue;const D=m.get(v.id)?.configEntryId,T=D?_.get(D):void 0;T!==void 0&&(v.foreignEntry=!Hr.has(T))}const b=[];for(const v in e.states){if(!v.startsWith("automation."))continue;const D=e.states[v];if(!D)continue;const T=D.attributes.id;typeof T=="string"&&T.startsWith(`${t}_mzcs_`)&&b.push({cfgId:T,entityId:v,alias:String(D.attributes.friendly_name??T)})}const[C,O]=await Promise.all([Promise.all(b.map(async({cfgId:v})=>{if(!e.callApi)return{sig:"unknown",pristine:void 0};try{const D=await e.callApi("GET",`config/automation/config/${v}`),T=Ne(D?.description);return{sig:T??"unknown",pristine:T?Ie(D)===T:false}}catch{return{sig:"unknown",pristine:void 0}}})),fn(e,b.map(v=>v.entityId))]);return b.forEach(({cfgId:v,entityId:D,alias:T},z)=>{y.push({id:`automation:${v}`,kind:"automation",spec:{alias:T,sig:C[z].sig},managed:(O.get(D)?.labels??[]).includes(Ft),pristine:C[z].pristine})}),y}var qr=Object.defineProperty,Zr=Object.getOwnPropertyDescriptor,k=(e,t,s,n)=>{for(var i=n>1?void 0:n?Zr(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&qr(t,s,i),i};const Yr=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],Gr=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / season / high)"},{key:"bad",label:"Alert (out of range)"}];function Vr(e,t,s){return!s.some(n=>n.name&&R(e,w("zone_enabled",t,M(n.name))))}const Jr=["fan_timer","running_sensor","runtime_today","runtime_expected","runtime_model","runtime_mirror","applied_block_marker","zone_enabled","room_trend","room_override_timer","target_room_select","steer_target","sensor_schedule","holiday_source"],Xr=["season_select","theme","off_peak_paused_on","outdoor_daily_mean"],Ot=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"override_minutes",label:"Steering override duration (min)"},{cls:"steer_min_setpoint",label:"Steering lowest setpoint (\xB0)"},{cls:"steer_max_setpoint",label:"Steering highest setpoint (\xB0)"},{cls:"steer_max_offset",label:"Steering max offset from block (\xB0)"}];function Ye(e,t,s){const n=s>t?Math.max(0,Math.min(1,(e-t)/(s-t))):.5,i=[41,121,230],o=[226,122,49];return`rgb(${i.map((a,l)=>Math.round(a+(o[l]-a)*n)).join(",")})`}function gn(e){const[t,s]=e.split(":");let n=Number(t);const i=n>=12?"PM":"AM";return n=n%12===0?12:n%12,`${n}:${s} ${i}`}const _n={all:"Every day",wd:"Weekdays",we:"Weekend"},Qr={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function el(e){const t=Qr[e];if(t)return t;const s=e.replace(/_/g," ").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):e}console.info(`%c ${En} %c v${Sn}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");let $=class extends fe{constructor(){super(...arguments),this._zoneIndex=0,this._nest={view:"home",sel:"",sheet:"",page:"",fanDur:15},this._ctrlOpen=false,this._setupOpen=false,this._schedOpen=false,this._schedName="",this._schedBusy=false,this._schedDrafts=new Map,this._schedEdited=new Set,this._schedTarget="season",this._holidayAckTick=0,this._rtOpen=false,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._ns=kt,this._nsChain=Promise.resolve(),this._steerTemp=76,this._steerMins=60,this._dpSaving=false,this._dpNonUniform=false}setConfig(e){const t=ht(e);this._config=t,this._zoneIndex>=Math.max(t.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>il),document.createElement(zn)}static getStubConfig(){return{prefix:"climate",zones:[]}}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){return this._config?.zones[this._zoneIndex]}_nudge(e){const t=this._zone();if(!t||!this.hass)return;const s=Ae(this.hass,t.entity);if(s.setpoint==null)return;const n=this.hass.states[t.entity]?.attributes,i=pa(s.setpoint+e,s.setpoint,n?.min_temp,n?.max_temp);i!==s.setpoint&&ya(this.hass,t.entity,i)}_provisionInput(){const e=this._config,t=e.seasons??Q(),s=Wr(e.zones.map(n=>M(n.name)),t);return Eo({...e,prefix:this._prefix,seasons:t,units:Ss(e)},s,M)}_units(){return Ss(this._config)}_metricHint(){return this._config?.units===void 0&&qi(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(e){return Kr(this.hass,e.prefix,e.zones.map(t=>t.slug),e.seasons.map(t=>String(t.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e);this._dryRun=he(xe(e),t),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const e=(this._config?.zones??[]).filter(t=>t.entity);return e.length===0?null:`${this._prefix}|${e.map(t=>t.entity).join(",")}`}async _runCompetingScan(e=false){if(!this.hass||!this._config||this._cwScanning)return;const t=this._config.zones.filter(i=>i.entity),s=this._cwKey();if(!s||!e&&this._cwScannedFor===s&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let n=false;try{const i=await xa(this.hass,this._prefix,Ft,t);this._cwKey()===s?(this._cwScan=i,this._cwScannedFor=s):n=true}catch(i){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===s?this._cwError=i instanceof Error?i.message:String(i):n=true}finally{this._cwScanning=false}n&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e),s=he([],t),n={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(s.delete.sort((i,o)=>(n[i.kind]??9)-(n[o.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=s,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}}}async _runTeardown(){const e=this.hass,t=this._config,s=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!e||!t||!s||this._tdRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==t||this._dryRun!==s){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const o=he([],i),a={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(o.delete.sort((c,d)=>(a[c.kind]??9)-(a[d.kind]??9)),je(o)!==je(s)){this._dryRun=o,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const c of n.zones){const d=w("zone_enabled",n.prefix,c.slug);if(R(e,d))try{await e.callService("input_boolean","turn_off",{entity_id:d}),this._execLog=[...this._execLog,`Disabled scheduling for ${c.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${d}`]}}const l=await nn(e,o,tn(n,c=>{this._execLog=[...this._execLog,c]}));this._execResult=l;const r=await this._fetchExistingFor(n);this._dryRun=he(xe(n),r),this._dryRunKind="setup"}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._tdRunning=false}}}async _runApply(){const e=this.hass,t=this._config,s=this._dryRun;if(!(!e||!t||!s||this._execRunning)){if(!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const o=he(xe(n),i);if(je(o)!==je(s)){this._dryRun=o,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}const a=await nn(e,o,tn(n,r=>{this._execLog=[...this._execLog,r]}));if(this._execResult=a,a.ok){const r=await this._syncAllHolidays("Holiday schedules");r&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${r}`])}const l=await this._fetchExistingFor(n);this._dryRun=he(xe(n),l)}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(e){e!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=e,e==="objects"&&this._loadObjects(),e==="zones"&&this._syncAllHolidays("Drift check"))}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(e=false){if(!this.hass||this._objectsLoading)return;const t=`${this._prefix}|${(this._config?.zones??[]).map(s=>s.name).join(",")}`;if(!(!e&&this._objectsLoadedFor===t&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const s=this._provisionInput(),n=await this._fetchExistingFor(s),i=xe(s),o=new Map(n.map(r=>[r.id,r])),a=new Set(i.map(r=>r.id)),l=i.map(r=>{const c=o.get(r.id),d=c?c.managed?c.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:d}});for(const r of n)r.managed&&!a.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=t}catch(s){this._objectsError=s instanceof Error?s.message:String(s)}finally{this._objectsLoading=false}}}_renderSetup(){const e=[{key:"zones",label:"Zones"},{key:"tuning",label:"Tuning"},{key:"objects",label:"Objects"},{key:"setup",label:"Setup"},{key:"config",label:"Config"},{key:"appearance",label:"Theme"},{key:"danger",label:"Danger"}],t=this._setupTab;return h`
      <div class="setup">
        <div class="setuphead">
          <p class="setup-title" style="margin:0;">Settings</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        <div class="settabs">
          ${e.map(s=>h`
              <button
                class=${s.key===t?s.key==="danger"?"settab on danger":"settab on":s.key==="danger"?"settab dangertab":"settab"}
                @click=${()=>this._setSetupTab(s.key)}
              >
                ${s.label}
              </button>
            `)}
        </div>
        ${t==="zones"?this._renderZonesTab():f}
        ${t==="tuning"?this._renderTuningTab():f}
        ${t==="objects"?this._renderObjectsTab():f}
        ${t==="setup"?this._renderSetupTab():f}
        ${t==="config"?this._renderConfigTab():f}
        ${t==="appearance"?this._renderThemePicker():f}
        ${t==="danger"?this._renderTeardown():f}
      </div>
    `}_renderConfigTab(){if(!this._config)return f;const e=jr(this._config),t=e.find(s=>s.key===this._configTab)??e[0];return h`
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
              ${s.detail?h`<p class="cfgdetail">${s.detail}</p>`:f}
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
        ${this._dryRunError?h`<p class="setup-err">${this._dryRunError}</p>`:f}
        ${this._renderCompetingWriters()}
        ${e?h`
              <div class="planwrap">
                ${[["Create",e.create,""],["Adopt",e.adopt,""],["Update",e.update,""],["Delete",e.delete,"del"],["Unchanged",e.noop,"quiet"]].map(([t,s,n])=>h`
                    <p class="plan-h ${n}">${t} (${s.length})</p>
                    ${s.length>0&&t!=="Unchanged"?h`<ul class="plan-list ${n}">
                          ${s.map(i=>h`<li>${i.id}</li>`)}
                        </ul>`:t==="Unchanged"&&s.some(i=>"kept"in i&&i.kept)?h`<ul class="plan-list ${n}">
                            ${s.filter(i=>"kept"in i&&i.kept).map(i=>h`<li>${i.id} · kept (${"kept"in i?i.kept:""})</li>`)}
                          </ul>`:f}
                  `)}
              </div>
              ${this._renderApply(e)}
            `:f}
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
      `;const e=this._cwScan;if(!e)return f;const t=h`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,s=[`Scanned ${e.scanned} automation${e.scanned===1?"":"s"} and scripts`,e.skippedOwn>0?`, excluding ${e.skippedOwn} of this card's own`:"",e.blueprints>0?`. ${e.blueprints} blueprint automation${e.blueprints===1?" was":"s were"} checked by ${e.blueprints===1?"its":"their"} configured inputs only`:"",e.unreadable>0?`. ${e.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",e.capped?". Coverage was capped, so some were not scanned":"",e.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),n=e.conflicts.length===0&&e.notes.length===0,i=n&&!e.capped&&e.unreadable===0&&!e.degraded&&e.blueprints===0;return h`
      <div class="cwwrap">
        ${i?h`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:f}
        ${n&&!i?h`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:f}
        ${e.conflicts.length>0?h`
              <p class="cw-h bad">Something else also writes to these thermostats (${e.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${e.conflicts.map(o=>this._cwRow(o))}</ul>
            `:f}
        ${e.notes.length>0?h`
              <p class="cw-h warn">Also worth knowing (${e.notes.length})</p>
              <p class="setup-sub">
                These do not fight the setpoint, but they change how the engine behaves. Something
                else writing the standby preset can make the schedule quietly stop applying, because
                the engine stands down while that preset is on.
              </p>
              <ul class="cw-list">${e.notes.map(o=>this._cwRow(o))}</ul>
            `:f}
        <p class="cw-foot">${s} This check is advisory and never blocks Apply.</p>
        ${t}
      </div>
    `}_renderTeardown(){const e=this._dryRunKind==="teardown"?this._dryRun:void 0,t=this._prefix,s=this._tdConfirm.trim()===t,n=this._dryRunning||this._execRunning;return h`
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
      ${this._tdArmed&&e?h`
            <div class="planwrap">
              <p class="plan-h del">Will be deleted (${e.delete.length})</p>
              <ul class="plan-list del">
                ${e.delete.map(i=>h`<li>${i.id}</li>`)}
              </ul>
            </div>
            <p class="setup-sub">
              Zone scheduling is turned off first, so your thermostats' own app schedules take
              over before anything is removed. Automations you have customized are kept and
              listed for manual review.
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
          `:f}
      ${this._tdRunning?h`<p class="setup-sub">Removing…</p>`:f}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?h`<ul class="plan-list exec-log">
            ${this._execLog.map(i=>h`<li>${i}</li>`)}
          </ul>`:f}
    `}_buildDiag(){const e=this.hass,t=this._config;if(!e||!t)return;const s=(t.zones??[]).map((i,o)=>{const a=w("zone_enabled",this._prefix,M(i.name));return{zone:i.name,index:o,state:R(e,a)?e.states[a]?.state??"unknown":"not provisioned"}}),n=this._dryRun;this._diagText=Ro({cardVersion:Sn,haVersion:e.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:t,plan:n?{create:n.create.length,adopt:n.adopt.length,update:n.update.length,delete:n.delete.length,noop:n.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(i=>i.status):null,zoneEnabled:s,activeSeason:e.states[A("season_select",this._prefix)]?.state,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(e){const t=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t),this._diagStatus="copied";return}}catch{}e.readOnly=false,e.focus(),e.setSelectionRange(0,t.length),e.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const e=this._objects,t=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],s={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply on the Setup tab."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return h`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?h`<p class="setup-err">${this._objectsError}</p>`:f}
      ${e?h`
            ${t.map(n=>{const i=e.filter(o=>n.kinds.includes(o.kind));return i.length===0?f:h`
                <p class="plan-h">${n.label} (${i.length})</p>
                ${i.map(o=>{const a=s[o.status];return h`
                    <div class="objrow" title=${a.hint} @click=${()=>this._moreInfo(o.id)}>
                      <span class="objname">${o.name}</span>
                      <span class="objid">${o.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${a.cls}">${a.label}</span>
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
                </p>`:f}
            ${this._diagTextHasIds?h`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:f}
          `:f}
    `}_moreInfo(e){if(e.startsWith("automation:")){const t=e.slice(11),s=this.hass;let n;if(s){for(const i in s.states)if(i.startsWith("automation.")&&s.states[i]?.attributes.id===t){n=i;break}}if(!n)return;e=n}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:true,composed:true}))}_renderApply(e){const t=ko(e).length,s=this._execResult;return h`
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
            `:f}
      ${this._execRunning?h`<p class="setup-sub">Applying…</p>`:f}
      ${this._execLog.length>0?h`<ul class="plan-list exec-log">
            ${this._execLog.map(n=>h`<li>${n}</li>`)}
          </ul>`:f}
      ${s?h`<p class="setup-sub ${s.ok?"":"setup-err"}">
            ${s.ok?`Done - ${s.created} created, ${s.adopted} adopted, ${s.updated} updated, ${s.deleted} deleted${s.skipped?`, ${s.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:"Apply failed - created objects from this run were rolled back. See the log above."}
          </p>`:f}
    `}_renderZonesTab(){const e=this.hass;if(!e)return f;const t=A("season_select",this._prefix),s=e.states[t],n=Array.isArray(s?.attributes.options)?s.attributes.options:[];if(Ot.map(l=>({...l,id:A(l.cls,this._prefix)})).filter(l=>R(e,l.id)),!s&&Vr(e,this._prefix,this._config?.zones??[]))return h`<p class="setup-sub">Zone switches appear here once the card is provisioned.</p>`;const i=(this._config?.zones??[]).map(l=>{const r=M(l.name);return{name:l.name,enableId:w("zone_enabled",this._prefix,r),markerId:w("applied_block_marker",this._prefix,r)}}).filter(l=>R(e,l.enableId)),o=i.length>0&&i.every(l=>e.states[l.enableId]?.state==="on"),a=i.some(l=>e.states[l.enableId]?.state==="on");return h`
      ${i.length>0?h`
            <div class="managerow master">
              <span>Scheduling · all zones</span>
              <button
                class=${o?"chip togg on":"chip togg"}
                @click=${()=>{for(const l of i)Fs(e,l.enableId,l.markerId,!a)}}
              >
                ${o?"On":a?"Mixed":"Off"}
              </button>
            </div>
            ${i.map(l=>{const r=e.states[l.enableId]?.state==="on";return h`
                <div class="managerow">
                  <span>${l.name} scheduling</span>
                  <button
                    class=${r?"chip togg on":"chip togg"}
                    @click=${()=>void Fs(e,l.enableId,l.markerId,!r)}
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
                @change=${l=>void Ls(e,t,l.target.value)}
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
    `}_holidayAckKey(){return`mzcs:${this._prefix}:holiday_ack_season`}_seasonReminder(){const e=this.hass,t=this._config;if(!e||!t||!U(t.features))return null;const s=e.states[A("season_select",this._prefix)]?.state;if(!s||s==="unknown"||s==="unavailable")return null;this._holidayAckTick;let n=null;try{if(n=localStorage.getItem(this._holidayAckKey()),n===null)return localStorage.setItem(this._holidayAckKey(),s),null}catch{return null}if(n===s)return null;const i=t.zones.filter(o=>o.name).map(o=>({name:o.name,source:this._holidaySource(o)??""})).filter(o=>o.source);return i.length?{season:s,zones:i}:null}_dismissSeasonReminder(){const e=this.hass?.states[A("season_select",this._prefix)]?.state;try{e&&localStorage.setItem(this._holidayAckKey(),e)}catch{}this._holidayAckTick++}async _setHolidaySource(e,t){const s=this.hass;if(!s||!e.name)return;const n=w("holiday_source",this._prefix,M(e.name));if(s.states[n]?.state===Y&&t!==Y&&!this._confirmLeaveCustom(e,t)){this.requestUpdate();return}try{await Ls(s,n,t)}catch(d){this._holidayNotice=`Could not change ${e.name}: ${j(d)}`;return}const i=(this._config?.seasons??Q()).map(d=>String(d.key)),o=M(e.name),a={...s,states:{...s.states,[n]:{state:t,attributes:s.states[n]?.attributes??{}}}},l=await Dt(a,this._prefix,i.map(d=>({zone:o,season:d}))),r=Mt(l.filter(d=>d.status!=="unchanged"));this._holidayNotice=r?`${e.name} now follows ${t}: ${r}.`:`${e.name} now follows ${t}.`,t!==Y&&this._schedTarget==="holiday"&&(this._schedTarget="season");const c=this._zone();c&&M(c.name)===o&&this._loadWeek(c)}_renderHolidaySection(){const e=this.hass,t=this._config;if(!e||!t||!U(t.features))return f;const s=t.zones.filter(i=>i.name).map(i=>({z:i,id:w("holiday_source",this._prefix,M(i.name))})).filter(i=>R(e,i.id));if(s.length===0)return f;const n=this._seasonReminder();return h`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${n?h`<div class="reminder">
            The season changed to <b>${n.season}</b>. Double-check what each zone follows on
            an off-peak holiday:
            ${n.zones.map(i=>h`<span class="remzone">${i.name} · ${i.source}</span>`)}
            <button class="chip" @click=${()=>this._dismissSeasonReminder()}>Got it</button>
          </div>`:f}
      ${s.map(({z:i,id:o})=>{const a=e.states[o]?.state??re;return h`
          <div class="managerow">
            <span>${i.name}</span>
            <select
              class="holsel"
              .value=${a}
              @change=${l=>void this._setHolidaySource(i,l.target.value)}
            >
              ${rs.map(l=>h`<option .value=${l} ?selected=${l===a}>${l}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?h`<p class="unsavedhint">${this._holidayNotice}</p>`:f}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${re} = the rows of the weekday the holiday falls on, unchanged. Any
        other choice runs those rows on a holiday instead. Either way the rows run exactly as
        written. ${Y} gives the zone its own holiday rows, edited from the
        schedule drawer.
      </p>
    `}_renderTuningTab(){const e=this.hass;if(!e)return f;const t=Ot.map(n=>({...n,id:A(n.cls,this._prefix)})).filter(n=>R(e,n.id));if(t.length===0)return h`<p class="setup-sub">Tuning helpers appear here once the card is provisioned.</p>`;const s=t.some(n=>n.cls==="run_power_w");return h`
      ${s?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:f}
      ${t.map(n=>h`
          <div class="managerow">
            <span>${n.label}</span>
            <input
              type="number"
              .value=${e.states[n.id]?.state??""}
              @change=${i=>{const o=i.target,a=o.value.trim(),l=Number(a);if(a===""||!Number.isFinite(l)){o.value=e.states[n.id]?.state??"";return}ma(e,n.id,l).catch(()=>{o.value=e.states[n.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see the Config tab.
      </p>
    `}_renderThemePicker(){const e=this.hass;if(!e)return f;const t=A("theme",this._prefix);if(!R(e,t))return f;const{presetKey:s,tokens:n}=un(e.states[t]?.state),i=o=>{this._themeError=void 0,e.callService("input_text","set_value",{entity_id:t,value:o}).catch(a=>{const l=Number(e.states[t]?.attributes.max),r=o.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${o.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${t}).`:"";this._themeError=`Could not save the theme: ${j(a)}.${r}`})};return h`
      <div class="chips">
        ${Object.entries(Zt).map(([o,a])=>h`
            <button
              class=${s===o?"chip mode-on":"chip"}
              @click=${()=>i(o)}
            >
              <span class="swatch" style="background:${a.tokens.accent}"></span>${a.label}
            </button>
          `)}
        <button
          class=${s==="custom"?"chip mode-on":"chip"}
          @click=${()=>i(dn(Rr(n)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?h`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:f}
      ${s==="custom"?h`
            ${Gr.map(o=>h`
                <div class="managerow">
                  <span>${o.label}</span>
                  <input
                    type="color"
                    .value=${n[o.key]}
                    @change=${a=>{const l={...n,[o.key]:a.target.value};i(dn(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:f}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0,this._nsFlush()}_applyTheme(){const e=this.hass?.states[A("theme",this._prefix)]?.state,t=`${this._prefix}|${e??""}`;if(t===this._appliedTheme)return;this._appliedTheme=t;const{tokens:s}=un(e);for(const[n,i]of Yr)this.style.setProperty(i,s[n])}_watchedEntities(){const e=this._config;if(!e)return[];const t=`${this._prefix}|${this._activeSeasonKey()??""}|${JSON.stringify(e.zones)}|${JSON.stringify(e.seasons)}|${U(e.features)?.entity??""}`;if(this._watchedIds?.key===t)return this._watchedIds.ids;const s=this._prefix,n=[];for(const o of e.zones??[]){o.entity&&n.push(o.entity);for(const r of H(o.room_sensors))n.push(r.entity),r.last_seen&&n.push(r.last_seen);if(!o.name)continue;const a=M(o.name);for(const r of Jr)n.push(w(r,s,a));for(const r of e.seasons??[])n.push(X(s,a,r.key)),n.push(Z(s,a,r.key));const l=this._activeSeasonKey();l&&(n.push(X(s,a,l)),n.push(Z(s,a,l)))}for(const o of Xr)n.push(A(o,s));for(const o of Ot)n.push(A(o.cls,s));const i=U(e.features);return i&&n.push(i.entity),this._watchedIds={key:t,ids:n},n}willUpdate(e){if(!e.has("hass")||!this.hass)return;const t=e.get("hass"),s=this._schedLoadedFor;if(!t||!s||this._schedBusy||this._schedDrafts.size>0||t.states[s]===this.hass.states[s])return;const n=this._zone();n&&this._scheduleEntityId(n)===s&&queueMicrotask(()=>void this._loadWeek(n))}shouldUpdate(e){if(e.size>1||!e.has("hass"))return true;const t=e.get("hass"),s=this.hass;if(!t||!s)return true;const n=Math.floor(Date.now()/6e4);if(n!==this._renderedMinute)return this._renderedMinute=n,true;for(const i of this._watchedEntities())if(t.states[i]!==s.states[i])return true;return false}render(){if(!this._config||!this.hass)return f;this._applyTheme();const e=this._zone();if(!e||!e.entity||!e.entity.startsWith("climate."))return h`<ha-card>
        <div class="wrap"><p class="muted pad">Pick a thermostat for each zone in the card editor to get started.</p></div>
      </ha-card>`;if(this._setupOpen)return h`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`;if(La(this._config))return this._renderNestLayout();const t=Ae(this.hass,e.entity),s=Gn(this.hass,w("fan_timer",this._prefix,M(e.name))),n=t.action==="cooling",i=t.action==="heating",o=this.hass.states[e.entity]?.attributes??{},a=o.target_temp_low!=null&&o.target_temp_high!=null?`${o.target_temp_low}\u2013${o.target_temp_high}`:null,l=t.setpoint??a??"\u2013",r=t.available?n?`Cooling to ${l}`:i?`Heating to ${l}`:t.mode==="off"?"Off":`Idle \xB7 set ${l}`:"Unavailable";return h`
      <ha-card>
        <div class="wrap">
          <div class="tabs" role="tablist">
            ${this._config.zones.map((c,d)=>h`
                <button
                  role="tab"
                  aria-selected=${d===this._zoneIndex}
                  class=${d===this._zoneIndex?"tab on":"tab"}
                  @click=${()=>{this._zoneIndex!==d&&(this._zoneIndex=d,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)}}
                >
                  ${c.name}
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
              <p class="name">${e.name}</p>
              <p class="status">
                ${r}${t.inside!=null?` \xB7 inside ${t.inside}\xB0`:""}${t.humidity!=null?` \xB7 ${t.humidity}% RH`:""}${s?h`<span class="fan"> · fan on</span>`:""}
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
              >${t.setpoint??(a?`${o.target_temp_low} \xB7 ${o.target_temp_high}`:"\u2013")}</span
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
    `}_renderNestLayout(){const e=this.hass,t=this._config,s=t.zones.filter(c=>c.entity?.startsWith("climate.")),n=this._zone(),i=ce(t.features),o=le(t.display),a=this._steeringFor(n),l=a?.active?this._steerLabels(n):void 0;let r="";if(a?.active&&l)for(const[c,d]of l)d===a.label&&(r=c);return Ga({hass:e,zones:s,zoneIndex:Math.max(0,s.indexOf(n)),state:this._nest,usingEntity:r,ecoOn:c=>i!==null&&Te(e,c.entity,i),rooms:c=>{const d=H(c.room_sensors),p=Rs(e,[c.entity,...d.map(u=>u.entity),...d.flatMap(u=>u.last_seen?[u.last_seen]:[])]);return d.map(u=>{const m=Ns(e,u.entity,p,{staleMs:o.staleMs,lastSeenEntity:u.last_seen});return{key:u.entity,name:u.name?.trim()||m.name,temp:m.temp,ageMs:m.ageMs}})},set:c=>{c.page!==void 0&&c.page!=="schedule"&&this._nsClose(),this._nest={...this._nest,...c}},selectZone:c=>{const d=s[c],p=d?t.zones.indexOf(d):-1;p>=0&&p!==this._zoneIndex&&(this._zoneIndex=p,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)},openSetup:()=>{this._setupOpen=true,this._setupTab==="zones"&&this._syncAllHolidays("Drift check")},nudge:c=>this._nestNudge(c),prefix:this._prefix,ecoPreset:i,fanDurations:t.features?.fan_timer??[],renderSchedule:c=>this._renderNestSchedule(c),hasHistory:c=>R(e,w("runtime_today",this._prefix,M(c.name))),history:c=>this._nestHistory(c),isDayOpen:c=>this._rtDaysOpen.has(c),toggleDay:(c,d)=>void this._openDay(c,d),renderDayDetail:c=>this._renderDayDetail(c)})}_renderNestSchedule(e){const t=this.hass,s=this._scheduleEntityId(e);if(!s||!R(t,s))return h`<p class="n-note">No schedule for this zone yet.</p>`;this._schedLoadedFor!==s&&(this._nsFlush(),this._ns=kt,this._schedLoadedFor=s,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const n=this._schedWeek;if(!n)return h`<p class="n-note">${this._schedError??"Loading\u2026"}</p>`;if(Vs(n))return h`<div class="n-pad">${this._renderScheduleBody(e)}</div>`;const i=c=>(this._nsPending?.schedId===s?this._nsPending.days.get(c):void 0)??Ue(this._schedWeek?.[c]??[]),o=t.states[A("season_select",this._prefix)]?.state??"",a=this._holidayEditable(e),l=this._holidaySource(e),r=(c,d)=>h`<button
      class=${this._schedTarget===c?"on":""}
      @click=${()=>{this._nsClose(),this._switchSchedTarget(c)}}
    >${d}</button>`;return h`<div class="n-sched">
      <p class="n-stitle">
        ${cr(N.flatMap(i))} · ${o}${a&&this._schedTarget==="holiday"?" \xB7 holiday rows":""}
      </p>
      ${a?h`<div class="n-starget">${r("season","Season rows")}${r("holiday","Off-peak holiday rows")}</div>`:f}
      ${l&&(a||this._offPeakState()?.active)?h`<p class="n-swarn">${this._holidayExplain(e,l)}</p>`:f}
      ${this._schedError?h`<p class="n-swarn err">Not saved: ${this._schedError}</p>`:f}
      ${fr({day:i,today:N[(new Date().getDay()+6)%7],state:()=>this._ns,lim:or(t.states[e.entity]?.attributes,this._units()),set:c=>this._ns={...this._ns,...c},edit:(c,d,p)=>this._nsEdit(c,d,p),copyDay:c=>{const d=c.charAt(0).toUpperCase()+c.slice(1);if(window.confirm(`Copy ${d} to every day? This replaces the other six days.`)){for(const[p,u]of lr(c,i(c)))this._nsEdit(p,u);this._nsFlush()}}})}
    </div>`}_nsEdit(e,t,s=false){const n=this._schedLoadedFor;n&&(this._nsPending?.schedId!==n&&(this._nsPending={schedId:n,days:new Map}),this._nsPending.days.set(e,t),this._schedError=void 0,this.requestUpdate(),clearTimeout(this._nsTimer),s?this._nsFlush():this._nsTimer=setTimeout(()=>this._nsFlush(),700))}_nsFlush(){clearTimeout(this._nsTimer);const e=this._nsPending,t=this._schedWeek;if(!e||e.days.size===0||!t||this._schedLoadedFor!==e.schedId)return;const{schedId:s,days:n}=e,i=[...n],o=this._schedName;this._nsChain=this._nsChain.then(async()=>{const a=i.filter(([r,c])=>n.get(r)===c);if(a.length===0)return;const l=()=>{for(const[r,c]of a)n.get(r)===c&&n.delete(r)};try{const r=await this._commitSchedule(s,a.map(([c,d])=>[[c],d]),t,o);this._schedLoadedFor===s&&(this._schedWeek=r),l(),await this._syncHolidayFor(s)}catch(r){l(),this._schedError=j(r)}this.requestUpdate()})}_nsClose(){this._nsFlush(),this._ns=kt}_nestHistory(e){const t=this.hass;if(!t)return;const s=w("running_sensor",this._prefix,M(e.name)),n=new Date;n.setHours(0,0,0,0);const i=n.getTime();(this._rtLoadedFor!==s||this._rtLoadedDay!==i)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==i&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=s,this._rtLoadedDay=i,this._rtDays=void 0,queueMicrotask(()=>void Ws(t,s,10).then(a=>{this._rtLoadedFor===s&&(this._rtDays=a)})));const o=this._rtDays;if(o)return o.ok?{rows:o.rows}:{rows:[],error:o.error}}_nestNudge(e){const t=this._zone();if(!t||!this.hass)return;const s=Ae(this.hass,t.entity);if(s.setpoint!=null)return this._nudge(e);const n=this._nest.sel;if(!n||s.targetLow==null||s.targetHigh==null)return;const i=n==="low"?s.targetLow+e:s.targetLow,o=n==="high"?s.targetHigh+e:s.targetHigh;o-i<2||this.hass.callService("climate","set_temperature",{entity_id:t.entity,target_temp_low:i,target_temp_high:o})}_renderRuntime(e){if(!this.hass)return f;const t=this.hass,s=M(e.name),n=w("runtime_today",this._prefix,s);if(!R(t,n))return f;const i=Number(t.states[n]?.state),o=Number.isFinite(i)?q(i):"\u2013",a=w("running_sensor",this._prefix,s),l=new Date;l.setHours(0,0,0,0);const r=l.getTime();(this._rtLoadedFor!==a||this._rtLoadedDay!==r)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==r&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=a,this._rtLoadedDay=r,this._rtDays=void 0,queueMicrotask(()=>void Ws(t,a,10).then(z=>{this._rtLoadedFor===a&&(this._rtDays=z)})));const c=new Date;c.setHours(0,0,0,0);const d=this._rtDays?.ok?this._rtDays.rows:[],p=z=>{if(z.end!==void 0)return z.end;const I=new Date(z.day);return I.setDate(I.getDate()+1),I.getTime()},u=Date.now(),m=d.filter(z=>p(z)<=u&&z.coverage!=="none").sort((z,I)=>I.day-z.day),g=d.filter(z=>p(z)<=u&&z.coverage==="none").length,y=d.find(z=>p(z)>u)?.start??c.getTime(),S=Number(t.states[w("runtime_expected",this._prefix,s)]?.state),_=wt(t,A("runtime_alert_margin",this._prefix))??20,b=(Date.now()-y)/36e5,C=Tr(t.states[w("runtime_model",this._prefix,s)]?.state),O=t.states[A("outdoor_daily_mean",this._prefix)]?.state,v=O!=null&&Number.isFinite(Number(O)),D=Ar(i,S,_,b,{samples:C.n,scale:C.sc},v),T=this._runningExplain(e);return h`
      <button class="schedrow" @click=${()=>this._rtOpen=!this._rtOpen}>
        <span
          >Runtime · Today <b class="rt-b">${o}</b>${D.label?h` <span class="verdict ${D.status}">· ${D.label}</span>`:f}${T?.reason?h` <span class="runchip" title=${T.title}>· ${T.label}</span>`:f}${T?.stale?h` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${T.stale}</span>`:f}</span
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
              ${this._renderPill(e,"Today",Number.isFinite(i)?i:0,y,true)}
              ${m.map(z=>this._renderPill(e,new Date(z.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),z.hours,z.day,false,z.coverage==="partial"))}
              ${this._rtDays&&!this._rtDays.ok?h`<p class="rt-fail">
                    Could not read history from Home Assistant, so this is not "no
                    runtime yet" - it is unknown. ${this._rtDays.error}
                  </p>`:this._rtDays&&m.length===0?h`<p class="muted" style="font-size:11px;margin:6px 0;">
                      No recorded history for this zone yet - past days appear as the
                      recorder collects them.
                    </p>`:f}
              ${g>0&&m.length>0?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                    Recorded history covers the last ${m.length+1} days - older days
                    are gone once the recorder purges them.
                  </p>`:m.some(z=>z.coverage==="partial")?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                      The oldest day shows ≥ because the recorder has already trimmed
                      its start.
                    </p>`:f}
              <p class="muted" style="font-size:10px;margin:6px 0 0;">
                Tap a day for its run segments and setpoint changes.
              </p>
                  `}
            </div>
          `:f}
    `}_render30(e,t){const s=this.hass;if(!s)return f;const n=w("runtime_mirror",this._prefix,M(e.name));if(!R(s,n))return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==n||this._rt30LoadedDay!==t)&&(this._rt30LoadedFor=n,this._rt30LoadedDay=t,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void fa(s,n,30).then(m=>{this._rt30LoadedFor===n&&this._rt30LoadedDay===t&&(this._rt30=m)})));const i=this._rt30;if(!i)return h`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!i.ok)return h`<p class="rt-fail">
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
      </p>`;const o=Yo(i.rows);if(!o)return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const a=Zo(o.max),l=m=>Math.max(0,Math.min(100,m/a*100)),r=m=>new Date(m).toLocaleDateString(void 0,{month:"short",day:"numeric"}),c=i.rows.length,d=this._rt30Sel===void 0?-1:i.rows.findIndex(m=>m.day===this._rt30Sel),p=d>=0?i.rows[d]:void 0,u=d<0?"":d<4?"left":d>c-5?"right":"center";return h`
      <div class="chart30">
        ${p?h`<div
              class="bubble30 ${u}"
              style="left: calc((100% - 30px) * ${((d+.5)/Math.max(c,1)).toFixed(4)})"
              role="status"
            >
              ${r(p.day)} · ${q(p.hours)}
            </div>`:f}
        <div class="cols" role="group" aria-label="Daily runtime, last ${o.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${q(a)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${q(a/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(o.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${i.rows.map(m=>h`<button
              class="col ${this._rt30Sel===m.day?"sel":""}"
              title="${r(m.day)}: ${q(m.hours)}"
              aria-label="${r(m.day)}: ${q(m.hours)}"
              aria-pressed=${this._rt30Sel===m.day?"true":"false"}
              style="height: ${Math.max(6,l(m.hours)/100*64).toFixed(0)}px"
              @click=${()=>this._rt30Sel=this._rt30Sel===m.day?void 0:m.day}
            ></button>`)}
        </div>
      </div>
      <div class="axis axis30">
        <span>${r(o.first)}</span>
        <span>${r(o.last)}</span>
      </div>
      <p class="muted" style="font-size:11px;margin:6px 0 0;">
        ${o.count} of 30 days · Avg <b class="rt-b">${q(o.avg)}</b> ·
        Max <b class="rt-b">${q(o.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${o.count<30?h` · statistics begin ${r(o.first)}`:f}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(e,t){if(this._rtDaysOpen.has(t)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(a=>a!==t)),this._rtDayErr.has(t)){const a=new Map(this._rtDayErr);a.delete(t),this._rtDayErr=a}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(t);const s=this._rtDays?.ok?this._rtDays.rows.find(a=>a.day===t):void 0,n=new Date(t);n.setDate(n.getDate()+1);const i=s?.start??t,o=s?.end??n.getTime();if(!(this._rtDayCache.has(t)&&o<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(t);try{const a=M(e.name),l=w("running_sensor",this._prefix,a),r=Math.min(o,Date.now()),[c,d]=await Promise.all([Ps(this.hass,l,i,r),Ps(this.hass,e.entity,i,r,"temperature")]),p=i;if(!c.ok){this._rtDaysOpen.has(t)&&(this._rtDayErr=new Map(this._rtDayErr).set(t,c.error));return}const u=c.rows,m=d.ok?d.rows:[],g={segs:Kn(u,p,r),bubs:Wo(m),start:p,end:o};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(t,g)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(a=>a!==t))}}}_renderPill(e,t,s,n,i,o=false){const a=Math.min(100,Math.max(0,s/24*100)),l=this._rtDaysOpen.has(n);return h`
      <button
        class="pillrow"
        title=${o?"The recorder has trimmed the start of this day; its total is at least this much.":f}
        @click=${()=>void this._openDay(e,n)}
      >
        <span class="pill-label">${t}</span>
        <span class="pill-track">
          <span
            class="pill-fill ${i||l?"today-fill":""}"
            style="width: ${a.toFixed(1)}%"
          ></span>
        </span>
        <span class="pill-hours">${o?"\u2265 ":""}${q(s)}</span>
      </button>
      ${l?this._renderDayDetail(n):f}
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
          ${s.segs.map(n=>{const{left:i,width:o}=jo(n,s.start,s.end);return h`<span
              class="seg"
              style="left: ${i.toFixed(2)}%; width: ${Math.max(.4,o).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:f}_activeSeasonKey(){const e=this.hass?.states[A("season_select",this._prefix)];return!e||e.state==="unknown"?null:Zi(this._config?.seasons,e.state)}_scheduleEntityId(e){const t=this._activeSeasonKey();if(!t||!e.name)return null;const s=M(e.name);return this._schedTarget==="holiday"&&this._holidayEditable(e)?Z(this._prefix,s,t):X(this._prefix,s,t)}_holidayExplain(e,t){const s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=!!this._offPeakState()?.active;return n&&this._holidayInUse(e)?h`Today is an off-peak holiday, so this zone is running its <b>${t}</b>
        below, as written - not the rows for ${s}.`:n&&me(t)?h`Today is an off-peak holiday. This zone is set to <b>${t}</b>, but that
        holiday schedule has no rows right now, so it runs its normal ${s} rows.`:n?h`Today is an off-peak holiday. This zone is on <b>${t}</b>, so it runs its
        normal ${s} rows below, as written - working as intended.`:me(t)?h`On off-peak holidays this zone follows its ${t}, as written.`:h`On off-peak holidays this zone runs the rows of the weekday it falls on (${t}), as written.`}static _describeSource(e){return e===Y?"its custom holiday rows":e.endsWith(" rows")?`the ${e.toLowerCase()}`:`${e}'s rows`}_holidaySource(e){if(!this.hass||!e.name)return;const t=w("holiday_source",this._prefix,M(e.name)),s=this.hass.states[t]?.state;return typeof s=="string"?s:void 0}_holidayEditable(e){const t=this._activeSeasonKey();return!this.hass||!t||!e.name?false:this._holidaySource(e)===Y&&R(this.hass,Z(this._prefix,M(e.name),t))}_inForce(e){const t={holidayRows:false,block:null,setpoint:null},s=this._activeSeasonKey();if(!this.hass||!s||!e.name)return t;const n=M(e.name);return uo({offPeakActive:!!this._offPeakState()?.active,source:this._holidaySource(e),holiday:this.hass.states[Z(this._prefix,n,s)]?.attributes,season:this.hass.states[X(this._prefix,n,s)]?.attributes})}_holidayInUse(e){return this._inForce(e).holidayRows}async _loadWeek(e){if(!this.hass)return;const t=this._scheduleEntityId(e);if(!t||!R(this.hass,t)){this._schedWeek=void 0;return}this._schedBusy=true;try{const s=await $t(this.hass,t);if(this._schedLoadedFor!==t)return;this._schedWeek=s?.week??void 0,this._schedName=s?.name??"",this._schedError=s?void 0:"Could not load schedule config.";const n=this._activeSeasonKey(),i=n&&e.name?Z(this._prefix,M(e.name),n):null;if(i&&t!==i&&R(this.hass,i)){const o=await $t(this.hass,i);if(this._schedLoadedFor!==t)return;this._holidayWeek=o?.week??void 0}else this._holidayWeek=t===i?s?.week:void 0}catch(s){this._schedLoadedFor===t&&(this._schedError=j(s))}finally{this._schedBusy=false}}_setBlocks(e,t,s){return this._schedDrafts.get(t)??Ue(e[s[0]]??[])}_mutateDraft(e,t,s){if(!this._schedWeek)return;const n=this._schedDrafts.get(e)??Ue(this._schedWeek[t[0]]??[]).map(o=>({...o}));s(n);const i=new Map(this._schedDrafts);i.set(e,n),this._schedDrafts=i,this._schedEdited.add(e),this._schedNotice=void 0}_clearSchedEdit(){this._schedDrafts=new Map,this._schedEdited=new Set,this._schedSel=void 0,this._schedGran=void 0,this._schedNotice=void 0}_activeDet(e){if(!this._schedGran)return Ys(e);const t=this._schedGran,s=t==="all"?["all"]:t==="wdwe"?["wd","we"]:[...N];return{granularity:t,sets:Object.fromEntries(s.map(n=>[n,Dn(t,n)]))}}_switchGranularity(e){const t=this._schedWeek;if(!t||this._activeDet(t).granularity===e)return;const s=Ys(t);if(this._activeDet(t).granularity!==s.granularity&&this._schedEdited.size>0){if(Se(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching how days are grouped.";return}this._schedEdited=new Set([...this._schedEdited].filter(l=>l in s.sets))}const n={};for(const[a,l]of Object.entries(s.sets)){const r=this._schedEdited.has(a)?this._schedDrafts.get(a):void 0;n[a]=(r??Ue(t[l[0]]??[])).map(c=>({...c}))}const i=so(s.granularity,e,n),o=new Map;for(const[a,l]of Object.entries(i))o.set(a,l.map(r=>({...r})));this._schedDrafts=o,this._schedGran=e,this._schedSel=void 0,this._schedNotice=void 0}async _saveSchedDrafts(){const e=this._schedLoadedFor;if(!this.hass||!this._schedWeek||this._schedDrafts.size===0||!e)return;const t=this._activeDet(this._schedWeek);this._schedBusy=true;try{const s=[];for(const[i,o]of this._schedDrafts){const a=t.sets[i];a&&s.push([a,o])}const n=await this._commitSchedule(e,s,this._schedWeek,this._schedName);this._schedLoadedFor===e&&(this._schedWeek=n,this._clearSchedEdit(),this._schedError=void 0),await this._syncHolidayFor(e)}catch(s){this._schedError=j(s)}finally{this._schedBusy=false}}async _commitSchedule(e,t,s,n){const i=await $t(this.hass,e);let o=i?.week??s;for(const[a,l]of t)o=ai(o,a,l);return await Is(this.hass,e,o,i?.name??n),o}async _syncHolidayFor(e){const t=this._config;if(!this.hass||!t||!U(t.features))return;const s=Oe(e,this._prefix,t.zones.map(o=>M(o.name)),(t.seasons??Q()).map(o=>String(o.key)));if(s?.cls!=="zone_schedule"||!s.zone||!s.season)return;const n=await Dt(this.hass,this._prefix,[{zone:s.zone,season:s.season}]),i=Mt(n.filter(o=>o.status!=="unchanged"));i&&this._schedLoadedFor===e&&(this._schedNotice=`Off-peak holiday rows: ${i}.`),this._schedLoadedFor===e&&await this._loadWeek(this._zone())}_holidayPairs(){const e=this._config;if(!e||!U(e.features))return[];const t=(e.seasons??Q()).map(s=>String(s.key));return e.zones.filter(s=>s.name).flatMap(s=>t.map(n=>({zone:M(s.name),season:n})))}async _syncAllHolidays(e){if(!this.hass)return null;const t=this._holidayPairs();if(t.length===0)return null;const s=await Dt(this.hass,this._prefix,t),n=Mt(s.filter(i=>i.status!=="unchanged"&&i.status!=="custom"));return this._holidayNotice=n?`${e}: ${n}.`:void 0,n}_offPeakState(){const e=U(this._config?.features);if(!e||!this.hass)return null;const t=this.hass.states[e.entity]?.state==="on",s=Date.parse(this.hass.states[A("off_peak_paused_on",this._prefix)]?.state??""),n=Number.isFinite(s)&&new Date(s).toDateString()===new Date().toDateString();return{on:t,paused:n,active:t&&!n}}async _toggleOffPeakPause(e){if(!this.hass)return;const t=A("off_peak_paused_on",this._prefix);if(R(this.hass,t)&&!(!e&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:t,value:e?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(e,t){const s=`Replace ${e.name}'s custom holiday rows?

Switching to ${t} rewrites its holiday schedule from the season rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(s)}catch{return true}}_confirmPause(){const t=(this._config?.zones??[]).filter(o=>o.name&&me(this._holidaySource(o))).map(o=>`${o.name} (following ${$._describeSource(this._holidaySource(o)??"")})`),s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=t.length===0?`Off-peak pauses for every zone until midnight. No zone is following holiday rows right now, so the thermostats keep their normal ${s} rows either way.`:t.length===1?`Off-peak pauses for every zone until midnight: ${t[0]} goes back to its normal ${s} rows.`:`Off-peak pauses for every zone until midnight: ${t.join(", ")} go back to their normal ${s} rows.`,i=`Treat today as a normal ${s}?

${n}

Tap the chip again to resume.`;try{return window.confirm(i)}catch{return true}}_steeringFor(e){if(this._config?.features?.steering!==true||!this.hass||!e.name)return null;const t=M(e.name),s=w("room_override_timer",this._prefix,t);if(!R(this.hass,s))return null;const n=this.hass.states[s],i=w("target_room_select",this._prefix,t),o=n?.attributes.finishes_at;return{slug:t,timerId:s,selectId:i,targetId:w("steer_target",this._prefix,t),active:n?.state==="active",label:this.hass.states[i]?.state??"Thermostat",...typeof o=="string"?{finishesAt:o}:{}}}_steerLabels(e){return new Map(Pt(e.room_sensors).map(t=>[t.entity,t.label]))}_steerBounds(){return this._units()==="C"?{lo:10,hi:35,dflt:24}:{lo:50,hi:95,dflt:76}}_scheduledSetpoint(e){return this._inForce(e).setpoint}_openSteerSheet(e,t,s,n){const i=Number(this.hass?.states[A("override_minutes",this._prefix)]?.state);this._steerMins=Number.isFinite(i)&&i>0?Math.min(480,Math.max(15,Math.round(i))):60;const a=this._steeringFor(e)?.active===true?this._scheduledSetpoint(e)??n:n,l=this._steerBounds();this._steerTemp=Math.min(l.hi,Math.max(l.lo,a!=null?Math.round(a):l.dflt)),this._steerError=void 0,this._steerSheet={zone:M(e.name),room:t,label:s}}async _startSteer(e,t){const s=this._steeringFor(e);if(!s||!this.hass)return;const n=this.hass,i=Math.min(480,Math.max(5,Math.round(this._steerMins))),o=`${String(Math.floor(i/60)).padStart(2,"0")}:${String(i%60).padStart(2,"0")}:00`,a=this._steerBounds(),l=Math.min(a.hi,Math.max(a.lo,Math.round(this._steerTemp))),r=Number(n.states[s.targetId]?.state),c=n.states[s.selectId]?.state;try{await n.callService("input_number","set_value",{entity_id:s.targetId,value:l}),await n.callService("input_select","select_option",{entity_id:s.selectId,option:t}),await n.callService("timer","start",{entity_id:s.timerId,duration:o}),this._steerSheet=void 0}catch(d){this._steerError=j(d);try{Number.isFinite(r)&&await n.callService("input_number","set_value",{entity_id:s.targetId,value:r}),typeof c=="string"&&c&&await n.callService("input_select","select_option",{entity_id:s.selectId,option:c})}catch{}}}async _cancelSteer(e){const t=this._steeringFor(e);if(!(!t||!this.hass))try{await this.hass.callService("timer","cancel",{entity_id:t.timerId})}catch{}}async _fetchDaypartItem(e){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const t=w("sensor_schedule",this._prefix,e).split(".")[1],n=(await this.hass.callWS({type:"schedule/list"})).find(i=>i.id===t);if(!n)throw new Error(`The sensor schedule (${t}) could not be read - not saving anything.`);return n}async _toggleDayparts(e){if(this._dpZone===e){this._dpZone=void 0,this._dpRows=void 0,this._dpError=void 0;return}this._dpZone=e,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false;try{const t=await this._fetchDaypartItem(e),s=i=>JSON.stringify(t[i]??[]),n=Mr(t.monday??[]);if(this._dpZone!==e)return;this._dpRows=n,this._dpNonUniform=["tuesday","wednesday","thursday","friday","saturday","sunday"].some(i=>s(i)!==s("monday"))}catch(t){this._dpZone===e&&(this._dpError=j(t))}}async _saveDayparts(e){if(!this.hass||!this._dpRows)return;let t;try{t=Or(Dr(this._dpRows))}catch(s){this._dpError=j(s);return}this._dpSaving=true,this._dpError=void 0;try{const s=await this._fetchDaypartItem(e),n=w("sensor_schedule",this._prefix,e);await Is(this.hass,n,t,String(s.name??n.split(".")[1])),this._dpNonUniform=false}catch(s){this._dpError=j(s)}finally{this._dpSaving=false}}_renderDaypartsSection(){const e=this.hass;if(!e||this._config?.features?.steering!==true)return f;const t=(this._config?.zones??[]).filter(s=>s.name).map(s=>({z:s,slug:M(s.name),schedId:w("sensor_schedule",this._prefix,M(s.name)),rooms:Pt(s.room_sensors)})).filter(s=>s.rooms.length>0&&R(e,s.schedId));return t.length===0?f:h`
      <p class="setup-sub" style="margin-top:12px;">
        Room by time of day - long-term steering. During a daypart mapped to a room, the zone
        steers its scheduled setpoint to THAT room; a manual override from the main screen
        wins until it expires.
      </p>
      ${t.map(({z:s,slug:n,rooms:i})=>{const o=this._dpZone===n;return h`
          <div class="managerow">
            <span>${s.name} · sensor schedule</span>
            <button class="chip" @click=${()=>void this._toggleDayparts(n)}>
              ${o?"Close":"Edit"}
            </button>
          </div>
          ${o?this._dpError&&!this._dpRows?h`<p class="steerrefusal">${this._dpError}</p>`:this._dpRows?h`
                  <div class="dprows">
                    ${this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:f}
                    ${this._dpNonUniform?h`<p class="steerrefusal">
                          This schedule currently differs between days (edited outside the card).
                          Saving applies the rows below to EVERY day.
                        </p>`:f}
                    ${this._dpRows.map((a,l)=>h`
                        <div class="dprow">
                          <span class="dptimes">
                            <input
                              type="time"
                              class="dpfrom"
                              title="From"
                              .value=${a.from}
                              @change=${r=>{const c=[...this._dpRows];c[l]={...c[l],from:r.target.value||"00:00"},this._dpRows=c}}
                            />
                            <span class="dparrow" aria-hidden="true">→</span>
                            <input
                              type="time"
                              class="dpto"
                              title="To - leave blank to run until the next daypart"
                              .value=${a.to??""}
                              @change=${r=>{const c=[...this._dpRows],d=r.target.value,{to:p,...u}=c[l];c[l]=d?{...u,to:d}:u,this._dpRows=c}}
                            />
                          </span>
                          <select
                            @change=${r=>{const c=[...this._dpRows];c[l]={...c[l],sensor:r.target.value},this._dpRows=c}}
                          >
                            <option value="thermostat" ?selected=${a.sensor==="thermostat"}>Thermostat</option>
                            ${i.map(r=>h`<option .value=${r.entity} ?selected=${a.sensor===r.entity}>
                                ${r.label}
                              </option>`)}
                          </select>
                          <button
                            class="steercancel"
                            title="Remove this daypart"
                            @click=${()=>this._dpRows=this._dpRows.filter((r,c)=>c!==l)}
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
    `}_runningExplain(e){const t=this.hass,s=typeof e.power_entity=="string"&&e.power_entity.trim()?e.power_entity.trim():void 0;if(!t||!s||!e.name)return null;const n=M(e.name),i=(u,m)=>{const g=Number(t.states[u]?.state);return Number.isFinite(g)?g:m},o=ls(e.running)??{},a=Le(this._config?.features?.run_trend_minutes)??ot,l=ra(t,{running:w("running_sensor",this._prefix,n),climate:e.entity,power:s,trend:w("room_trend",this._prefix,n),windowMinutesForRate:a,thresholds:{powerW:o.power_w??i(A("run_power_w",this._prefix),100),deltaDeg:o.delta_deg??i(A("run_delta_deg",this._prefix),1),trendRate:o.trend_rate??i(A("run_trend_rate",this._prefix),.5)},windowMinutes:a}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",c=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",d=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",p=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:c,title:d,stale:p}}_steerRemaining(e){if(!e)return null;const t=Date.parse(e)-Date.now();if(!Number.isFinite(t)||t<=0)return null;const s=Math.ceil(t/6e4);return s>=60?`${Math.floor(s/60)}h ${s%60}m`:`${s}m`}_renderSchedule(e){if(!this.hass)return f;const t=this._scheduleEntityId(e);if(!t||!R(this.hass,t))return f;this._schedLoadedFor!==t&&(this._schedNotice=this._schedWeek&&Se(this._schedWeek,this._activeDet(this._schedWeek),this._schedDrafts,this._schedEdited)?"Unsaved schedule edits were discarded (zone or season changed).":void 0,this._schedLoadedFor=t,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const s=(this.hass.states[A("season_select",this._prefix)]?.state??"")+(this._schedTarget==="holiday"&&this._holidayEditable(e)?" \xB7 holiday rows":""),i=!(this._schedTarget==="holiday"&&this._holidayEditable(e))&&this._holidayInUse(e),o=this._holidaySource(e),a=i?this._holidayWeek:this._schedWeek,l=a?er(a,new Date):null,r=l?l.cool_temp??l.heat_temp:null,c=this._offPeakState(),d=l?`Next \xB7 ${gn(l.time)} ${l.name}${r!=null?` \u2192 ${r}\xB0`:""}`:"Schedule",p=this._schedWeek,u=p?Se(p,this._activeDet(p),this._schedDrafts,this._schedEdited):false;return h`
      <button
        class="schedrow ${u?"unsaved":""}"
        @click=${()=>{this._schedOpen=!this._schedOpen,this._schedWeek||this._loadWeek(e)}}
      >
        <span class="schedrow-main">
          <span class="schedrow-next">${d} <span class="season">· ${s}</span></span>
          <span class="schedrow-chips">
          ${c?.on?h`<span
                class="opchip ${c.paused?"paused":""}"
                role="button"
                title=${c.paused?"Off-peak is paused for today - tap to resume":i?`Off-peak day: following ${$._describeSource(o??"")} - tap to run today as a normal day`:me(o)?`Off-peak day: this zone is set to ${o}, but those holiday rows have no block right now, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`:`Off-peak day: this zone is on ${o??re}, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`}
                @click=${m=>{m.stopPropagation(),this._toggleOffPeakPause(c.paused)}}
                >${c.paused?"Off-peak paused":c.active&&o?`Off-peak \xB7 ${i||!me(o)?o:re}`:"Off-peak"}</span
              >`:f}
          ${u?h`<span class="unsavedchip">unsaved</span>`:f}
          </span>
        </span>
        <span aria-hidden="true">${this._schedOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${!this._schedOpen&&this._schedNotice?h`<p class="unsavedhint">${this._schedNotice}</p>`:f}
      ${!this._schedOpen&&u?h`<p class="unsavedhint">
            This schedule has changes you have not saved. They are not running - open the
            schedule to save or discard them.
          </p>`:f}
      ${this._schedOpen?this._renderScheduleBody(e):f}
    `}_renderScheduleBody(e){if(this._schedBusy&&!this._schedWeek)return h`<p class="muted pad">Loading…</p>`;const t=this._schedWeek;if(!t)return this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:h`<p class="muted pad">No schedule data.</p>`;const s=this._activeDet(t),n=Object.entries(s.sets),i=new Date().getDay(),o=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][i],a=this._schedTarget==="season"&&!!this._offPeakState()?.active,l=this._holidaySource(e),r=a&&this._holidayInUse(e)?ho(l,o):o,c=a?"today \xB7 holiday":"today",d=[];for(const[_,b]of n)for(const C of this._setBlocks(t,_,b))C.cool_temp!=null&&d.push(C.cool_temp),C.heat_temp!=null&&d.push(C.heat_temp);let p=d.length?Math.min(...d):70,u=d.length?Math.max(...d):80;if(u-p<6){const _=(u+p)/2;p=_-3,u=_+3}const m=s.granularity==="days",g=Se(t,this._activeDet(t),this._schedDrafts,this._schedEdited);if(Vs(t))return h`
        <div class="schedbody">
          ${n.map(([_,b],C)=>{const O=tr(t[b[0]]??[]),v=r!=null&&b.includes(r),D=_n[_]??_.charAt(0).toUpperCase()+_.slice(1);return h`
              <p class="sethead">${D}${v?h` <span class="today">${c}</span>`:f}</p>
              <div class="sstrip ${m?"small":""}">
                ${O.map(T=>{const z=(T.toMin-T.fromMin)/1440*100,I=T.block?T.block.cool_temp??T.block.heat_temp:null;return h`<span
                    class="sseg ro"
                    style="width:${z}%;background:${T.block&&I!=null?Ye(I,p,u):"var(--mzcs-track)"}"
                  >
                    <span class="segt">${T.block?`${I??"\u2013"}\xB0`:"Off"}</span>
                  </span>`})}
              </div>
              ${!m||C===n.length-1?h`<div class="saxis">
                    <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                  </div>`:f}
            `})}
          <p class="muted pad">
            This schedule has inactive (off) periods set in Home Assistant's own editor. Edit it
            there - the card leaves it untouched to preserve those periods.
          </p>
        </div>
      `;const y=this._holidayEditable(e),S=this._holidaySource(e);return h`
      <div class="schedbody">
        ${y?h`<div class="chips granchips holtarget">
              <span class="muted" style="font-size:11px;">Editing</span>
              ${[["season","Season rows"],["holiday","Off-peak holiday rows"]].map(([_,b])=>h`
                  <button
                    class=${this._schedTarget===_?"chip mode-on":"chip"}
                    .disabled=${this._schedBusy}
                    @click=${()=>this._switchSchedTarget(_)}
                  >
                    ${b}
                  </button>
                `)}
              ${S?h`<p class="muted" style="font-size:11px;margin:6px 0 0;">
                    ${this._holidayExplain(e,S)}
                  </p>`:f}
            </div>`:S?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
                ${this._holidayExplain(e,S)}
              </p>`:f}
        <div class="chips granchips">
          ${[["all","Every day"],["wdwe","Weekday \xB7 Weekend"],["days","Individual days"]].map(([_,b])=>h`
              <button
                class=${s.granularity===_?"chip mode-on":"chip"}
                .disabled=${this._schedBusy}
                @click=${()=>this._switchGranularity(_)}
              >
                ${b}
              </button>
            `)}
        </div>
        ${n.map(([_,b],C)=>{const O=this._setBlocks(t,_,b),v=sr(O),D=r!=null&&b.includes(r),T=O.some(L=>L.mode==="heat_cool"),z=_n[_]??_.charAt(0).toUpperCase()+_.slice(1),I=h`
            <div class="sstrip ${m?"small":""} ${T?"hc":""}">
              ${v.map(L=>{const us=O.indexOf(L.block),hs=!L.wrap&&this._schedSel?.setKey===_&&this._schedSel?.idx===us,We=(L.toMin-L.fromMin)/1440*100,ps=()=>{this._schedSel={setKey:_,idx:us}};if(T){const ft=L.block.cool_temp,gt=L.block.heat_temp;return h`
                    <button class="sseg hcseg ${hs?"sel":""}" style="width:${We}%" @click=${ps}>
                      <span class="hchalf" style="background:${ft!=null?Ye(ft,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${ft??"\u2013"}°</span>
                        ${We>15&&!m?h`<span class="segn">${L.block.name}</span>`:f}
                      </span>
                      <span class="hchalf" style="background:${gt!=null?Ye(gt,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${gt??"\u2013"}°</span>
                      </span>
                    </button>
                  `}const mt=L.block.cool_temp??L.block.heat_temp;return h`
                  <button
                    class="sseg ${hs?"sel":""}"
                    style="width:${We}%;background:${mt!=null?Ye(mt,p,u):"var(--mzcs-track)"}"
                    @click=${ps}
                  >
                    <span class="segt">${mt??"\u2013"}°</span>
                    ${We>9&&!m?h`<span class="segn">${L.block.name}</span>`:f}
                  </button>
                `})}
            </div>
          `,K=!m||C===n.length-1;return h`
            <p class="sethead">
              ${z}${D?h` <span class="today">${c}</span>`:f}
            </p>
            ${T?h`<div class="hcwrap">
                  <div class="hcgutter"><span class="gc">Cool</span><span class="gh">Heat</span></div>
                  ${I}
                </div>`:I}
            ${K?h`<div class="saxis ${T?"indent":""}">
                  <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                </div>`:f}
          `})}
        ${this._renderBlockEditor(s)}
        ${this._schedNotice?h`<p class="muted pad">${this._schedNotice}</p>`:f}
        ${this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:f}
        <div class="schedactions">
          ${g?h`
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
                  @click=${()=>{const _=w("applied_block_marker",this._prefix,M(e.name));_a(this.hass,_,Yi(this._prefix,"engine"))}}
                >
                  Apply now
                </button>
                <span class="muted">Tap a block to edit. Changes apply at the next block; Apply now re-asserts immediately.</span>
              `}
        </div>
      </div>
    `}_switchSchedTarget(e){if(e===this._schedTarget)return;const t=this._schedWeek;if(t&&Se(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching between season and holiday rows.";return}this._schedTarget=e}_renderBlockEditor(e){const t=this._schedSel,s=this._schedWeek;if(!t||!s)return f;const n=e.sets[t.setKey];if(!n)return f;const i=this._setBlocks(s,t.setKey,n),o=i[t.idx];if(!o)return f;const a=d=>this._mutateDraft(t.setKey,n,d),l=d=>{a(p=>{const u=p[t.idx],m=F(u.time),g=m+d,E=t.idx>0?F(p[t.idx-1].time)+15:0,y=t.idx<p.length-1?F(p[t.idx+1].time)-15:Math.max(1425,m);u.time=Bt(Math.max(E,Math.min(y,g)))})},r=(d,p)=>{a(u=>{const m=u[t.idx],E=(m[d]??m.cool_temp??m.heat_temp??72)<45,y=(m[d]??(E?22:72))+p;let S=E?5:45,_=E?35:95;m.mode==="heat_cool"&&(d==="cool_temp"&&m.heat_temp!=null&&(S=m.heat_temp+2),d==="heat_temp"&&m.cool_temp!=null&&(_=m.cool_temp-2)),m[d]=Math.max(S,Math.min(_,y))})},c=(d,p,u,m)=>h`
      <div class="managerow">
        <span>${d}</span>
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
            .value=${o.name}
            @change=${d=>a(p=>{p[t.idx].name=d.target.value.slice(0,40)})}
          />
        </div>
        ${c("Starts",gn(o.time),()=>l(-15),()=>l(15))}
        ${o.mode==="heat_cool"?h`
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
            @click=${()=>{const d=t.idx<i.length-1?F(i[t.idx+1].time):1440,p=F(o.time);if(d-p<45)return;const u=Bt(Math.round((p+Math.max(30,(d-p)/2))/15)*15);a(m=>{m.splice(t.idx+1,0,{time:u,name:"New block",mode:o.mode,cool_temp:o.cool_temp,heat_temp:o.heat_temp})}),this._schedSel={setKey:t.setKey,idx:t.idx+1}}}
          >
            Add block after
          </button>
          <button class="chip" @click=${()=>this._schedSel=void 0}>Close</button>
        </div>
      </div>
    `}_renderControls(e){if(!this.hass)return f;const t=this.hass,s=this._zone();if(!s)return f;const n=Vn(t,e),i=t.states[e]?.state,o=ce(this._config?.features),a=o!==null&&la(t,e,o),l=o==="eco"?"Eco":(o??"").charAt(0).toUpperCase()+(o??"").slice(1),r=w("fan_timer",this._prefix,M(s.name)),c=this._config?.features?.fan_timer??[15,30,60],d=R(t,r);return h`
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
                      @click=${()=>void Jn(t,e,p)}
                    >
                      ${el(p)}
                    </button>
                  `)}
                ${a?h`
                      <button
                        class=${Te(t,e,o)?"chip eco eco-on":"chip eco"}
                        @click=${()=>void Ve(t,e,!Te(t,e,o),o)}
                      >
                        ${l}
                      </button>
                    `:f}
              </div>
              ${d?h`
                    <div class="chips fanrow">
                      <span class="fanlbl">Fan</span>
                      ${c.map(p=>h`
                          <button
                            class="chip"
                            @click=${()=>void Xn(t,e,r,p)}
                          >
                            ${p}m
                          </button>
                        `)}
                    </div>
                  `:f}
            </div>
          `:f}
    `}_renderRooms(e,t){if(!this.hass||!e.room_sensors||e.room_sensors.length===0)return f;const s=this.hass,{greenMax:n,amberMax:i}=Fr(wt(s,A("dev_green_max",this._prefix)),wt(s,A("dev_amber_max",this._prefix))),o=H(e.room_sensors),a=le(this._config?.display),l=Rs(s,[e.entity,...o.map(u=>u.entity),...o.flatMap(u=>u.last_seen?[u.last_seen]:[])]),r=this._steeringFor(e),c=r?this._steerLabels(e):void 0,d=r?.active?Number(s.states[r.targetId]?.state):NaN,p=r?.active?this._scheduledSetpoint(e):t;return h`
      <div class="rooms">
        ${o.map(u=>{const m=Ns(s,u.entity,l,{staleMs:a.staleMs,lastSeenEntity:u.last_seen}),g={...m,name:u.name?.trim()||m.name},E=No(a.lastSeen,g.ageMs,a.ageingMs)?h`<span
                class="agechip ${Io(g.ageMs,a.ageingMs)?"ageing":""}"
                title="Last seen ${bt(g.ageMs)}${bt(g.ageMs)==="now"?"":" ago"} - the device's own last report time."
                >${bt(g.ageMs)}</span
              >`:f,y=c?.get(u.entity),S=!!(r?.active&&y!=null&&r.label===y),_=S&&Number.isFinite(d)?d:p,b=r?.active?S?`Deviation from this room's override target (${_}\xB0).`:`Deviation from the zone's scheduled setpoint (${_}\xB0) - the thermostat itself is being steered right now.`:f,C=r&&this._steerSheet&&this._steerSheet.zone===r.slug&&this._steerSheet.room===u.entity,O=t!=null&&(this._units()==="C"?t<45:t>=45),v=!!(r&&y!=null&&!S&&!g.stale&&g.temp!=null&&O),D=()=>{v&&this._openSteerSheet(e,u.entity,y,t)},T=S?h`<span class="steerchip" title="Steering this room to the override target.">
                  steering${this._steerRemaining(r?.finishesAt)?` \xB7 ${this._steerRemaining(r?.finishesAt)}`:""}</span
                ><button
                  class="steercancel"
                  title="Cancel this override - the schedule takes the zone back."
                  @click=${I=>{I.stopPropagation(),this._cancelSteer(e)}}
                >
                  ✕
                </button>`:f,z=g.temp==null||_==null||g.stale?h`
                  <div
                    class="room ${S?"steering":""}"
                    title=${g.stale?"This sensor has not reported recently - the reading below may be out of date, so steering to it is refused.":f}
                  >
                    <span class="rname">${g.name}</span>
                    <span class="rtemp muted">
                      ${T}${E}${g.temp==null?"\u2014":g.stale?h`<span class="stalechip">stale</span>${Ct(g.temp)}°`:`${Ct(g.temp)}\xB0`}
                    </span>
                  </div>
                `:h`
                  <div
                    class="room ${S?"steering":""} ${v?"steerable":""}"
                    @click=${D}
                  >
                    <span class="rname">${g.name}</span>
                    <span>
                      ${T}${E}<span
                        class="badge ${Ir(Math.round(g.temp-_),n,i)}"
                        title=${b}
                        >${Lr(Math.round(g.temp-_))}</span
                      >
                      <span class="rtemp">${Ct(g.temp)}°</span>
                    </span>
                  </div>
                `;return h`${z}${C&&y!=null?this._renderSteerSheet(e,y):f}`})}
        ${r?.active&&![...c?.values()??[]].includes(r.label)?h`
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
                    @click=${u=>{u.stopPropagation(),this._cancelSteer(e)}}
                  >
                    ✕
                  </button>
                </span>
              </div>
            `:f}
      </div>
    `}_renderSteerSheet(e,t){const s=this.hass;if(!s)return f;const n=w("zone_enabled",this._prefix,M(e.name)),i=s.states[n]?.state!=="on",o=ce(this._config?.features),a=o!==null&&s.states[e.entity]?.attributes.preset_mode===o,l=s.states[e.entity]?.state!=="cool",r=i?"Zone scheduling is switched off - the kill switch outranks steering.":a?`The '${o}' standby preset is active - steering never overrides standby.`:null;return h`
      <div class="steersheet">
        <p class="steertitle">Steer this zone until ${t} reaches:</p>
        <p class="muted" style="font-size:10px;margin:0 0 4px;">
          Starts at the zone's setpoint - use − / + only if you want this room warmer or cooler
          than that.
        </p>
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
            @click=${()=>void this._startSteer(e,t)}
          >
            Start
          </button>
          <button class="steerclose" @click=${()=>this._steerSheet=void 0}>Close</button>
        </div>
      </div>
    `}};$.styles=[Va,gr,ct`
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
  `];k([ts({attribute:false})],$.prototype,"hass",2);k([x()],$.prototype,"_config",2);k([x()],$.prototype,"_zoneIndex",2);k([x()],$.prototype,"_nest",2);k([x()],$.prototype,"_ctrlOpen",2);k([x()],$.prototype,"_setupOpen",2);k([x()],$.prototype,"_schedOpen",2);k([x()],$.prototype,"_schedWeek",2);k([x()],$.prototype,"_schedError",2);k([x()],$.prototype,"_schedBusy",2);k([x()],$.prototype,"_schedSel",2);k([x()],$.prototype,"_schedDrafts",2);k([x()],$.prototype,"_schedNotice",2);k([x()],$.prototype,"_schedGran",2);k([x()],$.prototype,"_schedTarget",2);k([x()],$.prototype,"_holidayWeek",2);k([x()],$.prototype,"_holidayNotice",2);k([x()],$.prototype,"_holidayAckTick",2);k([x()],$.prototype,"_rtOpen",2);k([x()],$.prototype,"_rtRange",2);k([x()],$.prototype,"_rt30",2);k([x()],$.prototype,"_rt30Sel",2);k([x()],$.prototype,"_rtDays",2);k([x()],$.prototype,"_rtDayErr",2);k([x()],$.prototype,"_rtDaysOpen",2);k([x()],$.prototype,"_rtDayLoading",2);k([x()],$.prototype,"_dryRun",2);k([x()],$.prototype,"_dryRunError",2);k([x()],$.prototype,"_dryRunning",2);k([x()],$.prototype,"_cwScan",2);k([x()],$.prototype,"_cwScanning",2);k([x()],$.prototype,"_cwError",2);k([x()],$.prototype,"_execConfirm",2);k([x()],$.prototype,"_execRunning",2);k([x()],$.prototype,"_execLog",2);k([x()],$.prototype,"_execResult",2);k([x()],$.prototype,"_tdArmed",2);k([x()],$.prototype,"_tdRunning",2);k([x()],$.prototype,"_setupTab",2);k([x()],$.prototype,"_tdAsk",2);k([x()],$.prototype,"_tdConfirm",2);k([x()],$.prototype,"_diagText",2);k([x()],$.prototype,"_diagTextHasIds",2);k([x()],$.prototype,"_diagIds",2);k([x()],$.prototype,"_diagStatus",2);k([x()],$.prototype,"_objects",2);k([x()],$.prototype,"_objectsLoading",2);k([x()],$.prototype,"_objectsError",2);k([x()],$.prototype,"_configTab",2);k([x()],$.prototype,"_themeError",2);k([x()],$.prototype,"_ns",2);k([x()],$.prototype,"_steerSheet",2);k([x()],$.prototype,"_steerTemp",2);k([x()],$.prototype,"_steerMins",2);k([x()],$.prototype,"_steerError",2);k([x()],$.prototype,"_dpZone",2);k([x()],$.prototype,"_dpRows",2);k([x()],$.prototype,"_dpSaving",2);k([x()],$.prototype,"_dpError",2);k([x()],$.prototype,"_dpNonUniform",2);$=k([kn(ss)],$);window.customCards=window.customCards??[];window.customCards.push({type:ss,name:En,description:"Multi-zone climate view for 1-4 zones with seasonal scheduling, fan timers, and runtime history."});var tl=Object.defineProperty,sl=Object.getOwnPropertyDescriptor,$e=(e,t,s,n)=>{for(var i=n>1?void 0:n?sl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&tl(t,s,i),i};let Rt=null;function nl(){return Rt||(Rt=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),Rt}let V=class extends fe{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(e){let t;try{t=ht(e)}catch{t=e}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...t,type:e.type,prefix:t.prefix??"climate",zones:t.zones??[],seasons:t.seasons??Q(),season_switch:t.season_switch??"manual",weather_entity:t.weather_entity,features:{...t.features,fan_timer:t.features?.fan_timer??[15,30,60],anomaly_alerts:t.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),nl().then(()=>{this._ready=true})}_seasonProvisioned(e){const t=this.hass,s=this._config;if(!t||!s)return true;const n=s.prefix??"climate";return Ji(Object.keys(t.states),n,e)}_emit(e){this._config&&(this._config={...this._config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_setZone(e,t){const s=(this._config?.zones??[]).map((n,i)=>i===e?{...n,...t}:n);this._emit({zones:s})}_selector(e,t,s,n){if(!this._ready||!customElements.get("ha-selector")){const i=!!e.entity?.multiple;return h`<input
        .value=${Array.isArray(t)?t.join(", "):typeof t=="string"?t:""}
        placeholder=${n??""}
        @change=${o=>{const a=o.target.value;s(i?a.split(",").map(l=>l.trim()).filter(Boolean):a)}}
      />`}return h`<ha-selector
      .hass=${this.hass}
      .selector=${e}
      .value=${t}
      .label=${n}
      @value-changed=${i=>s(i.detail.value)}
    ></ha-selector>`}_applyLastSeen(e,t,s){const n=this._config?.zones?.[e];n&&(s?this._clearedLastSeen.delete(t):this._clearedLastSeen.add(t),this._setZone(e,{room_sensors:Bn(n.room_sensors,t,s)}))}_renderLastSeenField(e,t,s){const n=!s&&this.hass?Hn(this.hass,t):null;return h`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},s??"",i=>this._applyLastSeen(e,t,String(i??"").trim()||null),"Last-seen entity (optional)")}
        ${n?h`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(e,t,n)}
            >
              Use ${n}
            </button>`:f}
      </div>
    `}_renderBulkLastSeen(e){const t=this.hass;return!t||e.every(s=>H(s.room_sensors).length===0)?f:this._bulkLastSeen===null?h`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=Un(e,t,this._clearedLastSeen)}}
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
    `}_applyBulkLastSeen(){const e=this._bulkLastSeen??[],t=this.hass;this._bulkLastSeen=null,!(!t||e.length===0)&&this._emit({zones:Fo(this._config?.zones??[],e,t,this._clearedLastSeen)})}render(){const e=this._config;if(!e)return f;const t=e.zones??[],s=e.seasons??[];return h`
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
                @change=${o=>{const a=o.target,l=a.value;if(It.has(M(l))){a.value=this._config?.zones?.[i]?.name??"";const r=new Map(this._zoneNameErr);r.set(i,`"${l}" is reserved for the card's own entities - pick another name.`),this._zoneNameErr=r;return}if(this._zoneNameErr.has(i)){const r=new Map(this._zoneNameErr);r.delete(i),this._zoneNameErr=r}this._setZone(i,{name:l})}}
              />
              ${this._zoneNameErr.has(i)?h`<p class="bad">${this._zoneNameErr.get(i)}</p>`:f}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},H(n.room_sensors).map(o=>o.entity),o=>{const a=(o??[]).filter(Boolean),l=new Map(H(this._config?.zones?.[i]?.room_sensors).map(r=>[r.entity,r]));this._setZone(i,{room_sensors:a.map(r=>Nt(l.get(r)??{entity:r}))})},"Room sensors")}
              ${H(n.room_sensors).map(o=>h`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[o.entity]?.attributes.friendly_name??o.entity}</span
                    >
                    <input
                      .value=${o.name??""}
                      placeholder="Label on card (optional)"
                      @change=${a=>{const l=a.target.value.trim();this._setZone(i,{room_sensors:H(this._config?.zones?.[i]?.room_sensors).map(r=>Nt(r.entity===o.entity?{...r,name:l||void 0}:r))})}}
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
                    ${[["power_w","Power above (W)",100],["delta_deg","Room past setpoint (\xB0)",1],["trend_rate","Moving at least (\xB0/h)",.5]].map(([o,a,l])=>h`
                        <label class="fieldrow">
                          <span>${a}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            placeholder=${String(l)}
                            .value=${n.running?.[o]!=null?String(n.running[o]):""}
                            @change=${r=>{const c=r.target.value.trim(),d=c===""?NaN:Number(c),p={...n.running??{}};Number.isFinite(d)&&d>=0?p[o]=d:delete p[o],this._setZone(i,{running:Object.keys(p).length?p:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:f}
            </div>
          `)}
        ${t.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.zones??[];this._emit({zones:[...n,{entity:"",name:`Zone ${n.length+1}`}]})}}
            >
              + Add zone
            </button>`:f}
        ${this._renderBulkLastSeen(t)}

        <h4>Seasons (1-4)</h4>
        ${s.map((n,i)=>h`
            <div class="seasonrow">
              <input
                .value=${n.name}
                @change=${o=>{const a=o.target.value,l=this._config?.seasons??[],r=l[i];if(!r)return;const c=a.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""),d=l.some((m,g)=>g!==i&&m.key===c)||It.has(c),p=this._seasonProvisioned(r.key)||!c||d?r.key:c,u=l.map((m,g)=>g===i?{...m,name:a,key:p}:m);this._emit({seasons:u})}}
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
            </button>`:f}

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

        <h4>Comfort steering</h4>
        <label class="checkrow">
          <input
            type="checkbox"
            .checked=${e.features?.steering===true}
            @change=${n=>{const i=n.target.checked,o={...this._config?.features};i?o.steering=true:delete o.steering,this._emit({features:o})}}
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
            .value=${e.features?.off_peak_entity??""}
            placeholder="binary_sensor.off_peak_today"
            @change=${n=>{const i=n.target,o=i.value.trim();i.value=o;const a={...this._config?.features};o?a.off_peak_entity=o:delete a.off_peak_entity,delete a.off_peak_offset,this._emit({features:a})}}
          />
        </label>
        <p class="muted">
          A switch or binary sensor that is ON when today is an off-peak holiday (weekends,
          utility holidays). Leave empty to keep the feature off. While it is on, each zone
          runs the rows its "On off-peak holidays, follow" setting names (settings panel,
          Zones tab), exactly as written; the docs show a two-step recipe (a local calendar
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
            .value=${le(e.display).lastSeen}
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
            .value=${String(le(e.display).ageingMs/6e4)}
            @change=${n=>{const i=Number(n.target.value),o={...this._config?.display};Number.isFinite(i)&&i>0?o.ageing_minutes=i:delete o.ageing_minutes,this._emit({display:o})}}
          />
        </label>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(le(e.display).staleMs/36e5)}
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
          Tuning tab afterwards.
        </p>
        <label class="fieldrow">
          Entity prefix
          <input
            .value=${e.prefix??"climate"}
            @change=${n=>{const i=n.target,o=M(i.value)||"climate";i.value=o,this._emit({prefix:o})}}
          />
        </label>
      </div>
    `}};V.styles=ct`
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
  `;$e([ts({attribute:false})],V.prototype,"hass",2);$e([x()],V.prototype,"_config",2);$e([x()],V.prototype,"_ready",2);$e([x()],V.prototype,"_bulkLastSeen",2);$e([x()],V.prototype,"_zoneNameErr",2);V=$e([kn(zn)],V);const il=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return V}},Symbol.toStringTag,{value:"Module"}));export{$ as MzcsCard};
