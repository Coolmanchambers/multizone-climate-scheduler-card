"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const it=globalThis,fs=it.ShadowRoot&&(it.ShadyCSS===void 0||it.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ms=Symbol(),Ms=new WeakMap;let Bn=class{constructor(t,s,n){if(this._$cssResult$=true,n!==ms)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=s}get styleSheet(){let t=this.o;const s=this.t;if(fs&&t===void 0){const n=s!==void 0&&s.length===1;n&&(t=Ms.get(s)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&Ms.set(s,t))}return t}toString(){return this.cssText}};const Qi=e=>new Bn(typeof e=="string"?e:e+"",void 0,ms),bt=(e,...t)=>{const s=e.length===1?e[0]:t.reduce((n,i,o)=>n+(a=>{if(a._$cssResult$===true)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[o+1],e[0]);return new Bn(s,e,ms)},eo=(e,t)=>{if(fs)e.adoptedStyleSheets=t.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of t){const n=document.createElement("style"),i=it.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=s.cssText,e.appendChild(n)}},Os=fs?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let s="";for(const n of t.cssRules)s+=n.cssText;return Qi(s)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:to,defineProperty:so,getOwnPropertyDescriptor:no,getOwnPropertyNames:io,getOwnPropertySymbols:oo,getPrototypeOf:ao}=Object,wt=globalThis,Rs=wt.trustedTypes,ro=Rs?Rs.emptyScript:"",lo=wt.reactiveElementPolyfillSupport,Fe=(e,t)=>e,ut={toAttribute(e,t){switch(t){case Boolean:e=e?ro:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let s=e;switch(t){case Boolean:s=e!==null;break;case Number:s=e===null?null:Number(e);break;case Object:case Array:try{s=JSON.parse(e)}catch{s=null}}return s}},gs=(e,t)=>!to(e,t),Cs={attribute:true,type:String,converter:ut,reflect:false,useDefault:false,hasChanged:gs};Symbol.metadata??=Symbol("metadata"),wt.litPropertyMetadata??=new WeakMap;let $e=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=Cs){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const n=Symbol(),i=this.getPropertyDescriptor(t,n,s);i!==void 0&&so(this.prototype,t,i)}}static getPropertyDescriptor(t,s,n){const{get:i,set:o}=no(this.prototype,t)??{get(){return this[s]},set(a){this[s]=a}};return{get:i,set(a){const l=i?.call(this);o?.call(this,a),this.requestUpdate(t,l,n)},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??Cs}static _$Ei(){if(this.hasOwnProperty(Fe("elementProperties")))return;const t=ao(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Fe("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(Fe("properties"))){const s=this.properties,n=[...io(s),...oo(s)];for(const i of n)this.createProperty(i,s[i])}const t=this[Symbol.metadata];if(t!==null){const s=litPropertyMetadata.get(t);if(s!==void 0)for(const[n,i]of s)this.elementProperties.set(n,i)}this._$Eh=new Map;for(const[s,n]of this.elementProperties){const i=this._$Eu(s,n);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const s=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const i of n)s.unshift(Os(i))}else t!==void 0&&s.push(Os(t));return s}static _$Eu(t,s){const n=s.attribute;return n===false?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const n of s.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return eo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,s,n){this._$AK(t,n)}_$ET(t,s){const n=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,n);if(i!==void 0&&n.reflect===true){const o=(n.converter?.toAttribute!==void 0?n.converter:ut).toAttribute(s,n.type);this._$Em=t,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,s){const n=this.constructor,i=n._$Eh.get(t);if(i!==void 0&&this._$Em!==i){const o=n.getPropertyOptions(i),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:ut;this._$Em=i;const l=a.fromAttribute(s,o.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,s,n,i=false,o){if(t!==void 0){const a=this.constructor;if(i===false&&(o=this[t]),n??=a.getPropertyOptions(t),!((n.hasChanged??gs)(o,s)||n.useDefault&&n.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,s,n)}this.isUpdatePending===false&&(this._$ES=this._$EP())}C(t,s,{useDefault:n,reflect:i,wrapped:o},a){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??s??this[t]),o!==true||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(s=void 0),this._$AL.set(t,s)),i===true&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=true;try{await this._$ES}catch(s){Promise.reject(s)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[i,o]of n){const{wrapped:a}=o,l=this[i];a!==true||this._$AL.has(i)||l===void 0||this.C(i,void 0,o,l)}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(s)):this._$EM()}catch(n){throw t=false,this._$EM(),n}t&&this._$AE(s)}willUpdate(t){}_$AE(t){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=false}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return true}update(t){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(t){}firstUpdated(t){}};$e.elementStyles=[],$e.shadowRootOptions={mode:"open"},$e[Fe("elementProperties")]=new Map,$e[Fe("finalized")]=new Map,lo?.({ReactiveElement:$e}),(wt.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const _s=globalThis,Ns=e=>e,ht=_s.trustedTypes,Ls=ht?ht.createPolicy("lit-html",{createHTML:e=>e}):void 0,Kn="$lit$",ne=`lit$${Math.random().toFixed(9).slice(2)}$`,qn="?"+ne,co=`<${qn}>`,_e=document,He=()=>_e.createComment(""),Ue=e=>e===null||typeof e!="object"&&typeof e!="function",ys=Array.isArray,uo=e=>ys(e)||typeof e?.[Symbol.iterator]=="function",zt=`[ 	
\f\r]`,Ne=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Is=/-->/g,Ps=/>/g,le=RegExp(`>|${zt}(?:([^\\s"'>=/]+)(${zt}*=${zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fs=/'/g,js=/"/g,Zn=/^(?:script|style|textarea|title)$/i,Yn=e=>(t,...s)=>({_$litType$:e,strings:t,values:s}),h=Yn(1),ce=Yn(2),Ee=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Ws=new WeakMap,pe=_e.createTreeWalker(_e,129);function Gn(e,t){if(!ys(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ls!==void 0?Ls.createHTML(t):t}const ho=(e,t)=>{const s=e.length-1,n=[];let i,o=t===2?"<svg>":t===3?"<math>":"",a=Ne;for(let l=0;l<s;l++){const r=e[l];let c,d,p=-1,u=0;for(;u<r.length&&(a.lastIndex=u,d=a.exec(r),d!==null);)u=a.lastIndex,a===Ne?d[1]==="!--"?a=Is:d[1]!==void 0?a=Ps:d[2]!==void 0?(Zn.test(d[2])&&(i=RegExp("</"+d[2],"g")),a=le):d[3]!==void 0&&(a=le):a===le?d[0]===">"?(a=i??Ne,p=-1):d[1]===void 0?p=-2:(p=a.lastIndex-d[2].length,c=d[1],a=d[3]===void 0?le:d[3]==='"'?js:Fs):a===js||a===Fs?a=le:a===Is||a===Ps?a=Ne:(a=le,i=void 0);const f=a===le&&e[l+1].startsWith("/>")?" ":"";o+=a===Ne?r+co:p>=0?(n.push(c),r.slice(0,p)+Kn+r.slice(p)+ne+f):r+ne+(p===-2?l:f)}return[Gn(e,o+(e[s]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class Be{constructor({strings:t,_$litType$:s},n){let i;this.parts=[];let o=0,a=0;const l=t.length-1,r=this.parts,[c,d]=ho(t,s);if(this.el=Be.createElement(c,n),pe.currentNode=this.el.content,s===2||s===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=pe.nextNode())!==null&&r.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(const p of i.getAttributeNames())if(p.endsWith(Kn)){const u=d[a++],f=i.getAttribute(p).split(ne),_=/([.?@])?(.*)/.exec(u);r.push({type:1,index:o,name:_[2],strings:f,ctor:_[1]==="."?fo:_[1]==="?"?mo:_[1]==="@"?go:$t}),i.removeAttribute(p)}else p.startsWith(ne)&&(r.push({type:6,index:o}),i.removeAttribute(p));if(Zn.test(i.tagName)){const p=i.textContent.split(ne),u=p.length-1;if(u>0){i.textContent=ht?ht.emptyScript:"";for(let f=0;f<u;f++)i.append(p[f],He()),pe.nextNode(),r.push({type:2,index:++o});i.append(p[u],He())}}}else if(i.nodeType===8)if(i.data===qn)r.push({type:2,index:o});else{let p=-1;for(;(p=i.data.indexOf(ne,p+1))!==-1;)r.push({type:7,index:o}),p+=ne.length-1}o++}}static createElement(t,s){const n=_e.createElement("template");return n.innerHTML=t,n}}function Ae(e,t,s=e,n){if(t===Ee)return t;let i=n!==void 0?s._$Co?.[n]:s._$Cl;const o=Ue(t)?void 0:t._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(false),o===void 0?i=void 0:(i=new o(e),i._$AT(e,s,n)),n!==void 0?(s._$Co??=[])[n]=i:s._$Cl=i),i!==void 0&&(t=Ae(e,i._$AS(e,t.values),i,n)),t}class po{constructor(t,s){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:s},parts:n}=this._$AD,i=(t?.creationScope??_e).importNode(s,true);pe.currentNode=i;let o=pe.nextNode(),a=0,l=0,r=n[0];for(;r!==void 0;){if(a===r.index){let c;r.type===2?c=new Ye(o,o.nextSibling,this,t):r.type===1?c=new r.ctor(o,r.name,r.strings,this,t):r.type===6&&(c=new _o(o,this,t)),this._$AV.push(c),r=n[++l]}a!==r?.index&&(o=pe.nextNode(),a++)}return pe.currentNode=_e,i}p(t){let s=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,s),s+=n.strings.length-2):n._$AI(t[s])),s++}}class Ye{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,s,n,i){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=t,this._$AB=s,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??true}get parentNode(){let t=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&t?.nodeType===11&&(t=s.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,s=this){t=Ae(this,t,s),Ue(t)?t===m||t==null||t===""?(this._$AH!==m&&this._$AR(),this._$AH=m):t!==this._$AH&&t!==Ee&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):uo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==m&&Ue(this._$AH)?this._$AA.nextSibling.data=t:this.T(_e.createTextNode(t)),this._$AH=t}$(t){const{values:s,_$litType$:n}=t,i=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Be.createElement(Gn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(s);else{const o=new po(i,this),a=o.u(this.options);o.p(s),this.T(a),this._$AH=o}}_$AC(t){let s=Ws.get(t.strings);return s===void 0&&Ws.set(t.strings,s=new Be(t)),s}k(t){ys(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let n,i=0;for(const o of t)i===s.length?s.push(n=new Ye(this.O(He()),this.O(He()),this,this.options)):n=s[i],n._$AI(o),i++;i<s.length&&(this._$AR(n&&n._$AB.nextSibling,i),s.length=i)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const n=Ns(t).nextSibling;Ns(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}}class $t{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,s,n,i,o){this.type=1,this._$AH=m,this._$AN=void 0,this.element=t,this.name=s,this._$AM=i,this.options=o,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=m}_$AI(t,s=this,n,i){const o=this.strings;let a=false;if(o===void 0)t=Ae(this,t,s,0),a=!Ue(t)||t!==this._$AH&&t!==Ee,a&&(this._$AH=t);else{const l=t;let r,c;for(t=o[0],r=0;r<o.length-1;r++)c=Ae(this,l[n+r],s,r),c===Ee&&(c=this._$AH[r]),a||=!Ue(c)||c!==this._$AH[r],c===m?t=m:t!==m&&(t+=(c??"")+o[r+1]),this._$AH[r]=c}a&&!i&&this.j(t)}j(t){t===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class fo extends $t{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===m?void 0:t}}class mo extends $t{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==m)}}class go extends $t{constructor(t,s,n,i,o){super(t,s,n,i,o),this.type=5}_$AI(t,s=this){if((t=Ae(this,t,s,0)??m)===Ee)return;const n=this._$AH,i=t===m&&n!==m||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,o=t!==m&&(n===m||i);i&&this.element.removeEventListener(this.name,this,n),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class _o{constructor(t,s,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=s,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){Ae(this,t)}}const yo=_s.litHtmlPolyfillSupport;yo?.(Be,Ye),(_s.litHtmlVersions??=[]).push("3.3.3");const bo=(e,t,s)=>{const n=s?.renderBefore??t;let i=n._$litPart$;if(i===void 0){const o=s?.renderBefore??null;n._$litPart$=i=new Ye(t.insertBefore(He(),o),o,void 0,s??{})}return i._$AI(e),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bs=globalThis;class ke extends $e{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=bo(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false)}render(){return Ee}}ke._$litElement$=true,ke.finalized=true,bs.litElementHydrateSupport?.({LitElement:ke});const wo=bs.litElementPolyfillSupport;wo?.({LitElement:ke});(bs.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vn=e=>(t,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $o={attribute:true,type:String,converter:ut,reflect:false,hasChanged:gs},vo=(e=$o,t,s)=>{const{kind:n,metadata:i}=s;let o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),n==="setter"&&((e=Object.create(e)).wrapped=true),o.set(s.name,e),n==="accessor"){const{name:a}=s;return{set(l){const r=t.get.call(this);t.set.call(this,l),this.requestUpdate(a,r,e,true,l)},init(l){return l!==void 0&&this.C(a,void 0,e,l),l}}}if(n==="setter"){const{name:a}=s;return function(l){const r=this[a];t.call(this,l),this.requestUpdate(a,r,e,true,l)}}throw Error("Unsupported decorator location: "+n)};function ws(e){return(t,s)=>typeof s=="object"?vo(e,t,s):((n,i,o)=>{const a=i.hasOwnProperty(o);return i.constructor.createProperty(o,n),a?Object.getOwnPropertyDescriptor(i,o):void 0})(e,t,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function T(e){return ws({...e,state:true,attribute:false})}const Vt="0.8.0-beta.6",$s="multizone-climate-scheduler-card",Jn="Multi-Zone Climate Scheduler Card",Xn=`${$s}-editor`;function U(e){return(e??[]).map(t=>typeof t=="string"?{entity:t}:t).filter(t=>!!t&&typeof t.entity=="string"&&t.entity!=="").map(t=>{const s=t.last_seen;if(!("last_seen"in t))return t;if(typeof s=="string"&&s.trim()&&s.length<=255){const o=s.trim();return o===s?t:{...t,last_seen:o}}const{last_seen:n,...i}=t;return i})}function Jt(e){const t={entity:e.entity};return e.name?.trim()&&(t.name=e.name),typeof e.last_seen=="string"&&e.last_seen.trim()&&(t.last_seen=e.last_seen),t.name||t.last_seen?t:e.entity}const vs=3,Qn=45;function me(e){const t=e?.last_seen,s=Number(e?.ageing_minutes),n=Number(e?.stale_hours);return{lastSeen:t==="off"||t==="ageing"||t==="always"?t:"always",ageingMs:Number.isFinite(s)&&s>0?s*6e4:Qn*6e4,staleMs:Number.isFinite(n)&&n>0?n*36e5:vs*36e5}}function Hs(e){return e?.units==="C"?"C":"F"}function xo(e){return typeof e=="string"&&/c/i.test(e)}function ze(e){const t=e?.eco_preset;return t===false?null:typeof t=="string"&&t.trim()?t.trim():"eco"}function Y(e){const t=e?.off_peak_entity;return typeof t!="string"||!t.trim()?null:{entity:t.trim()}}function vt(e){if(!e||!Array.isArray(e.zones??[]))throw new Error("zones must be a list of { entity, name } items.");const t=e.zones??[];if(t.length>4)throw new Error("A maximum of 4 zones is supported.");if(e.seasons!==void 0&&!Array.isArray(e.seasons))throw new Error("seasons must be a list of { key, name, default_mode } items.");if(Array.isArray(e.seasons)&&e.seasons.some(o=>!o||typeof o!="object"))throw new Error('Every seasons entry must be a { key, name, default_mode } item (an empty "-" is not one).');t.forEach((o,a)=>{if(!o||typeof o!="object")throw new Error(`Zone ${a+1} must be a { entity, name } item.`);if(o.room_sensors!==void 0&&!Array.isArray(o.room_sensors))throw new Error(`Zone ${a+1}: room_sensors must be a list of sensor entity ids (one per line with a leading "-").`);const l=o.modes;if(l!==void 0&&(!Array.isArray(l)||l.some(r=>r!=="heat"&&r!=="cool"&&r!=="heat_cool")))throw new Error(`Zone ${a+1}: modes must be a list of heat, cool and heat_cool (or [] for no schedules).`)});const s=t.map(o=>({...o,name:typeof o.name=="string"&&o.name.trim()?o.name:o.entity?o.entity.split(".")[1].replace(/_/g," "):"Zone"})),n=e.features?.fan_timer,i=e.features?{...e.features,fan_timer:Array.isArray(n)?n:typeof n=="number"?[n]:void 0}:void 0;return{...e,zones:s,...i?{features:i}:{}}}const xs={fan_timer:{domain:"timer",suffix:"fan"},room_override_timer:{domain:"timer",suffix:"room_override"},running_sensor:{domain:"binary_sensor",suffix:"running"},runtime_today:{domain:"sensor",suffix:"runtime_today"},runtime_mirror:{domain:"sensor",suffix:"runtime_mirror"},expected_runtime:{domain:"sensor",suffix:"expected_runtime"},runtime_expected:{domain:"sensor",suffix:"runtime_expected"},runtime_model:{domain:"input_text",suffix:"runtime_model"},target_room_select:{domain:"input_select",suffix:"target_room"},steer_target:{domain:"input_number",suffix:"steer_target"},sensor_schedule:{domain:"schedule",suffix:"sensor_schedule"},room_state:{domain:"input_text",suffix:"room_state"},room_hold:{domain:"input_text",suffix:"room_hold"},applied_block_marker:{domain:"input_text",suffix:"applied_block"},zone_enabled:{domain:"input_boolean",suffix:"enabled"},k_factor:{domain:"input_number",suffix:"k"},holiday_source:{domain:"input_select",suffix:"holiday_source"},room_temp:{domain:"sensor",suffix:"room_temp"},room_trend:{domain:"sensor",suffix:"room_trend"}},ks={season_select:{domain:"input_select",suffix:"season"},season_mode:{domain:"input_select",suffix:"season_mode"},season_confirm_days:{domain:"input_number",suffix:"season_confirm_days"},season_dwell_days:{domain:"input_number",suffix:"season_dwell_days"},dev_green_max:{domain:"input_number",suffix:"dev_green_max"},dev_amber_max:{domain:"input_number",suffix:"dev_amber_max"},runtime_alert_margin:{domain:"input_number",suffix:"runtime_alert_margin"},runtime_alert_days:{domain:"input_number",suffix:"runtime_alert_days"},runtime_learn_days:{domain:"input_number",suffix:"runtime_learn_days"},cdd_base:{domain:"input_number",suffix:"cdd_base"},override_minutes:{domain:"input_number",suffix:"override_minutes"},steer_min_setpoint:{domain:"input_number",suffix:"steer_min_setpoint"},steer_max_setpoint:{domain:"input_number",suffix:"steer_max_setpoint"},steer_max_offset:{domain:"input_number",suffix:"steer_max_offset"},off_peak_offset:{domain:"input_number",suffix:"off_peak_offset"},off_peak_paused_on:{domain:"input_text",suffix:"off_peak_paused_on"},run_power_w:{domain:"input_number",suffix:"run_power_w"},run_delta_deg:{domain:"input_number",suffix:"run_delta_deg"},run_trend_rate:{domain:"input_number",suffix:"run_trend_rate"},next_block_sensor:{domain:"sensor",suffix:"next_block"},outdoor_temp_sensor:{domain:"sensor",suffix:"outdoor_temp"},outdoor_daily_mean:{domain:"sensor",suffix:"outdoor_daily_mean"},theme:{domain:"input_text",suffix:"theme"}},Xt=new Set([...Object.values(xs).map(e=>e.suffix),...Object.values(ks).map(e=>e.suffix)]);function L(e){return e.toLowerCase().replace(/['’]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function M(e,t,s){const n=xs[e];return`${n.domain}.${t}_${s}_${n.suffix}`}function G(e,t,s){return`schedule.${e}_${t}_${s}`}const te=["heat","cool","heat_cool"],xe={heat:"Heat",cool:"Cool",heat_cool:"Heat Cool"};function ge(e){return te.filter(t=>!e.modes||e.modes.includes(t))}const Qt="_holiday";function q(e,t,s){return`${G(e,t,s)}${Qt}`}function ko(e,t){const s=e?.find(n=>n?.name===t);return s?String(s.key):L(t)}function R(e,t){const s=ks[e];return`${s.domain}.${t}_${s.suffix}`}function H(e,t){return`${e}_mzcs_${t}`}function So(e,t,s){return`automation.${V(e,t,s).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}`}function V(e,t,s){const n=e.charAt(0).toUpperCase()+e.slice(1);return{engine:`${n}: schedule engine`,fan_timer:`${n}: ${s??"?"} fan timer finished`,season_recommender:`${n}: season recommender`,runtime_alert:`${n}: runtime anomaly alert`,runtime_learning:`${n}: runtime learning`,watchdog:`${n}: engine watchdog`,room_control:`${n}: ${s??"?"} room control`}[t]??`${n}: ${t}`}const Eo=Object.entries(ks),Ao=Object.entries(xs);function Ke(e,t,s,n){const i=e.indexOf(".");if(i<0)return null;const o=e.slice(0,i),a=e.slice(i+1);if(a!==t&&!a.startsWith(`${t}_`))return null;const l=a.slice(t.length+1);for(const[c,d]of Eo)if(o===d.domain&&l===d.suffix)return{cls:c};const r=[...s].sort((c,d)=>d.length-c.length);for(const c of r){if(l!==c&&!l.startsWith(`${c}_`))continue;const d=l.slice(c.length+1);for(const[p,u]of Ao)if(o===u.domain&&d===u.suffix)return{cls:p,zone:c};if(o==="schedule"&&n.includes(d))return{cls:"zone_schedule",zone:c,season:d};if(o==="schedule"&&d.endsWith(Qt)){const p=d.slice(0,-Qt.length);if(n.includes(p))return{cls:"zone_holiday_schedule",zone:c,season:p}}}return null}function zo(e,t,s){if(!s)return false;const n=`schedule.${t}_`,i=`_${s}`;for(const o of e)if(o.startsWith(n)&&o.endsWith(i)&&o.length>n.length+i.length)return true;return false}function ei(e){return{granularity:"all",sets:{all:[{time:"06:00",name:"Day",mode:e,cool_temp:e==="heat"?null:e==="heat_cool"?84:78,heat_temp:e==="cool"?null:e==="heat_cool"?66:68}]}}}function To(e){const t={};for(const s of e)t[s]=Object.fromEntries(te.map(n=>[n,ei(n)]));return t}const qe={runningMin:15,idleMin:65},Us=300,Bs=1;function re(e){return e==="C"?{lo:4,hi:43,step:.5,gap:1.5,maxBias:3}:{lo:40,hi:110,step:1,gap:3,maxBias:5}}function Do(e,t,s){const n=re(s);return e!==null&&e>=n.lo&&e<=n.hi&&t!==void 0&&t<=qe.idleMin*6e4}const P=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],ti=["monday","tuesday","wednesday","thursday","friday"],Mo=["saturday","sunday"];function Oo(e){const t=[];e.length===0&&t.push("A day needs at least one block.");const s=new Set;for(const n of e)/^([01]\d|2[0-3]):[0-5]\d$/.test(n.time)||t.push(`Bad time "${n.time}".`),s.has(n.time)&&t.push(`Duplicate block time ${n.time}.`),s.add(n.time),n.mode==="cool"&&n.cool_temp==null&&t.push(`${n.name}: cool needs cool_temp.`),n.mode==="heat"&&n.heat_temp==null&&t.push(`${n.name}: heat needs heat_temp.`),n.mode==="heat_cool"&&(n.cool_temp==null||n.heat_temp==null)&&t.push(`${n.name}: heat_cool needs both cool_temp and heat_temp.`),n.cool_temp!=null&&n.heat_temp!=null&&n.heat_temp>=n.cool_temp&&t.push(`${n.name}: heat_temp must be below cool_temp.`);return t}function Tt(e){return{block:e.name,mode:e.mode,...e.cool_temp!=null?{cool_temp:e.cool_temp}:{},...e.heat_temp!=null?{heat_temp:e.heat_temp}:{}}}function Ro(e){const t=Oo(e);if(t.length>0)throw new Error(t.join(" "));const s=[...e].sort((a,l)=>a.time.localeCompare(l.time)),n=s[0],i=s[s.length-1];if(s.length===1)return[{from:"00:00:00",to:"24:00:00",data:Tt(n)}];const o=[];n.time!=="00:00"&&o.push({from:"00:00:00",to:`${n.time}:00`,data:Tt(i)});for(let a=0;a<s.length;a++){const l=s[a],r=s[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:Tt(l)})}return o}function si(e,t){if(e==="all"&&t==="all")return P;if(e==="wdwe"&&t==="wd")return ti;if(e==="wdwe"&&t==="we")return Mo;if(e==="days"&&P.includes(t.toLowerCase()))return[t.toLowerCase()];throw new Error(`Unknown set "${t}" for granularity "${e}".`)}function Co(e,t){const s={};for(const[n,i]of Object.entries(t)){const o=Ro(i);for(const a of si(e,n))s[a]=o}for(const n of P)if(!s[n])throw new Error(`No block set covers ${n}.`);return s}function No(e,t,s){if(e===t)return s;const n=i=>{const o=s[i];if(!o)throw new Error(`Missing set "${i}" for transition ${e}\u2192${t}.`);return o.map(a=>({...a}))};if(e==="all"&&t==="wdwe")return{wd:n("all"),we:n("all")};if(e==="all"&&t==="days")return Object.fromEntries(P.map(i=>[i,n("all")]));if(e==="wdwe"&&t==="days")return Object.fromEntries(P.map(i=>[i,ti.includes(i)?n("wd"):n("we")]));if(e==="wdwe"&&t==="all")return{all:n("wd")};if(e==="days"&&t==="wdwe")return{wd:n("monday"),we:n("saturday")};if(e==="days"&&t==="all")return{all:n("monday")};throw new Error(`Unsupported transition ${e}\u2192${t}.`)}const Oe="Managed by Multi-Zone Climate Scheduler Card (mzcs).";function Te(e){if(Array.isArray(e))return`[${e.map(Te).join(",")}]`;if(e!==null&&typeof e=="object"){const t=e;return`{${Object.keys(t).sort().map(s=>`${JSON.stringify(s)}:${Te(t[s])}`).join(",")}}`}return JSON.stringify(e)}function Lo(e){const t=Te(e);let s=5381;for(let n=0;n<t.length;n++)s=(s<<5)+s+t.charCodeAt(n)>>>0;return s.toString(16).padStart(8,"0")}const ni=/\[mzcs-sig:([0-9a-f]{8})\]/;function ie(e){const t=typeof e=="string"?e.match(ni):null;return t?t[1]:null}function De(e){const t=String(e.description??"").replace(ni,"").trimEnd();return Lo({...e,description:t})}function Re(e){const t=De(e);return{...e,description:`${String(e.description??"")} [mzcs-sig:${t}]`}}function Io(e,t,s,n="eco",i=null,o=false,a="F"){const l=c=>ie(c.description),r={[H(e,"engine")]:l(li(e,t,n,i,o)),[H(e,"watchdog")]:l(hi(e)),[H(e,"runtime_learning")]:l(ui(e,t,a)),[H(e,"runtime_alert")]:l(pi(e,t))};if(o)for(const c of t.filter(d=>d.rooms?.length))r[H(e,`room_${c.slug}`)]=l(di(e,c,n,i,a));for(const c of t)r[H(e,`fan_timer_${c.slug}`)]=l(ci(e,c,s));return r}const Po="sm ~ '|' ~ blk ~ '|' ~ blk_mode ~ '|' ~ blk_cool ~ '|' ~ blk_heat",ii=`{{ ${Po} }}`,es=e=>`'schedule.${e}_' ~ repeat.item.zone ~ '_' ~ sm`,oi={alias:"Which schedule the thermostat's mode follows",variables:{sm:"{{ states(repeat.item.climate) if states(repeat.item.climate) in repeat.item.modes else '' }}"}};function ai(e,t=false){return{alias:"Read this zone's active block",variables:{blk:`{{ state_attr(${e}, 'block') if sm != '' and state_attr(${e}, 'mode') != 'off' else none }}`,blk_mode:`{{ state_attr(${e}, 'mode') }}`,blk_cool:`{{ state_attr(${e}, 'cool_temp') }}`,blk_heat:`{{ state_attr(${e}, 'heat_temp') }}`,...t?{blk_next:`{{ (as_timestamp(state_attr(${e}, 'next_event')) | int) if state_attr(${e}, 'next_event') is not none else 0 }}`}:{}}}}function ts(e){return e===null?"":e.replace(/['"\\]/g,"").trim()}function Fo(e,t,s){return{alias:"Resolve today's schedule (off-peak holiday source)",variables:{op_day:`{{ is_state('${t}', 'on') and ((states('${s}') | as_datetime) is none or (states('${s}') | as_datetime | as_local).date() != now().date()) }}`,hol_id:`{{ ${es(e)} ~ '_holiday' }}`,hol:"{{ op_day and states(repeat.item.holiday_source) not in ['Weekday rows', 'unknown', 'unavailable'] and state_attr(hol_id, 'block') is not none }}",sched:`{{ hol_id if hol else ${es(e)} }}`}}}function ri(e,t){const s=ts(t);return s?{resolve:Fo(e,s,R("off_peak_paused_on",e)),schedExpr:"sched"}:{resolve:null,schedExpr:es(e)}}function jo(e,t,s){const n=s.map(i=>` and ${i}`).join("");return`{{ is_state(repeat.item.enabled, 'on') and blk is not none and states(repeat.item.climate) not in ['unavailable', 'unknown'] and ${e} != states(repeat.item.marker)${t}${n} }}`}function li(e,t,s="eco",n=null,i=false){const o=s===null?null:s.replace(/['"\\]/g,"").trim()||"eco",a=o===null?"":o==="eco"?" Zones stand down while their Eco preset is active.":` Zones stand down while their '${o}' preset is active.`,l=o===null?"Skip when zone disabled, already applied, or no block data":o==="eco"?"Skip when zone disabled, already applied, Eco active, or no block data":"Skip when zone disabled, already applied, standby preset active, or no block data",r=o===null?"":` and state_attr(repeat.item.climate, 'preset_mode') != '${o}'`,c=ri(e,n),d=t.flatMap(w=>ge(w).map(C=>G(e,w.slug,C))),p=c.resolve?t.flatMap(w=>ge(w).map(C=>q(e,w.slug,C))):[],u=t.map(w=>M("zone_enabled",e,w.slug)),f=c.resolve?' On off-peak days (per the configured entity) each zone follows the rows its holiday-source select names, as written: "Weekday rows" keeps its normal rows, any other choice runs its holiday schedule.':"",_=i?t.filter(w=>!w.rooms?.length):t,x=_.length<t.length?" Zones with room sensors are driven by their own room-control automation; this engine leaves them alone.":"",y=_.some(w=>w.guard),A=y?" A zone stands down while its guard entity is on.":"",S=(w,C)=>({conditions:[{condition:"template",value_template:`{{ sm == '${w}' and ${C} is not none }}`}],sequence:[{alias:`Apply the ${w} target (temperature only)`,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:`{{ ${C} }}`}}]});return Re({id:H(e,"engine"),alias:V(e,"engine"),description:`${Oe} Applies each ENABLED zone's schedule for the mode its thermostat is in (heat, cool or heat_cool) at block transitions and mode changes. It never changes the mode: another mode, or off, writes nothing. Per-zone applied-block markers mean manual changes and external raises HOLD until the next block; the 15-minute tick only recovers missed transitions.${a}${f}${x}${A}`,mode:"queued",max:5,triggers:[{trigger:"state",entity_id:[...d,...p],alias:"Any zone schedule changed"},..._.length?[{trigger:"state",entity_id:_.map(w=>w.climate),to:null,alias:"A thermostat changed mode"}]:[],{trigger:"homeassistant",event:"start",alias:"HA started"},{trigger:"time_pattern",minutes:"/15",alias:"Safety tick"},{trigger:"state",entity_id:u,to:"on",alias:"Zone re-enabled"}],conditions:[],actions:[{alias:"Apply per zone",repeat:{for_each:_.map(w=>({zone:w.slug,climate:w.climate,marker:M("applied_block_marker",e,w.slug),enabled:M("zone_enabled",e,w.slug),modes:ge(w),...c.resolve?{holiday_source:M("holiday_source",e,w.slug)}:{},...w.guard?{guard:w.guard}:{}})),sequence:[oi,...c.resolve?[c.resolve]:[],ai(c.schedExpr),{alias:"Compute the applied-block marker",variables:{mark:ii}},{alias:l,condition:"template",value_template:jo("mark",r,y?["not (repeat.item.guard is defined and is_state(repeat.item.guard, 'on'))"]:[])},{alias:"Apply the block's temperatures for the live mode",continue_on_error:true,choose:[{conditions:[{condition:"template",value_template:"{{ sm == 'heat_cool' and blk_cool is not none and blk_heat is not none }}"}],sequence:[{alias:"Apply the heat_cool range",action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_high:"{{ blk_cool }}",target_temp_low:"{{ blk_heat }}"}}]},S("heat","blk_heat"),S("cool","blk_cool")],default:[]},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]}}]})}function ci(e,t,s){return Re({id:H(e,`fan_timer_${t.slug}`),alias:V(e,"fan_timer",t.name),description:`${Oe} Turns the ${t.name} fan off when its fan timer ends.`,mode:"single",triggers:[{trigger:"event",event_type:"timer.finished",event_data:{entity_id:M("fan_timer",e,t.slug)},alias:`${t.name} fan timer finished`}],conditions:s?[{alias:"Stand down while the fan-guard helper wants the fan running",condition:"state",entity_id:s,state:"off"}]:[],actions:[{alias:`Turn the ${t.name} fan off`,choose:[{conditions:[{condition:"template",value_template:`{{ 'off' in (state_attr('${ts(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode off",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"off"}}]},{conditions:[{condition:"template",value_template:`{{ 'auto' in (state_attr('${ts(t.climate)}', 'fan_modes') or []) }}`}],sequence:[{alias:"Fan mode auto (this thermostat has no off)",action:"climate.set_fan_mode",target:{entity_id:t.climate},data:{fan_mode:"auto"}}]}],default:[]}]})}function Wo(e="F"){const t=re(e),s=t.step/2,n=a=>`((${a}) / ${t.step} + 0.5) | round(0, 'floor') * ${t.step}`,i=a=>`(((${a}) * 10 + 0.5) | round(0, 'floor')) / 10`;return["{% set s = inp.st %}","{% set running = inp.action in ['heating', 'cooling'] %}","{% set run = (s.get('run') or inp.now) if running else 0 %}","{% set same = s.get('s') == inp.sel %}","{% set seen = inp.seen or (s.get('seen', 0) if same else 0) %}","{% set fb = s.get('fb', 0) if same and s.get('p') == inp.period else 0 %}","{% set ctrl = false %}","{% set x = '' %}","{% if inp.sel >= 0 %}","{% set ref = [seen, run] | max %}",`{% if not seen or inp.now - seen > ${qe.idleMin*60} or (running and inp.now - ref > ${qe.runningMin*60}) %}`,"{% set x = 'silent' %}{% set fb = fb or inp.now %}","{% elif fb and seen <= fb %}{% set x = 'silent' %}","{% else %}{% set fb = 0 %}",`{% if inp.r is none %}{% set x = 'blip' %}{% elif inp.r < ${t.lo} or inp.r > ${t.hi} %}{% set x = 'range' %}{% else %}{% set ctrl = true %}{% endif %}`,"{% endif %}{% endif %}","{% set base = dict(s, p=inp.period, s=inp.sel, run=run, seen=(seen if inp.sel >= 0 else 0), fb=fb) %}","{% set hold = inp.hold if inp.hold.get('until', 0) > inp.now else {} %}","{% set heat = hold.get('h') if hold.get('h') is not none else inp.blk_h %}","{% set cool = hold.get('c') if hold.get('c') is not none else inp.blk_c %}","{% set m = inp.live_mode %}","{% set t = [] if inp.blk_mode == 'off' else ([heat] if m == 'heat' else ([cool] if m == 'cool' else ([heat, cool] if m == 'heat_cool' else []))) %}","{% set live = [inp.lo, inp.hi] if m == 'heat_cool' else [inp.sp] %}",`{% set stop = 'off' if not t else ('nodata' if none in t or none in live or (ctrl and inp.t is none) else ('gap' if m == 'heat_cool' and cool - heat < ${t.gap} else '')) %}`,"{% set left = not s.get('ok') and s.get('k') and not s.get('k').startswith(m ~ '|') %}","{% set tk = namespace(n=[], s=[]) %}",`{% for v in t if v is not none %}{% set w = ${i("v")} %}{% set tk.n = tk.n + [w] %}{% set tk.s = tk.s + ['%g' % w] %}{% endfor %}`,"{% if stop %}{% set sb = dict(base, c=[], l=[]) if left else base %}{{ dict(write=false, cmd=[], hand=none, st=dict(sb, k=(s.get('k', '') if stop == 'nodata' and not s.get('ok') and not left else ''), x=stop)) }}","{% elif x == 'blip' and not inp.new and (s.get('k') or '').startswith(m ~ '|' ~ (tk.s | join('|')) ~ '|') %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}","{% else %}{% set t = tk.n %}","{% set key = m ~ '|' ~ (tk.s | join('|')) ~ '|' ~ (inp.sel if ctrl else -1) %}","{% set changed = inp.new or s.get('k') != key %}","{% set prev = s.get('c', []) %}","{% set acked = namespace(v=prev | length == live | length) %}",`{% if acked.v %}{% for v in live %}{% if (v - prev[loop.index0]) | abs >= ${s} %}{% set acked.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set unacked = not s.get('ok') and prev | length > 0 and not acked.v and (not s.get('k') or s.get('k').startswith(m ~ '|')) %}","{% set last = s.get('l', []) %}{% set late = namespace(v=last | length == live | length) %}",`{% if late.v %}{% for v in live %}{% if (v - last[loop.index0]) | abs >= ${s} %}{% set late.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set foreign = prev | length == live | length and not acked.v and not late.v %}","{% if foreign and ((s.get('k') and last) if unacked else (s.get('ok') and not changed)) %}",`{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}`,"{{ dict(write=false, cmd=[], hand=dict(h=(none if m == 'cool' else live[0]), c=(none if m == 'heat' else live[-1])), st=dict(base, k=key, c=seenat.v, ok=1, x='hand', l=[])) }}",`{% elif unacked and inp.now - s.get('at', 0) < ${Us} %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, x=x)) }}`,`{% elif unacked and s.get('n', 0) < ${Bs} and s.get('k') and prev | min >= inp.dmin and prev | max <= inp.dmax %}{{ dict(write=true, cmd=prev, hand=none, st=dict(base, at=inp.now, n=s.get('n', 0) + 1, x=x)) }}`,"{% else %}",`{% set cap = [inp.max_bias, ${t.maxBias}] | min %}`,"{% set low = [inp.dmin - (t | min), -cap] | max %}","{% set high = [inp.dmax - (t | max), cap] | min %}","{% if low > high %}{{ dict(write=false, cmd=[], hand=none, st=dict(base, k='', x='limit')) }}","{% else %}","{% set raw = inp.t - inp.r if ctrl else 0 %}","{% set want = [-cap, [cap, raw] | min] | max %}","{% set b = 0 %}",`{% if ctrl and changed %}{% set b = ${n("want")} %}`,"{% elif ctrl %}{% set b = s.get('b', 0) %}",`{% if (want - b) | abs >= ${.75*t.step} and inp.now - s.get('at', 0) >= ${Us} %}{% set b = b + (${t.step} if want > b else -${t.step}) %}{% endif %}{% endif %}`,`{% set b = ${i("[high, [low, b] | max] | min")} %}`,"{% set cmd = namespace(v=[], differs=false) %}",`{% for v in t %}{% set c = ${n("v + b")} %}`,`{% if c - v > cap + 0.000001 %}{% set c = c - ${t.step} %}{% elif v - c > cap + 0.000001 %}{% set c = c + ${t.step} %}{% endif %}`,`{% set c = ${i("[inp.dmax, [inp.dmin, c] | max] | min")} %}{% set cmd.v = cmd.v + [c] %}`,`{% if (live[loop.index0] - c) | abs >= ${s} %}{% set cmd.differs = true %}{% endif %}{% endfor %}`,`{% set given = namespace(v=unacked and s.get('n', 0) >= ${Bs} and cmd.v | length == prev | length) %}`,`{% if given.v %}{% for c in cmd.v %}{% if (c - prev[loop.index0]) | abs >= ${s} %}{% set given.v = false %}{% endif %}{% endfor %}{% endif %}`,"{% set n = s.get('n', 0) %}","{% set at = s.get('at', 0) %}","{% set ok = 0 %}","{% set write = false %}","{% if ctrl and raw | abs > cap %}{% set x = 'capped' %}{% endif %}","{% if given.v %}{% set x = 'error' %}","{% elif not cmd.differs %}{% set ok = 1 %}{% set n = 0 %}","{% else %}{% set write = true %}{% set at = inp.now %}{% set n = 0 %}{% endif %}","{% set l = last if s.get('ok') or x == 'error' else [] %}",`{% if write %}{% set seenat = namespace(v=[]) %}{% for v in live %}{% set seenat.v = seenat.v + [${i("v")}] %}{% endfor %}{% set l = seenat.v %}{% elif unacked and x != 'error' %}{% set l = prev %}{% endif %}`,"{{ dict(write=write, cmd=cmd.v, hand=none, st=dict(base, k=key, b=b, c=cmd.v, ok=ok, at=at, n=n, x=x, l=l)) }}","{% endif %}{% endif %}{% endif %}"].join("")}const Ks=e=>`{{ states(${e}) | from_json(default={}) if states(${e})[:1] == '{' else {} }}`;function di(e,t,s="eco",n=null,i="F"){const o=s===null?null:s.replace(/['"\\]/g,"").trim()||"eco",a=re(i),l=t.rooms??[],r=ri(e,n),c=ge(t),d=y=>M(y,e,t.slug),p={zone:t.slug,climate:t.climate,marker:d("applied_block_marker"),enabled:d("zone_enabled"),state:d("room_state"),hold:d("room_hold"),select:d("target_room_select"),periods:d("sensor_schedule"),rooms:l.map(y=>y.entity),names:l.map(y=>y.label),seens:Object.fromEntries(l.filter(y=>y.seen).map(y=>[y.entity,y.seen])),modes:c,...r.resolve?{holiday_source:d("holiday_source")}:{},...t.guard?{guard:t.guard}:{}},u=(y,A)=>({alias:y,if:[{condition:"template",value_template:`{{ ${A} | to_json != states(repeat.item.state) }}`}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.state }}"},data:{value:`{{ ${A} | to_json }}`}}]}),f="repeat.item.climate",_=y=>`state_attr(${f}, '${y}')`,x="{% set e = repeat.item.rooms[idx] if idx >= 0 else none %}";return Re({id:H(e,`room_${t.slug}`),alias:V(e,"room_control",t.name),description:`${Oe} The only writer for ${t.name}: applies the scheduled temperatures (never the mode) and steers the thermostat so the selected room reaches the scheduled target (command = target + thermostat reading - room reading, capped). Falls back to the thermostat when the room sensor goes silent (${qe.runningMin} min into a heating or cooling run, ${qe.idleMin} min idle) and returns when it reports again. A change made at the thermostat holds until the next block.`,mode:"queued",max:10,max_exceeded:"silent",triggers:[{trigger:"state",entity_id:[t.climate,...l.map(y=>y.entity),...new Set(Object.values(p.seens).filter(y=>!p.rooms.includes(y))),p.select,p.hold,p.periods,p.enabled,...t.guard?[t.guard]:[],...c.map(y=>G(e,t.slug,y)),...r.resolve?c.map(y=>q(e,t.slug,y)):[]],alias:"A room, the thermostat, a schedule or a choice changed"},{trigger:"time_pattern",minutes:"/1",alias:"Silence and pacing tick"},{trigger:"homeassistant",event:"start",alias:"HA started"}],conditions:[],actions:[{alias:"This zone",repeat:{for_each:[p],sequence:[oi,...r.resolve?[r.resolve]:[],ai(r.schedExpr,true),{alias:"Switching off forgets the command",if:[{condition:"template",value_template:"{{ trigger is defined and trigger.entity_id is defined and trigger.entity_id == repeat.item.enabled and trigger.to_state is not none and trigger.to_state.state == 'off' }}"}],then:[{variables:{was:Ks("repeat.item.state")}},u("Forget the command","dict(was, k='', c=[], l=[], n=0)")]},{alias:"Read the stored state and whether to stand down",variables:{mark:ii,st:Ks("repeat.item.state"),stand_down:"{{ 'disabled' if not is_state(repeat.item.enabled, 'on') else ("+(t.guard?"'guard' if is_state(repeat.item.guard, 'on') else (":"")+`'offline' if states(${f}) in ['unavailable', 'unknown'] else (`+(o===null?"":`'eco' if ${_("preset_mode")} == '${o}' else (`)+"'nomode' if sm == '' else ('noblock' if blk is none else '')"+")".repeat(2+(t.guard?1:0)+(o===null?0:1))+" }}"}},{alias:"Stand down or control",if:[{condition:"template",value_template:"{{ stand_down != '' }}"}],then:[u("Remember why nothing is being written","dict(st, k='', c=[], l=[], n=0, x=stand_down) if stand_down == 'disabled' else dict(st, k=(st.get('k', '') if stand_down == 'offline' and not st.get('ok') else ''), x=stand_down)")],else:[{alias:"Has the block changed",variables:{new_block:"{{ mark != states(repeat.item.marker) }}"}},{alias:"A new block ends the hold",if:[{condition:"template",value_template:"{{ new_block }}"}],then:[{alias:"A hold ends with its block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:""}},{alias:"Record the applied block",action:"input_text.set_value",target:{entity_id:"{{ repeat.item.marker }}"},data:{value:"{{ mark }}"}}]},{alias:"Read the sensor period",variables:{dp_entity:"{{ states[repeat.item.periods].attributes.get('sensor') if states[repeat.item.periods] is not none else none }}",dp_idx:"{{ repeat.item.rooms.index(dp_entity) if dp_entity in repeat.item.rooms else -1 }}",period:"{{ ((as_timestamp(state_attr(repeat.item.periods, 'next_event')) | int) ~ '|' ~ dp_idx) if state_attr(repeat.item.periods, 'next_event') is not none else 'none' }}"}},{alias:"A new sensor period picks its room (no periods: a new block returns to the thermostat)",if:[{condition:"template",value_template:"{{ (period != 'none' and period != st.get('p')) or (period == 'none' and new_block) }}"}],then:[{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"{{ repeat.item.names[dp_idx] if dp_idx >= 0 else 'Thermostat' }}"}}]},{alias:"Find the selected room",variables:{idx:"{{ repeat.item.names.index(states(repeat.item.select)) if states(repeat.item.select) in repeat.item.names else -1 }}"}},{alias:"Read the room",variables:{r:`${x}{{ (states(e) | float) if e and is_number(states(e)) else none }}`,seen:`${x}{% set c = repeat.item.seens.get(e) if e else none %}{% set d = (states(c) | as_datetime) if c else (states[e].last_reported if e and is_number(states(e)) else none) %}{{ (as_timestamp(d) | int) if d else 0 }}`}},{alias:"Gather the inputs",variables:{inp:`{{ dict(now=as_timestamp(now()) | int, live_mode=states(${f}), sp=${_("temperature")}, lo=${_("target_temp_low")}, hi=${_("target_temp_high")}, t=${_("current_temperature")}, action=${_("hvac_action")}, dmin=${_("min_temp")} | float(${a.lo}), dmax=${_("max_temp")} | float(${a.hi}), blk_mode=blk_mode, blk_h=blk_heat, blk_c=blk_cool, new=new_block, hold=(states(repeat.item.hold) | from_json(default={})) if states(repeat.item.hold)[:1] == '{' else {}, sel=idx, r=r, seen=seen, period=period, max_bias=states('${R("steer_max_offset",e)}') | float(${a.maxBias}), st=st) }}`}},{alias:"Decide",variables:{out:Wo(i)}},{alias:"A change made at the thermostat holds until the next block",if:[{condition:"template",value_template:"{{ out.hand is not none }}"}],then:[{action:"input_text.set_value",target:{entity_id:"{{ repeat.item.hold }}"},data:{value:"{{ dict(out.hand, until=blk_next) | to_json }}"}},{continue_on_error:true,action:"input_select.select_option",target:{entity_id:"{{ repeat.item.select }}"},data:{option:"Thermostat"}}]},u("Store the state before writing","out.st"),{alias:"Write and confirm",if:[{condition:"template",value_template:"{{ out.write }}"},{condition:"template",value_template:"{{ is_state(repeat.item.enabled, 'on')"+(t.guard?" and not is_state(repeat.item.guard, 'on')":"")+(o===null?"":` and ${_("preset_mode")} != '${o}'`)+" and is_state(repeat.item.climate, inp.live_mode) }}"}],then:[{alias:"Write the command (temperature only)",choose:[{conditions:[{condition:"template",value_template:"{{ out.cmd | length == 2 }}"}],sequence:[{alias:"Write the range",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{target_temp_low:"{{ out.cmd[0] }}",target_temp_high:"{{ out.cmd[1] }}"}}]}],default:[{alias:"Write the single target",continue_on_error:true,action:"climate.set_temperature",target:{entity_id:"{{ repeat.item.climate }}"},data:{temperature:"{{ out.cmd[0] }}"}}]},{alias:"Wait for the thermostat to report it",wait_template:`{{ (${_("temperature")} == out.cmd[0]) if out.cmd | length == 1 else (${_("target_temp_low")} == out.cmd[0] and ${_("target_temp_high")} == out.cmd[1]) }}`,timeout:"00:00:30",continue_on_timeout:true},u("Mark it confirmed","dict(out.st, ok=1, l=[]) if wait.completed else out.st")]}]}]}}]})}const je="{% set raw = states(repeat.item.model) %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}";function ui(e,t,s="F"){const i=je+`{% set live = states(repeat.item.climate) %}{% set season = live if live in ['heat', 'cool', 'heat_cool'] else m.get('s', '') %}{% set reset = m.get('s', '') in ['heat', 'cool', 'heat_cool'] and m.get('s', '') != season %}{% set y = states(repeat.item.runtime) | float(-1) %}{% set t = ${s==="C"?"((t_raw | float) - 24) / 5":"((t_raw | float) - 75) / 10"} %}{% set w = 0 if reset else (m.get('w', 0) | float(0)) %}{% set st = 0 if reset else (m.get('st', 0) | float(0)) %}{% set sy = 0 if reset else (m.get('sy', 0) | float(0)) %}{% set stt = 0 if reset else (m.get('stt', 0) | float(0)) %}{% set sty = 0 if reset else (m.get('sty', 0) | float(0)) %}{% set n = 0 if reset else (m.get('n', 0) | int(0)) %}{% set sc = 0 if reset else (m.get('sc', 0) | float(0)) %}{% set ch = 0 if reset else (m.get('ch', 0) | float(0)) %}{% set cl = 0 if reset else (m.get('cl', 0) | float(0)) %}{% set has_exp = w > 0 %}{% set m1 = (st / w) if w > 0 else 0 %}{% set my = (sy / w) if w > 0 else 0 %}{% set c11 = stt - w * m1 * m1 + 0.25 %}{% set kt = (sty - w * m1 * my) / c11 %}{% set a = my - kt * m1 %}{% set exp = (a + kt * t) if has_exp else 0 %}{% set off = y < 0.25 %}{% set trusted = has_exp and n >= 10 and sc > 0 %}{% set resid = (y - exp) if has_exp else 0 %}{% set h = (1 / w + ((t - m1) ** 2) / c11) if has_exp else 0 %}{% set z = (resid / (sc * ((1 + h) ** 0.5))) if trusted else 0 %}{% set ec = ([ [resid, 3 * sc] | min, -3 * sc ] | max) if trusted else resid %}{% set y_used = (exp + ec) if trusted else y %}{% set sc_new = ([0.25, 0.9 * sc + 0.1 * 1.2533 * (ec | abs)] | max) if trusted else (([0.25, 1.2533 * (resid | abs)] | max) if (has_exp and n <= 1) else (([0.25, 0.9 * sc + 0.1 * 1.2533 * (resid | abs)] | max) if has_exp else sc)) %}{% set in_range = (n < 5) or (not has_exp) or (((t - m1) | abs) <= 2 * ((c11 / w) ** 0.5)) %}{% set ch_new = ([0, ch + z - 0.5] | max) if (trusted and in_range and n >= 21) else ch %}{% set cl_new = ([0, cl - z - 0.5] | max) if (trusted and in_range and n >= 21) else cl %}{% set spike = trusted and in_range and z > 3.5 and y > exp * (1 + margin / 100) %}{% set drift_up = trusted and in_range and n >= 21 and ch_new > 5 %}{% set drift_down = trusted and in_range and n >= 21 and (not ch_new > 5) and cl_new > 5 %}{% set alert = 'spike' if spike else ('drift_up' if drift_up else ('drift_down' if drift_down else '')) %}{{ dict(v=1, w=((w if off else lam * w + 1) | round(4)), st=((st if off else lam * st + t) | round(4)), sy=((sy if off else lam * sy + y_used) | round(4)), stt=((stt if off else lam * stt + t * t) | round(4)), sty=((sty if off else lam * sty + t * y_used) | round(4)), n=(n if off else n + 1), sc=((sc if off else sc_new) | round(4)), ch=((ch if off else (0 if drift_up else ch_new)) | round(4)), cl=((cl if off else (0 if drift_down else cl_new)) | round(4)), d=today, y=(y | round(4)), e=(exp | round(4)), z=((0 if off else z) | round(4)), a=("" if off else alert), s=season) | to_json }}`;return Re({id:H(e,"runtime_learning"),alias:V(e,"runtime_learning"),description:`${Oe} Nightly close: scores each zone's runtime against what its own history and today's weather predict, then updates the zone's runtime model. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:58:00",alias:"Nightly close"}],conditions:[],actions:[{alias:"Read today's outdoor mean and the tuning helpers",variables:{t_raw:`{{ states('sensor.${e}_outdoor_daily_mean') }}`,lam:`{{ 1 - 2 / ((states('${R("runtime_learn_days",e)}') | float(30)) + 1) }}`,margin:`{{ states('${R("runtime_alert_margin",e)}') | float(20) }}`,today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Skip the night when the outdoor mean is unavailable",condition:"template",value_template:"{{ is_number(t_raw) }}"},{alias:"Score and update each zone",repeat:{for_each:t.map(o=>({name:o.name,model:M("runtime_model",e,o.slug),runtime:M("runtime_today",e,o.slug),climate:o.climate})),sequence:[{alias:"Skip a day already learned, or a runtime that is unknown",condition:"template",value_template:je+"{{ m.get('d', '') != today and (states(repeat.item.runtime) | float(-1)) >= 0 }}"},{alias:"Score today against last night's fit and write the zone's model (one template; see runtime-model.ts)",continue_on_error:true,action:"input_text.set_value",target:{entity_id:"{{ repeat.item.model }}"},data:{value:i}}]}}]})}function hi(e){const t="automation."+V(e,"engine").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");return Re({id:H(e,"watchdog"),alias:V(e,"watchdog"),description:`${Oe} Alerts when the schedule engine automation is off or unavailable for 5 minutes.`,mode:"single",triggers:[{trigger:"state",entity_id:t,to:["off","unavailable"],for:{minutes:5},alias:"Engine down"}],conditions:[],actions:[{alias:"Notify all admins via persistent notification",action:"persistent_notification.create",data:{title:"Climate schedule engine is down",message:"The Climate: schedule engine automation is off or unavailable. Zone schedules are not being applied - your thermostats hold their last setpoints (their own app schedules still work)."}}]})}function pi(e,t){const s=je+"{% set ran_h = m.get('y', 0) | float(0) %}{% set exp_h = m.get('e', 0) | float(0) %}{% set miss_h = m.get('sc', 0) | float(0) %}";return Re({id:H(e,"runtime_alert"),alias:V(e,"runtime_alert"),description:`${Oe} Reads each zone's nightly verdict and notifies when a zone ran far outside what its own history and the weather predict, or has drifted for days. Silent while learning.`,mode:"single",triggers:[{trigger:"time",at:"23:59:00",alias:"After the nightly close"}],conditions:[],actions:[{alias:"Today's date",variables:{today:"{{ now().strftime('%Y-%m-%d') }}"}},{alias:"Check each zone",repeat:{for_each:t.map(n=>({name:n.name,slug:n.slug,model:M("runtime_model",e,n.slug)})),sequence:[{alias:"Read the zone's verdict",variables:{verdict:je+"{{ m.get('a', '') }}",learned:je+"{{ m.get('d', '') }}"}},{alias:"Only tonight, and only when the close raised something",condition:"template",value_template:"{{ learned == today and verdict != '' }}"},{alias:"Notify",action:"persistent_notification.create",data:{notification_id:`${e}_runtime_{{ repeat.item.slug }}`,title:"{{ 'HVAC running high' if verdict == 'spike' else ('HVAC runtime drifting up' if verdict == 'drift_up' else 'HVAC runtime dropped') }}",message:s+"{% if verdict == 'spike' %}{{ repeat.item.name }} ran {{ ran_h | round(1) }}h today vs ~{{ exp_h | round(1) }}h expected from its own history and today's weather (a typical miss is {{ miss_h | round(1) }}h). Worth a look (filters, doors, refrigerant).{% elif verdict == 'drift_up' %}{{ repeat.item.name }} has been running above what its history and the weather predict for several days in a row (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). Check the filter and refrigerant, and whether anything changed.{% else %}{{ repeat.item.name }} has been running well below what its history predicts for several days (today {{ ran_h | round(1) }}h vs ~{{ exp_h | round(1) }}h). If the unit is fine, its running sensor or power feed may have stopped counting.{% endif %}"}}]}}]})}const Ss=["Weekday rows","Weekend rows","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","Custom"],fe="Weekday rows",Q="Custom";function fi(e){return typeof e=="string"&&Ss.includes(e)}function mi(e){return fi(e)&&e!==Q}function ve(e){return fi(e)&&e!==fe}const qs=e=>{if(typeof e=="number")return Number.isFinite(e)?e:null;if(typeof e=="string"&&e.trim()!==""){const t=Number(e);return Number.isFinite(t)?t:null}return null},Zs=e=>e&&typeof e.block=="string"&&e.block!==""?e.block:null;function Ho(e){const t=e.offPeakActive&&ve(e.source)&&Zs(e.holiday)!==null,s=(t?e.holiday:e.season)??{},n=Zs(s);if(n===null)return{holidayRows:t,block:null,setpoint:null};const i=typeof s.mode=="string"?s.mode:"cool";if(i==="off"||i==="heat_cool")return{holidayRows:t,block:n,setpoint:null};const o=qs(s.cool_temp),a=qs(s.heat_temp);return{holidayRows:t,block:n,setpoint:i==="heat"?a:o??a}}const gi={Monday:"monday",Tuesday:"tuesday",Wednesday:"wednesday",Thursday:"thursday",Friday:"friday",Saturday:"saturday",Sunday:"sunday"};function Uo(e,t){return e===Q?null:e==="Weekend rows"?"saturday":gi[String(e??"")]??t}function Bo(e,t){if(!mi(t))return null;const s=o=>(o??[]).map(a=>({...a,data:{...a.data}}));if(t===fe){const o={};for(const a of P)o[a]=s(e[a]);return o}const n=t==="Weekend rows"?"saturday":gi[t],i={};for(const o of P)i[o]=s(e[n]);return i}function Ko(e,t){const s=n=>JSON.stringify(P.map(i=>[...n[i]??[]].map(o=>({from:o.from,to:o.to,data:qo(o.data??{})})).sort((o,a)=>o.from.localeCompare(a.from))));return s(e)===s(t)}function qo(e){return Object.fromEntries(Object.keys(e).sort().map(t=>[t,e[t]]))}const ss="mzcs",Dt="r1";function pt(e){const t=new Set(["thermostat"]),s=new Set,n=[];for(const i of U(e)){if(s.has(i.entity))continue;s.add(i.entity);let o=i.name??i.entity;t.has(o.trim().toLowerCase())&&(o=i.entity),t.add(o.trim().toLowerCase()),n.push({label:o,entity:i.entity,...i.last_seen?{seen:i.last_seen}:{}})}return n}function Zo(e){const t=e==="C";return[t?{cls:"dev_green_max",min:1,max:6,step:1,initial:1,unit:"\xB0C"}:{cls:"dev_green_max",min:1,max:10,step:1,initial:2,unit:"\xB0F"},t?{cls:"dev_amber_max",min:1,max:8,step:1,initial:2,unit:"\xB0C"}:{cls:"dev_amber_max",min:1,max:15,step:1,initial:4,unit:"\xB0F"},{cls:"runtime_alert_margin",min:5,max:100,step:5,initial:20,unit:"%"},{cls:"runtime_alert_days",min:1,max:7,step:1,initial:3},{cls:"runtime_learn_days",min:7,max:60,step:1,initial:30}]}function Yo(e){const t=re(e).maxBias;return[{cls:"steer_max_offset",min:1,max:e==="C"?6:10,step:1,initial:t}]}const Go=[{cls:"run_power_w",min:5,max:5e3,step:5,initial:100,unit:"W"},{cls:"run_delta_deg",min:.5,max:5,step:.5,initial:1,unit:"\xB0"},{cls:"run_trend_rate",min:0,max:10,step:.1,initial:.5,unit:"\xB0/h"}];function Vo(e){return Co(e.granularity,e.sets)}function Jo(e){e.forEach((t,s)=>{if(typeof t?.name=="string")return;const n=t?.key!=null?` (key: ${String(t.key)})`:"";throw new Error(`Season ${s+1}${n} has no name. Every season needs a display name - add \`name: ...\` to it, or configure the card with the visual editor, which requires one.`)})}function Xo(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{const o=String(n?.key),a=s.get(o)??[];a.push({s:n,i}),s.set(o,a)});for(const[n,i]of s){if(i.length<2)continue;if(i.every(({s:a})=>a?.key==null||String(a.key).trim()==="")){const[a]=i,l=typeof a.s?.name=="string"&&a.s.name.trim(),r=l?`"${a.s.name}"`:`at position ${a.i+1}`,c=(l?a.s.name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""):"")||`season_${a.i+1}`;throw new Error(`${i.length} seasons are missing their required "key", so they would all resolve to the same schedule entity names and collide. The key is the permanent id used in entity names; the display name is only a label and can be renamed freely. Give each season its own key - start with \`key: ${c}\` on season ${r} - or configure the card with the visual editor, which fills keys in for you.`)}throw new Error(`${i.length} seasons share the key "${n}", so their schedule entity names collide. The key is the permanent id used in entity names and must be unique per season; the display name is only a label and can be renamed freely.`)}}function Qo(e,t){if(t===0)return;const s=new Map;e.forEach((n,i)=>{if(typeof n?.name!="string")return;const o=s.get(n.name);if(o!==void 0)throw new Error(`Seasons ${o+1} and ${i+1} share the display name "${n.name}". Season names are the options of the season selector and must be unique - rename one of them (keys can stay as they are).`);s.set(n.name,i)})}function ea(e,t){const s=/^[a-z][a-z0-9_]*\.[a-z0-9_]+$/;for(const n of e){if(n.id.startsWith("automation:")||s.test(n.id))continue;const i=t.seasons.find(a=>a?.key!=null&&!/^[a-z0-9_]+$/.test(String(a.key))),o=/^[a-z0-9_]+$/.test(t.prefix)?i?`The season key "${String(i.key)}" must use only lowercase letters, digits and underscores (the display name can stay as it is).`:"Use only lowercase letters, digits and underscores in the prefix and season keys.":`The prefix "${t.prefix}" must use only lowercase letters, digits and underscores.`;throw new Error(`"${n.id}" is not an entity id Home Assistant can create. ${o}`)}}function Le(e){Jo(e.seasons),Xo(e.seasons,e.zones.length),Qo(e.seasons,e.zones.length);const t=[],s=e.prefix,n=s.charAt(0).toUpperCase()+s.slice(1),i=Y(e.features)!==null;for(const u of e.zones){e.features.fan_timer&&t.push({id:M("fan_timer",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} fan`,restore:true}}),t.push({id:M("running_sensor",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} running`},meta:{source:"hvac_action",...u.power?{power:u.power}:{},...u.power&&u.running?{running:u.running}:{},...u.power?{trend_minutes:e.features.run_trend_minutes??ft}:{}}}),u.power&&(t.push({id:M("room_temp",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} room temp`},meta:{model:"room_temp",source:u.climate??`climate.${u.slug}`}}),t.push({id:M("room_trend",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} room trend`},meta:{model:"statistics_change",minutes:e.features.run_trend_minutes??ft}})),t.push({id:M("runtime_today",s,u.slug),kind:"stats_sensor",spec:{name:`${n} ${u.name} runtime today`},meta:{model:"history_stats"}}),t.push({id:M("runtime_mirror",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} runtime mirror`},meta:{model:"runtime_mirror"}}),t.push({id:M("runtime_model",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} runtime model`,max:255}}),t.push({id:M("runtime_expected",s,u.slug),kind:"template_sensor",spec:{name:`${n} ${u.name} expected runtime`},meta:{model:"runtime_expected"}}),t.push({id:M("applied_block_marker",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} applied block`,max:255}}),t.push({id:M("zone_enabled",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} enabled`}}),e.features.steering&&(t.push({id:M("target_room_select",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} target room`,options:["Thermostat",...(u.rooms??[]).map(f=>f.label)]}}),t.push({id:M("sensor_schedule",s,u.slug),kind:"schedule",spec:{name:`${n} ${u.name} sensor schedule`}}),u.rooms?.length&&(t.push({id:M("room_state",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room state`,max:255}}),t.push({id:M("room_hold",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} room hold`,max:255}})));for(const f of ge(u)){const _=e.seedWeeks?.[u.slug],x=e.schedules[u.slug]?.[f],y=_?.[f]??Vo(x??ei(f));t.push({id:G(s,u.slug,f),kind:"schedule",spec:{name:`${n} ${u.name} ${xe[f]}`},meta:{week:y}}),i&&t.push({id:q(s,u.slug,f),kind:"schedule",spec:{name:`${n} ${u.name} ${xe[f]} holiday`},meta:{week:_?.[`${f}_holiday`]??y}})}i&&t.push({id:M("holiday_source",s,u.slug),kind:"helper",spec:{name:`${n} ${u.name} holiday source`,options:[...Ss]}})}for(const u of Zo(e.units??"F"))t.push({id:R(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,...u.unit?{unit:u.unit}:{}},meta:{seed:u.initial}});if(e.features.steering)for(const u of Yo(e.units??"F"))t.push({id:R(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step},meta:{seed:u.initial}});if(e.zones.some(u=>u.power))for(const u of Go)t.push({id:R(u.cls,s),kind:"helper",spec:{name:`${n} ${u.cls.replace(/_/g," ")}`,min:u.min,max:u.max,step:u.step,unit:u.unit},meta:{seed:u.initial}});const o=Y(e.features);o&&t.push({id:R("off_peak_paused_on",s),kind:"helper",spec:{name:`${n} off peak paused on`,max:255}});const a=e.weather_entity?{}:{conditional:true};t.push({id:R("outdoor_temp_sensor",s),kind:"template_sensor",spec:{name:`${n} outdoor temp`},meta:{source:"weather"},...a}),t.push({id:R("outdoor_daily_mean",s),kind:"stats_sensor",spec:{name:`${n} outdoor daily mean`},meta:{model:"statistics_mean"},...a}),t.push({id:R("theme",s),kind:"helper",spec:{name:`${n} theme`,max:255}});const l=e.zones.map(u=>({...u,climate:u.climate??`climate.${u.slug}`})),r=Io(s,l,e.features.fan_guard,ze(e.features),o?.entity??null,e.features.steering,e.units??"F"),c=(u,f)=>{const _=H(s,u);return{id:`automation:${_}`,kind:"automation",spec:{alias:V(s,u,f),sig:r[_]??Dt}}};if(t.push(c("engine")),t.push(c("watchdog")),t.push(c("runtime_learning")),e.features.anomaly_alerts&&t.push(c("runtime_alert")),e.features.fan_timer)for(const u of e.zones){const f=H(s,`fan_timer_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:V(s,"fan_timer",u.name),sig:r[f]??Dt}})}if(e.features.steering)for(const u of e.zones.filter(f=>f.rooms?.length)){const f=H(s,`room_${u.slug}`);t.push({id:`automation:${f}`,kind:"automation",spec:{alias:V(s,"room_control",u.name),sig:r[f]??Dt}})}const d=new Set,p=e.seasons.find(u=>Xt.has(String(u?.key)));for(const u of t){if(d.has(u.id)){if(p&&u.id.endsWith(`_${String(p.key)}`)){const f=String(p.key),_=typeof p.name=="string"&&p.name?p.name:f;throw new Error(`Season "${_}" uses the key "${f}", which is reserved for the card's own objects - "${u.id}" is also one of the card's "${f}" entities. Give the season a different \`key\` (the display name can stay as it is).`)}throw new Error(`Naming collision: two configured objects both resolve to "${u.id}". Rename the conflicting zone or season.`)}d.add(u.id)}return ea(t,e),t}function ta(e,t){return Te(e)===Te(t)}function be(e,t){const s={create:[],adopt:[],update:[],delete:[],noop:[]},n=new Map(t.map(o=>[o.id,o])),i=new Set(e.map(o=>o.id));for(const o of e){const a=n.get(o.id);if(a)a.managed?ta(a.spec,o.spec)?s.noop.push({op:"noop",id:o.id,kind:o.kind}):s.update.push({op:"update",id:o.id,kind:o.kind,spec:o.spec,from:a.spec}):s.adopt.push({op:"adopt",id:o.id,kind:o.kind,spec:o.spec});else{if(o.conditional)continue;s.create.push({op:"create",id:o.id,kind:o.kind,spec:o.spec,...o.meta?{meta:o.meta}:{}})}}for(const o of n.values())o.managed&&!i.has(o.id)&&(o.foreignEntry?s.noop.push({op:"noop",id:o.id,kind:o.kind,kept:"foreign integration"}):s.delete.push({op:"delete",id:o.id,kind:o.kind}));return s}function sa(e){return[...e.create,...e.adopt,...e.update,...e.delete]}function Ge(e){return JSON.stringify([e.create.map(t=>t.id).sort(),e.adopt.map(t=>t.id).sort(),e.update.map(t=>t.id).sort(),e.delete.map(t=>t.id).sort()])}const na=Object.freeze([Object.freeze({key:"summer",name:"Summer",default_mode:"cool"}),Object.freeze({key:"winter",name:"Winter",default_mode:"heat_cool"})]);function Me(){return na.map(e=>({...e}))}function ia(e,t,s){const n=e.features?.steering===true;return{prefix:e.prefix??"climate",units:e.units==="C"?"C":"F",zones:e.zones.map(i=>{const o=typeof i.power_entity=="string"&&i.power_entity.trim()?i.power_entity.trim():void 0,a=o?Es(i.running):null;return{slug:s(i.name),name:i.name,climate:i.entity,...n?{rooms:pt(i.room_sensors)}:{},...o?{power:o}:{},...a?{running:a}:{},...typeof i.guard_entity=="string"&&i.guard_entity.replace(/['"\\]/g,"").trim()?{guard:i.guard_entity.replace(/['"\\]/g,"").trim()}:{},...i.modes===void 0?{}:{modes:oa(i.name,i.modes)}}}),seasons:e.seasons??Me(),schedules:t,features:{fan_timer:(e.features?.fan_timer?.length??3)>0,anomaly_alerts:e.features?.anomaly_alerts??true,steering:n,fan_guard:e.features?.fan_guard,eco_preset:e.features?.eco_preset,off_peak_entity:e.features?.off_peak_entity,...Ze(e.features?.run_trend_minutes)!==null?{run_trend_minutes:Ze(e.features?.run_trend_minutes)}:{}},weather_entity:e.weather_entity}}function oa(e,t){if(!Array.isArray(t)||t.some(s=>!te.includes(s)))throw new Error(`Zone "${e}": modes must be a list of heat, cool and heat_cool (or [] for no schedules); got ${JSON.stringify(t)}.`);return te.filter(s=>t.includes(s))}function Es(e){if(!e||typeof e!="object")return null;const t=e,s={};for(const n of["power_w","delta_deg","trend_rate"]){const i=t[n];if(i==null||i==="")continue;const o=Number(i);Number.isFinite(o)&&o>=0&&(s[n]=o)}return Object.keys(s).length?s:null}function Ze(e){const t=Number(e);return e==null||e===""||!Number.isFinite(t)?null:Math.round(Math.min(240,Math.max(1,t)))}const ft=15,ns="climate",aa=["cool","heat","heat_cool","off"],ra=["manual","semi","full"];function Ys(e,t){return typeof e=="string"&&t.includes(e)?e:"<invalid>"}function la(e){if(!e)return"unknown";const t=o=>o.test(e),s=t(/\bEdg\//)?"Edge":t(/\bOPR\//)?"Opera":t(/\bFirefox\//)?"Firefox":t(/\bChrome\//)?"Chrome":t(/\bSafari\//)?"Safari":"other browser",n=t(/Android/)?"Android":t(/iPhone|iPad|iPod/)?"iOS":t(/Windows/)?"Windows":t(/Macintosh|Mac OS/)?"macOS":t(/Linux/)?"Linux":"unknown platform",i=t(/HomeAssistant/)?" (HA companion app)":"";return s+" on "+n+i}function ca(e){const t={};for(const s of e)t[s]=(t[s]??0)+1;return t}function da(e,t){return t?e:e===ns?ns:"<custom>"}function ua(e,t){return e?e==="unknown"||e==="unavailable"||e==="none"||t?e:"set":"not read"}function ha(e,t){if(e.eco_preset===false)return"disabled";const s=ze(e)??"eco";return t?s:s==="eco"?"eco (default)":"<custom>"}function pa(e){const t=e.identifiers===true;let s=e.config,n;try{s=vt(e.config)}catch(d){n=d instanceof Error?d.message:String(d)}const i=typeof s.prefix=="string"&&s.prefix.trim()||ns,o=Array.isArray(s.seasons)?s.seasons:s.seasons==null?Me():[],a=s.features??{},l=(s.zones??[]).map((d,p)=>{const u=U(d.room_sensors);return{name:t?d.name:`Zone ${p+1}`,climate:t?d.entity:`climate.<zone_${p+1}>`,room_sensors:t?u.map(f=>({entity:f.entity,...f.name?{name:f.name}:{},...f.last_seen?{last_seen:f.last_seen}:{}})):u.map((f,_)=>({entity:`sensor.<zone_${p+1}_room_${_+1}>`,...f.last_seen?{last_seen:`sensor.<zone_${p+1}_room_${_+1}_last_seen>`}:{}})),modes:Array.isArray(d.modes)?d.modes:"all",room_sensor_count:u.length,room_sensors_labelled:u.filter(f=>!!f.name?.trim()).length,room_sensors_with_last_seen:u.filter(f=>!!f.last_seen).length}}),r=(e.zoneEnabled??[]).map((d,p)=>({zone:t?d.zone:`Zone ${(d.index??p)+1}`,scheduling:d.state})),c={card_version:e.cardVersion,ha_version:e.haVersion??"unknown",identifiers_included:t,user_agent:la(e.userAgent),...n?{config_rejected:n}:{},config:{prefix:da(i,t),zone_count:l.length,zones:l,seasons_defaulted:s.seasons==null,seasons:o.filter(d=>d!=null).map((d,p)=>{const u=typeof d.name=="string"?d.name:"";return{name:t?u:`Season ${p+1}`,key_matches_name_slug:d.key===u.trim().toLowerCase().replace(/[^a-z0-9]+/g,"_"),default_mode:Ys(d.default_mode,aa)}}),active_season:ua(e.activeSeason,t),weather_entity:t?s.weather_entity??null:s.weather_entity?"set":null,season_switch:s.season_switch===void 0?"manual":Ys(s.season_switch,ra),features:{fan_timer:Array.isArray(a.fan_timer)?a.fan_timer.filter(d=>typeof d=="number"&&Number.isFinite(d)):null,anomaly_alerts:a.anomaly_alerts!==false,fan_guard:t?a.fan_guard??null:a.fan_guard?"set":null,eco_preset:ha(a,t)},display:{configured:s.display!=null,...me(s.display)}},scheduling_switches:r.length?r:"not read",last_dry_run:e.plan?{kind:e.planKind??"setup",create:e.plan.create,adopt:e.plan.adopt,update:e.plan.update,delete:e.plan.delete,unchanged:e.plan.noop,settled:e.plan.create+e.plan.adopt+e.plan.update+e.plan.delete===0,...s.weather_entity?{}:{note:"no weather entity: outdoor sensors not provisioned, runtime learning off"}}:"not run",managed_objects:e.objectStatuses?{total:e.objectStatuses.length,by_status:ca(e.objectStatuses)}:"not loaded"};return JSON.stringify(c,null,2)}function Mt(e){if(!Number.isFinite(e)||e<0)return"";const t=Math.floor(e/1e3);if(t<60)return"now";const s=Math.floor(t/60);if(s<60)return`${s}m`;const n=Math.floor(s/60);return n<24?`${n}h`:`${Math.floor(n/24)}d`}function fa(e,t,s){return t===void 0||e==="off"?false:e==="always"?true:t>=s}function ma(e,t){return e!==void 0&&e>=t}function ga(e){return/_temperature$/.test(e)?e.replace(/_temperature$/,"_last_seen"):null}function _i(e,t){const s=ga(t);if(!s)return null;const n=e.states[s];return!n||n.attributes.device_class!=="timestamp"||n.state==="unavailable"||n.state==="unknown"||!n.state?null:s}function yi(e,t,s=new Set){const n=[];return e.forEach((i,o)=>{for(const a of U(i.room_sensors)){if(a.last_seen||s.has(a.entity))continue;const l=_i(t,a.entity);l&&n.push({zoneIndex:o,sensorEntity:a.entity,lastSeen:l})}}),n}function _a(e,t,s,n=new Set){const i=new Set(t.map(a=>`${a.sensorEntity}|${a.lastSeen}`)),o=yi(e,s,n).filter(a=>i.has(`${a.sensorEntity}|${a.lastSeen}`));return o.length===0?e:e.map((a,l)=>{const r=o.filter(d=>d.zoneIndex===l);if(r.length===0)return a;let c=a.room_sensors;for(const d of r)c=bi(c,d.sensorEntity,d.lastSeen);return{...a,room_sensors:c}})}function bi(e,t,s){return(e??[]).map(n=>{if(n==null||typeof n!="string"&&typeof n.entity!="string")return n;const i=typeof n=="string"?{entity:n}:n;return i.entity!==t?n:Jt({...i,last_seen:s??void 0})})}function wi(e,t,s,n="on",i=6e4){const o=[...e].sort((d,p)=>d.t-p.t),a=[];let l="off";for(const d of o)if(d.t<=t)l=d.state;else break;let r=l===n?t:null;for(const d of o){if(d.t<=t||d.t>=s)continue;const p=d.state===n;p&&r==null&&(r=d.t),!p&&r!=null&&(a.push({start:r,end:d.t}),r=null)}r!=null&&a.push({start:r,end:s});const c=[];for(const d of a){const p=c[c.length-1];p&&d.start-p.end<=i?p.end=d.end:c.push({...d})}return c}function ya(e){return e.reduce((t,s)=>t+(s.end-s.start),0)}function ba(e){const t=[...e].sort((n,i)=>n.t-i.t),s=[];for(const n of t){const i=Number(n.state);if(!Number.isFinite(i))continue;const o=s[s.length-1];(!o||o.value!==i)&&s.push({t:n.t,value:i})}return s}function X(e){if(!Number.isFinite(e)||e<0)return"\u2013";const t=Math.round(e*4)/4,s=Math.floor(t),n=t-s,i=n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":"";return s===0&&i?`${i} hr`:`${s}${i} hr`}function wa(e,t,s){const n=s-t;return{left:(e.start-t)/n*100,width:(e.end-e.start)/n*100}}function $a(e,t,s,n="on",i){const o=e.length?Math.min(...e.map(r=>r.t)):1/0,a=[],l=[];if(i)for(const r of i)l.push({...r,tagged:true});else for(let r=t-1;r>=0;r--){const c=new Date(s);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime(),tagged:false})}for(const r of l){const c=Math.min(r.end,s);if(c<=r.start)continue;const d=r.tagged?{start:r.start,end:r.end}:{};if(o>=c){a.push({day:r.day,...d,hours:0,coverage:"none"});continue}const p=ya(wi(e,r.start,c,n))/36e5;a.push({day:r.day,...d,hours:p,coverage:o>r.start?"partial":"complete"})}return a}function va(e,t){const s=new Date(e);return s.setHours(0,0,0,0),s.setDate(s.getDate()-(t-1)),s.getTime()}function Gs(e){if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e=="string"){const t=Date.parse(e);return Number.isFinite(t)?t:void 0}}const xa=36e5;function $i(e){const t={year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:false,hourCycle:"h23"};let s;try{s=new Intl.DateTimeFormat("en-US",{...t,timeZone:e})}catch{s=new Intl.DateTimeFormat("en-US",t)}return n=>{const i={};for(const a of s.formatToParts(n))i[a.type]=a.value;const o=Number(i.hour)%24;return{date:`${i.year}-${i.month}-${i.day}`,y:Number(i.year),m:Number(i.month),d:Number(i.day),hour:o,minute:Number(i.minute)}}}function Vs(e,t,s,n){const i=`${e}-${String(t).padStart(2,"0")}-${String(s).padStart(2,"0")}`;let o=Date.UTC(e,t-1,s);for(let l=0;l<3;l++){const r=n(o),c=(Date.UTC(r.y,r.m-1,r.d)-Date.UTC(e,t-1,s))/6e4+r.hour*60+r.minute;if(c===0)return o;o-=c*6e4}const a=15*6e4;for(let l=0;l<12&&n(o).date<i;l++)o+=a;for(let l=0;l<12&&n(o-a).date>=i;l++)o-=a;return o}function ka(e,t,s){let n,i=true;try{s?new Intl.DateTimeFormat("en-US",{timeZone:s}):i=false}catch{i=false}if(!i){const l=[];for(let r=t-1;r>=0;r--){const c=new Date(e);c.setHours(0,0,0,0),c.setDate(c.getDate()-r);const d=c.getTime();c.setDate(c.getDate()+1),l.push({day:d,start:d,end:c.getTime()})}return l}n=$i(s);const o=n(e),a=[];for(let l=t-1;l>=0;l--){const r=new Date(Date.UTC(o.y,o.m-1,o.d-l)),c=r.getUTCFullYear(),d=r.getUTCMonth()+1,p=r.getUTCDate(),u=new Date(Date.UTC(c,d-1,p+1));a.push({day:new Date(c,d-1,p).getTime(),start:Vs(c,d,p,n),end:Vs(u.getUTCFullYear(),u.getUTCMonth()+1,u.getUTCDate(),n)})}return a}function Sa(e,t,s){const n=$i(s),i=n(t).date,o=new Map;for(const l of e??[]){const r=Gs(l?.start);if(r===void 0)continue;const c=Gs(l?.end)??r+xa;if(c<=r||c>t)continue;const d=l?.max;if(typeof d!="number"||!Number.isFinite(d)||d<0)continue;const p=n(r);if(p.date>=i)continue;let u=o.get(p.date);u||(u={key:new Date(p.y,p.m-1,p.d,0,0,0,0).getTime(),buckets:[]},o.set(p.date,u)),u.buckets.push({start:r,hour:p.hour,max:d})}const a=[];for(const{key:l,buckets:r}of o.values()){const c=Math.min(...r.map(u=>u.start)),d=r.some(u=>u.start===c&&u.hour<=1)?c:void 0;let p;for(const u of r)u.start!==d&&(p===void 0||u.max>p)&&(p=u.max);p!==void 0&&a.push({day:l,hours:p})}return a.sort((l,r)=>l.day-r.day)}function Ea(e){if(!(e>0))return 1;for(const t of[1,2,4,6,8,12,16,24])if(e<=t)return t;return Math.ceil(e/12)*12}function Aa(e){if(!e.length)return null;let t=0,s=0;for(const n of e)t+=n.hours,n.hours>s&&(s=n.hours);return{count:e.length,avg:t/e.length,max:s,first:e[0].day,last:e[e.length-1].day}}const za=new Set(["climate.set_temperature","climate.set_hvac_mode","climate.turn_on","climate.turn_off","climate.toggle","homeassistant.turn_on","homeassistant.turn_off","homeassistant.toggle"]),Ta=new Set(["climate.set_preset_mode","climate.set_fan_mode"]),Da="(templated service)";function As(e){return e.includes("{{")||e.includes("{%")}function Ma(e){const t=typeof e.action=="string"?e.action:typeof e.service=="string"?e.service:typeof e.service_template=="string"?e.service_template:null;if(t==null)return null;if("service_template"in e||As(t)){const n=t.slice(0,t.search(/\{[{%]/)>=0?t.search(/\{[{%]/):t.length);return{service:null,templated:true,domain:(n.includes(".")?n.slice(0,n.indexOf(".")).trim().toLowerCase():null)||null}}const s=t.trim().toLowerCase();return s?{service:s,templated:false,domain:s.split(".")[0]??null}:null}function Oa(e){return typeof e.device_id!="string"||typeof e.domain!="string"||typeof e.type!="string"||typeof e.platform=="string"||typeof e.condition=="string"||typeof e.trigger=="string"?null:`${e.domain}.${e.type}`.trim().toLowerCase()}function de(e,t,s){if(typeof e=="string"){if(As(e)){s.templated=true;return}if(e.includes(",")){for(const i of e.split(","))de(i,t,s);return}const n=e.trim();if(!n||n==="none")return;if(n==="all"){s.all=true;return}t.push(n);return}if(Array.isArray(e))for(const n of e)de(n,t,s)}function Js(e){const t={all:false,templated:false},s=[],n=[],i=[],o=[],a=[],l=[e.target,e.data,e.data_template,e];for(const r of l){if(typeof r=="string"&&As(r)){t.templated=true;continue}if(!r||typeof r!="object"||Array.isArray(r))continue;const c=r;de(c.entity_id,s,t),de(c.area_id,n,t),de(c.device_id,i,t),de(c.label_id,o,t),de(c.floor_id,a,t)}return{entityIds:[...new Set(s)],areaIds:[...new Set(n)],deviceIds:[...new Set(i)],labelIds:[...new Set(o)],floorIds:[...new Set(a)],all:t.all,templated:t.templated}}const vi=100;function is(e,t=0,s=[]){if(t>vi||e==null||typeof e!="object")return s;if(Array.isArray(e)){for(const o of e)is(o,t+1,s);return s}const n=e,i=Ma(n);if(i)s.push({service:i.service,serviceTemplated:i.templated,serviceDomain:i.domain,target:Js(n)});else{const o=Oa(n);o&&s.push({service:o,serviceTemplated:false,serviceDomain:o.split(".")[0]??null,target:Js(n)})}for(const o in n)is(n[o],t+1,s);return s}function Ra(e,t,s,n){return typeof e=="string"&&e.startsWith(`${s}_mzcs_`)&&t.includes(n)}const Ca=new Set(["climate","homeassistant"]);function Na(e){if(e.service==null){const t=e.serviceDomain;return t==null||Ca.has(t)?"conflict":null}return za.has(e.service)?"conflict":Ta.has(e.service)?"note":null}function La(e,t){return e.entityIds.includes(t.entityId)||t.registryId&&e.entityIds.includes(t.registryId)?"entity":e.all?"all":t.areaId&&e.areaIds.includes(t.areaId)?"area":t.deviceId&&e.deviceIds.includes(t.deviceId)?"device":(t.labels??[]).some(s=>e.labelIds.includes(s))?"label":null}function Ia(e,t){const s=e.target,n=[];for(const i of t){const o=La(s,i);o&&n.push({zone:i,via:o,confidence:"certain"})}return n.length===0&&(s.templated?n.push({zone:null,via:"template",confidence:"possible"}):s.floorIds.length>0?n.push({zone:null,via:"floor",confidence:"possible"}):s.entityIds.some(i=>i.startsWith("group."))?n.push({zone:null,via:"group",confidence:"possible"}):e.serviceTemplated&&n.push({zone:null,via:"template",confidence:"possible"})),n}function xi(e){return e!=null&&typeof e=="object"&&!Array.isArray(e)&&"use_blueprint"in e}function os(e,t=[],s=0){if(s>vi||e==null)return t;if(typeof e=="string")return t.push(e),t;if(Array.isArray(e)){for(const n of e)os(n,t,s+1);return t}if(typeof e=="object"){const n=e;for(const i in n)os(n[i],t,s+1)}return t}function Pa(e,t){const s=[],n=new Set,i=o=>{const a=o.sourceId+"|"+o.service+"|"+o.zoneEntityId+"|"+o.via;n.has(a)||(n.add(a),s.push(o))};for(const o of e){if(xi(o.config)){const a=os(o.config.use_blueprint);for(const l of t)(a.includes(l.entityId)||l.registryId!=null&&a.includes(l.registryId))&&i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:"(blueprint)",zoneEntityId:l.entityId,zoneName:l.name,severity:"conflict",confidence:"possible",via:"blueprint",sourceEnabled:o.enabled});continue}for(const a of is(o.config)){const l=Na(a);if(l)for(const r of Ia(a,t)){const c=a.serviceTemplated||r.confidence==="possible"?"possible":"certain";i({sourceId:o.id,sourceName:o.name,sourceKind:o.kind,service:a.service??Da,zoneEntityId:r.zone?.entityId??null,zoneName:r.zone?.name??null,severity:l,confidence:c,via:r.via,sourceEnabled:o.enabled})}}}return s}function Fa(e,t,s){const n=Pa(e,t),i=e.filter(o=>xi(o.config)).length;return{...s,scanned:e.length-i,blueprints:i,conflicts:n.filter(o=>o.severity==="conflict"),notes:n.filter(o=>o.severity==="note")}}function Ot(e,t){const s=e.states[t];if(!s||s.state==="unavailable"||s.state==="unknown")return{available:false,mode:"unavailable",action:"",setpoint:null,targetLow:null,targetHigh:null,inside:null,humidity:null};const n=s.attributes,i=o=>typeof o=="number"?o:null;return{available:true,mode:s.state,action:typeof n.hvac_action=="string"?n.hvac_action:"",setpoint:i(n.temperature),targetLow:i(n.target_temp_low),targetHigh:i(n.target_temp_high),inside:i(n.current_temperature),humidity:i(n.current_humidity)}}function ja(e,t){const s=t.nowMs??Date.now(),n=e.states[t.running]?.state==="on",i=e.states[t.climate],o=t.power?e.states[t.power]:void 0;let a=null;if(o){const u=Number(o.state);Number.isFinite(u)&&(a=/^kw$/i.test(String(o.attributes.unit_of_measurement??"").trim())?u*1e3:u)}let l=null;if(o&&i&&i.state!=="off"&&i.state!=="unavailable"){const u=Date.parse(String(o.last_reported??o.last_updated??""));if(Number.isFinite(u)){const f=(s-u)/6e4;f>t.windowMinutes&&(l=Math.floor(f))}}if(!n||!i)return{reason:null,watts:a,staleMinutes:l};if(!t.power)return{reason:"hvac_action",watts:a,staleMinutes:l};if(a!==null&&a>t.thresholds.powerW)return{reason:"power",watts:a,staleMinutes:l};const r=Number(i.attributes.current_temperature),c=Number(i.attributes.temperature),d=t.trend?Number(e.states[t.trend]?.state):NaN,p=(Number.isFinite(d)?d:0)*(60/(t.windowMinutesForRate??t.windowMinutes));return i.state==="cool"&&Number.isFinite(r)&&Number.isFinite(c)&&r-c>=t.thresholds.deltaDeg&&p<=-t.thresholds.trendRate?{reason:"cooling",watts:a,staleMinutes:l}:i.state==="heat"&&Number.isFinite(r)&&Number.isFinite(c)&&c-r>=t.thresholds.deltaDeg&&p>=t.thresholds.trendRate?{reason:"heating",watts:a,staleMinutes:l}:{reason:null,watts:a,staleMinutes:l}}function ki(e,t){return e.states[t]?.state==="active"}function j(e,t){return e.states[t]!==void 0}function Si(e,t){const s=e.states[t]?.attributes.hvac_modes;return Array.isArray(s)?s.filter(n=>typeof n=="string"):[]}function Wa(e,t,s="eco"){const n=e.states[t]?.attributes.preset_modes;return Array.isArray(n)&&n.includes(s)}function We(e,t,s="eco"){return e.states[t]?.attributes.preset_mode===s}function Rt(e,t){const s=e.states[t];if(!s)return null;const n=Number(s.state);return Number.isFinite(n)?n:null}const Ha=vs*60*60*1e3;function Ct(e,t){let s=0;for(const n of t){const i=e.states[n],o=i?.last_reported??i?.last_updated,a=o?Date.parse(o):NaN;Number.isFinite(a)&&a>s&&(s=a)}return s>0?s:Date.now()}const Ua=/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?([Zz]|[+-]\d{2}:?\d{2})$/,Ba=300*1e3;function Nt(e,t,s=Date.now(),n){const i=e.states[t],o=typeof i?.attributes.friendly_name=="string"?i.attributes.friendly_name.replace(/ (Temperature|temperature)$/,""):t.split(".")[1]??t,a=i?Number(i.state):NaN,l=n?.staleMs??Ha,r=n?.lastSeenEntity?e.states[n.lastSeenEntity]:void 0,c=r?.state&&Ua.test(r.state)?Date.parse(r.state):NaN,d=Number.isFinite(c)&&c-s<=Ba?c:NaN;let p;Number.isFinite(d)&&(p=Math.max(0,s-d));const u=i?.last_reported??i?.last_updated,f=u?Date.parse(u):NaN,_=Number.isFinite(d)&&s-d>l||Number.isFinite(f)&&s-f>l;return{entityId:t,name:o,temp:Number.isFinite(a)?a:null,stale:_,...p!==void 0?{ageMs:p}:{}}}function Ei(e,t,s){return e.callService("climate","set_hvac_mode",{entity_id:t,hvac_mode:s})}function ot(e,t,s,n="eco"){return e.callService("climate","set_preset_mode",{entity_id:t,preset_mode:s?n:"none"})}function Ka(e,t){const s=e.states[t]?.attributes.fan_modes;return Array.isArray(s)&&s.includes("on")}async function Ai(e,t,s,n){Ka(e,t)&&await e.callService("climate","set_fan_mode",{entity_id:t,fan_mode:"on"});const i=String(n%60).padStart(2,"0"),o=String(Math.floor(n/60)).padStart(2,"0");await e.callService("timer","start",{entity_id:s,duration:`${o}:${i}:00`})}function qa(e,t,s,n){const i=typeof s=="number"?s:null,o=typeof n=="number"?n:null;return i!=null&&o!=null&&i<o&&t!=null&&t>=i&&t<=o?Math.min(o,Math.max(i,e)):e}const zi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];async function Lt(e,t){if(!e.callWS)return null;const s=t.split(".")[1];try{const i=(await e.callWS({type:"schedule/list"})).find(a=>a.id===s);if(!i)return null;const o={};for(const a of zi)i[a]&&(o[a]=i[a]);return{id:String(i.id),name:typeof i.name=="string"?i.name:void 0,week:o}}catch{return null}}function Xs(e,t,s,n){if(!e.callWS)return Promise.reject(new Error("callWS unavailable"));const o={type:"schedule/update",schedule_id:t.split(".")[1],name:n};for(const a of zi)o[a]=s[a]??[];return e.callWS(o)}function Za(e,t,s){return e.callService("input_number","set_value",{entity_id:t,value:s})}function Qs(e,t,s){return e.callService("input_select","select_option",{entity_id:t,option:s})}async function en(e,t,s,n){if(n)try{await e.callService("input_text","set_value",{entity_id:s,value:""})}catch{}await e.callService("input_boolean",n?"turn_on":"turn_off",{entity_id:t})}function Ti(e,t){const s=[];for(const n of e){if(typeof n.lu!="number")continue;const i=n.lu*1e3;if(t){const o=n.a?.[t];if(o==null)continue;s.push({t:i,state:String(o)})}else typeof n.s=="string"&&s.push({t:i,state:n.s})}return s}async function tn(e,t,s,n,i){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};try{const o=await e.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:!i,no_attributes:!i,significant_changes_only:false});return{ok:true,rows:Ti(o?.[t]??[],i)}}catch(o){return{ok:false,error:K(o)}}}async function sn(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read history."};const i=ka(n,s,e.config?.time_zone),o=i[0].start;try{const a=await e.callWS({type:"history/history_during_period",start_time:new Date(o).toISOString(),end_time:new Date(n).toISOString(),entity_ids:[t],minimal_response:true,no_attributes:true,significant_changes_only:false}),l=Ti(a?.[t]??[]);return{ok:true,rows:$a(l,s,n,"on",i)}}catch(a){return{ok:false,error:K(a)}}}async function Ya(e,t,s,n=Date.now()){if(!e.callWS)return{ok:false,error:"This Home Assistant connection cannot read statistics."};let i,o=false;try{const a=await e.callWS({type:"recorder/get_statistics_metadata",statistic_ids:[t]});o=Array.isArray(a)&&a.length>0}catch(a){i=K(a)}try{const a=await e.callWS({type:"recorder/statistics_during_period",start_time:new Date(va(n,s+2)).toISOString(),statistic_ids:[t],period:"hour",types:["max"]}),l=Sa(a?.[t]??[],n,e.config?.time_zone).slice(-s);return l.length>0&&(o=true),i!==void 0&&l.length===0?{ok:false,error:i}:{ok:true,rows:l,statsKnown:o}}catch(a){return{ok:false,error:K(a)}}}function K(e){try{return Ga(e)}catch{return"Home Assistant gave no reason."}}function Ga(e){if(e instanceof Error&&e.message)return e.message;if(e&&typeof e=="object"){const t=e;if(typeof t.message=="string"&&t.message)return t.message;if(t.message!=null&&String(t.message))return String(t.message);if(t.code!=null)return nn(t.code)}return(typeof e=="number"||typeof e=="string")&&String(e)?nn(e):"Home Assistant gave no reason."}function nn(e){const t=String(e);return/connection|closed|lost|3/i.test(t)?`The connection to Home Assistant dropped (${t}).`:`Home Assistant reported error ${t}.`}async function Va(e,t,s){await e.callService("input_text","set_value",{entity_id:t,value:""}),await e.callService("automation","trigger",{entity_id:s})}function Ja(e,t,s){return e.callService("climate","set_temperature",{entity_id:t,temperature:s})}const on=500,Xa=6;async function Qa(e,t,s){const n=new Array(e.length);let i=0;const o=async()=>{for(;;){const a=i++;if(a>=e.length)return;n[a]=await s(e[a])}};return await Promise.all(Array.from({length:Math.min(t,e.length)},o)),n}async function er(e,t){const s=new Map;if(t.length===0)return s;if(!e.callWS)throw new Error("This Home Assistant connection cannot read the entity registry, so the conflict check could not run.");const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,o);return s}async function tr(e,t,s){const n=t.some(l=>{const r=s.get(l.entity);return!!r&&!r.area_id&&!!r.device_id});let i=false,o=new Map;if(n&&e.callWS)try{const l=await e.callWS({type:"config/device_registry/list"});for(const r of l??[])r?.id&&o.set(r.id,r.area_id??null)}catch{o=new Map,i=true}return{refs:t.map(l=>{const r=s.get(l.entity),c=r?.area_id??(r?.device_id?o.get(r.device_id)??null:null);return{entityId:l.entity,name:l.name,areaId:c,deviceId:r?.device_id??null,registryId:r?.id??null,labels:r?.labels??[]}}),degraded:i}}async function sr(e,t,s,n){if(!e.callApi)throw new Error("This Home Assistant connection cannot read automation configurations, so the conflict check could not run.");const i=[],o=new Map;for(const y in e.states){const A=e.states[y];if(!A)continue;const S=String(A.attributes.friendly_name??y);if(y.startsWith("automation.")){const w=A.attributes.id;o.set(y,w),i.push({entityId:y,name:S,kind:"automation",path:typeof w=="string"&&w?`config/automation/config/${w}`:null})}else if(y.startsWith("script.")){const w=y.slice(7);i.push({entityId:y,name:S,kind:"script",path:w?`config/script/config/${w}`:null})}}const a=await er(e,[...n.map(y=>y.entity),...i.filter(y=>y.kind==="automation").map(y=>y.entityId)]),{refs:l,degraded:r}=await tr(e,n,a);let c=0;const d=[];for(const y of i){if(y.kind==="automation"&&Ra(o.get(y.entityId),a.get(y.entityId)?.labels??[],t,s)){c++;continue}d.push(y)}const p=d.length>on,u=p?d.slice(0,on):d;let f=0;const _=await Qa(u,Xa,async y=>{if(!y.path)return null;try{const A=await e.callApi("GET",y.path),S=e.states[y.entityId]?.state,w=y.kind==="automation"?S==="on"?true:S==="off"?false:void 0:void 0;return{id:y.entityId,name:y.name,kind:y.kind,enabled:w,config:A}}catch{return null}}),x=[];for(const y of _)y?x.push(y):f++;return Fa(x,l,{unreadable:f,skippedOwn:c,capped:p,degraded:r})}const as=60,nr=30;function ir(e){if(e===void 0||!Number.isFinite(e)||e<0)return null;const t=Math.floor(e/6e4),s=t<1?"now":t<60?`${t}m`:`${Math.floor(t/60)}h`,n=t>=as?"stale":t>=nr?"amber":"ok";return{label:s,level:n}}function It(e){return e==null?"\u2013":String(Math.round(e))}function or(e,t,s=e.inside){if(!e.available)return{now:"\u2013",set:"",kind:"unavailable",active:""};const n=s==null?"\u2013":`${Math.round(s)}\xB0`,i=e.action==="heating"?"heat":e.action==="cooling"?"cool":"";return e.mode==="off"?{now:n,set:"Off",kind:"off",active:""}:e.mode==="dry"?{now:n,set:"Dry",kind:"off",active:""}:e.mode==="fan_only"||e.mode==="fan"?{now:n,set:"Fan",kind:"off",active:""}:t?{now:n,set:"Eco",kind:"eco",active:i}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{now:n,set:`Set ${It(e.targetLow)} \xB7 ${It(e.targetHigh)}`,kind:"temp",active:i}:{now:n,set:e.setpoint==null?"":`Set ${It(e.setpoint)}`,kind:"temp",active:i}}function ar(e,t){return e.mode==="off"?{caption:"",numbers:[],word:"OFF"}:e.mode==="dry"?{caption:"",numbers:[],word:"DRY"}:e.mode==="fan_only"||e.mode==="fan"?{caption:"",numbers:[],word:"FAN ONLY"}:t?{caption:"ECO TEMPERATURES",numbers:[],word:"ECO"}:e.setpoint==null&&e.targetLow!=null&&e.targetHigh!=null?{caption:"HEAT \xB7 COOL",numbers:[e.targetLow,e.targetHigh],word:""}:{caption:e.mode==="heat"?"HEAT SET TO":e.mode==="cool"?"COOL SET TO":e.mode==="auto"?"AUTO SET TO":"SET TO",numbers:e.setpoint!=null?[e.setpoint]:[],word:""}}const rs=-135,Di=135;function Ve(e,t,s){const n=Math.max(t,Math.min(s,e));return rs+(n-t)/(s-t)*(Di-rs)}function rr(e,t,s){const n=t??s,i=e?.min_temp,o=e?.max_temp;return typeof i=="number"&&typeof o=="number"&&i<o&&n!=null&&n>=i&&n<=o?{lo:i,hi:o}:n!=null&&n<45?{lo:10,hi:32}:{lo:50,hi:90}}function lr(e){const t=["heat","cool","heat_cool","off"],s=["auto","dry","fan_only"],n=t.filter(a=>e.includes(a)),i=s.filter(a=>e.includes(a)),o=e.filter(a=>!t.includes(a)&&!s.includes(a));return{main:n,extra:[...i,...o]}}const cr={heat:"Heat",cool:"Cool",heat_cool:"Heat \xB7 Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function Mi(e,t){const s=e?.preset_modes;return t!==null&&Array.isArray(s)&&s.includes(t)}function Oi(e,t){const s=e?.fan_modes;return Array.isArray(s)&&s.some(n=>typeof n=="string"&&n!=="auto"&&n!=="on"&&n!=="off")?"speed":t?"timer":"none"}function dr(e){const t=e?.fan_modes;return Array.isArray(t)?t.filter(s=>typeof s=="string"):[]}function an(e){const t=e.replace(/_/g," ");return t.charAt(0).toUpperCase()+t.slice(1)}function Ri(e,t,s){const n=t.map(o=>{const a=ir(o.ageMs);return{key:o.key,name:o.name,temp:o.temp,chip:a,...o.ageMs!==void 0?{ageMs:o.ageMs}:{},stale:a?.level==="stale",inUse:false}}),i=n.find(o=>o.key===s&&!o.stale);return i&&(i.inUse=true),[{key:"",name:e.name,temp:e.temp,chip:{label:"now",level:"ok"},stale:false,inUse:!i},...n]}function ur(e){const t=e.find(s=>s.inUse&&s.key!=="");return t?`Using ${t.name}`:""}function hr(e,t){const s=n=>{if(n.end!==void 0)return n.end;const i=new Date(n.day);return i.setDate(i.getDate()+1),i.getTime()};return e.filter(n=>n.coverage!=="none").map(n=>({day:n.day,label:new Date(n.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),hours:n.hours,partial:n.coverage==="partial",today:s(n)>t})).sort((n,i)=>i.day-n.day)}function pr(e){if(!Number.isFinite(e)||e<=0)return"No usage";const t=Math.round(e*4)/4;if(t<1)return`${Math.max(1,Math.round(e*60))} min`;const s=Math.floor(t),n=t-s;return`${s}${n===.25?"\xBC":n===.5?"\xBD":n===.75?"\xBE":""} hr`}function rn(e){return e?.layout==="nest"}function fr(e){const t=Math.max(0,Math.floor(e/6e4)),s=Math.floor(t/60),n=t%60;return s===0?`${n} min`:n===0?`${s} h`:`${s} h ${n} min`}const ln=[15,30,45,60,120,240,480,720];function mt(e,t){return M("fan_timer",e.prefix,L(t.name))}function Ci(e,t){const s=mt(e,t);if(!ki(e.hass,s))return 0;const n=e.hass.states[s]?.attributes??{},i=typeof n.finishes_at=="string"?Date.parse(n.finishes_at):NaN;if(Number.isFinite(i))return Math.max(1,Math.ceil((i-Date.now())/6e4));const o=typeof n.remaining=="string"?/^(\d+):(\d+):(\d+)/.exec(n.remaining):null;return o?Math.max(1,Math.ceil((+o[1]*3600+ +o[2]*60+ +o[3])/60)):1}const mr=160,gr=160,ee=(e,t)=>{const s=e*Math.PI/180;return[+(mr+t*Math.sin(s)).toFixed(1),+(gr-t*Math.cos(s)).toFixed(1)]},Pt=(e,t,s,n,i)=>{const o=ee(e,t),a=ee(e,s);return ce`<line x1=${o[0]} y1=${o[1]} x2=${a[0]} y2=${a[1]} stroke=${i} stroke-width=${n}></line>`},cn=(e,t,s,n)=>{const i=ee(e,n),o=ee(t,n),a=ee(t,s),l=ee(e,s);return`M${i} A${n} ${n} 0 0 1 ${o} L${a} A${s} ${s} 0 0 0 ${l}Z`};function _r(e,t,s,n,i){const o=e.hass.states[t.entity]?.attributes,{lo:a,hi:l}=rr(o,s.inside,s.setpoint??s.targetLow),r=ar(s,n),c=r.numbers.length===0,d=s.setpoint==null&&s.targetLow!=null&&s.targetHigh!=null,u=i.find(I=>I.inUse)?.temp??s.inside,f=[];for(let I=rs;I<=Di+.01;I+=2.25)f.push(Pt(I,120,150,1.3,"#ffffff55"));const _=c?[]:r.numbers,x=c||d&&!e.state.sel,y=ee(201.5,135),A=ee(158.5,135),S=u!=null?ee(Ve(u,a,l)+(Ve(u,a,l)>0?-9:9),102):null,w=x?"chev dis":"chev",C=r.numbers.length===2;return h`
    <div class="n-dialwrap">
      <svg viewBox="0 0 320 320" role="img" aria-label="Thermostat dial">
        ${f}
        ${u!=null&&!c?Pt(Ve(u,a,l),120,150,4,"#ffffff99"):m}
        ${S&&!c?ce`<text x=${S[0]} y=${S[1]} fill="#fff" opacity=".8" font-size="15" text-anchor="middle" dominant-baseline="middle">${Math.round(u)}</text>`:m}
        ${_.map(I=>Pt(Ve(I,a,l),112,154,6,"#fff"))}
        <path class=${w} d=${cn(181,222,116,154)} @click=${()=>!x&&e.nudge(-1)}></path>
        <path class=${w} d=${cn(138,179,116,154)} @click=${()=>!x&&e.nudge(1)}></path>
        <path d="M${y[0]-9} ${y[1]-4}l9 8 9-8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
        <path d="M${A[0]-9} ${A[1]+4}l9-8 9 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=${x?.35:1} pointer-events="none"></path>
      </svg>
      <div class="n-center">
        <div class="n-cap">${r.caption}</div>
        ${r.word?h`<div class="n-big word ${n?"eco":""}">${r.word}</div>`:C?h`<div class="n-big pair">
                <button class=${e.state.sel==="low"?"on":""} aria-label="Heat target" @click=${()=>e.set({sel:e.state.sel==="low"?"":"low"})}>${r.numbers[0]}</button>·<button class=${e.state.sel==="high"?"on":""} aria-label="Cool target" @click=${()=>e.set({sel:e.state.sel==="high"?"":"high"})}>${r.numbers[1]}</button>
              </div>`:h`<div class="n-big">${r.numbers[0]??"\u2013"}</div>`}
        <div class="n-hint">${C?e.state.sel==="low"?"HEAT SELECTED":e.state.sel==="high"?"COOL SELECTED":"TAP TO SELECT":""}</div>
      </div>
    </div>
  `}function yr(e){return h`
    <div class="n-screen n-home">
      <div class="n-top"><span></span><button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button></div>
      <div class="n-tiles">
        ${e.zones.map((t,s)=>{const n=e.summary(t),i=Ri({name:t.name,temp:n.inside},e.rooms(t),e.using(t)).find(a=>a.inUse),o=or(n,e.ecoOn(t),i?.temp??n.inside);return h`<button class="n-tile" @click=${()=>{e.selectZone(s),e.set({view:"zone",sel:"",page:"",sheet:""})}}>
            <span class="n-c ${o.kind} ${o.active}"><span class="n-now">${o.now}</span><span class="n-set">${o.set}</span></span>
            <span class="n-name">${t.name}${o.active?h`<i class="n-act ${o.active}">${o.active==="heat"?"Heating":"Cooling"}</i>`:m}</span>
          </button>`})}
      </div>
    </div>
  `}function br(e){const t=e.zones[e.zoneIndex],s=e.summary(t),n=e.ecoOn(t),i=t.name,o=Ri({name:i,temp:s.inside},e.rooms(t),e.using(t)),a=ur(o),l=s.action==="heating"?"heat":s.action==="cooling"?"cool":"";return h`
    <div class="n-screen n-zone ${l}">
      <div class="n-zhead">
        <button class="n-icon" aria-label="Back" @click=${()=>e.set({view:"home",sel:"",page:"",sheet:""})}>‹</button>
        <h1>${t.name}</h1>
        <button class="n-icon" aria-label="Setup" @click=${e.openSetup}>⚙</button>
      </div>
      ${_r(e,t,s,n,o)}
      <div class="n-using">${a}</div>
      ${wr(e,o)}
      ${$r(e,t)}
    </div>
  `}function wr(e,t){if(t.length<2)return m;const s=n=>h`
    <span class="t"><span class="n">${n.name}</span>${n.stale&&n.ageMs!==void 0?h`<span class="d">No reading for ${fr(n.ageMs)}</span>`:m}</span>
    ${n.chip?h`<span class="n-age ${n.chip.level}">${n.chip.label}</span>`:m}
    <span class="v">${n.temp!=null?`${Math.round(n.temp)}\xB0`:"\u2013"}</span>
    <span class="n-radio ${n.inUse?"on":""}" aria-label=${n.inUse?"In use":""}></span>`;return h`<div class="n-sect">TEMPERATURE SENSORS</div>
    <div class="n-sensors">
      ${t.map(n=>e.pick?h`<button class="n-row ${n.stale?"stale":""}" ?disabled=${!e.canPick.has(n.key)} @click=${()=>e.pick(n.key)}>${s(n)}</button>`:h`<div class="n-row ${n.stale?"stale":""}">${s(n)}</div>`)}
    </div>
    ${e.roomNotes.map(n=>h`<div class="n-note">${n}</div>`)}`}const Ie={mode:ce`<svg viewBox="0 0 24 24"><path d="M3 8c3-2.4 6 2.4 9 0s6-2.4 9 0M3 12.5c3-2.4 6 2.4 9 0s6-2.4 9 0M3 17c3-2.4 6 2.4 9 0s6-2.4 9 0"></path></svg>`,eco:ce`<svg viewBox="0 0 24 24"><path d="M4 20c0-10 6-15 16-16 0 10-5 15-13 15M4 20c3-6 7-9 11-11"></path></svg>`,fan:ce`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.6"></circle><path d="M12 10.4c-1.5-3.6-.6-7 2.2-7s3.4 4 .1 6.8M13.6 12c3.6-1.5 7-.6 7 2.2s-4 3.4-6.8.1M12 13.6c1.5 3.6.6 7-2.2 7s-3.4-4-.1-6.8M10.4 12c-3.6 1.5-7 .6-7-2.2s4-3.4 6.8-.1"></path></svg>`,sched:ce`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2.5"></rect><path d="M8 3v4M16 3v4M12 10.5v3.5l2.5 1.5"></path></svg>`,hist:ce`<svg viewBox="0 0 24 24"><path d="M12 7v5l3.2 2M20 12a8 8 0 1 1-2.6-5.9"></path><path d="M20 4v3.5h-3.5"></path></svg>`};function $r(e,t){const s=e.hass.states[t.entity]?.attributes,n=Mi(s,e.ecoPreset),i=Oi(s,j(e.hass,mt(e,t))),o=Ci(e,t),a=l=>()=>e.set({sheet:l});return h`<div class="n-bar">
    <button @click=${a("mode")}>${Ie.mode}MODE</button>
    <button class=${n?We(e.hass,t.entity,e.ecoPreset)?"on":"":"hide"} @click=${a("eco")}>${Ie.eco}ECO</button>
    <button class=${i==="none"?"hide":o>0?"on":""} @click=${a("fan")}>${Ie.fan}FAN</button>
    <button @click=${()=>e.set({page:"schedule"})}>${Ie.sched}SCHEDULE</button>
    ${e.hasHistory(t)?h`<button @click=${()=>e.set({page:"history"})}>${Ie.hist}HISTORY</button>`:m}
  </div>`}function vr(e,t){const s=e.state.sheet;if(!s)return m;const{hass:n}=e,i=n.states[t.entity]?.attributes,o=()=>e.set({sheet:""});let a=h``;if(s==="mode"){const l=n.states[t.entity]?.state,{main:r,extra:c}=lr(Si(n,t.entity)),d=p=>h`<button class="opt" @click=${()=>{Ei(n,t.entity,p),o()}}>${cr[p]??an(p)}${l===p?h`<span class="chk">✓</span>`:m}</button>`;a=h`<h2>Set thermostat to:</h2>${r.map(d)}${c.length?h`<div class="div"></div>${c.map(d)}`:m}`}else if(s==="eco"&&e.ecoPreset){const l=e.ecoPreset;if(We(n,t.entity,l))a=h`<h2>Eco Temperatures are on for ${t.name}.</h2><button class="opt go" @click=${()=>{ot(n,t.entity,false,l),o()}}>Stop Eco</button>`;else{const c=e.zones.filter(p=>p!==t&&Mi(n.states[p.entity]?.attributes,l)),d=()=>{for(const p of[t,...c])ot(n,p.entity,true,l);o()};a=h`<h2>Start Eco Temperatures on all thermostats, or just this one?</h2>
        <button class="opt" @click=${()=>{ot(n,t.entity,true,l),o()}}>This one</button>
        ${c.length?h`<button class="opt" @click=${d}>All thermostats</button>`:m}`}}else if(s==="fan"){const l=Oi(i,j(n,mt(e,t)));if(l==="speed"){const r=i?.fan_mode;a=h`<h2>Fan speed:</h2>${dr(i).map(c=>h`<button class="opt" @click=${()=>{n.callService("climate","set_fan_mode",{entity_id:t.entity,fan_mode:c}),o()}}>${an(c)}${r===c?h`<span class="chk">✓</span>`:m}</button>`)}`}else if(l==="timer"){const r=Ci(e,t),c=mt(e,t);if(r>0)a=h`<h2>Fan is running. Remaining time: ${r} min</h2><button class="opt go" @click=${()=>{n.callService("timer","finish",{entity_id:c}),o()}}>Stop</button>`;else{const d=e.fanDurations.length?[...new Set([...e.fanDurations,...ln])].sort((p,u)=>p-u):ln;a=h`<h2>Run fan for the next:</h2>
          <div class="durs">${d.map(p=>h`<button class=${e.state.fanDur===p?"on":""} @click=${()=>e.set({fanDur:p})}>${p<60?`${p} min`:`${p/60} hr`}</button>`)}</div>
          <button class="opt go" @click=${()=>{Ai(n,t.entity,c,e.state.fanDur),o()}}>Start</button>`}}}return h`<div class="n-scrim" @click=${o}><div class="n-asheet" @click=${l=>l.stopPropagation()}>${a}<button class="opt cancel" @click=${o}>Cancel</button></div></div>`}function xr(e,t){const s=e.history(t);if(!s)return h`<p class="n-note">Loading…</p>`;if(s.error)return h`<p class="n-note">Could not read history from Home Assistant, so this is unknown rather than "no usage". ${s.error}</p>`;const n=hr(s.rows,Date.now());if(n.length===0)return h`<p class="n-note">No recorded history for this zone yet.</p>`;const i=Math.max(...n.map(a=>a.hours),1),o=new Date(n[0].day).toLocaleDateString(void 0,{month:"long"});return h`<div class="n-month">${o}</div>
    ${n.map(a=>h`<button class="n-hrow ${a.today?"today":""}" @click=${()=>e.toggleDay(t,a.day)}>
        <span class="dl">${a.today?"Today":a.label}</span>
        <span class="hb">${a.hours>0?h`<span class="hbar" style="width:${Math.max(8,a.hours/i*70).toFixed(1)}%"></span>`:m}${a.partial?"\u2265 ":""}${pr(a.hours)}</span>
      </button>${e.isDayOpen(a.day)?e.renderDayDetail(a.day):m}`)}
    <p class="n-note">Tap a day to see when it ran and what the targets were.</p>`}function kr(e,t){const s=e.state.page==="schedule"?"Schedule":"Energy History";return h`<div class="n-page">
    <div class="n-phead"><button class="n-icon" aria-label="Back" @click=${()=>e.set({page:""})}>‹</button><h2>${t.name} · ${s}</h2></div>
    <div class="n-pbody ${e.state.page}">${e.state.page==="schedule"?e.renderSchedule(t):xr(e,t)}</div>
  </div>`}function Sr(e){const t=e.zones[e.zoneIndex],s=e.state.view==="zone"&&t,n=s?e.state.page?kr(e,t):br(e):yr(e);return h`<ha-card><div class="n-root">${n}${s&&!e.state.page?vr(e,t):m}</div></ha-card>`}const Er=bt`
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
`,at=e=>ye(e);function ye(e){const t=e.data;return{time:e.from.slice(0,5),name:t.block??"?",mode:t.mode??"cool",cool_temp:t.cool_temp??null,heat_temp:t.heat_temp??null}}function Ni(e,t){const s=ye(e),n=ye(t);return s.name===n.name&&s.mode===n.mode&&s.cool_temp===n.cool_temp&&s.heat_temp===n.heat_temp}function Je(e){if(e.length===0)return[];const t=[...e].sort((a,l)=>a.from.localeCompare(l.from)),s=t[0],n=t[t.length-1];return(t.length>1&&s.from==="00:00:00"&&Ni(s,n)?t.slice(1):t).map(ye)}function Ar(e){return JSON.stringify([...e].sort((t,s)=>t.from.localeCompare(s.from)).map(t=>[t.from,t.to,ye(t)]))}const dn=["monday","tuesday","wednesday","thursday","friday"],un=["saturday","sunday"];function hn(e){const t=P.map(a=>Ar(e[a]??[])),s=a=>t[P.indexOf(a)];if(t.every(a=>a===t[0]))return{granularity:"all",sets:{all:[...P]}};const i=dn.every(a=>s(a)===s("monday")),o=un.every(a=>s(a)===s("saturday"));return i&&o?{granularity:"wdwe",sets:{wd:[...dn],we:[...un]}}:{granularity:"days",sets:Object.fromEntries(P.map(a=>[a,[a]]))}}const pn=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"];function zr(e){return`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}`}function Tr(e,t){return e.name===t.name&&e.mode===t.mode&&e.cool_temp===t.cool_temp&&e.heat_temp===t.heat_temp}function Dr(e,t){const s=t.getDay(),n=t.getHours()*60+t.getMinutes(),i=`${zr(t)}:00`,o=new Map,a=r=>{const c=((s+r)%7+7)%7;let d=o.get(c);return d||(d=[...e[pn[c]]??[]].sort((p,u)=>p.from.localeCompare(u.from)),o.set(c,d)),d},l=r=>{for(let c=1;c<=7;c++){const d=a(r-c);if(d.length)return at(d[d.length-1])}return null};for(let r=0;r<=7;r++){const c=a(r);for(let d=0;d<c.length;d++){const p=c[d];if(r===0&&p.from<=i)continue;if(r===7&&p.from>i)break;const u=d>0?at(c[d-1]):l(r),f=at(p);if(u&&Tr(u,f))continue;const[_,x]=p.from.slice(0,5).split(":").map(Number),y=r*1440+(_*60+x)-n;if(y<=0)continue;const A=pn[(s+r)%7];return{...f,day:A,minutesUntil:y}}}return null}function fn(e){for(const t of P){const s=[...e[t]??[]].sort((n,i)=>n.from.localeCompare(i.from));if(s.length===0||s[0].from!=="00:00:00")return true;for(let n=1;n<s.length;n++)if(s[n].from!==s[n-1].to)return true;if(s[s.length-1].to!=="24:00:00")return true}return false}function Mr(e){const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=[];let n=0;for(const i of t){const o=W(i.from.slice(0,5)),a=i.to==="24:00:00"?1440:W(i.to.slice(0,5));o>n&&s.push({block:null,fromMin:n,toMin:o}),s.push({block:at(i),fromMin:o,toMin:a}),n=a}return n<1440&&s.push({block:null,fromMin:n,toMin:1440}),s}function Li(e,t,s){const n={};for(const i of P){const o=e[i];o&&(n[i]=t.includes(i)?Rr(s):o)}return n}function W(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function ls(e){const t=Math.max(0,Math.min(1425,e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function Or(e){if(e.length===0)return[];const t=[...e].sort((i,o)=>i.time.localeCompare(o.time)),s=[],n=W(t[0].time);return n>0&&s.push({block:t[t.length-1],fromMin:0,toMin:n,wrap:true}),t.forEach((i,o)=>{s.push({block:i,fromMin:W(i.time),toMin:o<t.length-1?W(t[o+1].time):1440,wrap:false})}),s}function Rr(e){const t=[...e].sort((a,l)=>a.time.localeCompare(l.time));if(t.length===0)return[];const s=t[0],n=t[t.length-1],i=a=>({block:a.name,mode:a.mode,...a.cool_temp!=null?{cool_temp:a.cool_temp}:{},...a.heat_temp!=null?{heat_temp:a.heat_temp}:{}});if(t.length===1)return[{from:"00:00:00",to:"24:00:00",data:i(s)}];const o=[];s.time!=="00:00"&&o.push({from:"00:00:00",to:`${s.time}:00`,data:i(n)});for(let a=0;a<t.length;a++){const l=t[a],r=t[a+1];o.push({from:`${l.time}:00`,to:r?`${r.time}:00`:"24:00:00",data:i(l)})}return o}function we(e,t,s,n=[]){if(s.size===0)return false;const i=new Set(n);let o=e;const a=new Set;for(const[l,r]of Object.entries(t.sets)){const c=s.get(l);if(c&&(o=Li(o,r,c)),i.has(l))for(const d of r)a.add(d)}for(const l of P){const r=mn(o[l]??[]),c=mn(e[l]??[]),d=a.has(l);if(!Cr(d?r:gn(r),d?c:gn(c)))return true}return false}function mn(e){return[...e].sort((t,s)=>t.from.localeCompare(s.from))}function gn(e){const t=[];for(const s of e){const n=t[t.length-1];n&&n.to===s.from&&Ni(n,s)?t[t.length-1]={...n,to:s.to}:t.push(s)}return t}function Cr(e,t){if(e.length!==t.length)return false;for(let s=0;s<e.length;s++){const n=e[s],i=t[s];if(n.from!==i.from||n.to!==i.to)return false;const o=ye(n),a=ye(i);if(o.time!==a.time||(o.name??"")!==(a.name??"")||(o.mode??null)!==(a.mode??null)||(o.cool_temp??null)!==(a.cool_temp??null)||(o.heat_temp??null)!==(a.heat_temp??null))return false}return true}const gt=15,Ii=1425;function xt(e){return e.mode==="heat_cool"?["cool_temp","heat_temp"]:e.mode==="heat"?["heat_temp"]:e.mode==="cool"?["cool_temp"]:[]}function Nr(e,t){const s=(i,o)=>typeof i=="number"&&Number.isFinite(i)?i:o,n=t==="C";return{lo:s(e?.min_temp,n?5:45),hi:s(e?.max_temp,n?35:95),gap:re(t).gap}}function Pi(e){return Math.max(0,Math.min(Ii,Math.round(e/gt)*gt))}function Fi(e,t,s){const n=e[t];if(!n||e.length<2)return e;const i=W(n.time),o=t>0?W(e[t-1].time)+gt:0,a=t<e.length-1?W(e[t+1].time)-gt:Math.max(Ii,i);if(o>a)return e;const l=Math.max(o,Math.min(a,Pi(s))),r=`${String(Math.floor(l/60)).padStart(2,"0")}:${String(l%60).padStart(2,"0")}`;return e.map((c,d)=>d===t?{...c,time:r}:c)}function ji(e,t,s,n){const i=e[t];if(i==null||s===0)return e;const o=Math.max(n.lo,Math.min(n.hi,i+s)),a={...e,[t]:o};return e.mode==="heat_cool"&&a.cool_temp!=null&&a.heat_temp!=null&&a.cool_temp-a.heat_temp<n.gap&&(t==="heat_temp"?(a.heat_temp=Math.min(o,n.hi-n.gap),a.cool_temp=a.heat_temp+n.gap):(a.cool_temp=Math.max(o,n.lo+n.gap),a.heat_temp=a.cool_temp-n.gap)),a}function Lr(e,t){const s=Pi(t),n=ls(s);if(e.length===0||e.some(r=>r.time===n))return null;const i=e.filter(r=>W(r.time)<s),a={...i[i.length-1]??e[e.length-1],time:n,name:"New block"},l=[...e,a].sort((r,c)=>r.time.localeCompare(c.time));return{blocks:l,idx:l.indexOf(a)}}function Ir(e,t){return e.length<=1||!e[t]?null:e.filter((s,n)=>n!==t)}function Pr(e,t){return P.filter(s=>s!==e).map(s=>[s,t.map(n=>({...n}))])}function Fr(e){const t=new Set(e.map(n=>n.mode));if(t.size!==1)return"Schedule";const[s]=t;return s==="heat_cool"?"Heat and cool schedule":s==="cool"?"Cool schedule":s==="heat"?"Heat schedule":"Schedule"}const Wi=e=>Date.now()-e.draggedAt<300,Ft={sel:null,adding:false,drag:null,draggedAt:0},jt=46,jr=8,Wr=12,Hr=["12A","4A","8A","12P","4P","8P","12A"],rt=e=>e.charAt(0).toUpperCase()+e.slice(1),lt=e=>{const[t=0,s=0]=e.split(":").map(Number);return`${(t+11)%12+1}:${String(s).padStart(2,"0")} ${t<12?"AM":"PM"}`},Hi=e=>`${W(e)/1440*100}%`,Ui=e=>e==="cool_temp"?"cc":"hc",ue=e=>e.stopPropagation();function _n(e){const t=xt(e);return t.length===2?h`<i class="cc">${e.cool_temp??"\u2013"}</i><i class="hc">${e.heat_temp??"\u2013"}</i>`:h`<i class=${t[0]?Ui(t[0]):"oc"}>${t[0]?e[t[0]]??"\u2013":"Off"}</i>`}const Bi=(e,t)=>`${rt(e)} ${lt(t.time)}${xt(t).map(s=>`, ${s==="cool_temp"?"cool":"heat"} ${t[s]??"unset"}`).join("")}`;function Ur(e,t,s,n){return e.day(t).map((i,o)=>o===s?n:i)}function cs(e,t,s,n,i){const o=e.day(t)[s],a=ji(o,n,i,e.lim);a!==o&&e.edit(t,Ur(e,t,s,a))}function yn(e,t,s,n){const i=e.day(t),o=Fi(i,s,W(i[s].time)+n);o[s].time!==i[s].time&&e.edit(t,o)}function Br(e,t,s,n,i){const o=xt(i),a=o.length===2?168:84,l=Math.max(-s*jt,Math.min(jt/2-a/2,(P.length-s)*jt-a)),r=(u,f)=>h`<button
    class="ar"
    aria-label="${u==="cool_temp"?"Cool":"Heat"} ${f>0?"up":"down"}"
    @click=${_=>{ue(_),cs(e,t,n,u,f)}}
  ><svg viewBox="0 0 16 16"><polyline points=${f>0?"3,11 8,5 13,11":"3,5 8,11 13,5"}></polyline></svg></button>`,c=u=>{const f=u.target;if(f.closest(".ar"))return;const _=u.currentTarget,x=f.closest(".cir");_.setPointerCapture?.(u.pointerId);const y=e.day(t);e.set({drag:{x0:u.clientX,y0:u.clientY,width:_.parentElement.getBoundingClientRect().width,field:o.length===2?x?.dataset.f??null:o[0]??null,axis:null,base:y,preview:y}})},d=u=>{const f=e.state().drag;if(!f)return;const _=u.clientX-f.x0,x=u.clientY-f.y0;let y=f.axis;if(!y){if(Math.max(Math.abs(_),Math.abs(x))<jr)return;y=Math.abs(x)>Math.abs(_)&&f.field?"y":"x"}u.preventDefault();const A=f.base[n];let S=f.base;if(y==="x"){const w=_/f.width*1440;Math.round(w/15)!==0&&(S=Fi(f.base,n,W(A.time)+w))}else{const w=ji(A,f.field,Math.round(-x/Wr),e.lim);S=f.base.map((C,I)=>I===n?w:C)}e.set({drag:{...f,axis:y,preview:S}})},p=()=>{const u=e.state().drag;if(!u)return;e.set({drag:null,...u.axis?{draggedAt:Date.now()}:{}});const f=u.base[n],_=u.preview[n];(f.time!==_.time||f.cool_temp!==_.cool_temp||f.heat_temp!==_.heat_temp)&&e.edit(t,u.preview,true)};return h`<div
    class="pill"
    role="group"
    aria-label=${Bi(t,i)}
    style="left:${Hi(i.time)};top:${l}px"
    @pointerdown=${c}
    @pointermove=${d}
    @pointerup=${p}
    @pointercancel=${()=>e.set({drag:null})}
    @click=${u=>{ue(u),Wi(e.state())||e.set({sel:null})}}
  >
    ${o.map((u,f)=>h`${f?h`<span class="gap"></span>`:m}${r(u,1)}<span class="cir ${Ui(u)}" data-f=${u}>${i[u]??"\u2013"}</span>${r(u,-1)}`)}
  </div>`}function Kr(e){const{sel:t,adding:s,drag:n}=e.state(),i=c=>n&&t?.day===c?n.preview:e.day(c),o=t?i(t.day)[t.idx]:void 0,a=c=>d=>{if(ue(d),!s)return e.set({sel:null});const p=d.currentTarget.getBoundingClientRect(),u=Lr(e.day(c),(d.clientX-p.left)/p.width*1440);u&&(e.edit(c,u.blocks),e.set({sel:{day:c,idx:u.idx},adding:false}))},l=c=>{if(ue(c),!t)return;const d=Ir(e.day(t.day),t.idx);d&&(e.edit(t.day,d),e.set({sel:null}))},r=(c,d,p,u)=>h`<div class="stp">
    <span>${c}</span>
    <div>
      <button aria-label="${c} down" @click=${p}>−</button>
      <b>${d}</b>
      <button aria-label="${c} up" @click=${u}>+</button>
    </div>
  </div>`;return h`<div class="ns" @click=${()=>{t&&!Wi(e.state())&&e.set({sel:null})}}>
    <div class="grid">
      ${P.map((c,d)=>h`<div class="drow ${c===e.today?"today":""} ${t?.day===c?"sel":""}">
        <span class="dl">${rt(c).slice(0,3)}</span>
        <div class="trk ${s?"adding":""}" data-day=${c} @click=${a(c)}>
          ${i(c).map((p,u)=>t?.day===c&&t.idx===u?Br(e,c,d,u,p):h`<button class="bub" style="left:${Hi(p.time)}" aria-label=${Bi(c,p)}
                  @click=${f=>{ue(f),e.set({sel:{day:c,idx:u},adding:false})}}>${_n(p)}</button>`)}
        </div>
      </div>`)}
    </div>
    <div class="axis">
      ${Hr.map((c,d)=>h`<span style="left:calc(52px + (100% - 66px) * ${d/6})">${c}</span>`)}
      ${o?h`<div class="hdl" style="left:calc(52px + (100% - 66px) * ${W(o.time)/1440})">${lt(o.time)}</div>`:m}
    </div>
    <div class="tools" @click=${ue}>
      ${t&&o?h`<span class="sx">
            <button class="a" @click=${()=>e.copyDay(t.day)}>Copy</button>
            <span class="mini" aria-hidden="true">${_n(o)}</span>
            <span>${rt(t.day)} ${lt(o.time)}</span>
          </span>`:h`<span></span>`}
      <span class="acts">
        <button class="a ${s?"act":""}" aria-pressed=${s} @click=${()=>e.set({adding:!s,sel:null})}>Add</button>
        <button class="r" ?disabled=${!t||e.day(t.day).length<=1} @click=${l}>Remove</button>
      </span>
    </div>
    <p class="note">${s?"Tap a day row where the new change should go.":"Tap a bubble to change its time or temperature."} The last bubble of a day also covers that day’s early hours.</p>
    ${t&&o?h`<div class="editor" @click=${ue}>
          <h3>${rt(t.day)}</h3>
          ${r("Time",lt(o.time),()=>yn(e,t.day,t.idx,-15),()=>yn(e,t.day,t.idx,15))}
          ${[...xt(o)].reverse().map(c=>r(c==="heat_temp"?"Heat to":"Cool to",`${o[c]??"\u2013"}\xB0`,()=>cs(e,t.day,t.idx,c,-1),()=>cs(e,t.day,t.idx,c,1)))}
          <button class="all" @click=${()=>e.copyDay(t.day)}>Copy this day to every day</button>
        </div>`:m}
  </div>`}const qr=bt`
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
`;function bn(e,t){return{prefix:e.prefix,zones:e.zones.map(s=>({...s,climate:s.climate??`climate.${s.slug}`})),seasons:e.seasons,fanGuard:e.features.fan_guard,ecoPreset:ze(e.features),offPeakEntity:Y(e.features)?.entity??null,steering:e.features.steering===true,weatherEntity:e.weather_entity,units:e.units??"F",log:t}}const Zr=new Set(["template","history_stats","statistics"]);async function Wt(e,t){const{objectId:s}=Se(t);try{const i=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.unique_id;if(typeof i=="string"&&i)return i}catch{}return s}async function Yr(e,t){try{const s=await e.callWS({type:"config_entries/get_single",entry_id:t}),n=s?.config_entry?.domain??s?.domain;if(typeof n=="string"&&n)return n}catch{}try{const s=await e.callWS({type:"config_entries/get"}),n=Array.isArray(s)?s.find(i=>i?.entry_id===t):void 0;if(typeof n?.domain=="string"&&n.domain)return n.domain}catch{}return null}const zs=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Z(e){return e instanceof Error?e.message:e&&typeof e=="object"?JSON.stringify(e):String(e)}function kt(e){const t=e,s=t?.status_code??t?.status;return s!=null?Number(s)===404:/\b404\b|not.found/i.test(Z(e))}function Gr(e){if(!kt(e))return false;const t=e?.body,s=`${Z(e)} ${typeof t=="string"?t:t?JSON.stringify(t):""}`;return/invalid entry/i.test(s)}async function Vr(e,t){if(!e.callApi)return true;try{return await e.callApi("GET",`states/${t}`),true}catch(s){return!Jr(s)}}function Jr(e){const t=e;if(!(t&&(t.status_code===404||t.status===404)))return false;const s=e?.body,n=`${Z(e)} ${typeof s=="string"?s:s?JSON.stringify(s):""}`;return/entity not found/i.test(n)}function Se(e){const t=e.indexOf(".");return{domain:e.slice(0,t),objectId:e.slice(t+1)}}function Ki(e){return e.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}function ct(e,t){const s=Ke(e,t.prefix,t.zones.map(n=>n.slug),[...te,...t.seasons.map(n=>n.key)]);return s?.zone?t.zones.find(n=>n.slug===s.zone)??null:null}async function Xe(e,t,s,n){const i=`${t}.${Ki(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.config_entry_id===n)return r}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}throw new Error(`Could not locate the entity created by flow entry ${n} (expected around ${i})`)}async function Qe(e,t,s,n){if(t===s)return;let i;for(let o=0;o<3;o++)try{await e.callWS({type:"config/entity_registry/update",entity_id:t,new_entity_id:s}),n.log(`Renamed ${t} -> ${s}`);return}catch(a){i=a,await new Promise(l=>setTimeout(l,400*(o+1)))}throw new Error(`Could not rename ${t} to its contract id ${s} (${i instanceof Error?i.message:"registry error"})`)}async function Xr(e,t){try{await e.callWS({type:"config/label_registry/create",name:"mzcs",color:"blue",icon:"mdi:thermostat-box"}),t.log("Created label mzcs")}catch{}}async function ds(e,t){try{const n=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[t]}))?.[t]?.labels??[];n.includes("mzcs")||await e.callWS({type:"config/entity_registry/update",entity_id:t,labels:[...n,"mzcs"]})}catch{}}async function us(e,t,s,n){const i=`automation.${Ki(s)}`,o=[i,...[2,3,4,5].map(a=>`${i}_${a}`)];for(let a=0;a<3;a++){try{const l=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:o});for(const r of o)if(l?.[r]?.unique_id===t){await ds(e,r);return}}catch{}await new Promise(l=>setTimeout(l,400*(a+1)))}n.log(`NOTE: could not resolve the entity for automation ${t} to label it - the next Apply adopts it`)}function Qr(e,t){for(const s in e.states)if(s.startsWith("automation.")&&e.states[s]?.attributes.id===t)return s;return null}async function et(e,t,s,n){if(!e.callApi)throw new Error("callApi unavailable");let i=await e.callApi("POST","config/config_entries/flow",{handler:t,show_advanced_options:true});const o={...n};for(let a=0;a<8;a++){if(i.type==="create_entry"){const l=i.result?.entry_id;if(!l)throw new Error(`Flow ${t}: created an entry but returned no entry_id`);return l}if(i.type==="menu"){if(!s)throw new Error(`Flow ${t}: unexpected menu`);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,{next_step_id:s});continue}if(i.type==="form"){const l=(i.data_schema??[]).map(c=>c.name),r={};for(const c of l)c in o&&(r[c]=o[c],delete o[c]);i=await e.callApi("POST",`config/config_entries/flow/${i.flow_id}`,r);continue}throw new Error(`Flow ${t}: unhandled step type ${i.type}`)}throw new Error(`Flow ${t}: did not complete`)}function el(e,t,s,n){const{objectId:i}=Se(e),o=String(t.name??i),a=s.prefix;if(e.startsWith("sensor.")&&t.model==="room_temp")return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${String(t.source)}', 'current_temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}};if(e.startsWith("binary_sensor.")&&t.source==="hvac_action"){const l=ct(e,s);if(!l)return null;const r=typeof t.power=="string"&&t.power?t.power:null,c=t.running??{},d=S=>typeof S=="number"&&Number.isFinite(S)?String(S):null,p=d(c.power_w)??`states('${R("run_power_w",a)}') | float(100)`,u=d(c.delta_deg)??`states('${R("run_delta_deg",a)}') | float(1)`,f=d(c.trend_rate)??`states('${R("run_trend_rate",a)}') | float(0.5)`,_=r?String(n?.states[r]?.attributes.unit_of_measurement??""):"",x=/^kw$/i.test(_.trim())?`(states('${r}') | float(0)) * 1000`:`(states('${r}') | float(0))`,y=typeof t.trend_minutes=="number"&&t.trend_minutes>0?Math.round(t.trend_minutes):15,A=`(states('${M("room_trend",a,l.slug)}') | float(0)) * ${60/y}`;return{handler:"template",menu:"binary_sensor",domain:"binary_sensor",fields:{name:o,state:r?`{{ ${x} > (${p}) or (is_state('${l.climate}', 'cool') and (state_attr('${l.climate}', 'current_temperature') | float(-9999)) - (state_attr('${l.climate}', 'temperature') | float(9999)) >= (${u}) and ${A} <= -(${f})) or (is_state('${l.climate}', 'heat') and (state_attr('${l.climate}', 'temperature') | float(-9999)) - (state_attr('${l.climate}', 'current_temperature') | float(9999)) >= (${u}) and ${A} >= (${f})) }}`:`{{ state_attr('${l.climate}', 'hvac_action') in ['cooling', 'heating'] }}`,device_class:"running"}}}if(e.startsWith("sensor.")&&t.model==="runtime_mirror"){const l=ct(e,s);return l?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ states('sensor.${a}_${l.slug}_runtime_today') | float(0) }}`,unit_of_measurement:"h",state_class:"measurement"}}:null}if(e.startsWith("sensor.")&&t.model==="runtime_expected"){const l=ct(e,s);if(!l)return null;const r=s.units==="C"?"((tr | float) - 24) / 5":"((tr | float) - 75) / 10";return{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{% set raw = states('input_text.${a}_${l.slug}_runtime_model') %}{% set m = (raw | from_json(default={})) if raw[:1] == '{' else {} %}{% set w = m.get('w', 0) | float(0) %}{% set tr = states('sensor.${a}_outdoor_daily_mean') %}{% if w > 0 and is_number(tr) %}{% set t = ${r} %}{% set m1 = (m.get('st', 0) | float(0)) / w %}{% set my = (m.get('sy', 0) | float(0)) / w %}{% set c11 = (m.get('stt', 0) | float(0)) - w * m1 * m1 + 0.25 %}{% set kt = ((m.get('sty', 0) | float(0)) - w * m1 * my) / c11 %}{{ ([my - kt * m1 + kt * t, 0] | max) | round(2) }}{% else %}{{ none }}{% endif %}`,unit_of_measurement:"h",state_class:"measurement"}}}return e===`sensor.${a}_outdoor_temp`&&t.source==="weather"&&s.weatherEntity?{handler:"template",menu:"sensor",domain:"sensor",fields:{name:o,state:`{{ state_attr('${s.weatherEntity}', 'temperature') }}`,unit_of_measurement:s.units==="C"?"\xB0C":"\xB0F",state_class:"measurement"}}:null}function dt(e,t){const s=t.prefix;if(e===`${s}_mzcs_engine`)return li(s,t.zones,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.steering??false);const n=e.match(new RegExp(`^${s}_mzcs_room_(.+)$`));if(n){const o=t.zones.find(a=>a.slug===n[1]);return o?.rooms?.length?di(s,o,t.ecoPreset===void 0?"eco":t.ecoPreset,t.offPeakEntity??null,t.units??"F"):null}if(e===`${s}_mzcs_watchdog`)return hi(s);if(e===`${s}_mzcs_runtime_learning`)return ui(s,t.zones,t.units??"F");if(e===`${s}_mzcs_runtime_alert`)return pi(s,t.zones);const i=e.match(new RegExp(`^${s}_mzcs_fan_timer_(.+)$`));if(i){const o=t.zones.find(a=>a.slug===i[1]);return o?ci(s,o,t.fanGuard):null}return null}const wn=e=>String(e??"").slice(0,5);async function tl(e,t,s,n){const i=await e.callWS({type:"schedule/list"}),o=Array.isArray(i)?i.find(l=>l.id===s):void 0;if(!o)throw new Error(`${t} was created but cannot be read back`);const a=l=>JSON.stringify((Array.isArray(l)?l:[]).map(r=>[wn(r.from),wn(r.to),Te(r.data??{})]));for(const l of zs)if(a(o[l])!==a(n[l]))throw new Error(`${t} read back with a different ${l} than its seed`)}async function sl(e,t,s,n=()=>{},i=()=>{}){const o=c=>{const d={kind:"config_entry",entryId:c,registered:true};return n(d),d},a={...t.spec,...t.meta??{}};if(t.id.startsWith("automation:")){const c=t.id.slice(11),d=dt(c,s);if(!d)return s.log(`SKIP ${t.id} - no payload generator`),null;let p=null;try{p=await e.callApi("GET",`config/automation/config/${c}`)}catch(u){if(!kt(u))throw new Error(`Could not verify whether ${t.id} already exists: ${Z(u)}`);p=null}if(p){const u=ie(p.description);return u&&De(p)===u?(i(c,p),await e.callApi("POST",`config/automation/config/${c}`,d),await us(e,c,String(d.alias),s),s.log(`Recreated ${t.id} (existed in storage, pristine)`),{kind:"automation",automationId:c,preexisted:true}):(s.log(`KEEP ${t.id} - exists in storage but is customized/unsigned; not overwritten`),null)}return n({kind:"automation",automationId:c,registered:true}),await e.callApi("POST",`config/automation/config/${c}`,d),await us(e,c,String(d.alias),s),{kind:"automation",automationId:c,registered:true}}const{domain:l,objectId:r}=Se(t.id);if(["timer","input_text","input_select","input_number","input_boolean","schedule"].includes(l)){const c=String(a.name??r),d={};if(l==="timer"&&Object.assign(d,{restore:a.restore??true,duration:"0:30:00"}),l==="input_select"&&Object.assign(d,{options:a.options??["-"]}),l==="input_text"&&Object.assign(d,{max:typeof a.max=="number"?a.max:255}),l==="input_number"&&Object.assign(d,{min:a.min??0,max:a.max??100,step:a.step??1,...a.unit?{unit_of_measurement:a.unit}:{}}),l==="schedule"){const f=a.week;for(const _ of zs)d[_]=f?.[_]??[]}const u=(await e.callWS({type:`${l}/create`,...d,name:r}))?.id??r;if(u!==r){try{await e.callWS({type:`${l}/delete`,[`${l}_id`]:u})}catch{s.log(`WARN: could not remove stray ${l} item ${u}`)}throw new Error(`HA assigned id "${u}" instead of "${r}" for ${t.id} - an object with that id likely already exists (possibly registry-disabled)`)}if(c!==u)try{await e.callWS({type:`${l}/update`,[`${l}_id`]:u,...d,name:c})}catch{s.log(`NOTE: created ${t.id} but could not set its display name to "${c}"`)}if(l==="input_number"&&typeof a.seed=="number")try{await e.callService("input_number","set_value",{entity_id:t.id,value:a.seed})}catch{s.log(`NOTE: created ${t.id} but could not seed its default value ${a.seed}`)}if(l==="input_boolean")try{await e.callService("input_boolean","turn_off",{entity_id:t.id})}catch{s.log(`NOTE: created ${t.id} but could not confirm it starts OFF - check the zone switch before enabling`)}return l==="schedule"?(n({kind:"collection",domain:l,itemId:u,registered:true}),await tl(e,t.id,u,d),{kind:"collection",domain:l,itemId:u,registered:true}):{kind:"collection",domain:l,itemId:u}}if(t.kind==="template_sensor"||t.kind==="stats_sensor"){if(t.kind==="stats_sensor"){const u=String(a.name??r);if(a.model==="statistics_mean"){if(!s.weatherEntity)return s.log(`SKIP ${t.id} - no weather entity configured (CDD learning stays off)`),null;const y=await et(e,"statistics",null,{name:u,entity_id:`sensor.${s.prefix}_outdoor_temp`,state_characteristic:"mean",sampling_size:500,max_age:{hours:24,minutes:0,seconds:0},keep_last_sample:false,percentile:50,precision:1}),A=o(y);return await Qe(e,await Xe(e,"sensor",u,y),t.id,s),A}const f=ct(t.id,s);if(!f)return s.log(`SKIP ${t.id} - no zone match`),null;if(a.model==="statistics_change"){const y=typeof a.minutes=="number"&&a.minutes>0?Math.round(a.minutes):15,A=await et(e,"statistics",null,{name:u,entity_id:M("room_temp",s.prefix,f.slug),state_characteristic:"change",sampling_size:120,max_age:{hours:Math.floor(y/60),minutes:y%60,seconds:0},keep_last_sample:false,percentile:50,precision:2}),S=o(A);return await Qe(e,await Xe(e,"sensor",u,A),t.id,s),S}const _=await et(e,"history_stats",null,{name:u,entity_id:`binary_sensor.${s.prefix}_${f.slug}_running`,type:"time",state:["on"],start:"{{ today_at() }}",end:"{{ now() }}"}),x=o(_);return await Qe(e,await Xe(e,"sensor",u,_),t.id,s),x}const c=el(t.id,a,s,e);if(!c)return a.source==="weather"&&!s.weatherEntity?s.log(`SKIP ${t.id} - no weather entity configured`):s.log(`SKIP ${t.id} - not flow-creatable`),null;const d=await et(e,c.handler,c.menu,c.fields),p=o(d);return await Qe(e,await Xe(e,c.domain,String(c.fields.name),d),t.id,s),p}return s.log(`SKIP ${t.id} - unsupported kind ${t.kind}`),null}async function $n(e,t,s){let n=true;for(const i of[...t].reverse())try{i.kind==="collection"?await e.callWS({type:`${i.domain}/delete`,[`${i.domain}_id`]:i.itemId}):i.kind==="automation"?await e.callApi("DELETE",`config/automation/config/${i.automationId}`):i.kind==="config_entry"&&i.entryId&&await e.callApi("DELETE",`config/config_entries/entry/${i.entryId}`),s.log(`Rolled back ${i.itemId??i.automationId??i.entryId}`)}catch{if(i.kind==="automation"&&await he(e,i.automationId).catch(()=>{})===null)continue;n=false,s.log(`ROLLBACK FAILED for ${i.itemId??i.automationId??i.entryId} - remove manually`)}return n}async function nl(e,t,s,n){const i=Array.isArray(t.spec.options)?t.spec.options.map(String):null,o=Array.isArray(t.from?.options)?t.from.options.map(String):null,a=e.states[t.id]?.state;if(!i||typeof a!="string"||i.includes(a))return;const l=o?o.indexOf(a):-1,r=o?o.filter((c,d)=>c!==i[d]).length:1/0;if(o&&o.length===i.length&&l>=0&&r===1&&n)try{await e.callService("input_select","select_option",{entity_id:t.id,option:i[l]}),s.log(`Re-selected "${i[l]}" on ${t.id} (was "${a}") so the active season survives its rename`);return}catch{}s.log(`NOTE: ${t.id} was set to "${a}", which is no longer an option - Home Assistant falls back to "${i[0]}". Re-select the intended season.`)}async function he(e,t){try{return await e.callApi("GET",`config/automation/config/${t}`)}catch(s){if(kt(s))return null;throw s}}function vn(e,t){const s=e.zones.map(n=>t.includes(n.slug)?{...n,rooms:n.rooms?.length?n.rooms:[{label:"",entity:""}]}:e.steering?n:{...n,rooms:void 0});return{...e,steering:true,zones:s}}async function il(e,t,s,n){for(const[i,o]of[[`${n.prefix}_mzcs_engine`,false],[`${n.prefix}_mzcs_steering`,true],...s.map(a=>[a,false])]){let a;try{a=await he(e,i)}catch(r){return`${i} could not be read (${Z(r)})`}if(!a)continue;const l=ie(a.description);if(!(l&&De(a)===l))return`${i} was customized and may write a thermostat that room control writes; restore or delete it, then run Apply again`;if(o&&!t.delete.some(r=>r.id===`automation:${i}`))return`${i} still exists and this plan does not remove it`}return null}async function _t(e,t,s,n=false){const i={created:0,adopted:0,updated:0,deleted:0,skipped:0,ok:true},o=[];let a=null,l=[];const r=`${s.prefix}_mzcs_engine`;let c=false;const d=async()=>{if(!a&&!_)return true;try{const $=[];for(const k of s.zones)k.rooms?.length&&await he(e,`${s.prefix}_mzcs_room_${k.slug}`).catch(()=>true)&&$.push(k.slug);const g=await he(e,r).catch(()=>"unreadable");s.log(`snapshot before restore ${r}: ${JSON.stringify(g)}`);const b=$.length>0||_||!a,v=b?dt(r,vn({...s,steering:false},$)):a;return await e.callApi("POST",`config/automation/config/${r}`,v),b&&!$.length?(s.log(`REGENERATED ${r}: it schedules every zone, since no room automation is live`),false):$.length?(s.log(`LEFTOVER ROOM AUTOMATIONS for ${$.join(", ")}: they still exist, so ${r} does NOT schedule those zones. It schedules the others. Run Apply again, or delete those automations.`),false):(c&&i.updated--,s.log(`RESTORED ${r} to its previous config; it schedules these zones again. Run Apply again to retry room control.`),true)}catch($){return s.log(`RESTORE FAILED for ${r} (${Z($)}): check it, or zones with room sensors may have NO scheduled writes. Previous config: ${JSON.stringify(a)}`),false}};let p="create";const u=[];let f=0,_=false,x=false;const y=$=>$.id.startsWith(`automation:${s.prefix}_mzcs_room_`),A=$=>`${s.prefix}_mzcs_room_${$}`;l=t.create.filter(y).map($=>$.id.slice(11));const S=l.length>0||[...t.adopt,...t.update,...t.noop].some(y),w=[...t.create,...t.update].some($=>$.id===`automation:${r}`),C=S||w||(n?t.delete.some($=>!y($)):t.delete.length>0),I=new Map;for(const $ of C?s.zones:[])try{const g=await he(e,A($.slug));g&&I.set($.slug,g)}catch(g){return s.log(`REFUSED: ${A($.slug)} could not be read (${Z(g)}), so it is unknown who writes that thermostat. Nothing was changed; run Apply again.`),{...i,ok:false}}await Xr(e,s);const E=async $=>(s.log(`REFUSED: ${$}. Two writers on one thermostat are never allowed; no room-control automation was created.`),await d(),{...i,ok:false});if(S){const $=await il(e,t,l,s);if($)return E($)}if(C){const $=new Set([...t.delete.filter(y).map(k=>k.id.slice(`automation:${A("")}`.length)),...[...I.keys()].filter(k=>!(s.steering&&s.zones.find(O=>O.slug===k)?.rooms?.length))]),g=[];let b="",v=false;for(const k of $){let O=I.get(k);const N=t.delete.filter(F=>F.id===`automation:${A(k)}`);if(N.length){const F=await _t(e,{create:[],adopt:[],update:[],delete:N,noop:[]},s,true);F.deleted&&(_=true),i.deleted+=F.deleted,i.skipped+=F.skipped,i.ok&&=F.ok,t={...t,delete:t.delete.filter(J=>!N.includes(J))},O=await he(e,A(k)).catch(()=>{})}O!==null&&(g.push(k),O?b+=JSON.stringify(O):v=true)}if(g.length){x=true;const k=t.delete.filter(O=>!O.id.startsWith("automation:")&&(v||new RegExp(`${O.id}(?![a-z0-9_])`).test(b)));for(const O of k)s.log(`KEEP ${O.id} - its room automation still exists`);i.skipped+=k.length,t={...t,delete:t.delete.filter(O=>!k.includes(O))},s.log(S||w?`LEFTOVER ROOM AUTOMATIONS for ${g.join(", ")}: the engine does NOT schedule those zones. Delete them, then run Apply again.`:`LEFTOVER ROOM AUTOMATIONS for ${g.join(", ")}: this Apply does not rewrite the engine, so the engine AND the room automation may both be writing those zones. Delete them, then run Apply again.`),s=vn(s,g),i.ok=false}}if(S){const $=`automation:${r}`,g=`automation:${s.prefix}_mzcs_steering`;try{const v=dt(r,s),k=await he(e,r);(!k||ie(k.description)!==ie(v.description))&&(k?(a=k,s.log(`snapshot ${r}: ${JSON.stringify(k)}`)):(s.log(`snapshot ${r}: no engine before`),o.push({kind:"automation",automationId:r})),await e.callApi("POST",`config/automation/config/${r}`,v),k?(c=true,i.updated++,s.log(`Regenerated ${$} (room-control zones move to their own automations)`)):(await us(e,r,String(v.alias),s),i.created++,s.log(`Created ${$}`)))}catch(v){return E(`${r} could not be updated (${Z(v)})`)}const b={create:[],adopt:[],update:[],delete:t.delete.filter(v=>v.id===g),noop:[]};if(b.delete.length){const v=await _t(e,b,s);if(i.deleted+=v.deleted,i.skipped+=v.skipped,!v.ok||v.deleted!==b.delete.length)return E("the old steering automation could not be removed")}t={...t,create:t.create.filter(v=>v.id!==$),update:t.update.filter(v=>v.id!==$),delete:t.delete.filter(v=>v.id!==g)}}try{for(const g of t.create){const b=await sl(e,g,s,v=>o.push(v),(v,k)=>u.push({uid:v,body:k,fromCreate:true}));if(b){if(!b.preexisted&&!b.registered&&o.push(b),i.created++,b.preexisted){const v=u.find(k=>k.fromCreate&&k.uid===b.automationId);v&&(v.counted=true)}s.log(`Created ${g.id}`),g.id.startsWith("automation:")||await ds(e,g.id)}else{if(l.includes(g.id.slice(11)))throw new Error(`${g.id} was not created`);(g.id===`automation:${r}`||y(g))&&(x=true),i.skipped++}}p="adopt";for(const g of t.adopt){const b=g.id.startsWith("automation:")?Qr(e,g.id.slice(11)):g.id;b&&await ds(e,b),i.adopted++,s.log(`Adopted ${g.id}`)}p="update";for(const g of t.update)if(g.kind==="helper"){const{domain:b}=Se(g.id),{unit:v,...k}=g.spec,O={...k,...v?{unit_of_measurement:v}:{}};try{const N=await Wt(e,g.id);if(await e.callWS({type:`${b}/update`,[`${b}_id`]:N,...O}),i.updated++,s.log(`Updated ${g.id}`),b==="input_select"){const F=![...t.create,...t.delete].some(J=>J.id.startsWith("schedule."));await nl(e,g,s,F)}}catch{i.skipped++,s.log(`SKIP update ${g.id} - not updatable`)}}else if(g.kind==="automation"&&e.callApi){const b=g.id.slice(11),v=dt(b,s);if(!v)i.skipped++,(b===r||y(g))&&(x=true),s.log(`KEEP ${g.id} - no generator for this automation`);else{let k;try{k=await e.callApi("GET",`config/automation/config/${b}`)}catch(N){if(!kt(N))throw new Error(`${g.id} could not be read (${Z(N)})`);k=null}const O=ie(k?.description);if(!k)i.skipped++,s.log(`KEEP ${g.id} - it no longer exists; the next dry-run plans it again`);else if(O&&De(k)===O){u.push({uid:b,body:k}),s.log(`snapshot ${b}: ${JSON.stringify(k)}`);try{await e.callApi("POST",`config/automation/config/${b}`,v)}catch(N){throw new Error(`${g.id} could not be written (${Z(N)})`)}i.updated++,u[u.length-1].counted=true,s.log(`Regenerated ${g.id} (config changed; automation was untouched)`)}else i.skipped++,(b===r||y(g))&&(x=true),s.log(`KEEP ${g.id} - customized since generation; review it manually`)}}else if((g.kind==="template_sensor"||g.kind==="stats_sensor")&&e.callWS)try{await e.callWS({type:"config/entity_registry/update",entity_id:g.id,name:String(g.spec.name??"")}),i.updated++,s.log(`Renamed ${g.id} to "${String(g.spec.name)}"`)}catch{i.skipped++,s.log(`SKIP update ${g.id} - could not set its display name`)}else if(g.kind==="schedule"&&e.callWS){const{objectId:b}=Se(g.id);try{const v=await Wt(e,g.id),O=(await e.callWS({type:"schedule/list"})).find(F=>F.id===v);if(!O)throw new Error(`no storage item "${v}"`);const N={};for(const F of zs)N[F]=O[F]??[];await e.callWS({type:"schedule/update",schedule_id:v,name:String(g.spec.name??b),...N}),i.updated++,s.log(`Renamed ${g.id} to "${String(g.spec.name)}" (blocks preserved)`)}catch(v){i.skipped++,s.log(`SKIP update ${g.id} - could not rename without touching its blocks (${Z(v)})`)}}else i.skipped++,s.log(`KEEP ${g.id} - ${g.kind} updates never overwrite existing content`);p="delete";const $=g=>g.id.startsWith("automation:");t={...t,delete:[...t.delete.filter($),...t.delete.filter(g=>!$(g))]};for(const g of t.delete){if(f++,x&&!$(g)){i.skipped++,i.ok=false,s.log(`KEEP ${g.id} - a customized schedule automation was kept and may still read it`);continue}if(g.id.startsWith("automation:")){const b=g.id.slice(11);let v=null;try{v=await e.callApi("GET",`config/automation/config/${b}`)}catch{v=null}if(!v){i.skipped++,s.log(`SKIP delete ${g.id} - config not readable`);continue}const k=ie(v.description);if(!(k&&De(v)===k)){i.skipped++,(b===r||y(g))&&(x=true),s.log(`KEEP ${g.id} - customized or unsigned; delete it manually if intended`);continue}s.log(`snapshot ${b}: ${JSON.stringify(v)}`),await e.callApi("DELETE",`config/automation/config/${b}`)}else if(g.kind==="template_sensor"||g.kind==="stats_sensor"){let b,v=false;try{b=(await e.callWS({type:"config/entity_registry/get_entries",entity_ids:[g.id]}))?.[g.id]?.config_entry_id,v=true}catch{b=void 0}if(!b){if(v&&!await Vr(e,g.id)){i.deleted++,s.log(`Already removed ${g.id} - Home Assistant deleted it together with its source helper`);continue}i.skipped++,s.log(`SKIP delete ${g.id} - no owning config entry found; remove it manually`);continue}const k=await Yr(e,b);if(!k||!Zr.has(k)){i.skipped++,s.log(`KEEP ${g.id} - its config entry ${b} belongs to "${k??"an unreadable integration"}", not to a template/history_stats/statistics helper; remove it manually if intended`);continue}s.log(`snapshot ${g.id}: config entry ${b} (${k})`);try{await e.callApi("DELETE",`config/config_entries/entry/${b}`)}catch(O){if(!Gr(O))throw O;i.deleted++,s.log(`Already removed ${g.id} - config entry ${b} was gone before the delete (removed with its source helper)`);continue}}else{const{domain:b}=Se(g.id),v=await Wt(e,g.id),k=Ke(g.id,s.prefix,s.zones.map(O=>O.slug),[...te,...s.seasons.map(O=>O.key)]);if(k?.cls==="room_override_timer"&&k.zone){try{await e.callService("timer","cancel",{entity_id:g.id})}catch{}try{await e.callService("input_text","set_value",{entity_id:M("applied_block_marker",s.prefix,k.zone),value:""}),s.log(`Released steering override for ${k.zone} before deleting its timer`)}catch{s.log(`NOTE: could not clear ${k.zone}'s applied-block marker before deleting its timer`)}}if(b==="schedule")try{const N=(await e.callWS({type:"schedule/list"})).find(F=>F.id===v);N&&s.log(`snapshot ${v}: ${JSON.stringify(N)}`)}catch{s.log(`NOTE: could not snapshot ${g.id} before delete`)}else{const O=e.states[g.id];s.log(`snapshot ${g.id}: state=${JSON.stringify(O?.state??null)} attributes=${JSON.stringify(O?.attributes??{})}`)}await e.callWS({type:`${b}/delete`,[`${b}_id`]:v})}i.deleted++,s.log(`Deleted ${g.id}`)}}catch($){if(i.ok=false,p==="delete"){const k=t.delete.slice(f-1).map(O=>O.id);return s.log(`ERROR during delete: ${$ instanceof Error?$.message:String($)} - stopped deleting. Everything created and updated in this run is KEPT. Not deleted: ${k.join(", ")}. Run the dry-run again to retry them.`),i}s.log(`ERROR during ${p}: ${$ instanceof Error?$.message:String($)} - rolling back this run: updated automations go back to their previous config and this run's creates are removed. Helper and sensor renames are NOT reverted.`);let g=!_;_&&s.log("KEPT the new automations: room automations were removed earlier in this run");for(const{uid:k,body:O,counted:N,fromCreate:F}of[...u].reverse()){if(_)break;try{await e.callApi("POST",`config/automation/config/${k}`,O),N&&(F?i.created--:i.updated--),s.log(`RESTORED ${k} to its previous config`)}catch(J){g=false,s.log(`RESTORE FAILED for ${k} (${Z(J)}). Previous config: ${JSON.stringify(O)}`)}}const b=o.filter(k=>k.kind==="automation"),v=o.filter(k=>k.kind!=="automation");g&&!await $n(e,b,s)&&(g=false),await d()||(g=false),g?await $n(e,v,s):s.log("KEPT this run's creates: an automation that reads them is still the new one. Nothing was deleted. Run the dry-run again.")}return i}const ol=1e3,qi=3e4,Ht=(e,t)=>e!==null&&t!==null&&Math.abs(e-t)<.05,al=(e,t)=>t.setpoint!==null?Ht(e.setpoint,t.setpoint):Ht(e.targetLow,t.targetLow)&&Ht(e.targetHigh,t.targetHigh);function Zi(e,t,s,n){return!!t&&t.entity===s&&t.mode===e.mode&&n-t.at<=qi&&!al(e,t)}function rl(e,t,s,n){return Zi(e,t,s,n)?t.setpoint!==null?{...e,setpoint:t.setpoint}:{...e,targetLow:t.targetLow,targetHigh:t.targetHigh}:e}const xn=5;function ll(e,t,s,n,i,o=true){if(!o)return{status:"noweather",label:"no weather entity"};if(i.samples<xn||!Number.isFinite(t)||t<=0){const d=Math.max(0,xn-i.samples);return{status:"learning",label:d>0?`learning \xB7 ${d} more ${d===1?"day":"days"}`:"learning"}}if(!Number.isFinite(e)||n<6)return{status:"pending",label:""};const a=Math.min(n,24)/24,l=t*a,r=l*(1+s/100),c=Math.max(.5,3*(Number.isFinite(i.scale)?i.scale:0)*a);return e>r&&e-l>c?{status:"high",label:"running high for the weather"}:{status:"normal",label:"normal for the weather"}}const Yi=1,Ut={v:Yi,w:0,st:0,sy:0,stt:0,sty:0,n:0,sc:0,ch:0,cl:0,d:"",y:0,e:0,z:0,a:"",s:""};function B(e,t=0){const s=typeof e=="number"?e:typeof e=="string"?Number(e):NaN;return Number.isFinite(s)?s:t}function cl(e){if(typeof e!="string"||!e.startsWith("{"))return{...Ut};let t;try{t=JSON.parse(e)}catch{return{...Ut}}if(!t||typeof t!="object")return{...Ut};const s=t.a;return{v:B(t.v,Yi),w:B(t.w),st:B(t.st),sy:B(t.sy),stt:B(t.stt),sty:B(t.sty),n:Math.max(0,Math.round(B(t.n))),sc:B(t.sc),ch:B(t.ch),cl:B(t.cl),d:typeof t.d=="string"?t.d:"",y:B(t.y),e:B(t.e),z:B(t.z),a:s==="spike"||s==="drift_up"||s==="drift_down"?s:"",s:typeof t.s=="string"?t.s:""}}const kn=/^([01]\d|2[0-3]):[0-5]\d$/,ae=1440;function Bt(e){const[t,s]=e.split(":").map(Number);return t*60+s}function Sn(e){if(e>=ae)return"24:00:00";const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}:00`}function En(e){const t=String(e??""),s=/^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(t);if(!s)return;const n=Number(s[1]),i=Number(s[2]);if(n===24&&i===0)return ae;if(!(n>23||i>59))return n*60+i}function oe(e){const t=Math.floor(e/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function An(e,t){return`${oe(e)}-${t>=ae?"24:00":oe(t)}`}function dl(e){for(const i of e){if(!kn.test(i.from))throw new Error(`Bad start time "${i.from}".`);const o=(i.to??"").trim();if(o&&!kn.test(o))throw new Error(`Bad end time "${o}".`);if(o&&o===i.from)throw new Error(`A daypart starting at ${i.from} must end at a different time - or leave "to" blank to run until the next daypart.`)}const t=[...e].sort((i,o)=>i.from.localeCompare(o.from)),s=new Set;for(const i of t){if(s.has(i.from))throw new Error("Two dayparts start at the same time - give each its own start.");s.add(i.from)}const n=[];for(let i=0;i<t.length;i++){const o=t[i],a=Bt(o.from),l=(o.to??"").trim();if(!l){const c=t[i+1],d=c?Bt(c.from):ae;n.push({start:a,end:d,sensor:o.sensor,row:An(a,d)});continue}const r=l==="00:00"?ae:Bt(l);if(r>a)n.push({start:a,end:r,sensor:o.sensor,row:An(a,r)});else{const c=`${oe(a)}-${oe(r)}`;n.push({start:a,end:ae,sensor:o.sensor,row:c}),n.push({start:0,end:r,sensor:o.sensor,row:c})}}n.sort((i,o)=>i.start-o.start||i.end-o.end);for(let i=1;i<n.length;i++){const o=n[i-1],a=n[i];if(a.start<o.end)throw new Error(`Dayparts overlap: ${o.row} and ${a.row}. Shorten one of them so no minute belongs to two dayparts.`)}return n.map(i=>({from:Sn(i.start),to:Sn(i.end),data:{sensor:i.sensor}}))}function ul(e){const t=[];for(const a of e??[]){const l=En(a?.from),r=En(a?.to);l===void 0||r===void 0||r<=l||t.push({start:l,end:r,sensor:String(a?.data?.sensor??"thermostat")})}t.sort((a,l)=>a.start-l.start);const s=t.find(a=>a.start===0),n=t.find(a=>a.end===ae),i=[];let o;s&&n&&s!==n&&s.sensor===n.sensor&&s.end<n.start&&(i.push({from:oe(n.start),to:oe(s.end),sensor:s.sensor}),o=s);for(const a of t)o&&(a===s||a===n)||i.push({from:oe(a.start),...a.end>=ae?{}:{to:oe(a.end)},sensor:a.sensor});return i.sort((a,l)=>a.from.localeCompare(l.from))}const hl=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function pl(e){const t={};for(const s of hl)t[s]=e;return t}const Ts={accent:"#1e88e5",accentBright:"#42a5f5",good:"#2bb673",warn:"#f59e0b",bad:"#e5484d",bg:"#1c262e",surface:"#243039",chip:"#2b3844",track:"#16202a",border:"#3d4a55",text:"#e8edf1",textDim:"#9fb0bd"},hs={cobalt:{label:"Cobalt",tokens:Ts},ember:{label:"Ember",tokens:{accent:"#f4511e",accentBright:"#ff7043",good:"#66bb6a",warn:"#ffb300",bad:"#d32f2f",bg:"#241c18",surface:"#2f2521",chip:"#3a2d27",track:"#1a1310",border:"#54413a",text:"#f2e9e4",textDim:"#b8a69b"}},forest:{label:"Forest",tokens:{accent:"#43a047",accentBright:"#66bb6a",good:"#9ccc65",warn:"#ffa000",bad:"#e53935",bg:"#18211b",surface:"#212d25",chip:"#2a382e",track:"#111813",border:"#3d4f43",text:"#e6efe8",textDim:"#9fb3a5"}},orchid:{label:"Orchid",tokens:{accent:"#7e57c2",accentBright:"#9575cd",good:"#26a69a",warn:"#ffb300",bad:"#ec407a",bg:"#1f1b2a",surface:"#292336",chip:"#342c44",track:"#161221",border:"#4a4060",text:"#eae6f2",textDim:"#a89fbd"}},"ha-default":{label:"HA Default",tokens:{accent:"var(--primary-color, #03a9f4)",accentBright:"var(--light-primary-color, var(--primary-color, #03a9f4))",good:"var(--success-color, #2bb673)",warn:"var(--warning-color, #f59e0b)",bad:"var(--error-color, #e5484d)",bg:"var(--ha-card-background, var(--card-background-color, #fff))",surface:"var(--secondary-background-color, #f0f0f0)",chip:"var(--secondary-background-color, #f0f0f0)",track:"var(--divider-color, #e0e0e0)",border:"var(--divider-color, #e0e0e0)",text:"var(--primary-text-color, #212121)",textDim:"var(--secondary-text-color, #727272)"}}},Kt="cobalt",ps=/^#[0-9a-f]{6}$/i,yt=["accent","accentBright","good","warn","bad","bg","surface","chip","track","border","text","textDim"];function zn(e){return`custom:${yt.map(t=>e[t]).join(",")}`}function fl(e){return yt.every(s=>ps.test(e[s]))?{...e}:{...Ts}}function Tn(e){const t={presetKey:Kt,tokens:hs[Kt].tokens};if(!e)return t;const s=e==="nest-blue"?Kt:e,n=hs[s];if(n)return{presetKey:s,tokens:n.tokens};if(e.startsWith("custom:")){const i=e.slice(7).split(",");if(i.length===5&&i.every(o=>ps.test(o.trim()))){const[o,a,l,r,c]=i.map(d=>d.trim().toLowerCase());return{presetKey:"custom",tokens:{...Ts,accent:o,accentBright:a,good:l,warn:r,bad:c}}}if(i.length===yt.length&&i.every(o=>ps.test(o.trim())))return{presetKey:"custom",tokens:Object.fromEntries(yt.map((a,l)=>[a,i[l].trim().toLowerCase()]))}}return t}const Gi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Dn(e){const t={};for(const s of Gi)Array.isArray(e[s])&&(t[s]=e[s]);return t}async function ml(e,t,s,n,i){const o=q(t,s,n),a=G(t,s,n);if(!mi(i))return{status:"custom",id:o};if(!e.callWS)return{status:"error",id:o,error:"Home Assistant connection unavailable."};try{const l=await e.callWS({type:"schedule/list"}),r=l.find(u=>u.id===a.split(".")[1]),c=l.find(u=>u.id===o.split(".")[1]);if(!c)return{status:"absent",id:o};if(!r)throw new Error(`the season schedule (${a}) could not be read`);const d=Bo(Dn(r),i);if(!d)return{status:"custom",id:o};if(Ko(d,Dn(c)))return{status:"unchanged",id:o};const p={type:"schedule/update",schedule_id:String(c.id),name:String(c.name??o.split(".")[1])};for(const u of Gi)p[u]=d[u]??[];return await e.callWS(p),{status:"written",id:o}}catch(l){return{status:"error",id:o,error:l instanceof Error?l.message:String(l)}}}async function qt(e,t,s){const n=[];for(const{zone:i,season:o}of s){const a=e.states[M("holiday_source",t,i)]?.state??fe;n.push(await ml(e,t,i,o,a))}return n}function Zt(e){const t=e.filter(a=>a.status==="written").length,s=e.filter(a=>a.status==="unchanged").length,n=e.filter(a=>a.status==="custom").length,i=e.filter(a=>a.status==="error");if(!t&&!s&&!n&&!i.length)return null;const o=[];return t&&o.push(`${t} holiday schedule${t===1?"":"s"} updated`),s&&o.push(`${s} unchanged`),n&&o.push(`${n} ${Q.toLowerCase()} (left as edited)`),i.length&&o.push(`${i.length} could not be synced: ${i.map(a=>a.error).join("; ")}`),o.join(", ")}const Vi=2,Ji=4;function gl(e,t=Vi,s=Ji){const n=Math.abs(e);return n<=t?"green":n<=s?"amber":"red"}function Yt(e){const t=Math.round(e*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function _l(e){const t=Math.round(e);return`${t>0?"+":""}${t}\xB0`}function yl(e,t){let s=e!=null&&e>0?e:Vi,n=t!=null&&t>0?t:Ji;return n<=s&&(n=s+1),{greenMax:s,amberMax:n}}const Xi=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function Mn(e){const[t,s]=e.split(":").map(Number);return(t??0)*60+(s??0)}function bl(e,t){let s=0;for(const n of Xi)for(const i of e[n]??[])i?.data?.mode===t&&(s+=Math.max(0,Mn(i.to)-Mn(i.from)));return s}const On=e=>typeof e=="number"&&Number.isFinite(e)?e:void 0;function Rn(e,t){const s={};let n=0;for(const i of Xi){const o=e[i];if(o){s[i]=[];for(const a of o){const l=On(a?.data?.heat_temp),r=On(a?.data?.cool_temp);if(!(!(a?.data?.mode==="off")&&(t==="heat"?l!==void 0:(t==="cool"||l!==void 0)&&r!==void 0))){n++;continue}s[i].push({from:a.from,to:a.to,data:{block:String(a.data.block??""),mode:t,...t!=="cool"?{heat_temp:l}:{},...t!=="heat"?{cool_temp:r}:{}}})}}}return{week:s,dropped:n}}function wl(e,t){const s=n=>{let i=null,o=0;for(const a of e){const l=bl(a.week,n);l>o&&(o=l,i=a.key)}return i};return s(t)??(t==="heat_cool"?null:s("heat_cool"))}function $l(e,t,s,n){const i={},o=[];for(const a of s){const l=n.map(r=>({key:String(r.key),name:r.name??String(r.key),week:e.get(G(t,a.slug,String(r.key)))})).filter(r=>!!r.week);if(l.length)for(const r of ge(a)){if(l.some(f=>f.key===r)){o.push(`${a.name} ${xe[r]}: kept the old season schedule keyed "${r}" as it is`);continue}const c=wl(l,r);if(!c)continue;const d=l.find(f=>f.key===c),p=Rn(d.week,r);(i[a.slug]??={})[r]=p.week,o.push(`${a.name} ${xe[r]}: seeded from ${d.name}`),p.dropped&&o.push(`${a.name} ${xe[r]}: ${p.dropped} row(s) dropped (no ${xe[r].toLowerCase()} temperature, or off)`);const u=e.get(q(t,a.slug,c));u&&(i[a.slug][`${r}_holiday`]=Rn(u,r).week)}}return{seedWeeks:i,notes:o}}function tt(e,t){const s=new Map;for(const o of t)o.week&&s.set(o.id,o.week);const{seedWeeks:n,notes:i}=$l(s,e.prefix,e.zones,e.seasons);return{...e,seedWeeks:n,seedNotes:i}}const vl="mzcs-apply-snapshot",Cn=["schedule","input_select","input_number","input_text","input_boolean","timer"];async function xl(e,t,s){const n=t.filter(r=>r.managed),i=n.filter(r=>!r.id.startsWith("automation:")).map(r=>r.id),o=i.length?await e.callWS({type:"config/entity_registry/get_entries",entity_ids:i}):{},a=new Map;for(const r of Cn){if(!i.some(d=>d.startsWith(`${r}.`)))continue;const c=await e.callWS({type:`${r}/list`});if(!Array.isArray(c))throw new Error(`${r}/list did not return a list`);a.set(r,c)}const l=[];for(const r of n){if(r.id.startsWith("automation:")){const u=r.id.slice(11),f=await e.callApi("GET",`config/automation/config/${u}`);if(!f||typeof f!="object")throw new Error(`${r.id} could not be read`);l.push({id:r.id,kind:r.kind,config:f});continue}const c=r.id.slice(0,r.id.indexOf(".")),d=e.states[r.id],p={state:d?.state??null,attributes:{...d?.attributes??{}}};if(Cn.includes(c)){const u=o?.[r.id]?.unique_id??r.id.slice(c.length+1),f=a.get(c)?.find(_=>_.id===u);if(!f)throw new Error(`${r.id} has no ${c} storage item "${u}"`);l.push({id:r.id,kind:r.kind,config:f,...p})}else{const u=o?.[r.id]?.config_entry_id;l.push({id:r.id,kind:r.kind,...p,...u?{config_entry_id:u}:{}})}}return{format:vl,version:1,created:(s.now??new Date).toISOString(),card_version:s.cardVersion,prefix:s.prefix,card_config:s.cardConfig,objects:l}}function kl(e,t=new Date(e.created)){const s=i=>String(i).padStart(2,"0"),n=`${t.getFullYear()}${s(t.getMonth()+1)}${s(t.getDate())}-${s(t.getHours())}${s(t.getMinutes())}${s(t.getSeconds())}`;return`mzcs-snapshot-${e.prefix}-${n}.json`}const Pe="Thermostat";function Nn(e){try{const t=JSON.parse(e??"");return t&&typeof t=="object"?t:{}}catch{return{}}}function Sl(e,t,s,n=Date.now()/1e3){const i=pt(s.room_sensors);if(!s.name)return null;const o=L(s.name),a=e.states[M("room_state",t,o)];if(!a)return null;const l=M("target_room_select",t,o),r=M("room_hold",t,o),c=Nn(a.state),d=Nn(e.states[r]?.state),p=(d.until??0)>n?d:{},u=String(c.k??"").split("|"),f=e.states[M("zone_enabled",t,o)]?.state==="on",_=f&&u.length>=3,x=e.states[s.entity],y=_?u[0]:String(x?.state??""),A=y==="heat_cool",S=x?.attributes??{},w=_?u.slice(1,-1).map(Number):(A?[S.target_temp_low,S.target_temp_high]:[S.temperature]).map(Number),C=f&&["heat","cool","heat_cool"].includes(y)&&!["off","eco","guard","noblock"].includes(c.x??"");return{selectId:l,holdId:r,selected:e.states[l]?.state??Pe,labels:new Map(i.map(I=>[I.entity,I.label])),st:c,hold:p,enabled:f,controlled:_,holds:C,mode:y,heat:y==="cool"?null:(_?p.h:null)??w[0],cool:y==="heat"?null:(_?p.c:null)??w[w.length-1]}}function El(e,t){if(!t?.controlled)return e;const s=t.mode==="heat_cool";return{...e,setpoint:s?null:t.mode==="heat"?t.heat:t.cool,targetLow:s?t.heat:null,targetHigh:s?t.cool:null}}function Ln(e){if(!e?.controlled||e.st.x==="silent"||e.st.x==="range")return"";for(const[t,s]of e.labels)if(s===e.selected)return t;return""}function Al(e,t,s,n,i){const o={h:e.hold.h??null,c:e.hold.c??null,[t]:s,until:n};if(e.mode==="heat_cool"){const a=t==="h"?s:e.heat;if((t==="c"?s:e.cool)-a<re(i).gap)return null}return JSON.stringify(o)}function In(e){const t=[],s=e.selected,n=e.st.x;if(n==="gap"&&t.push("Heat and cool targets are too close together to apply."),n==="nodata"&&t.push("Nothing to write: the schedule block has no temperature for the thermostat's mode, or the thermostat's setpoint is unreadable."),n==="limit"&&t.push("The target is outside what the thermostat can reach."),e.enabled&&!e.holds){const l={off:"The schedule block or the thermostat is off",eco:"Eco is on",guard:"The guard entity is on",noblock:"No schedule block is in force"}[n??""]??"The thermostat is not in a mode that takes a target";l&&t.push(`${l}, so + and - are unavailable.`)}if(!e.controlled)return t;n==="silent"?t.push(`${s} has not reported. Using the thermostat until it does.`):n==="range"?t.push(`${s} reads out of range. Using the thermostat.`):n==="capped"?t.push("The adjustment for this room is at its limit."):n==="error"&&t.push("The thermostat did not confirm the last change.");const i=[e.heat,e.cool].filter(a=>a!==null),o=e.st.c??[];return o.length&&o.join()!==i.join()&&t.push(`Thermostat set to ${o.join(" \xB7 ")}\xB0.`),t}const Pn=e=>e?"On":"Off";function zl(e){let t;try{t=vt(e)}catch{t=e}const s=(t.zones??[]).map(u=>{const f=U(u.room_sensors),_=f.length===0?"no room sensors":f.map(w=>`${w.name??w.entity}${w.last_seen?" (last-seen \u2713)":""}`).join(", "),x=typeof u.power_entity=="string"?u.power_entity.trim():"",y=typeof u.guard_entity=="string"?u.guard_entity.trim():"",A=x?Es(u.running):null,S=A?` \xB7 running: ${[A.power_w!=null?`${A.power_w} W`:null,A.delta_deg!=null?`${A.delta_deg}\xB0`:null,A.trend_rate!=null?`${A.trend_rate}\xB0/h`:null].filter(Boolean).join(" / ")}`:"";return{label:u.name,value:u.entity,detail:`${_}${x?` \xB7 power: ${x}`:""}${S}${y?` \xB7 guard: ${y}`:""}${Array.isArray(u.modes)?` \xB7 modes: ${u.modes.length?u.modes.join(", "):"none"}`:""}`}}),n=t.seasons??Me(),i=t.seasons===void 0,o=n.map(u=>({label:`${u.name||"(unnamed)"}${i?" (default)":""}`,value:u.default_mode,detail:`key: ${String(u.key)}`}));o.push({label:"Season switching",value:t.season_switch??"manual",detail:"Only Manual does anything today; the auto modes are the planned recommender."});const a=t.features??{},l=ze(a),r=Y(a),c=[{label:"Fan timer presets",value:a.fan_timer===void 0?"15 / 30 / 60 min (default)":a.fan_timer.length>0?`${a.fan_timer.join(" / ")} min`:"Off"},{label:"Runtime anomaly alerts",value:Pn(a.anomaly_alerts??true)},{label:"Fan guard helper",value:a.fan_guard??"none"},{label:"Standby preset stand-down",value:l===null?"Off - HA owns standby":`'${l}'${a.eco_preset===void 0?" (default)":""}`},{label:"Off-peak holidays",value:r?r.entity:"Off",...r?{detail:"which rows each zone follows is in the gear settings"}:{}},{label:"Comfort steering",value:Pn(a.steering===true)},{label:"Room-trend window (power zones)",value:Ze(a.run_trend_minutes)!==null?`${Ze(a.run_trend_minutes)} min`:`${ft} min (default)`}],d=me(t.display),p=[{label:"Last-seen age on room rows",value:d.lastSeen},{label:"Ageing threshold",value:`${d.ageingMs/6e4} min${d.ageingMs===Qn*6e4&&t.display?.ageing_minutes===void 0?" (default)":""}`},{label:"Stale after",value:`${d.staleMs/36e5} h${d.staleMs===vs*36e5&&t.display?.stale_hours===void 0?" (default)":""}`},{label:"Entity prefix",value:t.prefix??"climate"},{label:"Temperature units",value:t.units==="C"||t.units==="F"?`\xB0${t.units}`:"Home Assistant's (default)"},{label:"Weather entity",value:t.weather_entity??"none - outdoor tracking and learning off"}];return[{key:"zones",label:"Zones & Rooms",rows:s},{key:"seasons",label:"Seasons",rows:o},{key:"features",label:"Features",rows:c},{key:"display",label:"Display & Advanced",rows:p}]}const Tl=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],Fn={fan_timer:"helper",room_override_timer:"helper",target_room_select:"helper",room_state:"helper",room_hold:"helper",steer_target:"helper",applied_block_marker:"helper",zone_enabled:"helper",theme:"helper",k_factor:"helper",season_select:"helper",season_mode:"helper",season_confirm_days:"helper",season_dwell_days:"helper",dev_green_max:"helper",dev_amber_max:"helper",runtime_alert_margin:"helper",runtime_alert_days:"helper",runtime_learn_days:"helper",cdd_base:"helper",override_minutes:"helper",steer_min_setpoint:"helper",steer_max_setpoint:"helper",steer_max_offset:"helper",off_peak_offset:"helper",off_peak_paused_on:"helper",running_sensor:"template_sensor",runtime_mirror:"template_sensor",expected_runtime:"template_sensor",runtime_expected:"template_sensor",runtime_model:"helper",next_block_sensor:"template_sensor",outdoor_temp_sensor:"template_sensor",outdoor_daily_mean:"stats_sensor",runtime_today:"stats_sensor",zone_schedule:"schedule",zone_holiday_schedule:"schedule",sensor_schedule:"schedule",holiday_source:"helper",room_temp:"template_sensor",room_trend:"stats_sensor",run_power_w:"helper",run_delta_deg:"helper",run_trend_rate:"helper"};async function st(e,t){if(!e.callWS)return[];try{const s=await e.callWS({type:`${t}/list`});return Array.isArray(s)?s:[]}catch(s){throw new Error(`Could not read the ${t} list from Home Assistant: ${s instanceof Error?s.message:String(s)}`)}}const Dl=new Set(["template","history_stats","statistics"]);async function Ml(e,t){const s=new Map;if(!e.callWS||t.size===0)return s;try{const n=await e.callWS({type:"config_entries/get"});if(!Array.isArray(n))return s;for(const i of n)typeof i?.entry_id=="string"&&t.has(i.entry_id)&&typeof i.domain=="string"&&i.domain&&s.set(i.entry_id,i.domain)}catch{}return s}async function jn(e,t){const s=new Map;if(!e.callWS||t.length===0)return s;try{const n=await e.callWS({type:"config/entity_registry/get_entries",entity_ids:t});for(const[i,o]of Object.entries(n??{}))o&&s.set(i,{labels:o.labels??[],...typeof o.unique_id=="string"&&o.unique_id?{uniqueId:o.unique_id}:{},...typeof o.config_entry_id=="string"&&o.config_entry_id?{configEntryId:o.config_entry_id}:{}})}catch{}return s}async function Ol(e,t){const s={read:false,zones:[],schedules:new Set};if(!e.callApi)return s;try{const n=await e.callApi("GET",`config/automation/config/${t}_mzcs_engine`),i=new Set,o=new Set,a=new Set,l=new Set,r=d=>{if(Array.isArray(d)){d.forEach(r);return}if(d&&typeof d=="object"){const p=d,u=p.repeat;if(u&&Array.isArray(u.for_each))for(const _ of u.for_each){const x=_?.zone;if(typeof x!="string"||!/^[a-z0-9_]+$/.test(x))continue;i.add(x);const y=_.modes;if(Array.isArray(y))for(const A of y)te.includes(A)&&(a.add(`schedule.${t}_${x}_${A}`),a.add(`schedule.${t}_${x}_${A}_holiday`))}const f=p.variables?.season;if(typeof f=="string"&&f.includes(".get("))for(const _ of f.matchAll(/: '([a-z0-9_]+)'/g))o.add(_[1]);if(p.trigger==="state"&&Array.isArray(p.entity_id))for(const _ of p.entity_id)typeof _=="string"&&_.startsWith(`schedule.${t}_`)&&l.add(_);Object.values(p).forEach(r)}};r(n);for(const d of i)for(const p of o)a.add(`schedule.${t}_${d}_${p}`),a.add(`schedule.${t}_${d}_${p}_holiday`);const c=new Set([...l].filter(d=>a.has(d)));return{read:true,zones:[...i],schedules:c}}catch{return s}}async function Rl(e,t,s,n){n=[...new Set([...te,...n])];const i=[],o=new Set;for(const E in e.states){const $=Ke(E,t,s,n);if(!$)continue;const g=Fn[$.cls];g&&(i.push({id:E,kind:g}),o.add(E))}const a=(E,$)=>{o.has(E)||(i.push({id:E,kind:$}),o.add(E))},l=await Ol(e,t);for(const E of l.schedules)e.states[E]&&a(E,"schedule");const r=l.zones.filter(E=>!s.includes(E));if(r.length)for(const E in e.states){const $=Ke(E,t,r,n);$?.zone&&a(E,Fn[$.cls])}const[c,d,p,u,f]=await Promise.all([st(e,"timer"),st(e,"input_select"),st(e,"input_number"),st(e,"schedule"),jn(e,i.map(E=>E.id))]),_=(E,$)=>{const g=new Map;for(const b of E)b.id&&g.set(`${$}.${b.id}`,b);return g},x=new Map([..._(c,"timer"),..._(d,"input_select"),..._(p,"input_number"),..._(u,"schedule")]),y=[];for(const E of i){const $=f.get(E.id)?.uniqueId,g=E.id.slice(0,E.id.indexOf(".")),b=$?x.get(`${g}.${$}`):x.get(E.id),v=e.states[E.id];let k={},O;if(E.id.startsWith("input_number.")&&b){const N=b.unit_of_measurement;k={name:b.name,min:b.min,max:b.max,step:b.step,...N!=null?{unit:N}:{}}}else if(E.id.startsWith("input_select.")&&b)k={name:b.name,options:b.options};else if(E.id.startsWith("timer.")&&b)k={name:b.name,restore:b.restore??false};else if(E.id.startsWith("schedule.")&&b)k={name:b.name},O=Object.fromEntries(Tl.filter(N=>Array.isArray(b[N])).map(N=>[N,b[N]]));else if(E.id.startsWith("input_text.")&&v){const N=v.attributes.max;k={name:v.attributes.friendly_name??E.id,...typeof N=="number"&&Number.isFinite(N)?{max:N}:{}}}else v&&(k={name:v.attributes.friendly_name??E.id});y.push({id:E.id,kind:E.kind,spec:k,managed:(f.get(E.id)?.labels??[]).includes(ss),...O?{week:O}:{}})}const A=new Set;for(const E of y)if((E.kind==="template_sensor"||E.kind==="stats_sensor")&&E.managed){const $=f.get(E.id)?.configEntryId;$&&A.add($)}const S=await Ml(e,A);for(const E of y){if(E.kind!=="template_sensor"&&E.kind!=="stats_sensor")continue;const $=f.get(E.id)?.configEntryId,g=$?S.get($):void 0;g!==void 0&&(E.foreignEntry=!Dl.has(g))}const w=[];for(const E in e.states){if(!E.startsWith("automation."))continue;const $=e.states[E];if(!$)continue;const g=$.attributes.id;typeof g=="string"&&g.startsWith(`${t}_mzcs_`)&&w.push({cfgId:g,entityId:E,alias:String($.attributes.friendly_name??g)})}const[C,I]=await Promise.all([Promise.all(w.map(async({cfgId:E})=>{if(!e.callApi)return{sig:"unknown",pristine:void 0};try{const $=await e.callApi("GET",`config/automation/config/${E}`),g=ie($?.description);return{sig:g??"unknown",pristine:g?De($)===g:false}}catch{return{sig:"unknown",pristine:void 0}}})),jn(e,w.map(E=>E.entityId))]);return w.forEach(({cfgId:E,entityId:$,alias:g},b)=>{y.push({id:`automation:${E}`,kind:"automation",spec:{alias:g,sig:C[b].sig},managed:(I.get($)?.labels??[]).includes(ss),pristine:C[b].pristine})}),y}var Cl=Object.defineProperty,Nl=Object.getOwnPropertyDescriptor,D=(e,t,s,n)=>{for(var i=n>1?void 0:n?Nl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&Cl(t,s,i),i};const Ll=[["accent","--mzcs-accent"],["accentBright","--mzcs-accent-bright"],["good","--mzcs-good"],["warn","--mzcs-warn"],["bad","--mzcs-bad"],["bg","--mzcs-bg"],["surface","--mzcs-surface"],["chip","--mzcs-chip"],["track","--mzcs-track"],["border","--mzcs-border"],["text","--mzcs-text"],["textDim","--mzcs-text-dim"]],Il=[{key:"bg",label:"Card background"},{key:"surface",label:"Panels (hero / rows)"},{key:"chip",label:"Buttons and chips"},{key:"track",label:"Tracks and wells"},{key:"border",label:"Borders"},{key:"text",label:"Text"},{key:"textDim",label:"Muted text"},{key:"accent",label:"Accent (cooling / active)"},{key:"accentBright",label:"Accent bright (today / highlights)"},{key:"good",label:"Good (eco / normal)"},{key:"warn",label:"Warn (heat / season / high)"},{key:"bad",label:"Alert (out of range)"}];function Pl(e,t,s){return!s.some(n=>n.name&&j(e,M("zone_enabled",t,L(n.name))))}const Fl=["fan_timer","running_sensor","runtime_today","runtime_expected","runtime_model","runtime_mirror","applied_block_marker","zone_enabled","room_trend","target_room_select","room_state","room_hold","sensor_schedule","holiday_source"],jl=["season_select","theme","off_peak_paused_on","outdoor_daily_mean"],Wn=[{cls:"dev_green_max",label:"Room deviation \xB7 green up to (\xB0)"},{cls:"dev_amber_max",label:"Room deviation \xB7 amber up to (\xB0)"},{cls:"runtime_alert_margin",label:"Runtime alert margin (%)"},{cls:"runtime_learn_days",label:"Runtime learn window (days)"},{cls:"run_power_w",label:"Running \xB7 power above (W)"},{cls:"run_delta_deg",label:"Running \xB7 room past setpoint (\xB0)"},{cls:"run_trend_rate",label:"Running \xB7 room moving at least (\xB0/h)"},{cls:"steer_max_offset",label:"Room control \xB7 largest correction (\xB0)"}];function nt(e,t,s){const n=s>t?Math.max(0,Math.min(1,(e-t)/(s-t))):.5,i=[41,121,230],o=[226,122,49];return`rgb(${i.map((a,l)=>Math.round(a+(o[l]-a)*n)).join(",")})`}function Hn(e){const[t,s]=e.split(":");let n=Number(t);const i=n>=12?"PM":"AM";return n=n%12===0?12:n%12,`${n}:${s} ${i}`}const Un={all:"Every day",wd:"Weekdays",we:"Weekend"};function Wl(e,t){const s=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"})),n=document.createElement("a");n.href=s,n.download=e,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(s),3e4)}const Hl={heat:"Heat",cool:"Cool",heat_cool:"Heat\xB7Cool",off:"Off",auto:"Auto",dry:"Dry",fan_only:"Fan only"};function Ul(e){const t=Hl[e];if(t)return t;const s=e.replace(/_/g," ").trim();return s?s.charAt(0).toUpperCase()+s.slice(1):e}console.info(`%c ${Jn} %c v${Vt}`,"background:var(--mzcs-accent);color:#fff;padding:2px 6px;border-radius:4px 0 0 4px;","background:#243039;color:#fff;padding:2px 6px;border-radius:0 4px 4px 0;");let z=class extends ke{constructor(){super(...arguments),this._zoneIndex=0,this._nest={view:"home",sel:"",sheet:"",page:"",fanDur:15},this._ctrlOpen=false,this._setupOpen=false,this._schedOpen=false,this._schedName="",this._schedBusy=false,this._schedDrafts=new Map,this._schedEdited=new Set,this._schedTarget="season",this._holidayAckTick=0,this._rtOpen=false,this._rtRange=10,this._rtDayErr=new Map,this._rtDaysOpen=new Set,this._rtDayLoading=new Set,this._rtDayCache=new Map,this._dryRunning=false,this._cwScanning=false,this._execConfirm=false,this._execRunning=false,this._execLog=[],this._tdArmed=false,this._tdRunning=false,this._setupTab="zones",this._tdAsk=false,this._tdConfirm="",this._diagTextHasIds=false,this._diagIds=false,this._objectsLoading=false,this._configTab="zones",this._renderedMinute=-1,this._schedTab="temp",this._ns=Ft,this._setPending=null,this._nsChain=Promise.resolve(),this._dpSaving=false,this._dpNonUniform=false,this._dpDirty=false}setConfig(e){const t=vt(e);this._config=t,this._zoneIndex>=Math.max(t.zones.length,1)&&(this._zoneIndex=0),this._dryRun=void 0,this._diagText=void 0,this._diagTextHasIds=false,this._dryRunKind=void 0,this._cwScan=void 0,this._cwError=void 0,this._cwScannedFor=void 0,this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._objectsLoadedFor=void 0}static async getConfigElement(){return await Promise.resolve().then(()=>Zl),document.createElement(Xn)}static getStubConfig(){return{prefix:"climate",zones:[]}}getCardSize(){return 6}get _prefix(){return this._config?.prefix??"climate"}_zone(){return this._config?.zones[this._zoneIndex]}_roomControl(e){return this.hass?Sl(this.hass,this._prefix,e):null}_summary(e){const t=this._roomControl(e),s=El(Ot(this.hass,e.entity),t);return t?.enabled?s:rl(s,this._setPending,e.entity,Date.now())}_queueSet(e,t,s){this._setPending&&!this._setPending.sent&&this._setPending.entity!==e&&this._sendSet(),this._setPending={entity:e,mode:t,...s,at:Date.now()},this.requestUpdate(),clearTimeout(this._setTimer),this._setTimer=setTimeout(()=>this._sendSet(),ol)}_sendSet(){clearTimeout(this._setTimer);const e=this._setPending;if(!e||e.sent||!this.hass)return;const t=this._config?.zones.find(i=>i.entity===e.entity);if(!t||this._roomControl(t)?.enabled||Ot(this.hass,e.entity).mode!==e.mode){this._setPending=null,this.requestUpdate();return}const s={...e,at:Date.now(),sent:true};this._setPending=s,setTimeout(()=>this.requestUpdate(),qi+100),(e.setpoint!=null?Ja(this.hass,e.entity,e.setpoint):this.hass.callService("climate","set_temperature",{entity_id:e.entity,target_temp_low:e.targetLow,target_temp_high:e.targetHigh})).catch(()=>{this._setPending===s&&(this._setPending=null,this.requestUpdate())})}_nudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint==null)return;const i=this.hass.states[t.entity]?.attributes,o=qa(n.setpoint+e,n.setpoint,i?.min_temp,i?.max_temp);if(o!==n.setpoint){if(s?.enabled)return s.holds?this._hold(t,s,s.mode==="heat"?"h":"c",o):void 0;this._queueSet(t.entity,n.mode,{setpoint:o,targetLow:null,targetHigh:null})}}_hold(e,t,s,n){const i=Al(t,s,n,this._nextChange(e),this._units());i!==null&&this.hass.callService("input_text","set_value",{entity_id:t.holdId,value:i})}_nextChange(e){const t=this._activeSeasonKey()??"",s=L(e.name),n=this._inForce(e).holidayRows?q(this._prefix,s,t):G(this._prefix,s,t),i=Date.parse(String(this.hass?.states[n]?.attributes.next_event??""));return Math.floor((Number.isFinite(i)?i:Date.now()+12*36e5)/1e3)}_pickRoom(e,t){this.hass?.callService("input_select","select_option",{entity_id:e.selectId,option:t})}_roomOk(e,t){const s=this.hass?.states[e.entityId],n=s?.last_reported??s?.last_updated,i=e.ageMs??(n?Math.max(0,t-Date.parse(n)):void 0);return!e.stale&&Do(e.temp,i,this._units())}_provisionInput(){const e=this._config,t=e.seasons??Me(),s=To(e.zones.map(n=>L(n.name)));return ia({...e,prefix:this._prefix,seasons:t,units:Hs(e)},s,L)}_units(){return Hs(this._config)}_metricHint(){return this._config?.units===void 0&&xo(this.hass?.config?.unit_system?.temperature)}_fetchExistingFor(e){return Rl(this.hass,e.prefix,e.zones.map(t=>t.slug),e.seasons.map(t=>String(t.key)))}async _runDryRun(){if(!(!this.hass||this._dryRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e);this._dryRun=be(Le(tt(e,t)),t),this._dryRunKind="setup",this._execConfirm=false,this._execResult=void 0,this._execLog=[],this._tdArmed=false}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}this._runCompetingScan()}}_cwKey(){const e=(this._config?.zones??[]).filter(t=>t.entity);return e.length===0?null:`${this._prefix}|${e.map(t=>t.entity).join(",")}`}async _runCompetingScan(e=false){if(!this.hass||!this._config||this._cwScanning)return;const t=this._config.zones.filter(i=>i.entity),s=this._cwKey();if(!s||!e&&this._cwScannedFor===s&&this._cwScan)return;this._cwScanning=true,this._cwError=void 0;let n=false;try{const i=await sr(this.hass,this._prefix,ss,t);this._cwKey()===s?(this._cwScan=i,this._cwScannedFor=s):n=true}catch(i){this._cwScan=void 0,this._cwScannedFor=void 0,this._cwKey()===s?this._cwError=i instanceof Error?i.message:String(i):n=true}finally{this._cwScanning=false}n&&this._runCompetingScan()}async _armTeardown(){if(!(!this.hass||this._dryRunning||this._tdRunning)){this._dryRunning=true,this._dryRunError=void 0;try{const e=this._provisionInput(),t=await this._fetchExistingFor(e),s=be([],t),n={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(s.delete.sort((i,o)=>(n[i.kind]??9)-(n[o.kind]??9)),!this._tdAsk||this._setupTab!=="danger"||!this._setupOpen)return;this._dryRun=s,this._dryRunKind="teardown",this._tdArmed=true,this._execConfirm=false,this._execResult=void 0,this._execLog=[]}catch(e){this._dryRunError=e instanceof Error?e.message:String(e)}finally{this._dryRunning=false}}}async _runTeardown(){const e=this.hass,t=this._config,s=this._dryRunKind==="teardown"?this._dryRun:void 0;if(!(!e||!t||!s||this._tdRunning)&&this._tdConfirm.trim()===this._prefix){if(this._tdConfirm="",!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._tdRunning=true,this._tdArmed=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="danger"||this._config!==t||this._dryRun!==s){this._execLog=["Teardown cancelled: the panel changed while the registry was being read. Arm it again."];return}const o=be([],i),a={automation:0,template_sensor:1,stats_sensor:1,schedule:2,helper:3};if(o.delete.sort((c,d)=>(a[c.kind]??9)-(a[d.kind]??9)),Ge(o)!==Ge(s)){this._dryRun=o,this._dryRunKind="teardown",this._tdArmed=true,this._tdRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed list and confirm again."];return}for(const c of n.zones){const d=M("zone_enabled",n.prefix,c.slug);if(j(e,d))try{await e.callService("input_boolean","turn_off",{entity_id:d}),this._execLog=[...this._execLog,`Disabled scheduling for ${c.name}`]}catch{this._execLog=[...this._execLog,`NOTE: could not disable ${d}`]}}const l=await _t(e,o,bn(n,c=>{this._execLog=[...this._execLog,c]}));this._execResult=l;const r=await this._fetchExistingFor(n);this._dryRun=be(Le(tt(n,r)),r),this._dryRunKind="setup"}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._tdRunning=false}}}async _runApply(){const e=this.hass,t=this._config,s=this._dryRun;if(!(!e||!t||!s||this._execRunning)){if(!e.callWS||!e.callApi){this._execLog=["This HA frontend session does not expose the required APIs (callWS/callApi)."];return}this._execRunning=true,this._execConfirm=false,this._execLog=[];try{const n=this._provisionInput(),i=await this._fetchExistingFor(n);if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=["Apply cancelled: the panel changed while the registry was being read. Run the dry-run again."];return}const o=tt(n,i),a=be(Le(o),i);if(Ge(a)!==Ge(s)){this._dryRun=a,this._dryRunKind="setup",this._execRunning=false,this._execLog=["The registry changed since this preview was made. Review the refreshed plan and apply again."];return}if(a.update.length||a.delete.length){try{const c=await xl(e,i,{prefix:n.prefix,cardVersion:Vt,cardConfig:t}),d=kl(c);Wl(d,c),this._execLog=[`Snapshot downloaded: ${d} (${c.objects.length} objects). Keep it until a dry-run is all Unchanged.`]}catch(c){this._execLog=[`Apply refused: the pre-Apply snapshot could not be built or downloaded (${c instanceof Error?c.message:String(c)}). Nothing was changed.`];return}if(!this._setupOpen||this._setupTab!=="setup"||this._config!==t||this._dryRun!==s){this._execLog=[...this._execLog,"Apply cancelled: the panel changed while the snapshot was being read. Run the dry-run again."];return}}if(a.create.some(c=>c.kind==="schedule"))for(const c of o.seedNotes)this._execLog=[...this._execLog,`Seed: ${c}`];const l=await _t(e,a,bn(n,c=>{this._execLog=[...this._execLog,c]}));if(this._execResult=l,l.ok){const c=await this._syncAllHolidays("Holiday schedules");c&&(this._execLog=[...this._execLog,`Holiday schedules synced: ${c}`])}const r=await this._fetchExistingFor(n);this._dryRun=be(Le(tt(n,r)),r)}catch(n){this._execLog=[...this._execLog,`ERROR: ${n instanceof Error?n.message:String(n)}`]}finally{this._execRunning=false}}}_resetDangerState(){this._tdAsk=false,this._tdArmed=false,this._tdConfirm="",this._dryRunKind==="teardown"&&(this._dryRun=void 0,this._dryRunKind=void 0)}_setSetupTab(e){e!==this._setupTab&&(this._resetDangerState(),this._execConfirm=false,this._setupTab=e,e==="objects"&&this._loadObjects(),e==="zones"&&this._syncAllHolidays("Drift check"))}_openSetup(){this._setupOpen=true,this._setupTab="zones",this._syncAllHolidays("Drift check")}_closeSetup(){this._resetDangerState(),this._execConfirm=false,this._setupOpen=false}async _loadObjects(e=false){if(!this.hass||this._objectsLoading)return;const t=`${this._prefix}|${(this._config?.zones??[]).map(s=>s.name).join(",")}`;if(!(!e&&this._objectsLoadedFor===t&&this._objects)){this._objectsLoading=true,this._objectsError=void 0;try{const s=this._provisionInput(),n=await this._fetchExistingFor(s),i=Le(s),o=new Map(n.map(r=>[r.id,r])),a=new Set(i.map(r=>r.id)),l=i.map(r=>{const c=o.get(r.id),d=c?c.managed?c.pristine===false?"customized":"managed":"unmanaged":"missing";return{id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:d}});for(const r of n)r.managed&&!a.has(r.id)&&l.push({id:r.id,kind:r.kind,name:String(r.spec.name??r.spec.alias??r.id),status:"extra"});this._objects=l,this._objectsLoadedFor=t}catch(s){this._objectsError=s instanceof Error?s.message:String(s)}finally{this._objectsLoading=false}}}_renderSetup(){const e=this._setupTab,t={zones:"Settings",appearance:"Appearance",advanced:"Advanced",setup:"Setup and health",objects:"Objects and diagnostics",config:"Card configuration",danger:"Remove everything"},s=e==="appearance"||e==="advanced"?"zones":"advanced",n=(i,o,a)=>h`
      <button class="setrow ${i==="danger"?"danger":""}" @click=${()=>this._setSetupTab(i)}>
        <span><span class="l">${o}</span><span class="d">${a}</span></span>
        <span aria-hidden="true">›</span>
      </button>
    `;return h`
      <div class="setup">
        <div class="setuphead">
          ${e==="zones"?m:h`<button class="chip" aria-label="Back" @click=${()=>this._setSetupTab(s)}>‹</button>`}
          <p class="setup-title">${t[e]}</p>
          <button class="chip" @click=${()=>this._closeSetup()}>Close</button>
        </div>
        ${e==="zones"?h`
              ${this._renderZonesTab()}
              ${this._config&&rn(this._config)?h`<p class="setline">Airwave: managed on the thermostat</p>`:m}
              ${n("appearance","Appearance","Theme presets and colours")}
              ${n("advanced","Advanced","Limits, setup and health, configuration, remove")}
            `:m}
        ${e==="advanced"?h`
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
    `}_renderConfigTab(){if(!this._config)return m;const e=zl(this._config),t=e.find(s=>s.key===this._configTab)??e[0];return h`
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
              ${s.detail?h`<p class="cfgdetail">${s.detail}</p>`:m}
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
        ${this._dryRunError?h`<p class="setup-err">${this._dryRunError}</p>`:m}
        ${this._renderCompetingWriters()}
        ${e?h`
              <div class="planwrap">
                ${[["Create",e.create,""],["Adopt",e.adopt,""],["Update",e.update,""],["Delete",e.delete,"del"],["Unchanged",e.noop,"quiet"]].map(([t,s,n])=>h`
                    <p class="plan-h ${n}">${t} (${s.length})</p>
                    ${s.length>0&&t!=="Unchanged"?h`<ul class="plan-list ${n}">
                          ${s.map(i=>h`<li>${i.id}</li>`)}
                        </ul>`:t==="Unchanged"&&s.some(i=>"kept"in i&&i.kept)?h`<ul class="plan-list ${n}">
                            ${s.filter(i=>"kept"in i&&i.kept).map(i=>h`<li>${i.id} · kept (${"kept"in i?i.kept:""})</li>`)}
                          </ul>`:m}
                  `)}
              </div>
              ${this._renderApply(e)}
            `:m}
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
      `;const e=this._cwScan;if(!e)return m;const t=h`
      <button class="chip" .disabled=${this._cwScanning} @click=${()=>void this._runCompetingScan(true)}>
        Re-scan
      </button>
    `,s=[`Scanned ${e.scanned} automation${e.scanned===1?"":"s"} and scripts`,e.skippedOwn>0?`, excluding ${e.skippedOwn} of this card's own`:"",e.blueprints>0?`. ${e.blueprints} blueprint automation${e.blueprints===1?" was":"s were"} checked by ${e.blueprints===1?"its":"their"} configured inputs only`:"",e.unreadable>0?`. ${e.unreadable} could not be read (automations and scripts defined in YAML are not readable here)`:"",e.capped?". Coverage was capped, so some were not scanned":"",e.degraded?". Area matching was reduced for this scan (a registry read failed)":"",". Scenes and systems outside Home Assistant automations (Node-RED, vendor apps) are not scanned."].join(""),n=e.conflicts.length===0&&e.notes.length===0,i=n&&!e.capped&&e.unreadable===0&&!e.degraded&&e.blueprints===0;return h`
      <div class="cwwrap">
        ${i?h`<p class="cw-h ok">No automation or script writes to these thermostats.</p>`:m}
        ${n&&!i?h`<p class="cw-h ok">
              No conflicts found among what could be checked - but coverage was partial, see below.
            </p>`:m}
        ${e.conflicts.length>0?h`
              <p class="cw-h bad">Something else also writes to these thermostats (${e.conflicts.length})</p>
              <p class="setup-sub">
                These will fight the schedule engine. The symptom is setpoints that appear to change
                themselves at odd times. Turn them off, delete them, or narrow them so they no
                longer target a scheduled zone. Rows stay listed while the automation exists - a
                disabled one is marked "currently off", because one toggle re-arms it.
              </p>
              <ul class="cw-list">${e.conflicts.map(o=>this._cwRow(o))}</ul>
            `:m}
        ${e.notes.length>0?h`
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
          `:m}
      ${this._tdAsk&&!this._tdArmed?h`
            <p class="setup-sub"><strong>Are you sure?</strong> Nothing is deleted yet - the next
            step shows you the exact list first.</p>
            <div class="applyrow">
              <button class="chip danger" .disabled=${n} @click=${()=>void this._armTeardown()}>
                Yes, show me what will be deleted
              </button>
              <button class="chip" @click=${()=>this._resetDangerState()}>Cancel</button>
            </div>
          `:m}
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
          `:m}
      ${this._tdRunning?h`<p class="setup-sub">Removing…</p>`:m}
      ${this._execLog.length>0&&(this._tdRunning||this._tdArmed===false)?h`<ul class="plan-list exec-log">
            ${this._execLog.map(i=>h`<li>${i}</li>`)}
          </ul>`:m}
    `}_buildDiag(){const e=this.hass,t=this._config;if(!e||!t)return;const s=(t.zones??[]).map((i,o)=>{const a=M("zone_enabled",this._prefix,L(i.name));return{zone:i.name,index:o,state:j(e,a)?e.states[a]?.state??"unknown":"not provisioned"}}),n=this._dryRun;this._diagText=pa({cardVersion:Vt,haVersion:e.config?.version,userAgent:typeof navigator<"u"?navigator.userAgent:void 0,config:t,plan:n?{create:n.create.length,adopt:n.adopt.length,update:n.update.length,delete:n.delete.length,noop:n.noop.length}:null,planKind:this._dryRunKind,objectStatuses:this._objects?this._objects.map(i=>i.status):null,zoneEnabled:s,activeSeason:e.states[R("season_select",this._prefix)]?.state,identifiers:this._diagIds}),this._diagTextHasIds=this._diagIds,this._diagStatus=void 0}async _copyDiag(e){const t=this._diagText??"";try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t),this._diagStatus="copied";return}}catch{}e.readOnly=false,e.focus(),e.setSelectionRange(0,t.length),e.readOnly=true,this._diagStatus="selected"}_renderObjectsTab(){const e=this._objects,t=[{label:"Schedules",kinds:["schedule"]},{label:"Helpers",kinds:["helper"]},{label:"Sensors",kinds:["template_sensor","stats_sensor"]},{label:"Automations",kinds:["automation"]}],s={managed:{label:"Managed",cls:"ok",hint:"Created and managed by this card."},missing:{label:"Missing",cls:"warn",hint:"Expected but not present - run Apply in Setup and health."},customized:{label:"Customized",cls:"warn",hint:"You edited this - the card will never overwrite or delete it."},unmanaged:{label:"Unmanaged",cls:"warn",hint:"Matches this naming scheme but is not labeled - Apply would adopt it."},extra:{label:"Not in config",cls:"del",hint:"Managed but no longer in your config - Apply would delete it."}};return h`
      <p class="setup-sub">
        Everything this card creates and manages, all labeled <code>mzcs</code> in Home
        Assistant. Read-only - tap a row to open it.
      </p>
      <button class="chip" .disabled=${this._objectsLoading} @click=${()=>void this._loadObjects(true)}>
        ${this._objectsLoading?"Reading registry\u2026":"Refresh"}
      </button>
      ${this._objectsError?h`<p class="setup-err">${this._objectsError}</p>`:m}
      ${e?h`
            ${t.map(n=>{const i=e.filter(o=>n.kinds.includes(o.kind));return i.length===0?m:h`
                <p class="plan-h">${n.label} (${i.length})</p>
                ${i.map(o=>{const a=s[o.status];return h`
                    <div class="objrow" title=${a.hint} @click=${()=>this._moreInfo(o.id)}>
                      <span class="objname">${o.name}</span>
                      <span class="objid">${o.id.replace(/^automation:/,"automation.")}</span>
                      <span class="objstat ${a.cls}">${a.label}</span>
                    </div>
                  `})}
              `})}
          `:this._objectsLoading?m:h`<p class="setup-sub">Nothing loaded yet.</p>`}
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
                </p>`:m}
            ${this._diagTextHasIds?h`<p class="setup-err">
                  This report now contains your entity ids and the names of your zones and rooms.
                </p>`:m}
          `:m}
    `}_moreInfo(e){if(e.startsWith("automation:")){const t=e.slice(11),s=this.hass;let n;if(s){for(const i in s.states)if(i.startsWith("automation.")&&s.states[i]?.attributes.id===t){n=i;break}}if(!n)return;e=n}this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:true,composed:true}))}_renderApply(e){const t=sa(e).length,s=this._execResult;return h`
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
            `:m}
      ${this._execRunning?h`<p class="setup-sub">Applying…</p>`:m}
      ${this._execLog.length>0?h`<ul class="plan-list exec-log">
            ${this._execLog.map(n=>h`<li>${n}</li>`)}
          </ul>`:m}
      ${s?h`<p class="setup-sub ${s.ok?"":"setup-err"}">
            ${s.ok?`Done - ${s.created} created, ${s.adopted} adopted, ${s.updated} updated, ${s.deleted} deleted${s.skipped?`, ${s.skipped} kept as-is`:""}. The plan above has been re-verified against the live registry.`:"Apply failed - created objects from this run were rolled back. See the log above."}
          </p>`:m}
    `}_renderZonesTab(){const e=this.hass;if(!e)return m;if(!e.states[R("season_select",this._prefix)]&&Pl(e,this._prefix,this._config?.zones??[]))return h`<p class="setup-sub">Zone switches appear here once the card is provisioned.</p>`;const s=(this._config?.zones??[]).map(o=>{const a=L(o.name);return{name:o.name,enableId:M("zone_enabled",this._prefix,a),markerId:M("applied_block_marker",this._prefix,a),rooms:this._config?.features?.steering===true&&pt(o.room_sensors).length>0}}).filter(o=>j(e,o.enableId)),n=s.length>0&&s.every(o=>e.states[o.enableId]?.state==="on"),i=s.some(o=>e.states[o.enableId]?.state==="on");return h`
      ${s.length>0?h`
            <div class="managerow master">
              <span>Card control · all zones</span>
              <button
                class=${n?"chip togg on":"chip togg"}
                @click=${()=>{for(const o of s)en(e,o.enableId,o.markerId,!i)}}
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
                    @click=${()=>void en(e,o.enableId,o.markerId,!a)}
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
          `:m}
      ${this._metricHint()?h`<p class="muted" style="font-size:11px;margin:6px 0 2px;">
            Your Home Assistant is set to °C, but this card provisions in °F (the default). To
            get Celsius helpers, set Temperature units to °C in the card editor (Advanced) and
            re-apply; the degree-valued helpers are re-ranged and their current values clamped.
          </p>`:m}
      ${this._renderHolidaySection()}
    `}_holidayAckKey(){return`mzcs:${this._prefix}:holiday_ack_season`}_seasonReminder(){const e=this.hass,t=this._config;if(!e||!t||!Y(t.features))return null;const s=e.states[R("season_select",this._prefix)]?.state;if(!s||s==="unknown"||s==="unavailable")return null;this._holidayAckTick;let n=null;try{if(n=localStorage.getItem(this._holidayAckKey()),n===null)return localStorage.setItem(this._holidayAckKey(),s),null}catch{return null}if(n===s)return null;const i=t.zones.filter(o=>o.name).map(o=>({name:o.name,source:this._holidaySource(o)??""})).filter(o=>o.source);return i.length?{season:s,zones:i}:null}_dismissSeasonReminder(){const e=this.hass?.states[R("season_select",this._prefix)]?.state;try{e&&localStorage.setItem(this._holidayAckKey(),e)}catch{}this._holidayAckTick++}_renderSeasonReminder(){const e=this._seasonReminder();return e?h`<div class="reminder">
      The season changed to <b>${e.season}</b>. Double-check what each zone follows on
      an off-peak holiday:
      ${e.zones.map(t=>h`<span class="remzone">${t.name} · ${t.source}</span>`)}
      <button class="chip" @click=${()=>this._dismissSeasonReminder()}>Got it</button>
    </div>`:m}async _setHolidaySource(e,t){const s=this.hass;if(!s||!e.name)return;const n=M("holiday_source",this._prefix,L(e.name));if(s.states[n]?.state===Q&&t!==Q&&!this._confirmLeaveCustom(e,t)){this.requestUpdate();return}try{await Qs(s,n,t)}catch(d){this._holidayNotice=`Could not change ${e.name}: ${K(d)}`;return}const i=(this._config?.seasons??Me()).map(d=>String(d.key)),o=L(e.name),a={...s,states:{...s.states,[n]:{state:t,attributes:s.states[n]?.attributes??{}}}},l=await qt(a,this._prefix,i.map(d=>({zone:o,season:d}))),r=Zt(l.filter(d=>d.status!=="unchanged"));this._holidayNotice=r?`${e.name} now follows ${t}: ${r}.`:`${e.name} now follows ${t}.`,t!==Q&&this._schedTarget==="holiday"&&(this._schedTarget="season");const c=this._zone();c&&L(c.name)===o&&this._loadWeek(c)}_renderHolidaySection(){const e=this.hass,t=this._config;if(!e||!t||!Y(t.features))return m;const s=t.zones.filter(n=>n.name).map(n=>({z:n,id:M("holiday_source",this._prefix,L(n.name))})).filter(n=>j(e,n.id));return s.length===0?m:h`
      <p class="sethead" style="margin-top:10px;">On off-peak holidays, follow</p>
      ${this._renderSeasonReminder()}
      ${s.map(({z:n,id:i})=>{const o=e.states[i]?.state??fe;return h`
          <div class="managerow">
            <span>${n.name}</span>
            <select
              class="holsel"
              .value=${o}
              @change=${a=>void this._setHolidaySource(n,a.target.value)}
            >
              ${Ss.map(a=>h`<option .value=${a} ?selected=${a===o}>${a}</option>`)}
            </select>
          </div>
        `})}
      ${this._holidayNotice?h`<p class="unsavedhint">${this._holidayNotice}</p>`:m}
      <p class="muted" style="font-size:11px;margin:2px 0 6px;">
        ${fe} = the rows of the weekday the holiday falls on, unchanged. Any
        other choice runs those rows on a holiday instead. Either way the rows run exactly as
        written. ${Q} gives the zone its own holiday rows, edited from the
        schedule drawer.
      </p>
    `}_renderTuningTab(){const e=this.hass;if(!e)return m;const t=Wn.map(n=>({...n,id:R(n.cls,this._prefix)})).filter(n=>j(e,n.id));if(t.length===0)return h`<p class="setup-sub">Tuning helpers appear here once the card is provisioned.</p>`;const s=t.some(n=>n.cls==="run_power_w");return h`
      ${s?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
            The three "Running" helpers are read by running sensors created on or after this
            version. A power zone's running sensor from an earlier version keeps its built-in
            100 W / 1° detection until you delete that sensor and Apply again (the Runtime row
            will then say which branch holds it on).
          </p>`:m}
      ${t.map(n=>h`
          <div class="managerow">
            <span>${n.label}</span>
            <input
              type="number"
              .value=${e.states[n.id]?.state??""}
              @change=${i=>{const o=i.target,a=o.value.trim(),l=Number(a);if(a===""||!Number.isFinite(l)){o.value=e.states[n.id]?.state??"";return}Za(e,n.id,l).catch(()=>{o.value=e.states[n.id]?.state??""})}}
            />
          </div>
        `)}
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        These are the LIVE values, stored in Home Assistant helpers. Their defaults and
        starting seeds come from the card's configuration - see Card configuration.
      </p>
    `}_renderThemePicker(){const e=this.hass;if(!e)return m;const t=R("theme",this._prefix);if(!j(e,t))return m;const{presetKey:s,tokens:n}=Tn(e.states[t]?.state),i=o=>{this._themeError=void 0,e.callService("input_text","set_value",{entity_id:t,value:o}).catch(a=>{const l=Number(e.states[t]?.attributes.max),r=o.length>(Number.isFinite(l)?l:100)?` The theme helper allows ${Number.isFinite(l)?l:100} characters and this theme needs ${o.length}: raise its "Maximum length" to 255 in Settings > Devices & services > Helpers (${t}).`:"";this._themeError=`Could not save the theme: ${K(a)}.${r}`})};return h`
      <div class="chips">
        ${Object.entries(hs).map(([o,a])=>h`
            <button
              class=${s===o?"chip mode-on":"chip"}
              @click=${()=>i(o)}
            >
              <span class="swatch" style="background:${a.tokens.accent}"></span>${a.label}
            </button>
          `)}
        <button
          class=${s==="custom"?"chip mode-on":"chip"}
          @click=${()=>i(zn(fl(n)))}
        >
          Custom
        </button>
      </div>
      ${this._themeError?h`<p class="muted" style="margin:4px 0 0;">${this._themeError}</p>`:m}
      ${s==="custom"?h`
            ${Il.map(o=>h`
                <div class="managerow">
                  <span>${o.label}</span>
                  <input
                    type="color"
                    .value=${n[o.key]}
                    @change=${a=>{const l={...n,[o.key]:a.target.value};i(zn(l))}}
                  />
                </div>
              `)}
            <p class="muted" style="font-size:11px;margin:2px 0 0;">
              Colors apply live to every device showing the card.
            </p>
          `:m}
    `}connectedCallback(){super.connectedCallback(),this._renderedMinute=-1,this._tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),this._tick&&clearInterval(this._tick),this._tick=void 0,this._nsFlush(),this._sendSet()}_applyTheme(){const e=this.hass?.states[R("theme",this._prefix)]?.state,t=`${this._prefix}|${e??""}`;if(t===this._appliedTheme)return;this._appliedTheme=t;const{tokens:s}=Tn(e);for(const[n,i]of Ll)this.style.setProperty(i,s[n])}_watchedEntities(){const e=this._config;if(!e)return[];const t=`${this._prefix}|${this._activeSeasonKey()??""}|${JSON.stringify(e.zones)}|${JSON.stringify(e.seasons)}|${Y(e.features)?.entity??""}`;if(this._watchedIds?.key===t)return this._watchedIds.ids;const s=this._prefix,n=[];for(const o of e.zones??[]){o.entity&&n.push(o.entity);for(const r of U(o.room_sensors))n.push(r.entity),r.last_seen&&n.push(r.last_seen);if(!o.name)continue;const a=L(o.name);for(const r of Fl)n.push(M(r,s,a));for(const r of e.seasons??[])n.push(G(s,a,r.key)),n.push(q(s,a,r.key));const l=this._activeSeasonKey();l&&(n.push(G(s,a,l)),n.push(q(s,a,l)))}for(const o of jl)n.push(R(o,s));for(const o of Wn)n.push(R(o.cls,s));const i=Y(e.features);return i&&n.push(i.entity),this._watchedIds={key:t,ids:n},n}willUpdate(e){const t=this._setPending;if(t?.sent&&this.hass&&!Zi(Ot(this.hass,t.entity),t,t.entity,Date.now())&&(this._setPending=null),!e.has("hass")||!this.hass)return;const s=e.get("hass"),n=this._schedLoadedFor;if(!s||!n||this._schedBusy||this._schedDrafts.size>0||s.states[n]===this.hass.states[n])return;const i=this._zone();i&&this._scheduleEntityId(i)===n&&queueMicrotask(()=>void this._loadWeek(i))}shouldUpdate(e){if(e.size>1||!e.has("hass"))return true;const t=e.get("hass"),s=this.hass;if(!t||!s)return true;const n=Math.floor(Date.now()/6e4);if(n!==this._renderedMinute)return this._renderedMinute=n,true;for(const i of this._watchedEntities())if(t.states[i]!==s.states[i])return true;return false}render(){if(!this._config||!this.hass)return m;this._applyTheme();const e=this._zone();if(!e||!e.entity||!e.entity.startsWith("climate."))return h`<ha-card>
        <div class="wrap"><p class="muted pad">Pick a thermostat for each zone in the card editor to get started.</p></div>
      </ha-card>`;if(this._setupOpen)return h`<ha-card><div class="wrap">${this._renderSetup()}</div></ha-card>`;if(rn(this._config))return this._renderNestLayout();const t=this._summary(e),s=ki(this.hass,M("fan_timer",this._prefix,L(e.name))),n=t.action==="cooling",i=t.action==="heating",o=t.targetLow!=null&&t.targetHigh!=null?`${t.targetLow}\u2013${t.targetHigh}`:null,a=t.setpoint??o??"\u2013",l=t.available?n?`Cooling to ${a}`:i?`Heating to ${a}`:t.mode==="off"?"Off":`Idle \xB7 set ${a}`:"Unavailable";return h`
      <ha-card>
        <div class="wrap">
          <div class="tabs" role="tablist">
            ${this._config.zones.map((r,c)=>h`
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
    `}_renderNestLayout(){const e=this.hass,t=this._config,s=t.zones.filter(d=>d.entity?.startsWith("climate.")),n=this._zone(),i=ze(t.features),o=me(t.display),a=this._roomControl(n),l=new Set(a?[""]:[]),r=d=>{const p=U(d.room_sensors);return[d.entity,...p.map(u=>u.entity),...p.flatMap(u=>u.last_seen?[u.last_seen]:[])]},c=a?Math.min(o.staleMs,as*6e4):o.staleMs;if(a){const d=Ct(e,r(n));for(const p of U(n.room_sensors))this._roomOk(Nt(e,p.entity,d,{staleMs:c,lastSeenEntity:p.last_seen}),d)&&l.add(p.entity)}return Sr({hass:e,zones:s,zoneIndex:Math.max(0,s.indexOf(n)),state:this._nest,using:d=>Ln(this._roomControl(d)),summary:d=>this._summary(d),canPick:l,...a?{pick:d=>this._pickRoom(a,d===""?Pe:a.labels.get(d))}:{},roomNotes:a?In(a):[t.features?.steering===true?"Run Apply in setup to choose rooms here.":"Choose in Google Home"],ecoOn:d=>i!==null&&We(e,d.entity,i),rooms:d=>{const p=U(d.room_sensors),u=Ct(e,r(d));return p.map(f=>{const _=Nt(e,f.entity,u,{staleMs:c,lastSeenEntity:f.last_seen});return{key:f.entity,name:f.name?.trim()||_.name,temp:_.temp,ageMs:_.ageMs}})},set:d=>{d.sheet&&this._sendSet(),d.page!==void 0&&d.page!=="schedule"&&(this._nsClose(),this._schedTab="temp"),this._nest={...this._nest,...d}},selectZone:d=>{const p=s[d],u=p?t.zones.indexOf(p):-1;u>=0&&u!==this._zoneIndex&&(this._zoneIndex=u,this._rtDayCache.clear(),this._rtDaysOpen=new Set,this._rtDayErr=new Map,this._rtDayLoading=new Set)},openSetup:()=>this._openSetup(),nudge:d=>this._nestNudge(d),prefix:this._prefix,ecoPreset:i,fanDurations:t.features?.fan_timer??[],renderSchedule:d=>this._renderNestSchedule(d),hasHistory:d=>j(e,M("runtime_today",this._prefix,L(d.name))),history:d=>this._nestHistory(d),isDayOpen:d=>this._rtDaysOpen.has(d),toggleDay:(d,p)=>void this._openDay(d,p),renderDayDetail:d=>this._renderDayDetail(d)})}_sensorSchedule(e){if(!this.hass||this._config?.features?.steering!==true||!e.name)return null;const t=L(e.name),s=pt(e.room_sensors);return s.length===0||!j(this.hass,M("sensor_schedule",this._prefix,t))?null:{slug:t,rooms:s}}_renderSchedTabs(e){if(!e)return m;const t=(s,n)=>h`<button
      role="tab"
      aria-selected=${this._schedTab===s?"true":"false"}
      class=${this._schedTab===s?"on":""}
      @click=${()=>{this._schedTab!==s&&(this._nsClose(),s==="sensors"&&!this._dpDirty&&(this._dpZone=void 0),this._schedTab=s)}}
    >${n}</button>`;return h`<div class="schedtabs" role="tablist">${t("temp","Temperature")}${t("sensors","Sensors")}</div>`}_renderSeasonPicker(e=true){const t=R("season_select",this._prefix),s=this.hass?.states[t];if(!s)return m;const n=Array.isArray(s.attributes.options)?s.attributes.options:[];return h`<label class="seasonpick">
      <span>Season</span>
      <select
        @change=${i=>{const o=i.target,a=this._schedWeek;if(e&&a&&we(a,this._activeDet(a),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching season.",o.value=s.state;return}this._nsClose(),this._seasonReminder(),Qs(this.hass,t,o.value)}}
      >
        ${n.map(i=>h`<option .value=${i} ?selected=${i===s.state}>${i}</option>`)}
      </select>
    </label>${this._renderSeasonReminder()}`}_renderNestSchedule(e){const t=this._sensorSchedule(e);return h`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?h`<div class="n-pad">${this._renderDayparts(t)}</div>`:h`${this._renderSeasonPicker()}${this._renderNestWeek(e)}`}`}_renderNestWeek(e){const t=this.hass,s=this._scheduleEntityId(e);if(!s||!j(t,s))return h`<p class="n-note">No schedule for this zone yet.</p>`;this._schedLoadedFor!==s&&(this._nsFlush(),this._ns=Ft,this._schedLoadedFor=s,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const n=this._schedWeek;if(!n)return h`<p class="n-note">${this._schedError??"Loading\u2026"}</p>`;if(fn(n))return h`<div class="n-pad">${this._renderScheduleBody(e)}</div>`;const i=r=>(this._nsPending?.schedId===s?this._nsPending.days.get(r):void 0)??Je(this._schedWeek?.[r]??[]),o=this._holidayEditable(e),a=this._holidaySource(e),l=(r,c)=>h`<button
      class=${this._schedTarget===r?"on":""}
      @click=${()=>{this._nsClose(),this._switchSchedTarget(r)}}
    >${c}</button>`;return h`<div class="n-sched">
      <p class="n-stitle">
        ${Fr(P.flatMap(i))}${o&&this._schedTarget==="holiday"?" \xB7 holiday rows":""}
      </p>
      ${o?h`<div class="n-starget">${l("season","Season rows")}${l("holiday","Off-peak holiday rows")}</div>`:m}
      ${a&&(o||this._offPeakState()?.active)?h`<p class="n-swarn">${this._holidayExplain(e,a)}</p>`:m}
      ${this._schedError?h`<p class="n-swarn err">Not saved: ${this._schedError}</p>`:m}
      ${Kr({day:i,today:P[(new Date().getDay()+6)%7],state:()=>this._ns,lim:Nr(t.states[e.entity]?.attributes,this._units()),set:r=>this._ns={...this._ns,...r},edit:(r,c,d)=>this._nsEdit(r,c,d),copyDay:r=>{const c=r.charAt(0).toUpperCase()+r.slice(1);if(window.confirm(`Copy ${c} to every day? This replaces the other six days.`)){for(const[d,p]of Pr(r,i(r)))this._nsEdit(d,p);this._nsFlush()}}})}
    </div>`}_nsEdit(e,t,s=false){const n=this._schedLoadedFor;n&&(this._nsPending?.schedId!==n&&(this._nsPending={schedId:n,days:new Map}),this._nsPending.days.set(e,t),this._schedError=void 0,this.requestUpdate(),clearTimeout(this._nsTimer),s?this._nsFlush():this._nsTimer=setTimeout(()=>this._nsFlush(),700))}_nsFlush(){clearTimeout(this._nsTimer);const e=this._nsPending,t=this._schedWeek;if(!e||e.days.size===0||!t||this._schedLoadedFor!==e.schedId)return;const{schedId:s,days:n}=e,i=[...n],o=this._schedName;this._nsChain=this._nsChain.then(async()=>{const a=i.filter(([r,c])=>n.get(r)===c);if(a.length===0)return;const l=()=>{for(const[r,c]of a)n.get(r)===c&&n.delete(r)};try{const r=await this._commitSchedule(s,a.map(([c,d])=>[[c],d]),t,o);this._schedLoadedFor===s&&(this._schedWeek=r),l(),await this._syncHolidayFor(s)}catch(r){l(),this._schedError=K(r)}this.requestUpdate()})}_nsClose(){this._nsFlush(),this._ns=Ft}_nestHistory(e){const t=this.hass;if(!t)return;const s=M("running_sensor",this._prefix,L(e.name)),n=new Date;n.setHours(0,0,0,0);const i=n.getTime();(this._rtLoadedFor!==s||this._rtLoadedDay!==i)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==i&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=s,this._rtLoadedDay=i,this._rtDays=void 0,queueMicrotask(()=>void sn(t,s,10).then(a=>{this._rtLoadedFor===s&&(this._rtDays=a)})));const o=this._rtDays;if(o)return o.ok?{rows:o.rows}:{rows:[],error:o.error}}_nestNudge(e){const t=this._zone();if(!t||!this.hass)return;const s=this._roomControl(t),n=this._summary(t);if(n.setpoint!=null)return this._nudge(e);const i=this._nest.sel;if(!i||n.targetLow==null||n.targetHigh==null)return;const o=i==="low"?n.targetLow+e:n.targetLow,a=i==="high"?n.targetHigh+e:n.targetHigh;if(s?.enabled)return s.holds?this._hold(t,s,i==="low"?"h":"c",i==="low"?o:a):void 0;a-o<re(this._units()).gap||this._queueSet(t.entity,n.mode,{setpoint:null,targetLow:o,targetHigh:a})}_renderRuntime(e){if(!this.hass)return m;const t=this.hass,s=L(e.name),n=M("runtime_today",this._prefix,s);if(!j(t,n))return m;const i=Number(t.states[n]?.state),o=Number.isFinite(i)?X(i):"\u2013",a=M("running_sensor",this._prefix,s),l=new Date;l.setHours(0,0,0,0);const r=l.getTime();(this._rtLoadedFor!==a||this._rtLoadedDay!==r)&&(this._rtLoadedDay!==void 0&&this._rtLoadedDay!==r&&this._rtDayCache.delete(this._rtLoadedDay),this._rtLoadedFor=a,this._rtLoadedDay=r,this._rtDays=void 0,queueMicrotask(()=>void sn(t,a,10).then(b=>{this._rtLoadedFor===a&&(this._rtDays=b)})));const c=new Date;c.setHours(0,0,0,0);const d=this._rtDays?.ok?this._rtDays.rows:[],p=b=>{if(b.end!==void 0)return b.end;const v=new Date(b.day);return v.setDate(v.getDate()+1),v.getTime()},u=Date.now(),f=d.filter(b=>p(b)<=u&&b.coverage!=="none").sort((b,v)=>v.day-b.day),_=d.filter(b=>p(b)<=u&&b.coverage==="none").length,y=d.find(b=>p(b)>u)?.start??c.getTime(),A=Number(t.states[M("runtime_expected",this._prefix,s)]?.state),S=Rt(t,R("runtime_alert_margin",this._prefix))??20,w=(Date.now()-y)/36e5,C=cl(t.states[M("runtime_model",this._prefix,s)]?.state),I=t.states[R("outdoor_daily_mean",this._prefix)]?.state,E=I!=null&&Number.isFinite(Number(I)),$=ll(i,A,S,w,{samples:C.n,scale:C.sc},E),g=this._runningExplain(e);return h`
      <button class="schedrow" @click=${()=>this._rtOpen=!this._rtOpen}>
        <span
          >Runtime · Today <b class="rt-b">${o}</b>${$.label?h` <span class="verdict ${$.status}">· ${$.label}</span>`:m}${g?.reason?h` <span class="runchip" title=${g.title}>· ${g.label}</span>`:m}${g?.stale?h` <span class="runchip stale" title="The power sensor has not reported for longer than the trend window while the unit is on - the running sensor is relying on the temperature branch">· power feed stale ${g.stale}</span>`:m}</span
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
              ${f.map(b=>this._renderPill(e,new Date(b.day).toLocaleDateString(void 0,{weekday:"short",day:"numeric"}),b.hours,b.day,false,b.coverage==="partial"))}
              ${this._rtDays&&!this._rtDays.ok?h`<p class="rt-fail">
                    Could not read history from Home Assistant, so this is not "no
                    runtime yet" - it is unknown. ${this._rtDays.error}
                  </p>`:this._rtDays&&f.length===0?h`<p class="muted" style="font-size:11px;margin:6px 0;">
                      No recorded history for this zone yet - past days appear as the
                      recorder collects them.
                    </p>`:m}
              ${_>0&&f.length>0?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                    Recorded history covers the last ${f.length+1} days - older days
                    are gone once the recorder purges them.
                  </p>`:f.some(b=>b.coverage==="partial")?h`<p class="muted" style="font-size:10px;margin:6px 0 0;">
                      The oldest day shows ≥ because the recorder has already trimmed
                      its start.
                    </p>`:m}
              <p class="muted" style="font-size:10px;margin:6px 0 0;">
                Tap a day for its run segments and setpoint changes.
              </p>
                  `}
            </div>
          `:m}
    `}_render30(e,t){const s=this.hass;if(!s)return m;const n=M("runtime_mirror",this._prefix,L(e.name));if(!j(s,n))return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        This zone has no runtime mirror sensor yet, so there are no long-term statistics to
        show. Run <b>Apply</b> from the gear panel; statistics begin on the day the sensor
        exists.
      </p>`;(this._rt30LoadedFor!==n||this._rt30LoadedDay!==t)&&(this._rt30LoadedFor=n,this._rt30LoadedDay=t,this._rt30=void 0,this._rt30Sel=void 0,queueMicrotask(()=>void Ya(s,n,30).then(f=>{this._rt30LoadedFor===n&&this._rt30LoadedDay===t&&(this._rt30=f)})));const i=this._rt30;if(!i)return h`<p class="muted" style="font-size:11px;">Loading…</p>`;if(!i.ok)return h`<p class="rt-fail">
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
      </p>`;const o=Aa(i.rows);if(!o)return h`<p class="muted" style="font-size:11px;margin:6px 0;">
        Statistics exist but no complete day yet - the first full day appears after midnight.
      </p>`;const a=Ea(o.max),l=f=>Math.max(0,Math.min(100,f/a*100)),r=f=>new Date(f).toLocaleDateString(void 0,{month:"short",day:"numeric"}),c=i.rows.length,d=this._rt30Sel===void 0?-1:i.rows.findIndex(f=>f.day===this._rt30Sel),p=d>=0?i.rows[d]:void 0,u=d<0?"":d<4?"left":d>c-5?"right":"center";return h`
      <div class="chart30">
        ${p?h`<div
              class="bubble30 ${u}"
              style="left: calc((100% - 30px) * ${((d+.5)/Math.max(c,1)).toFixed(4)})"
              role="status"
            >
              ${r(p.day)} · ${X(p.hours)}
            </div>`:m}
        <div class="cols" role="group" aria-label="Daily runtime, last ${o.count} days - tap a column for its value">
          <span class="gl" style="bottom: 100%"><i>${X(a)}</i></span>
          <span class="gl" style="bottom: 50%"><i>${X(a/2)}</i></span>
          <span class="gl base" style="bottom: 0"><i>0</i></span>
          <span
            class="avg30"
            style="bottom: ${l(o.avg).toFixed(1)}%"
            aria-hidden="true"
          ></span>
          ${i.rows.map(f=>h`<button
              class="col ${this._rt30Sel===f.day?"sel":""}"
              title="${r(f.day)}: ${X(f.hours)}"
              aria-label="${r(f.day)}: ${X(f.hours)}"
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
        ${o.count} of 30 days · Avg <b class="rt-b">${X(o.avg)}</b> ·
        Max <b class="rt-b">${X(o.max)}</b>
      </p>
      <p class="muted" style="font-size:10px;margin:6px 0 0;">
        From long-term statistics, kept beyond the recorder window${o.count<30?h` · statistics begin ${r(o.first)}`:m}. Days without a statistic are left out, not drawn as zero. Tap a day in
        the 10-day view for its run segments.
      </p>
    `}async _openDay(e,t){if(this._rtDaysOpen.has(t)){if(this._rtDaysOpen=new Set([...this._rtDaysOpen].filter(a=>a!==t)),this._rtDayErr.has(t)){const a=new Map(this._rtDayErr);a.delete(t),this._rtDayErr=a}return}this._rtDaysOpen=new Set(this._rtDaysOpen).add(t);const s=this._rtDays?.ok?this._rtDays.rows.find(a=>a.day===t):void 0,n=new Date(t);n.setDate(n.getDate()+1);const i=s?.start??t,o=s?.end??n.getTime();if(!(this._rtDayCache.has(t)&&o<=Date.now())&&this.hass){this._rtDayLoading=new Set(this._rtDayLoading).add(t);try{const a=L(e.name),l=M("running_sensor",this._prefix,a),r=Math.min(o,Date.now()),[c,d]=await Promise.all([tn(this.hass,l,i,r),tn(this.hass,e.entity,i,r,"temperature")]),p=i;if(!c.ok){this._rtDaysOpen.has(t)&&(this._rtDayErr=new Map(this._rtDayErr).set(t,c.error));return}const u=c.rows,f=d.ok?d.rows:[],_={segs:wi(u,p,r),bubs:ba(f),start:p,end:o};if(this._rtLoadedFor!==l)return;this._rtDayCache.set(t,_)}finally{this._rtDayLoading=new Set([...this._rtDayLoading].filter(a=>a!==t))}}}_renderPill(e,t,s,n,i,o=false){const a=Math.min(100,Math.max(0,s/24*100)),l=this._rtDaysOpen.has(n);return h`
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
        <span class="pill-hours">${o?"\u2265 ":""}${X(s)}</span>
      </button>
      ${l?this._renderDayDetail(n):m}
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
          ${s.segs.map(n=>{const{left:i,width:o}=wa(n,s.start,s.end);return h`<span
              class="seg"
              style="left: ${i.toFixed(2)}%; width: ${Math.max(.4,o).toFixed(2)}%"
            ></span>`})}
        </div>
        <div class="axis">
          <span>12A</span><span>6A</span><span>12P</span><span>6P</span><span>12A</span>
        </div>
      </div>
    `:m}_activeSeasonKey(){const e=this.hass?.states[R("season_select",this._prefix)];return!e||e.state==="unknown"?null:ko(this._config?.seasons,e.state)}_scheduleEntityId(e){const t=this._activeSeasonKey();if(!t||!e.name)return null;const s=L(e.name);return this._schedTarget==="holiday"&&this._holidayEditable(e)?q(this._prefix,s,t):G(this._prefix,s,t)}_holidayExplain(e,t){const s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=!!this._offPeakState()?.active;return n&&this._holidayInUse(e)?h`Today is an off-peak holiday, so this zone is running its <b>${t}</b>
        below, as written - not the rows for ${s}.`:n&&ve(t)?h`Today is an off-peak holiday. This zone is set to <b>${t}</b>, but that
        holiday schedule has no rows right now, so it runs its normal ${s} rows.`:n?h`Today is an off-peak holiday. This zone is on <b>${t}</b>, so it runs its
        normal ${s} rows below, as written - working as intended.`:ve(t)?h`On off-peak holidays this zone follows its ${t}, as written.`:h`On off-peak holidays this zone runs the rows of the weekday it falls on (${t}), as written.`}static _describeSource(e){return e===Q?"its custom holiday rows":e.endsWith(" rows")?`the ${e.toLowerCase()}`:`${e}'s rows`}_holidaySource(e){if(!this.hass||!e.name)return;const t=M("holiday_source",this._prefix,L(e.name)),s=this.hass.states[t]?.state;return typeof s=="string"?s:void 0}_holidayEditable(e){const t=this._activeSeasonKey();return!this.hass||!t||!e.name?false:this._holidaySource(e)===Q&&j(this.hass,q(this._prefix,L(e.name),t))}_inForce(e){const t={holidayRows:false,block:null,setpoint:null},s=this._activeSeasonKey();if(!this.hass||!s||!e.name)return t;const n=L(e.name);return Ho({offPeakActive:!!this._offPeakState()?.active,source:this._holidaySource(e),holiday:this.hass.states[q(this._prefix,n,s)]?.attributes,season:this.hass.states[G(this._prefix,n,s)]?.attributes})}_holidayInUse(e){return this._inForce(e).holidayRows}async _loadWeek(e){if(!this.hass)return;const t=this._scheduleEntityId(e);if(!t||!j(this.hass,t)){this._schedWeek=void 0;return}this._schedBusy=true;try{const s=await Lt(this.hass,t);if(this._schedLoadedFor!==t)return;this._schedWeek=s?.week??void 0,this._schedName=s?.name??"",this._schedError=s?void 0:"Could not load schedule config.";const n=this._activeSeasonKey(),i=n&&e.name?q(this._prefix,L(e.name),n):null;if(i&&t!==i&&j(this.hass,i)){const o=await Lt(this.hass,i);if(this._schedLoadedFor!==t)return;this._holidayWeek=o?.week??void 0}else this._holidayWeek=t===i?s?.week:void 0}catch(s){this._schedLoadedFor===t&&(this._schedError=K(s))}finally{this._schedBusy=false}}_setBlocks(e,t,s){return this._schedDrafts.get(t)??Je(e[s[0]]??[])}_mutateDraft(e,t,s){if(!this._schedWeek)return;const n=this._schedDrafts.get(e)??Je(this._schedWeek[t[0]]??[]).map(o=>({...o}));s(n);const i=new Map(this._schedDrafts);i.set(e,n),this._schedDrafts=i,this._schedEdited.add(e),this._schedNotice=void 0}_clearSchedEdit(){this._schedDrafts=new Map,this._schedEdited=new Set,this._schedSel=void 0,this._schedGran=void 0,this._schedNotice=void 0}_activeDet(e){if(!this._schedGran)return hn(e);const t=this._schedGran,s=t==="all"?["all"]:t==="wdwe"?["wd","we"]:[...P];return{granularity:t,sets:Object.fromEntries(s.map(n=>[n,si(t,n)]))}}_switchGranularity(e){const t=this._schedWeek;if(!t||this._activeDet(t).granularity===e)return;const s=hn(t);if(this._activeDet(t).granularity!==s.granularity&&this._schedEdited.size>0){if(we(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching how days are grouped.";return}this._schedEdited=new Set([...this._schedEdited].filter(l=>l in s.sets))}const n={};for(const[a,l]of Object.entries(s.sets)){const r=this._schedEdited.has(a)?this._schedDrafts.get(a):void 0;n[a]=(r??Je(t[l[0]]??[])).map(c=>({...c}))}const i=No(s.granularity,e,n),o=new Map;for(const[a,l]of Object.entries(i))o.set(a,l.map(r=>({...r})));this._schedDrafts=o,this._schedGran=e,this._schedSel=void 0,this._schedNotice=void 0}async _saveSchedDrafts(){const e=this._schedLoadedFor;if(!this.hass||!this._schedWeek||this._schedDrafts.size===0||!e)return;const t=this._activeDet(this._schedWeek);this._schedBusy=true;try{const s=[];for(const[i,o]of this._schedDrafts){const a=t.sets[i];a&&s.push([a,o])}const n=await this._commitSchedule(e,s,this._schedWeek,this._schedName);this._schedLoadedFor===e&&(this._schedWeek=n,this._clearSchedEdit(),this._schedError=void 0),await this._syncHolidayFor(e)}catch(s){this._schedError=K(s)}finally{this._schedBusy=false}}async _commitSchedule(e,t,s,n){const i=await Lt(this.hass,e);let o=i?.week??s;for(const[a,l]of t)o=Li(o,a,l);return await Xs(this.hass,e,o,i?.name??n),o}async _syncHolidayFor(e){const t=this._config;if(!this.hass||!t||!Y(t.features))return;const s=Ke(e,this._prefix,t.zones.map(o=>L(o.name)),[...te]);if(s?.cls!=="zone_schedule"||!s.zone||!s.season)return;const n=await qt(this.hass,this._prefix,[{zone:s.zone,season:s.season}]),i=Zt(n.filter(o=>o.status!=="unchanged"));i&&this._schedLoadedFor===e&&(this._schedNotice=`Off-peak holiday rows: ${i}.`),this._schedLoadedFor===e&&await this._loadWeek(this._zone())}_holidayPairs(){const e=this._config;if(!e||!Y(e.features))return[];let t;try{t=this._provisionInput().zones}catch{return[]}return t.flatMap(s=>ge(s).map(n=>({zone:s.slug,season:n})))}async _syncAllHolidays(e){if(!this.hass)return null;const t=this._holidayPairs();if(t.length===0)return null;const s=await qt(this.hass,this._prefix,t),n=Zt(s.filter(i=>i.status!=="unchanged"&&i.status!=="custom"));return this._holidayNotice=n?`${e}: ${n}.`:void 0,n}_offPeakState(){const e=Y(this._config?.features);if(!e||!this.hass)return null;const t=this.hass.states[e.entity]?.state==="on",s=Date.parse(this.hass.states[R("off_peak_paused_on",this._prefix)]?.state??""),n=Number.isFinite(s)&&new Date(s).toDateString()===new Date().toDateString();return{on:t,paused:n,active:t&&!n}}async _toggleOffPeakPause(e){if(!this.hass)return;const t=R("off_peak_paused_on",this._prefix);if(j(this.hass,t)&&!(!e&&!this._confirmPause()))try{await this.hass.callService("input_text","set_value",{entity_id:t,value:e?"":new Date().toISOString()})}catch{}}_confirmLeaveCustom(e,t){const s=`Replace ${e.name}'s custom holiday rows?

Switching to ${t} rewrites its holiday schedule from the season rows. The custom rows are not kept; switching back to Custom later starts from that copy.`;try{return window.confirm(s)}catch{return true}}_confirmPause(){const t=(this._config?.zones??[]).filter(o=>o.name&&ve(this._holidaySource(o))).map(o=>`${o.name} (following ${z._describeSource(this._holidaySource(o)??"")})`),s=new Date().toLocaleDateString(void 0,{weekday:"long"}),n=t.length===0?`Off-peak pauses for every zone until midnight. No zone is following holiday rows right now, so the thermostats keep their normal ${s} rows either way.`:t.length===1?`Off-peak pauses for every zone until midnight: ${t[0]} goes back to its normal ${s} rows.`:`Off-peak pauses for every zone until midnight: ${t.join(", ")} go back to their normal ${s} rows.`,i=`Treat today as a normal ${s}?

${n}

Tap the chip again to resume.`;try{return window.confirm(i)}catch{return true}}_dpEdit(e){this._dpRows=e,this._dpDirty=true}async _fetchDaypartItem(e){if(!this.hass?.callWS)throw new Error("Home Assistant connection unavailable.");const t=M("sensor_schedule",this._prefix,e).split(".")[1],n=(await this.hass.callWS({type:"schedule/list"})).find(i=>i.id===t);if(!n)throw new Error(`The sensor schedule (${t}) could not be read - not saving anything.`);return n}async _loadDayparts(e){this._dpZone=e,this._dpRows=void 0,this._dpError=void 0,this._dpNonUniform=false,this._dpNotice=this._dpDirty?"Unsaved sensor schedule edits for the other zone were discarded.":void 0,this._dpDirty=false;try{const t=await this._fetchDaypartItem(e),s=i=>JSON.stringify(t[i]??[]),n=ul(t.monday??[]);if(this._dpZone!==e)return;this._dpRows=n,this._dpNonUniform=["tuesday","wednesday","thursday","friday","saturday","sunday"].some(i=>s(i)!==s("monday"))}catch(t){this._dpZone===e&&(this._dpError=K(t))}}async _saveDayparts(e){if(!this.hass||!this._dpRows)return;let t;try{t=pl(dl(this._dpRows))}catch(n){this._dpError=K(n);return}this._dpSaving=true,this._dpError=void 0;const s=this._dpRows;try{const n=await this._fetchDaypartItem(e),i=M("sensor_schedule",this._prefix,e);await Xs(this.hass,i,t,String(n.name??i.split(".")[1])),this._dpRows===s&&(this._dpNonUniform=false,this._dpDirty=false)}catch(n){this._dpError=K(n)}finally{this._dpSaving=false}}_renderDayparts({slug:e,rooms:t}){return this._dpZone!==e?(queueMicrotask(()=>{this._dpZone!==e&&this._loadDayparts(e)}),h`<p class="muted pad">Loading…</p>`):this._dpRows?h`
      <p class="setup-sub">
        Room by time of day. When a daypart starts, the zone runs on that room; outside every
        daypart it uses the thermostat. A pick on the main screen lasts until the next daypart.
      </p>
      ${this._dpNotice?h`<p class="unsavedhint">${this._dpNotice}</p>`:m}
    <div class="dprows">
      ${this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:m}
      ${this._dpNonUniform?h`<p class="steerrefusal">
            This schedule currently differs between days (edited outside the card).
            Saving applies the rows below to EVERY day.
          </p>`:m}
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
    `:this._dpError?h`<p class="steerrefusal">${this._dpError}</p>`:h`<p class="muted pad">Loading…</p>`}_runningExplain(e){const t=this.hass,s=typeof e.power_entity=="string"&&e.power_entity.trim()?e.power_entity.trim():void 0;if(!t||!s||!e.name)return null;const n=L(e.name),i=(u,f)=>{const _=Number(t.states[u]?.state);return Number.isFinite(_)?_:f},o=Es(e.running)??{},a=Ze(this._config?.features?.run_trend_minutes)??ft,l=ja(t,{running:M("running_sensor",this._prefix,n),climate:e.entity,power:s,trend:M("room_trend",this._prefix,n),windowMinutesForRate:a,thresholds:{powerW:o.power_w??i(R("run_power_w",this._prefix),100),deltaDeg:o.delta_deg??i(R("run_delta_deg",this._prefix),1),trendRate:o.trend_rate??i(R("run_trend_rate",this._prefix),.5)},windowMinutes:a}),r=l.watts!==null?`${Math.round(l.watts)} W`:"",c=l.reason==="power"?`running \xB7 ${r||"power"}`:l.reason==="cooling"?"running \xB7 cooling, room falling":l.reason==="heating"?"running \xB7 heating, room rising":l.reason==="hvac_action"?"running":"",d=l.reason==="power"?"The power sensor reads above the running threshold":l.reason==="cooling"||l.reason==="heating"?"Power is below the threshold; the room is past setpoint and moving toward it (the temperature branch)":"",p=l.staleMinutes!==null?l.staleMinutes>=120?`${Math.floor(l.staleMinutes/60)}h`:`${l.staleMinutes}m`:null;return{reason:l.reason,label:c,title:d,stale:p}}_renderSchedule(e){if(!this.hass)return m;const t=this._scheduleEntityId(e);if(!t||!j(this.hass,t))return this._renderSeasonPicker(false);this._schedLoadedFor!==t&&(this._schedNotice=this._schedWeek&&we(this._schedWeek,this._activeDet(this._schedWeek),this._schedDrafts,this._schedEdited)?"Unsaved schedule edits were discarded (zone or season changed).":void 0,this._schedLoadedFor=t,this._schedWeek=void 0,this._clearSchedEdit(),queueMicrotask(()=>void this._loadWeek(e)));const s=(this.hass.states[R("season_select",this._prefix)]?.state??"")+(this._schedTarget==="holiday"&&this._holidayEditable(e)?" \xB7 holiday rows":""),i=!(this._schedTarget==="holiday"&&this._holidayEditable(e))&&this._holidayInUse(e),o=this._holidaySource(e),a=i?this._holidayWeek:this._schedWeek,l=a?Dr(a,new Date):null,r=l?l.cool_temp??l.heat_temp:null,c=this._offPeakState(),d=l?`Next \xB7 ${Hn(l.time)} ${l.name}${r!=null?` \u2192 ${r}\xB0`:""}`:"Schedule",p=this._schedWeek,u=p?we(p,this._activeDet(p),this._schedDrafts,this._schedEdited):false;return h`
      <button
        class="schedrow ${u?"unsaved":""}"
        @click=${()=>{this._schedOpen=!this._schedOpen,this._schedTab="temp",this._schedWeek||this._loadWeek(e)}}
      >
        <span class="schedrow-main">
          <span class="schedrow-next">${d} <span class="season">· ${s}</span></span>
          <span class="schedrow-chips">
          ${c?.on?h`<span
                class="opchip ${c.paused?"paused":""}"
                role="button"
                title=${c.paused?"Off-peak is paused for today - tap to resume":i?`Off-peak day: following ${z._describeSource(o??"")} - tap to run today as a normal day`:ve(o)?`Off-peak day: this zone is set to ${o}, but those holiday rows have no block right now, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`:`Off-peak day: this zone is on ${o??fe}, so it runs its normal ${new Date().toLocaleDateString(void 0,{weekday:"long"})} rows - tap to treat today as a normal day for every zone`}
                @click=${f=>{f.stopPropagation(),this._toggleOffPeakPause(c.paused)}}
                >${c.paused?"Off-peak paused":c.active&&o?`Off-peak \xB7 ${i||!ve(o)?o:fe}`:"Off-peak"}</span
              >`:m}
          ${u?h`<span class="unsavedchip">unsaved</span>`:m}
          </span>
        </span>
        <span aria-hidden="true">${this._schedOpen?"\u25B4":"\u25BE"}</span>
      </button>
      ${!this._schedOpen&&this._schedNotice?h`<p class="unsavedhint">${this._schedNotice}</p>`:m}
      ${!this._schedOpen&&u?h`<p class="unsavedhint">
            This schedule has changes you have not saved. They are not running - open the
            schedule to save or discard them.
          </p>`:m}
      ${this._schedOpen?this._renderSchedulePanel(e):m}
    `}_renderSchedulePanel(e){const t=this._sensorSchedule(e);return h`${this._renderSchedTabs(t)}
      ${t&&this._schedTab==="sensors"?this._renderDayparts(t):h`${this._renderSeasonPicker()}${this._renderScheduleBody(e)}`}`}_renderScheduleBody(e){if(this._schedBusy&&!this._schedWeek)return h`<p class="muted pad">Loading…</p>`;const t=this._schedWeek;if(!t)return this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:h`<p class="muted pad">No schedule data.</p>`;const s=this._activeDet(t),n=Object.entries(s.sets),i=new Date().getDay(),o=["sunday","monday","tuesday","wednesday","thursday","friday","saturday"][i],a=this._schedTarget==="season"&&!!this._offPeakState()?.active,l=this._holidaySource(e),r=a&&this._holidayInUse(e)?Uo(l,o):o,c=a?"today \xB7 holiday":"today",d=[];for(const[S,w]of n)for(const C of this._setBlocks(t,S,w))C.cool_temp!=null&&d.push(C.cool_temp),C.heat_temp!=null&&d.push(C.heat_temp);let p=d.length?Math.min(...d):70,u=d.length?Math.max(...d):80;if(u-p<6){const S=(u+p)/2;p=S-3,u=S+3}const f=s.granularity==="days",_=we(t,this._activeDet(t),this._schedDrafts,this._schedEdited);if(fn(t))return h`
        <div class="schedbody">
          ${n.map(([S,w],C)=>{const I=Mr(t[w[0]]??[]),E=r!=null&&w.includes(r),$=Un[S]??S.charAt(0).toUpperCase()+S.slice(1);return h`
              <p class="sethead">${$}${E?h` <span class="today">${c}</span>`:m}</p>
              <div class="sstrip ${f?"small":""}">
                ${I.map(g=>{const b=(g.toMin-g.fromMin)/1440*100,v=g.block?g.block.cool_temp??g.block.heat_temp:null;return h`<span
                    class="sseg ro"
                    style="width:${b}%;background:${g.block&&v!=null?nt(v,p,u):"var(--mzcs-track)"}"
                  >
                    <span class="segt">${g.block?`${v??"\u2013"}\xB0`:"Off"}</span>
                  </span>`})}
              </div>
              ${!f||C===n.length-1?h`<div class="saxis">
                    <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                  </div>`:m}
            `})}
          <p class="muted pad">
            This schedule has inactive (off) periods set in Home Assistant's own editor. Edit it
            there - the card leaves it untouched to preserve those periods.
          </p>
        </div>
      `;const y=this._holidayEditable(e),A=this._holidaySource(e);return h`
      <div class="schedbody">
        ${y?h`<div class="chips granchips holtarget">
              <span class="muted" style="font-size:11px;">Editing</span>
              ${[["season","Season rows"],["holiday","Off-peak holiday rows"]].map(([S,w])=>h`
                  <button
                    class=${this._schedTarget===S?"chip mode-on":"chip"}
                    .disabled=${this._schedBusy}
                    @click=${()=>this._switchSchedTarget(S)}
                  >
                    ${w}
                  </button>
                `)}
              ${A?h`<p class="muted" style="font-size:11px;margin:6px 0 0;">
                    ${this._holidayExplain(e,A)}
                  </p>`:m}
            </div>`:A?h`<p class="muted" style="font-size:11px;margin:0 0 6px;">
                ${this._holidayExplain(e,A)}
              </p>`:m}
        <div class="chips granchips">
          ${[["all","Every day"],["wdwe","Weekday \xB7 Weekend"],["days","Individual days"]].map(([S,w])=>h`
              <button
                class=${s.granularity===S?"chip mode-on":"chip"}
                .disabled=${this._schedBusy}
                @click=${()=>this._switchGranularity(S)}
              >
                ${w}
              </button>
            `)}
        </div>
        ${n.map(([S,w],C)=>{const I=this._setBlocks(t,S,w),E=Or(I),$=r!=null&&w.includes(r),g=I.some(O=>O.mode==="heat_cool"),b=Un[S]??S.charAt(0).toUpperCase()+S.slice(1),v=h`
            <div class="sstrip ${f?"small":""} ${g?"hc":""}">
              ${E.map(O=>{const N=I.indexOf(O.block),F=!O.wrap&&this._schedSel?.setKey===S&&this._schedSel?.idx===N,J=(O.toMin-O.fromMin)/1440*100,Ds=()=>{this._schedSel={setKey:S,idx:N}};if(g){const Et=O.block.cool_temp,At=O.block.heat_temp;return h`
                    <button class="sseg hcseg ${F?"sel":""}" style="width:${J}%" @click=${Ds}>
                      <span class="hchalf" style="background:${Et!=null?nt(Et,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${Et??"\u2013"}°</span>
                        ${J>15&&!f?h`<span class="segn">${O.block.name}</span>`:m}
                      </span>
                      <span class="hchalf" style="background:${At!=null?nt(At,p,u):"var(--mzcs-track)"}">
                        <span class="segt">${At??"\u2013"}°</span>
                      </span>
                    </button>
                  `}const St=O.block.cool_temp??O.block.heat_temp;return h`
                  <button
                    class="sseg ${F?"sel":""}"
                    style="width:${J}%;background:${St!=null?nt(St,p,u):"var(--mzcs-track)"}"
                    @click=${Ds}
                  >
                    <span class="segt">${St??"\u2013"}°</span>
                    ${J>9&&!f?h`<span class="segn">${O.block.name}</span>`:m}
                  </button>
                `})}
            </div>
          `,k=!f||C===n.length-1;return h`
            <p class="sethead">
              ${b}${$?h` <span class="today">${c}</span>`:m}
            </p>
            ${g?h`<div class="hcwrap">
                  <div class="hcgutter"><span class="gc">Cool</span><span class="gh">Heat</span></div>
                  ${v}
                </div>`:v}
            ${k?h`<div class="saxis ${g?"indent":""}">
                  <span>12A</span><span>4A</span><span>8A</span><span>12P</span><span>4P</span><span>8P</span><span>12A</span>
                </div>`:m}
          `})}
        ${this._renderBlockEditor(s)}
        ${this._schedNotice?h`<p class="muted pad">${this._schedNotice}</p>`:m}
        ${this._schedError?h`<p class="schederr pad">${this._schedError}</p>`:m}
        <div class="schedactions">
          ${_?h`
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
                  @click=${()=>{const S=M("applied_block_marker",this._prefix,L(e.name));Va(this.hass,S,So(this._prefix,"engine"))}}
                >
                  Apply now
                </button>
                <span class="muted">Tap a block to edit. Changes apply at the next block; Apply now re-asserts immediately.</span>
              `}
        </div>
      </div>
    `}_switchSchedTarget(e){if(e===this._schedTarget)return;const t=this._schedWeek;if(t&&we(t,this._activeDet(t),this._schedDrafts,this._schedEdited)){this._schedNotice="Save or discard your edits before switching between season and holiday rows.";return}this._schedTarget=e}_renderBlockEditor(e){const t=this._schedSel,s=this._schedWeek;if(!t||!s)return m;const n=e.sets[t.setKey];if(!n)return m;const i=this._setBlocks(s,t.setKey,n),o=i[t.idx];if(!o)return m;const a=d=>this._mutateDraft(t.setKey,n,d),l=d=>{a(p=>{const u=p[t.idx],f=W(u.time),_=f+d,x=t.idx>0?W(p[t.idx-1].time)+15:0,y=t.idx<p.length-1?W(p[t.idx+1].time)-15:Math.max(1425,f);u.time=ls(Math.max(x,Math.min(y,_)))})},r=(d,p)=>{a(u=>{const f=u[t.idx],x=(f[d]??f.cool_temp??f.heat_temp??72)<45,y=(f[d]??(x?22:72))+p;let A=x?5:45,S=x?35:95;if(f.mode==="heat_cool"){const w=re(x?"C":"F").gap;d==="cool_temp"&&f.heat_temp!=null&&(A=f.heat_temp+w),d==="heat_temp"&&f.cool_temp!=null&&(S=f.cool_temp-w)}f[d]=Math.max(A,Math.min(S,y))})},c=(d,p,u,f)=>h`
      <div class="managerow">
        <span>${d}</span>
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
            @change=${d=>a(p=>{p[t.idx].name=d.target.value.slice(0,40)})}
          />
        </div>
        ${c("Starts",Hn(o.time),()=>l(-15),()=>l(15))}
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
            @click=${()=>{const d=t.idx<i.length-1?W(i[t.idx+1].time):1440,p=W(o.time);if(d-p<45)return;const u=ls(Math.round((p+Math.max(30,(d-p)/2))/15)*15);a(f=>{f.splice(t.idx+1,0,{time:u,name:"New block",mode:o.mode,cool_temp:o.cool_temp,heat_temp:o.heat_temp})}),this._schedSel={setKey:t.setKey,idx:t.idx+1}}}
          >
            Add block after
          </button>
          <button class="chip" @click=${()=>this._schedSel=void 0}>Close</button>
        </div>
      </div>
    `}_renderControls(e){if(!this.hass)return m;const t=this.hass,s=this._zone();if(!s)return m;const n=Si(t,e),i=t.states[e]?.state,o=ze(this._config?.features),a=o!==null&&Wa(t,e,o),l=o==="eco"?"Eco":(o??"").charAt(0).toUpperCase()+(o??"").slice(1),r=M("fan_timer",this._prefix,L(s.name)),c=this._config?.features?.fan_timer??[15,30,60],d=j(t,r);return h`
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
                      @click=${()=>{this._sendSet(),Ei(t,e,p)}}
                    >
                      ${Ul(p)}
                    </button>
                  `)}
                ${a?h`
                      <button
                        class=${We(t,e,o)?"chip eco eco-on":"chip eco"}
                        @click=${()=>void ot(t,e,!We(t,e,o),o)}
                      >
                        ${l}
                      </button>
                    `:m}
              </div>
              ${d?h`
                    <div class="chips fanrow">
                      <span class="fanlbl">Fan</span>
                      ${c.map(p=>h`
                          <button
                            class="chip"
                            @click=${()=>void Ai(t,e,r,p)}
                          >
                            ${p}m
                          </button>
                        `)}
                    </div>
                  `:m}
            </div>
          `:m}
    `}_renderRooms(e,t){if(!this.hass||!e.room_sensors||e.room_sensors.length===0)return m;const s=this.hass,{greenMax:n,amberMax:i}=yl(Rt(s,R("dev_green_max",this._prefix)),Rt(s,R("dev_amber_max",this._prefix))),o=U(e.room_sensors),a=me(this._config?.display),l=Ct(s,[e.entity,...o.map(f=>f.entity),...o.flatMap(f=>f.last_seen?[f.last_seen]:[])]),r=this._roomControl(e),c=r?Math.min(a.staleMs,as*6e4):a.staleMs,d=Ln(r),p=f=>_=>{_.key!=="Enter"&&_.key!==" "||(_.preventDefault(),f())},u=()=>r&&this._pickRoom(r,Pe);return h`
      <div class="rooms">
        ${r?h`<div
              class="room pickable ${r.selected===Pe?"picked":""}"
              role="button"
              tabindex="0"
              @click=${u}
              @keydown=${p(u)}
            >
              <span class="rname">Thermostat</span>
              <span>${r.selected===Pe?h`<span class="usechip">selected</span>`:m}</span>
            </div>`:m}
        ${o.map(f=>{const _=Nt(s,f.entity,l,{staleMs:c,lastSeenEntity:f.last_seen}),x={..._,name:f.name?.trim()||_.name},y=fa(a.lastSeen,x.ageMs,a.ageingMs)?h`<span
                class="agechip ${ma(x.ageMs,a.ageingMs)?"ageing":""}"
                title="Last seen ${Mt(x.ageMs)}${Mt(x.ageMs)==="now"?"":" ago"} - the device's own last report time."
                >${Mt(x.ageMs)}</span
              >`:m,A=r?.labels.get(f.entity),S=A!==void 0&&A===r?.selected,w=A!==void 0&&this._roomOk(_,l),C=()=>{w&&this._pickRoom(r,A)},I=S?h`<span class="usechip">${d===f.entity?"in use":"selected"}</span>`:m;return h`<div
            class="room ${S?"picked":""} ${w?"pickable":""}"
            role=${w?"button":m}
            tabindex=${w?"0":m}
            title=${x.stale?"This sensor has not reported recently - the reading below may be out of date.":m}
            @click=${C}
            @keydown=${p(C)}
          >
            <span class="rname">${x.name}</span>
            ${x.temp==null||t==null||x.stale?h`<span class="rtemp muted">
                  ${I}${y}${x.temp==null?"\u2014":x.stale?h`<span class="stalechip">stale</span>${Yt(x.temp)}°`:`${Yt(x.temp)}\xB0`}
                </span>`:h`<span>
                  ${I}${y}<span class="badge ${gl(Math.round(x.temp-t),n,i)}"
                    >${_l(Math.round(x.temp-t))}</span
                  >
                  <span class="rtemp">${Yt(x.temp)}°</span>
                </span>`}
          </div>`})}
        ${r?In(r).map(f=>h`<p class="roomnote">${f}</p>`):this._config?.features?.steering===true?h`<p class="roomnote">Run Apply in setup to choose rooms here.</p>`:m}
      </div>
    `}};z.styles=[Er,qr,bt`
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
  `];D([ws({attribute:false})],z.prototype,"hass",2);D([T()],z.prototype,"_config",2);D([T()],z.prototype,"_zoneIndex",2);D([T()],z.prototype,"_nest",2);D([T()],z.prototype,"_ctrlOpen",2);D([T()],z.prototype,"_setupOpen",2);D([T()],z.prototype,"_schedOpen",2);D([T()],z.prototype,"_schedWeek",2);D([T()],z.prototype,"_schedError",2);D([T()],z.prototype,"_schedBusy",2);D([T()],z.prototype,"_schedSel",2);D([T()],z.prototype,"_schedDrafts",2);D([T()],z.prototype,"_schedNotice",2);D([T()],z.prototype,"_schedGran",2);D([T()],z.prototype,"_schedTarget",2);D([T()],z.prototype,"_holidayWeek",2);D([T()],z.prototype,"_holidayNotice",2);D([T()],z.prototype,"_holidayAckTick",2);D([T()],z.prototype,"_rtOpen",2);D([T()],z.prototype,"_rtRange",2);D([T()],z.prototype,"_rt30",2);D([T()],z.prototype,"_rt30Sel",2);D([T()],z.prototype,"_rtDays",2);D([T()],z.prototype,"_rtDayErr",2);D([T()],z.prototype,"_rtDaysOpen",2);D([T()],z.prototype,"_rtDayLoading",2);D([T()],z.prototype,"_dryRun",2);D([T()],z.prototype,"_dryRunError",2);D([T()],z.prototype,"_dryRunning",2);D([T()],z.prototype,"_cwScan",2);D([T()],z.prototype,"_cwScanning",2);D([T()],z.prototype,"_cwError",2);D([T()],z.prototype,"_execConfirm",2);D([T()],z.prototype,"_execRunning",2);D([T()],z.prototype,"_execLog",2);D([T()],z.prototype,"_execResult",2);D([T()],z.prototype,"_tdArmed",2);D([T()],z.prototype,"_tdRunning",2);D([T()],z.prototype,"_setupTab",2);D([T()],z.prototype,"_tdAsk",2);D([T()],z.prototype,"_tdConfirm",2);D([T()],z.prototype,"_diagText",2);D([T()],z.prototype,"_diagTextHasIds",2);D([T()],z.prototype,"_diagIds",2);D([T()],z.prototype,"_diagStatus",2);D([T()],z.prototype,"_objects",2);D([T()],z.prototype,"_objectsLoading",2);D([T()],z.prototype,"_objectsError",2);D([T()],z.prototype,"_configTab",2);D([T()],z.prototype,"_themeError",2);D([T()],z.prototype,"_schedTab",2);D([T()],z.prototype,"_ns",2);D([T()],z.prototype,"_dpZone",2);D([T()],z.prototype,"_dpRows",2);D([T()],z.prototype,"_dpSaving",2);D([T()],z.prototype,"_dpError",2);D([T()],z.prototype,"_dpNonUniform",2);D([T()],z.prototype,"_dpNotice",2);z=D([Vn($s)],z);window.customCards=window.customCards??[];window.customCards.push({type:$s,name:Jn,description:"Multi-zone climate view for 1-4 zones with seasonal scheduling, fan timers, and runtime history."});var Bl=Object.defineProperty,Kl=Object.getOwnPropertyDescriptor,Ce=(e,t,s,n)=>{for(var i=n>1?void 0:n?Kl(t,s):t,o=e.length-1,a;o>=0;o--)(a=e[o])&&(i=(n?a(t,s,i):a(i))||i);return n&&i&&Bl(t,s,i),i};let Gt=null;function ql(){return Gt||(Gt=(async()=>{if(!customElements.get("ha-selector"))try{await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]})?.constructor.getConfigElement?.(),await customElements.whenDefined("ha-selector")}catch{}})()),Gt}let se=class extends ke{constructor(){super(...arguments),this._ready=false,this._bulkLastSeen=null,this._clearedLastSeen=new Set,this._zoneNameErr=new Map}setConfig(e){let t;try{t=vt(e)}catch{t=e}this._bulkLastSeen=null,this._zoneNameErr=new Map,this._config={...t,type:e.type,prefix:t.prefix??"climate",zones:t.zones??[],seasons:t.seasons??Me(),season_switch:t.season_switch??"manual",weather_entity:t.weather_entity,features:{...t.features,fan_timer:t.features?.fan_timer??[15,30,60],anomaly_alerts:t.features?.anomaly_alerts??true}}}connectedCallback(){super.connectedCallback(),ql().then(()=>{this._ready=true})}_seasonProvisioned(e){const t=this.hass,s=this._config;if(!t||!s)return true;const n=s.prefix??"climate";return zo(Object.keys(t.states),n,e)}_emit(e){this._config&&(this._config={...this._config,...e},this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this._config},bubbles:true,composed:true})))}_setZone(e,t){const s=(this._config?.zones??[]).map((n,i)=>i===e?{...n,...t}:n);this._emit({zones:s})}_selector(e,t,s,n){if(!this._ready||!customElements.get("ha-selector")){const i=!!e.entity?.multiple;return h`<input
        .value=${Array.isArray(t)?t.join(", "):typeof t=="string"?t:""}
        placeholder=${n??""}
        @change=${o=>{const a=o.target.value;s(i?a.split(",").map(l=>l.trim()).filter(Boolean):a)}}
      />`}return h`<ha-selector
      .hass=${this.hass}
      .selector=${e}
      .value=${t}
      .label=${n}
      @value-changed=${i=>s(i.detail.value)}
    ></ha-selector>`}_applyLastSeen(e,t,s){const n=this._config?.zones?.[e];n&&(s?this._clearedLastSeen.delete(t):this._clearedLastSeen.add(t),this._setZone(e,{room_sensors:bi(n.room_sensors,t,s)}))}_renderLastSeenField(e,t,s){const n=!s&&this.hass?_i(this.hass,t):null;return h`
      <div class="lastseenrow">
        ${this._selector({entity:{domain:"sensor",device_class:"timestamp"}},s??"",i=>this._applyLastSeen(e,t,String(i??"").trim()||null),"Last-seen entity (optional)")}
        ${n?h`<button
              class="link suggest"
              title="Fills the field with this entity. Nothing is written until you save."
              @click=${()=>this._applyLastSeen(e,t,n)}
            >
              Use ${n}
            </button>`:m}
      </div>
    `}_renderBulkLastSeen(e){const t=this.hass;return!t||e.every(s=>U(s.room_sensors).length===0)?m:this._bulkLastSeen===null?h`<button
        class="link"
        @click=${()=>{this._bulkLastSeen=yi(e,t,this._clearedLastSeen)}}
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
    `}_applyBulkLastSeen(){const e=this._bulkLastSeen??[],t=this.hass;this._bulkLastSeen=null,!(!t||e.length===0)&&this._emit({zones:_a(this._config?.zones??[],e,t,this._clearedLastSeen)})}render(){const e=this._config;if(!e)return m;const t=e.zones??[],s=e.seasons??[];return h`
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
                @change=${o=>{const a=o.target,l=a.value;if(Xt.has(L(l))){a.value=this._config?.zones?.[i]?.name??"";const r=new Map(this._zoneNameErr);r.set(i,`"${l}" is reserved for the card's own entities - pick another name.`),this._zoneNameErr=r;return}if(this._zoneNameErr.has(i)){const r=new Map(this._zoneNameErr);r.delete(i),this._zoneNameErr=r}this._setZone(i,{name:l})}}
              />
              ${this._zoneNameErr.has(i)?h`<p class="bad">${this._zoneNameErr.get(i)}</p>`:m}
              ${this._selector({entity:{domain:"sensor",device_class:"temperature",multiple:true}},U(n.room_sensors).map(o=>o.entity),o=>{const a=(o??[]).filter(Boolean),l=new Map(U(this._config?.zones?.[i]?.room_sensors).map(r=>[r.entity,r]));this._setZone(i,{room_sensors:a.map(r=>Jt(l.get(r)??{entity:r}))})},"Room sensors")}
              ${U(n.room_sensors).map(o=>h`
                  <label class="fieldrow roomlabel">
                    <span class="rooment"
                      >${this.hass?.states[o.entity]?.attributes.friendly_name??o.entity}</span
                    >
                    <input
                      .value=${o.name??""}
                      placeholder="Label on card (optional)"
                      @change=${a=>{const l=a.target.value.trim();this._setZone(i,{room_sensors:U(this._config?.zones?.[i]?.room_sensors).map(r=>Jt(r.entity===o.entity?{...r,name:l||void 0}:r))})}}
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
                  </p>`:m}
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
                            @change=${r=>{const c=r.target.value.trim(),d=c===""?NaN:Number(c),p={...n.running??{}};Number.isFinite(d)&&d>=0?p[o]=d:delete p[o],this._setZone(i,{running:Object.keys(p).length?p:void 0})}}
                          />
                        </label>
                      `)}
                  </div>`:m}
            </div>
          `)}
        ${t.length<4?h`<button
              class="link"
              @click=${()=>{const n=this._config?.zones??[];this._emit({zones:[...n,{entity:"",name:`Zone ${n.length+1}`}]})}}
            >
              + Add zone
            </button>`:m}
        ${this._renderBulkLastSeen(t)}

        <h4>Seasons (1-4)</h4>
        ${s.map((n,i)=>h`
            <div class="seasonrow">
              <input
                .value=${n.name}
                @change=${o=>{const a=o.target.value,l=this._config?.seasons??[],r=l[i];if(!r)return;const c=a.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,""),d=l.some((f,_)=>_!==i&&f.key===c)||Xt.has(c),p=this._seasonProvisioned(r.key)||!c||d?r.key:c,u=l.map((f,_)=>_===i?{...f,name:a,key:p}:f);this._emit({seasons:u})}}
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
            </button>`:m}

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
            .value=${me(e.display).lastSeen}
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
            .value=${String(me(e.display).ageingMs/6e4)}
            @change=${n=>{const i=Number(n.target.value),o={...this._config?.display};Number.isFinite(i)&&i>0?o.ageing_minutes=i:delete o.ageing_minutes,this._emit({display:o})}}
          />
        </label>
        <label class="fieldrow">
          Stale after (hours)
          <input
            type="number"
            min="1"
            .value=${String(me(e.display).staleMs/36e5)}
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
            @change=${n=>{const i=n.target,o=L(i.value)||"climate";i.value=o,this._emit({prefix:o})}}
          />
        </label>
      </div>
    `}};se.styles=bt`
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
  `;Ce([ws({attribute:false})],se.prototype,"hass",2);Ce([T()],se.prototype,"_config",2);Ce([T()],se.prototype,"_ready",2);Ce([T()],se.prototype,"_bulkLastSeen",2);Ce([T()],se.prototype,"_zoneNameErr",2);se=Ce([Vn(Xn)],se);const Zl=Object.freeze(Object.defineProperty({__proto__:null,get MzcsCardEditor(){return se}},Symbol.toStringTag,{value:"Module"}));export{z as MzcsCard};
