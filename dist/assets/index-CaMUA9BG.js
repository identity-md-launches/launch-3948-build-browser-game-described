(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Jg={exports:{}},Jc={},Qg={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wa=Symbol.for("react.element"),yy=Symbol.for("react.portal"),Sy=Symbol.for("react.fragment"),My=Symbol.for("react.strict_mode"),wy=Symbol.for("react.profiler"),Ey=Symbol.for("react.provider"),Ty=Symbol.for("react.context"),Ay=Symbol.for("react.forward_ref"),by=Symbol.for("react.suspense"),Ry=Symbol.for("react.memo"),Cy=Symbol.for("react.lazy"),mm=Symbol.iterator;function Py(t){return t===null||typeof t!="object"?null:(t=mm&&t[mm]||t["@@iterator"],typeof t=="function"?t:null)}var jg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ev=Object.assign,tv={};function _o(t,e,n){this.props=t,this.context=e,this.refs=tv,this.updater=n||jg}_o.prototype.isReactComponent={};_o.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_o.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function nv(){}nv.prototype=_o.prototype;function Ld(t,e,n){this.props=t,this.context=e,this.refs=tv,this.updater=n||jg}var Nd=Ld.prototype=new nv;Nd.constructor=Ld;ev(Nd,_o.prototype);Nd.isPureReactComponent=!0;var gm=Array.isArray,iv=Object.prototype.hasOwnProperty,Id={current:null},rv={key:!0,ref:!0,__self:!0,__source:!0};function sv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)iv.call(e,i)&&!rv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Wa,type:t,key:s,ref:o,props:r,_owner:Id.current}}function Ly(t,e){return{$$typeof:Wa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Dd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Wa}function Ny(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var vm=/\/+/g;function Mu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ny(""+t.key):e.toString(36)}function Kl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Wa:case yy:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Mu(o,0):i,gm(r)?(n="",t!=null&&(n=t.replace(vm,"$&/")+"/"),Kl(r,e,n,"",function(c){return c})):r!=null&&(Dd(r)&&(r=Ly(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(vm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",gm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Mu(s,a);o+=Kl(s,e,n,l,r)}else if(l=Py(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Mu(s,a++),o+=Kl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ja(t,e,n){if(t==null)return t;var i=[],r=0;return Kl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Iy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Nn={current:null},Zl={transition:null},Dy={ReactCurrentDispatcher:Nn,ReactCurrentBatchConfig:Zl,ReactCurrentOwner:Id};function ov(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:ja,forEach:function(t,e,n){ja(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ja(t,function(){e++}),e},toArray:function(t){return ja(t,function(e){return e})||[]},only:function(t){if(!Dd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};st.Component=_o;st.Fragment=Sy;st.Profiler=wy;st.PureComponent=Ld;st.StrictMode=My;st.Suspense=by;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dy;st.act=ov;st.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ev({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Id.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)iv.call(e,l)&&!rv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Wa,type:t.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(t){return t={$$typeof:Ty,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ey,_context:t},t.Consumer=t};st.createElement=sv;st.createFactory=function(t){var e=sv.bind(null,t);return e.type=t,e};st.createRef=function(){return{current:null}};st.forwardRef=function(t){return{$$typeof:Ay,render:t}};st.isValidElement=Dd;st.lazy=function(t){return{$$typeof:Cy,_payload:{_status:-1,_result:t},_init:Iy}};st.memo=function(t,e){return{$$typeof:Ry,type:t,compare:e===void 0?null:e}};st.startTransition=function(t){var e=Zl.transition;Zl.transition={};try{t()}finally{Zl.transition=e}};st.unstable_act=ov;st.useCallback=function(t,e){return Nn.current.useCallback(t,e)};st.useContext=function(t){return Nn.current.useContext(t)};st.useDebugValue=function(){};st.useDeferredValue=function(t){return Nn.current.useDeferredValue(t)};st.useEffect=function(t,e){return Nn.current.useEffect(t,e)};st.useId=function(){return Nn.current.useId()};st.useImperativeHandle=function(t,e,n){return Nn.current.useImperativeHandle(t,e,n)};st.useInsertionEffect=function(t,e){return Nn.current.useInsertionEffect(t,e)};st.useLayoutEffect=function(t,e){return Nn.current.useLayoutEffect(t,e)};st.useMemo=function(t,e){return Nn.current.useMemo(t,e)};st.useReducer=function(t,e,n){return Nn.current.useReducer(t,e,n)};st.useRef=function(t){return Nn.current.useRef(t)};st.useState=function(t){return Nn.current.useState(t)};st.useSyncExternalStore=function(t,e,n){return Nn.current.useSyncExternalStore(t,e,n)};st.useTransition=function(){return Nn.current.useTransition()};st.version="18.3.1";Qg.exports=st;var jo=Qg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uy=jo,Fy=Symbol.for("react.element"),Oy=Symbol.for("react.fragment"),zy=Object.prototype.hasOwnProperty,By=Uy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ky={key:!0,ref:!0,__self:!0,__source:!0};function av(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)zy.call(e,i)&&!ky.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Fy,type:t,key:s,ref:o,props:r,_owner:By.current}}Jc.Fragment=Oy;Jc.jsx=av;Jc.jsxs=av;Jg.exports=Jc;var lv=Jg.exports;const Jl={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Hy="arcade-sdk",Gy="arcade-host",cv=2,Of=/^[a-z][a-z0-9-]{1,23}$/,uv=4096;let Ql={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Jl,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},_m=!1,zf=new Set,Bf="",kf=null,ea=!1,Hf=null,Vo=!1,jl="",Wo=null;function es(t){window.parent!==window&&window.parent.postMessage({ns:Hy,v:cv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Gy||e.v!==cv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(zf=new Set(e.owned.filter(n=>typeof n=="string"&&Of.test(n))),typeof e.saved=="string"&&e.saved.length<=uv&&(Bf=e.saved),Vo=e.store===!0,jl=typeof e.coin=="string"&&Of.test(e.coin)?e.coin:"",Wo==null||Wo(),Wo=null):e.type==="continue"&&ea&&kf?(ea=!1,kf()):e.type==="pause"&&Hf&&Hf())});function Vy(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Wo=()=>{window.clearTimeout(n),e()},es({type:"hello"})})}const hn={ready(){_m||(_m=!0,es({type:"ready"}))},gameplayStart(){ea=!1,es({type:"gameplayStart"})},gameOver(t,e){ea=!e,es({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Ql=t},owns(t){return zf.has(t)},setOwnedForPreview(t){zf=new Set(t.filter(e=>Of.test(e)))},onContinue(t){kf=t},onPause(t){Hf=t},hasStore(){return Vo},hasContinue(){return Vo&&jl!==""},openStore(){Vo&&es({type:"store"})},offerContinue(){Vo&&jl&&ea&&es({type:"store",item:jl})},loadSaved(){return Bf},save(t){t.length>uv||(Bf=t,es({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ql,stats:{...Ql.stats},camera:[...Ql.camera]}),writable:!1,configurable:!1});var fv={exports:{}},jn={},hv={exports:{}},dv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(T,C){var B=T.length;T.push(C);e:for(;0<B;){var z=B-1>>>1,D=T[z];if(0<r(D,C))T[z]=C,T[B]=D,B=z;else break e}}function n(T){return T.length===0?null:T[0]}function i(T){if(T.length===0)return null;var C=T[0],B=T.pop();if(B!==C){T[0]=B;e:for(var z=0,D=T.length,oe=D>>>1;z<oe;){var q=2*(z+1)-1,ae=T[q],ue=q+1,de=T[ue];if(0>r(ae,B))ue<D&&0>r(de,ae)?(T[z]=de,T[ue]=B,z=ue):(T[z]=ae,T[q]=B,z=q);else if(ue<D&&0>r(de,B))T[z]=de,T[ue]=B,z=ue;else break e}}return C}function r(T,C){var B=T.sortIndex-C.sortIndex;return B!==0?B:T.id-C.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,d=null,h=3,p=!1,v=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(T){for(var C=n(c);C!==null;){if(C.callback===null)i(c);else if(C.startTime<=T)i(c),C.sortIndex=C.expirationTime,e(l,C);else break;C=n(c)}}function y(T){if(S=!1,_(T),!v)if(n(l)!==null)v=!0,W(E);else{var C=n(c);C!==null&&N(y,C.startTime-T)}}function E(T,C){v=!1,S&&(S=!1,f(M),M=-1),p=!0;var B=h;try{for(_(C),d=n(l);d!==null&&(!(d.expirationTime>C)||T&&!L());){var z=d.callback;if(typeof z=="function"){d.callback=null,h=d.priorityLevel;var D=z(d.expirationTime<=C);C=t.unstable_now(),typeof D=="function"?d.callback=D:d===n(l)&&i(l),_(C)}else i(l);d=n(l)}if(d!==null)var oe=!0;else{var q=n(c);q!==null&&N(y,q.startTime-C),oe=!1}return oe}finally{d=null,h=B,p=!1}}var w=!1,x=null,M=-1,I=5,P=-1;function L(){return!(t.unstable_now()-P<I)}function U(){if(x!==null){var T=t.unstable_now();P=T;var C=!0;try{C=x(!0,T)}finally{C?F():(w=!1,x=null)}}else w=!1}var F;if(typeof m=="function")F=function(){m(U)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,k=b.port2;b.port1.onmessage=U,F=function(){k.postMessage(null)}}else F=function(){g(U,0)};function W(T){x=T,w||(w=!0,F())}function N(T,C){M=g(function(){T(t.unstable_now())},C)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(T){T.callback=null},t.unstable_continueExecution=function(){v||p||(v=!0,W(E))},t.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<T?Math.floor(1e3/T):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(T){switch(h){case 1:case 2:case 3:var C=3;break;default:C=h}var B=h;h=C;try{return T()}finally{h=B}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(T,C){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var B=h;h=T;try{return C()}finally{h=B}},t.unstable_scheduleCallback=function(T,C,B){var z=t.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?z+B:z):B=z,T){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=B+D,T={id:u++,callback:C,priorityLevel:T,startTime:B,expirationTime:D,sortIndex:-1},B>z?(T.sortIndex=B,e(c,T),n(l)===null&&T===n(c)&&(S?(f(M),M=-1):S=!0,N(y,B-z))):(T.sortIndex=D,e(l,T),v||p||(v=!0,W(E))),T},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(T){var C=h;return function(){var B=h;h=C;try{return T.apply(this,arguments)}finally{h=B}}}})(dv);hv.exports=dv;var Wy=hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xy=jo,Qn=Wy;function _e(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pv=new Set,da={};function vs(t,e){no(t,e),no(t+"Capture",e)}function no(t,e){for(da[t]=e,t=0;t<e.length;t++)pv.add(e[t])}var rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Gf=Object.prototype.hasOwnProperty,Yy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,xm={},ym={};function qy(t){return Gf.call(ym,t)?!0:Gf.call(xm,t)?!1:Yy.test(t)?ym[t]=!0:(xm[t]=!0,!1)}function $y(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ky(t,e,n,i){if(e===null||typeof e>"u"||$y(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function In(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new In(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new In(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new In(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new In(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new In(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new In(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new In(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new In(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new In(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ud=/[\-:]([a-z])/g;function Fd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ud,Fd);cn[e]=new In(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ud,Fd);cn[e]=new In(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ud,Fd);cn[e]=new In(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new In("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new In(t,1,!1,t.toLowerCase(),null,!0,!0)});function Od(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ky(e,n,r,i)&&(n=null),i||r===null?qy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var cr=Xy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,el=Symbol.for("react.element"),Os=Symbol.for("react.portal"),zs=Symbol.for("react.fragment"),zd=Symbol.for("react.strict_mode"),Vf=Symbol.for("react.profiler"),mv=Symbol.for("react.provider"),gv=Symbol.for("react.context"),Bd=Symbol.for("react.forward_ref"),Wf=Symbol.for("react.suspense"),Xf=Symbol.for("react.suspense_list"),kd=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),vv=Symbol.for("react.offscreen"),Sm=Symbol.iterator;function bo(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var Ft=Object.assign,wu;function Xo(t){if(wu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);wu=e&&e[1]||""}return`
`+wu+t}var Eu=!1;function Tu(t,e){if(!t||Eu)return"";Eu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Eu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Xo(t):""}function Zy(t){switch(t.tag){case 5:return Xo(t.type);case 16:return Xo("Lazy");case 13:return Xo("Suspense");case 19:return Xo("SuspenseList");case 0:case 2:case 15:return t=Tu(t.type,!1),t;case 11:return t=Tu(t.type.render,!1),t;case 1:return t=Tu(t.type,!0),t;default:return""}}function Yf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case zs:return"Fragment";case Os:return"Portal";case Vf:return"Profiler";case zd:return"StrictMode";case Wf:return"Suspense";case Xf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case gv:return(t.displayName||"Context")+".Consumer";case mv:return(t._context.displayName||"Context")+".Provider";case Bd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case kd:return e=t.displayName||null,e!==null?e:Yf(t.type)||"Memo";case Mr:e=t._payload,t=t._init;try{return Yf(t(e))}catch{}}return null}function Jy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Yf(e);case 8:return e===zd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Hr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function _v(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Qy(t){var e=_v(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function tl(t){t._valueTracker||(t._valueTracker=Qy(t))}function xv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=_v(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function _c(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function qf(t,e){var n=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Mm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Hr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yv(t,e){e=e.checked,e!=null&&Od(t,"checked",e,!1)}function $f(t,e){yv(t,e);var n=Hr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Kf(t,e.type,n):e.hasOwnProperty("defaultValue")&&Kf(t,e.type,Hr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function wm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Kf(t,e,n){(e!=="number"||_c(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Yo=Array.isArray;function Ks(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Hr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Zf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Em(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(_e(92));if(Yo(n)){if(1<n.length)throw Error(_e(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Hr(n)}}function Sv(t,e){var n=Hr(e.value),i=Hr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Tm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Mv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Mv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var nl,wv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(nl=nl||document.createElement("div"),nl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function pa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ta={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},jy=["Webkit","ms","Moz","O"];Object.keys(ta).forEach(function(t){jy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ta[e]=ta[t]})});function Ev(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ta.hasOwnProperty(t)&&ta[t]?(""+e).trim():e+"px"}function Tv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Ev(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var eS=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qf(t,e){if(e){if(eS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function jf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eh=null;function Hd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var th=null,Zs=null,Js=null;function Am(t){if(t=qa(t)){if(typeof th!="function")throw Error(_e(280));var e=t.stateNode;e&&(e=nu(e),th(t.stateNode,t.type,e))}}function Av(t){Zs?Js?Js.push(t):Js=[t]:Zs=t}function bv(){if(Zs){var t=Zs,e=Js;if(Js=Zs=null,Am(t),e)for(t=0;t<e.length;t++)Am(e[t])}}function Rv(t,e){return t(e)}function Cv(){}var Au=!1;function Pv(t,e,n){if(Au)return t(e,n);Au=!0;try{return Rv(t,e,n)}finally{Au=!1,(Zs!==null||Js!==null)&&(Cv(),bv())}}function ma(t,e){var n=t.stateNode;if(n===null)return null;var i=nu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(_e(231,e,typeof n));return n}var nh=!1;if(rr)try{var Ro={};Object.defineProperty(Ro,"passive",{get:function(){nh=!0}}),window.addEventListener("test",Ro,Ro),window.removeEventListener("test",Ro,Ro)}catch{nh=!1}function tS(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var na=!1,xc=null,yc=!1,ih=null,nS={onError:function(t){na=!0,xc=t}};function iS(t,e,n,i,r,s,o,a,l){na=!1,xc=null,tS.apply(nS,arguments)}function rS(t,e,n,i,r,s,o,a,l){if(iS.apply(this,arguments),na){if(na){var c=xc;na=!1,xc=null}else throw Error(_e(198));yc||(yc=!0,ih=c)}}function _s(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Lv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function bm(t){if(_s(t)!==t)throw Error(_e(188))}function sS(t){var e=t.alternate;if(!e){if(e=_s(t),e===null)throw Error(_e(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return bm(r),t;if(s===i)return bm(r),e;s=s.sibling}throw Error(_e(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(_e(189))}}if(n.alternate!==i)throw Error(_e(190))}if(n.tag!==3)throw Error(_e(188));return n.stateNode.current===n?t:e}function Nv(t){return t=sS(t),t!==null?Iv(t):null}function Iv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Iv(t);if(e!==null)return e;t=t.sibling}return null}var Dv=Qn.unstable_scheduleCallback,Rm=Qn.unstable_cancelCallback,oS=Qn.unstable_shouldYield,aS=Qn.unstable_requestPaint,kt=Qn.unstable_now,lS=Qn.unstable_getCurrentPriorityLevel,Gd=Qn.unstable_ImmediatePriority,Uv=Qn.unstable_UserBlockingPriority,Sc=Qn.unstable_NormalPriority,cS=Qn.unstable_LowPriority,Fv=Qn.unstable_IdlePriority,Qc=null,Fi=null;function uS(t){if(Fi&&typeof Fi.onCommitFiberRoot=="function")try{Fi.onCommitFiberRoot(Qc,t,void 0,(t.current.flags&128)===128)}catch{}}var Mi=Math.clz32?Math.clz32:dS,fS=Math.log,hS=Math.LN2;function dS(t){return t>>>=0,t===0?32:31-(fS(t)/hS|0)|0}var il=64,rl=4194304;function qo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Mc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=qo(a):(s&=o,s!==0&&(i=qo(s)))}else o=n&~r,o!==0?i=qo(o):s!==0&&(i=qo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Mi(e),r=1<<n,i|=t[n],e&=~r;return i}function pS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Mi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=pS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function rh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ov(){var t=il;return il<<=1,!(il&4194240)&&(il=64),t}function bu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Xa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Mi(e),t[e]=n}function gS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Mi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Vd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Mi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var vt=0;function zv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Bv,Wd,kv,Hv,Gv,sh=!1,sl=[],Nr=null,Ir=null,Dr=null,ga=new Map,va=new Map,Tr=[],vS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cm(t,e){switch(t){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Ir=null;break;case"mouseover":case"mouseout":Dr=null;break;case"pointerover":case"pointerout":ga.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":va.delete(e.pointerId)}}function Co(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=qa(e),e!==null&&Wd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function _S(t,e,n,i,r){switch(e){case"focusin":return Nr=Co(Nr,t,e,n,i,r),!0;case"dragenter":return Ir=Co(Ir,t,e,n,i,r),!0;case"mouseover":return Dr=Co(Dr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ga.set(s,Co(ga.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,va.set(s,Co(va.get(s)||null,t,e,n,i,r)),!0}return!1}function Vv(t){var e=is(t.target);if(e!==null){var n=_s(e);if(n!==null){if(e=n.tag,e===13){if(e=Lv(n),e!==null){t.blockedOn=e,Gv(t.priority,function(){kv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ec(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=oh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);eh=i,n.target.dispatchEvent(i),eh=null}else return e=qa(n),e!==null&&Wd(e),t.blockedOn=n,!1;e.shift()}return!0}function Pm(t,e,n){ec(t)&&n.delete(e)}function xS(){sh=!1,Nr!==null&&ec(Nr)&&(Nr=null),Ir!==null&&ec(Ir)&&(Ir=null),Dr!==null&&ec(Dr)&&(Dr=null),ga.forEach(Pm),va.forEach(Pm)}function Po(t,e){t.blockedOn===e&&(t.blockedOn=null,sh||(sh=!0,Qn.unstable_scheduleCallback(Qn.unstable_NormalPriority,xS)))}function _a(t){function e(r){return Po(r,t)}if(0<sl.length){Po(sl[0],t);for(var n=1;n<sl.length;n++){var i=sl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Nr!==null&&Po(Nr,t),Ir!==null&&Po(Ir,t),Dr!==null&&Po(Dr,t),ga.forEach(e),va.forEach(e),n=0;n<Tr.length;n++)i=Tr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Tr.length&&(n=Tr[0],n.blockedOn===null);)Vv(n),n.blockedOn===null&&Tr.shift()}var Qs=cr.ReactCurrentBatchConfig,wc=!0;function yS(t,e,n,i){var r=vt,s=Qs.transition;Qs.transition=null;try{vt=1,Xd(t,e,n,i)}finally{vt=r,Qs.transition=s}}function SS(t,e,n,i){var r=vt,s=Qs.transition;Qs.transition=null;try{vt=4,Xd(t,e,n,i)}finally{vt=r,Qs.transition=s}}function Xd(t,e,n,i){if(wc){var r=oh(t,e,n,i);if(r===null)Ou(t,e,i,Ec,n),Cm(t,i);else if(_S(r,t,e,n,i))i.stopPropagation();else if(Cm(t,i),e&4&&-1<vS.indexOf(t)){for(;r!==null;){var s=qa(r);if(s!==null&&Bv(s),s=oh(t,e,n,i),s===null&&Ou(t,e,i,Ec,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ou(t,e,i,null,n)}}var Ec=null;function oh(t,e,n,i){if(Ec=null,t=Hd(i),t=is(t),t!==null)if(e=_s(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Lv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ec=t,null}function Wv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lS()){case Gd:return 1;case Uv:return 4;case Sc:case cS:return 16;case Fv:return 536870912;default:return 16}default:return 16}}var Rr=null,Yd=null,tc=null;function Xv(){if(tc)return tc;var t,e=Yd,n=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return tc=r.slice(t,1<i?1-i:void 0)}function nc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ol(){return!0}function Lm(){return!1}function ei(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ol:Lm,this.isPropagationStopped=Lm,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ol)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ol)},persist:function(){},isPersistent:ol}),e}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qd=ei(xo),Ya=Ft({},xo,{view:0,detail:0}),MS=ei(Ya),Ru,Cu,Lo,jc=Ft({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$d,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Lo&&(Lo&&t.type==="mousemove"?(Ru=t.screenX-Lo.screenX,Cu=t.screenY-Lo.screenY):Cu=Ru=0,Lo=t),Ru)},movementY:function(t){return"movementY"in t?t.movementY:Cu}}),Nm=ei(jc),wS=Ft({},jc,{dataTransfer:0}),ES=ei(wS),TS=Ft({},Ya,{relatedTarget:0}),Pu=ei(TS),AS=Ft({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),bS=ei(AS),RS=Ft({},xo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),CS=ei(RS),PS=Ft({},xo,{data:0}),Im=ei(PS),LS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},NS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=IS[t])?!!e[t]:!1}function $d(){return DS}var US=Ft({},Ya,{key:function(t){if(t.key){var e=LS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=nc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?NS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$d,charCode:function(t){return t.type==="keypress"?nc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?nc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),FS=ei(US),OS=Ft({},jc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dm=ei(OS),zS=Ft({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$d}),BS=ei(zS),kS=Ft({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),HS=ei(kS),GS=Ft({},jc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),VS=ei(GS),WS=[9,13,27,32],Kd=rr&&"CompositionEvent"in window,ia=null;rr&&"documentMode"in document&&(ia=document.documentMode);var XS=rr&&"TextEvent"in window&&!ia,Yv=rr&&(!Kd||ia&&8<ia&&11>=ia),Um=" ",Fm=!1;function qv(t,e){switch(t){case"keyup":return WS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $v(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Bs=!1;function YS(t,e){switch(t){case"compositionend":return $v(e);case"keypress":return e.which!==32?null:(Fm=!0,Um);case"textInput":return t=e.data,t===Um&&Fm?null:t;default:return null}}function qS(t,e){if(Bs)return t==="compositionend"||!Kd&&qv(t,e)?(t=Xv(),tc=Yd=Rr=null,Bs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yv&&e.locale!=="ko"?null:e.data;default:return null}}var $S={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!$S[t.type]:e==="textarea"}function Kv(t,e,n,i){Av(i),e=Tc(e,"onChange"),0<e.length&&(n=new qd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ra=null,xa=null;function KS(t){o_(t,0)}function eu(t){var e=Gs(t);if(xv(e))return t}function ZS(t,e){if(t==="change")return e}var Zv=!1;if(rr){var Lu;if(rr){var Nu="oninput"in document;if(!Nu){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),Nu=typeof zm.oninput=="function"}Lu=Nu}else Lu=!1;Zv=Lu&&(!document.documentMode||9<document.documentMode)}function Bm(){ra&&(ra.detachEvent("onpropertychange",Jv),xa=ra=null)}function Jv(t){if(t.propertyName==="value"&&eu(xa)){var e=[];Kv(e,xa,t,Hd(t)),Pv(KS,e)}}function JS(t,e,n){t==="focusin"?(Bm(),ra=e,xa=n,ra.attachEvent("onpropertychange",Jv)):t==="focusout"&&Bm()}function QS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return eu(xa)}function jS(t,e){if(t==="click")return eu(e)}function eM(t,e){if(t==="input"||t==="change")return eu(e)}function tM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ti=typeof Object.is=="function"?Object.is:tM;function ya(t,e){if(Ti(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Gf.call(e,r)||!Ti(t[r],e[r]))return!1}return!0}function km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,e){var n=km(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=km(n)}}function Qv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Qv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function jv(){for(var t=window,e=_c();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=_c(t.document)}return e}function Zd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function nM(t){var e=jv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Qv(n.ownerDocument.documentElement,n)){if(i!==null&&Zd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Hm(n,s);var o=Hm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var iM=rr&&"documentMode"in document&&11>=document.documentMode,ks=null,ah=null,sa=null,lh=!1;function Gm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;lh||ks==null||ks!==_c(i)||(i=ks,"selectionStart"in i&&Zd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),sa&&ya(sa,i)||(sa=i,i=Tc(ah,"onSelect"),0<i.length&&(e=new qd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=ks)))}function al(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Hs={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionend:al("Transition","TransitionEnd")},Iu={},e_={};rr&&(e_=document.createElement("div").style,"AnimationEvent"in window||(delete Hs.animationend.animation,delete Hs.animationiteration.animation,delete Hs.animationstart.animation),"TransitionEvent"in window||delete Hs.transitionend.transition);function tu(t){if(Iu[t])return Iu[t];if(!Hs[t])return t;var e=Hs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in e_)return Iu[t]=e[n];return t}var t_=tu("animationend"),n_=tu("animationiteration"),i_=tu("animationstart"),r_=tu("transitionend"),s_=new Map,Vm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(t,e){s_.set(t,e),vs(e,[t])}for(var Du=0;Du<Vm.length;Du++){var Uu=Vm[Du],rM=Uu.toLowerCase(),sM=Uu[0].toUpperCase()+Uu.slice(1);Wr(rM,"on"+sM)}Wr(t_,"onAnimationEnd");Wr(n_,"onAnimationIteration");Wr(i_,"onAnimationStart");Wr("dblclick","onDoubleClick");Wr("focusin","onFocus");Wr("focusout","onBlur");Wr(r_,"onTransitionEnd");no("onMouseEnter",["mouseout","mouseover"]);no("onMouseLeave",["mouseout","mouseover"]);no("onPointerEnter",["pointerout","pointerover"]);no("onPointerLeave",["pointerout","pointerover"]);vs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vs("onBeforeInput",["compositionend","keypress","textInput","paste"]);vs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oM=new Set("cancel close invalid load scroll toggle".split(" ").concat($o));function Wm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,rS(i,e,void 0,t),t.currentTarget=null}function o_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Wm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Wm(r,a,c),s=l}}}if(yc)throw t=ih,yc=!1,ih=null,t}function At(t,e){var n=e[dh];n===void 0&&(n=e[dh]=new Set);var i=t+"__bubble";n.has(i)||(a_(e,t,2,!1),n.add(i))}function Fu(t,e,n){var i=0;e&&(i|=4),a_(n,t,i,e)}var ll="_reactListening"+Math.random().toString(36).slice(2);function Sa(t){if(!t[ll]){t[ll]=!0,pv.forEach(function(n){n!=="selectionchange"&&(oM.has(n)||Fu(n,!1,t),Fu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ll]||(e[ll]=!0,Fu("selectionchange",!1,e))}}function a_(t,e,n,i){switch(Wv(e)){case 1:var r=yS;break;case 4:r=SS;break;default:r=Xd}n=r.bind(null,e,n,t),r=void 0,!nh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ou(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=is(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Pv(function(){var c=s,u=Hd(n),d=[];e:{var h=s_.get(t);if(h!==void 0){var p=qd,v=t;switch(t){case"keypress":if(nc(n)===0)break e;case"keydown":case"keyup":p=FS;break;case"focusin":v="focus",p=Pu;break;case"focusout":v="blur",p=Pu;break;case"beforeblur":case"afterblur":p=Pu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Nm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ES;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=BS;break;case t_:case n_:case i_:p=bS;break;case r_:p=HS;break;case"scroll":p=MS;break;case"wheel":p=VS;break;case"copy":case"cut":case"paste":p=CS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Dm}var S=(e&4)!==0,g=!S&&t==="scroll",f=S?h!==null?h+"Capture":null:h;S=[];for(var m=c,_;m!==null;){_=m;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,f!==null&&(y=ma(m,f),y!=null&&S.push(Ma(m,y,_)))),g)break;m=m.return}0<S.length&&(h=new p(h,v,null,n,u),d.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",h&&n!==eh&&(v=n.relatedTarget||n.fromElement)&&(is(v)||v[sr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?is(v):null,v!==null&&(g=_s(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(S=Nm,y="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(S=Dm,y="onPointerLeave",f="onPointerEnter",m="pointer"),g=p==null?h:Gs(p),_=v==null?h:Gs(v),h=new S(y,m+"leave",p,n,u),h.target=g,h.relatedTarget=_,y=null,is(u)===c&&(S=new S(f,m+"enter",v,n,u),S.target=_,S.relatedTarget=g,y=S),g=y,p&&v)t:{for(S=p,f=v,m=0,_=S;_;_=ys(_))m++;for(_=0,y=f;y;y=ys(y))_++;for(;0<m-_;)S=ys(S),m--;for(;0<_-m;)f=ys(f),_--;for(;m--;){if(S===f||f!==null&&S===f.alternate)break t;S=ys(S),f=ys(f)}S=null}else S=null;p!==null&&Xm(d,h,p,S,!1),v!==null&&g!==null&&Xm(d,g,v,S,!0)}}e:{if(h=c?Gs(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=ZS;else if(Om(h))if(Zv)E=eM;else{E=QS;var w=JS}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=jS);if(E&&(E=E(t,c))){Kv(d,E,n,u);break e}w&&w(t,h,c),t==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&Kf(h,"number",h.value)}switch(w=c?Gs(c):window,t){case"focusin":(Om(w)||w.contentEditable==="true")&&(ks=w,ah=c,sa=null);break;case"focusout":sa=ah=ks=null;break;case"mousedown":lh=!0;break;case"contextmenu":case"mouseup":case"dragend":lh=!1,Gm(d,n,u);break;case"selectionchange":if(iM)break;case"keydown":case"keyup":Gm(d,n,u)}var x;if(Kd)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Bs?qv(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Yv&&n.locale!=="ko"&&(Bs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Bs&&(x=Xv()):(Rr=u,Yd="value"in Rr?Rr.value:Rr.textContent,Bs=!0)),w=Tc(c,M),0<w.length&&(M=new Im(M,t,null,n,u),d.push({event:M,listeners:w}),x?M.data=x:(x=$v(n),x!==null&&(M.data=x)))),(x=XS?YS(t,n):qS(t,n))&&(c=Tc(c,"onBeforeInput"),0<c.length&&(u=new Im("onBeforeInput","beforeinput",null,n,u),d.push({event:u,listeners:c}),u.data=x))}o_(d,e)})}function Ma(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Tc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ma(t,n),s!=null&&i.unshift(Ma(t,s,r)),s=ma(t,e),s!=null&&i.push(Ma(t,s,r))),t=t.return}return i}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Xm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ma(n,s),l!=null&&o.unshift(Ma(n,l,a))):r||(l=ma(n,s),l!=null&&o.push(Ma(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var aM=/\r\n?/g,lM=/\u0000|\uFFFD/g;function Ym(t){return(typeof t=="string"?t:""+t).replace(aM,`
`).replace(lM,"")}function cl(t,e,n){if(e=Ym(e),Ym(t)!==e&&n)throw Error(_e(425))}function Ac(){}var ch=null,uh=null;function fh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var hh=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,uM=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(t){return qm.resolve(null).then(t).catch(fM)}:hh;function fM(t){setTimeout(function(){throw t})}function zu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),_a(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);_a(e)}function Ur(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function $m(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var yo=Math.random().toString(36).slice(2),Di="__reactFiber$"+yo,wa="__reactProps$"+yo,sr="__reactContainer$"+yo,dh="__reactEvents$"+yo,hM="__reactListeners$"+yo,dM="__reactHandles$"+yo;function is(t){var e=t[Di];if(e)return e;for(var n=t.parentNode;n;){if(e=n[sr]||n[Di]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=$m(t);t!==null;){if(n=t[Di])return n;t=$m(t)}return e}t=n,n=t.parentNode}return null}function qa(t){return t=t[Di]||t[sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Gs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(_e(33))}function nu(t){return t[wa]||null}var ph=[],Vs=-1;function Xr(t){return{current:t}}function bt(t){0>Vs||(t.current=ph[Vs],ph[Vs]=null,Vs--)}function Tt(t,e){Vs++,ph[Vs]=t.current,t.current=e}var Gr={},yn=Xr(Gr),Bn=Xr(!1),cs=Gr;function io(t,e){var n=t.type.contextTypes;if(!n)return Gr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function kn(t){return t=t.childContextTypes,t!=null}function bc(){bt(Bn),bt(yn)}function Km(t,e,n){if(yn.current!==Gr)throw Error(_e(168));Tt(yn,e),Tt(Bn,n)}function l_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,Jy(t)||"Unknown",r));return Ft({},n,i)}function Rc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Gr,cs=yn.current,Tt(yn,t),Tt(Bn,Bn.current),!0}function Zm(t,e,n){var i=t.stateNode;if(!i)throw Error(_e(169));n?(t=l_(t,e,cs),i.__reactInternalMemoizedMergedChildContext=t,bt(Bn),bt(yn),Tt(yn,t)):bt(Bn),Tt(Bn,n)}var Ki=null,iu=!1,Bu=!1;function c_(t){Ki===null?Ki=[t]:Ki.push(t)}function pM(t){iu=!0,c_(t)}function Yr(){if(!Bu&&Ki!==null){Bu=!0;var t=0,e=vt;try{var n=Ki;for(vt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ki=null,iu=!1}catch(r){throw Ki!==null&&(Ki=Ki.slice(t+1)),Dv(Gd,Yr),r}finally{vt=e,Bu=!1}}return null}var Ws=[],Xs=0,Cc=null,Pc=0,ii=[],ri=0,us=null,Ji=1,Qi="";function ts(t,e){Ws[Xs++]=Pc,Ws[Xs++]=Cc,Cc=t,Pc=e}function u_(t,e,n){ii[ri++]=Ji,ii[ri++]=Qi,ii[ri++]=us,us=t;var i=Ji;t=Qi;var r=32-Mi(i)-1;i&=~(1<<r),n+=1;var s=32-Mi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ji=1<<32-Mi(e)+r|n<<r|i,Qi=s+t}else Ji=1<<s|n<<r|i,Qi=t}function Jd(t){t.return!==null&&(ts(t,1),u_(t,1,0))}function Qd(t){for(;t===Cc;)Cc=Ws[--Xs],Ws[Xs]=null,Pc=Ws[--Xs],Ws[Xs]=null;for(;t===us;)us=ii[--ri],ii[ri]=null,Qi=ii[--ri],ii[ri]=null,Ji=ii[--ri],ii[ri]=null}var Jn=null,Zn=null,Ct=!1,_i=null;function f_(t,e){var n=si(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Jm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Jn=t,Zn=Ur(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Jn=t,Zn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=us!==null?{id:Ji,overflow:Qi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=si(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Jn=t,Zn=null,!0):!1;default:return!1}}function mh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function gh(t){if(Ct){var e=Zn;if(e){var n=e;if(!Jm(t,e)){if(mh(t))throw Error(_e(418));e=Ur(n.nextSibling);var i=Jn;e&&Jm(t,e)?f_(i,n):(t.flags=t.flags&-4097|2,Ct=!1,Jn=t)}}else{if(mh(t))throw Error(_e(418));t.flags=t.flags&-4097|2,Ct=!1,Jn=t}}}function Qm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Jn=t}function ul(t){if(t!==Jn)return!1;if(!Ct)return Qm(t),Ct=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!fh(t.type,t.memoizedProps)),e&&(e=Zn)){if(mh(t))throw h_(),Error(_e(418));for(;e;)f_(t,e),e=Ur(e.nextSibling)}if(Qm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(_e(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Zn=Ur(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Zn=null}}else Zn=Jn?Ur(t.stateNode.nextSibling):null;return!0}function h_(){for(var t=Zn;t;)t=Ur(t.nextSibling)}function ro(){Zn=Jn=null,Ct=!1}function jd(t){_i===null?_i=[t]:_i.push(t)}var mM=cr.ReactCurrentBatchConfig;function No(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_e(309));var i=n.stateNode}if(!i)throw Error(_e(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(_e(284));if(!n._owner)throw Error(_e(290,t))}return t}function fl(t,e){throw t=Object.prototype.toString.call(e),Error(_e(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function jm(t){var e=t._init;return e(t._payload)}function d_(t){function e(f,m){if(t){var _=f.deletions;_===null?(f.deletions=[m],f.flags|=16):_.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Br(f,m),f.index=0,f.sibling=null,f}function s(f,m,_){return f.index=_,t?(_=f.alternate,_!==null?(_=_.index,_<m?(f.flags|=2,m):_):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,m,_,y){return m===null||m.tag!==6?(m=Yu(_,f.mode,y),m.return=f,m):(m=r(m,_),m.return=f,m)}function l(f,m,_,y){var E=_.type;return E===zs?u(f,m,_.props.children,y,_.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Mr&&jm(E)===m.type)?(y=r(m,_.props),y.ref=No(f,m,_),y.return=f,y):(y=cc(_.type,_.key,_.props,null,f.mode,y),y.ref=No(f,m,_),y.return=f,y)}function c(f,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=qu(_,f.mode,y),m.return=f,m):(m=r(m,_.children||[]),m.return=f,m)}function u(f,m,_,y,E){return m===null||m.tag!==7?(m=as(_,f.mode,y,E),m.return=f,m):(m=r(m,_),m.return=f,m)}function d(f,m,_){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Yu(""+m,f.mode,_),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case el:return _=cc(m.type,m.key,m.props,null,f.mode,_),_.ref=No(f,null,m),_.return=f,_;case Os:return m=qu(m,f.mode,_),m.return=f,m;case Mr:var y=m._init;return d(f,y(m._payload),_)}if(Yo(m)||bo(m))return m=as(m,f.mode,_,null),m.return=f,m;fl(f,m)}return null}function h(f,m,_,y){var E=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return E!==null?null:a(f,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case el:return _.key===E?l(f,m,_,y):null;case Os:return _.key===E?c(f,m,_,y):null;case Mr:return E=_._init,h(f,m,E(_._payload),y)}if(Yo(_)||bo(_))return E!==null?null:u(f,m,_,y,null);fl(f,_)}return null}function p(f,m,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(_)||null,a(m,f,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case el:return f=f.get(y.key===null?_:y.key)||null,l(m,f,y,E);case Os:return f=f.get(y.key===null?_:y.key)||null,c(m,f,y,E);case Mr:var w=y._init;return p(f,m,_,w(y._payload),E)}if(Yo(y)||bo(y))return f=f.get(_)||null,u(m,f,y,E,null);fl(m,y)}return null}function v(f,m,_,y){for(var E=null,w=null,x=m,M=m=0,I=null;x!==null&&M<_.length;M++){x.index>M?(I=x,x=null):I=x.sibling;var P=h(f,x,_[M],y);if(P===null){x===null&&(x=I);break}t&&x&&P.alternate===null&&e(f,x),m=s(P,m,M),w===null?E=P:w.sibling=P,w=P,x=I}if(M===_.length)return n(f,x),Ct&&ts(f,M),E;if(x===null){for(;M<_.length;M++)x=d(f,_[M],y),x!==null&&(m=s(x,m,M),w===null?E=x:w.sibling=x,w=x);return Ct&&ts(f,M),E}for(x=i(f,x);M<_.length;M++)I=p(x,f,M,_[M],y),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?M:I.key),m=s(I,m,M),w===null?E=I:w.sibling=I,w=I);return t&&x.forEach(function(L){return e(f,L)}),Ct&&ts(f,M),E}function S(f,m,_,y){var E=bo(_);if(typeof E!="function")throw Error(_e(150));if(_=E.call(_),_==null)throw Error(_e(151));for(var w=E=null,x=m,M=m=0,I=null,P=_.next();x!==null&&!P.done;M++,P=_.next()){x.index>M?(I=x,x=null):I=x.sibling;var L=h(f,x,P.value,y);if(L===null){x===null&&(x=I);break}t&&x&&L.alternate===null&&e(f,x),m=s(L,m,M),w===null?E=L:w.sibling=L,w=L,x=I}if(P.done)return n(f,x),Ct&&ts(f,M),E;if(x===null){for(;!P.done;M++,P=_.next())P=d(f,P.value,y),P!==null&&(m=s(P,m,M),w===null?E=P:w.sibling=P,w=P);return Ct&&ts(f,M),E}for(x=i(f,x);!P.done;M++,P=_.next())P=p(x,f,M,P.value,y),P!==null&&(t&&P.alternate!==null&&x.delete(P.key===null?M:P.key),m=s(P,m,M),w===null?E=P:w.sibling=P,w=P);return t&&x.forEach(function(U){return e(f,U)}),Ct&&ts(f,M),E}function g(f,m,_,y){if(typeof _=="object"&&_!==null&&_.type===zs&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case el:e:{for(var E=_.key,w=m;w!==null;){if(w.key===E){if(E=_.type,E===zs){if(w.tag===7){n(f,w.sibling),m=r(w,_.props.children),m.return=f,f=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Mr&&jm(E)===w.type){n(f,w.sibling),m=r(w,_.props),m.ref=No(f,w,_),m.return=f,f=m;break e}n(f,w);break}else e(f,w);w=w.sibling}_.type===zs?(m=as(_.props.children,f.mode,y,_.key),m.return=f,f=m):(y=cc(_.type,_.key,_.props,null,f.mode,y),y.ref=No(f,m,_),y.return=f,f=y)}return o(f);case Os:e:{for(w=_.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(f,m.sibling),m=r(m,_.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=qu(_,f.mode,y),m.return=f,f=m}return o(f);case Mr:return w=_._init,g(f,m,w(_._payload),y)}if(Yo(_))return v(f,m,_,y);if(bo(_))return S(f,m,_,y);fl(f,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,_),m.return=f,f=m):(n(f,m),m=Yu(_,f.mode,y),m.return=f,f=m),o(f)):n(f,m)}return g}var so=d_(!0),p_=d_(!1),Lc=Xr(null),Nc=null,Ys=null,ep=null;function tp(){ep=Ys=Nc=null}function np(t){var e=Lc.current;bt(Lc),t._currentValue=e}function vh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function js(t,e){Nc=t,ep=Ys=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Fn=!0),t.firstContext=null)}function ai(t){var e=t._currentValue;if(ep!==t)if(t={context:t,memoizedValue:e,next:null},Ys===null){if(Nc===null)throw Error(_e(308));Ys=t,Nc.dependencies={lanes:0,firstContext:t}}else Ys=Ys.next=t;return e}var rs=null;function ip(t){rs===null?rs=[t]:rs.push(t)}function m_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,ip(e)):(n.next=r.next,r.next=n),e.interleaved=n,or(t,i)}function or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var wr=!1;function rp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function g_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Fr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,or(t,n)}return r=i.interleaved,r===null?(e.next=e,ip(i)):(e.next=r.next,r.next=e),i.interleaved=e,or(t,n)}function ic(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Vd(t,n)}}function e0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ic(t,e,n,i){var r=t.updateQueue;wr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,S=a;switch(h=e,p=n,S.tag){case 1:if(v=S.payload,typeof v=="function"){d=v.call(p,d,h);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,h=typeof v=="function"?v.call(p,d,h):v,h==null)break e;d=Ft({},d,h);break e;case 2:wr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);hs|=o,t.lanes=o,t.memoizedState=d}}function t0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var $a={},Oi=Xr($a),Ea=Xr($a),Ta=Xr($a);function ss(t){if(t===$a)throw Error(_e(174));return t}function sp(t,e){switch(Tt(Ta,e),Tt(Ea,t),Tt(Oi,$a),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Jf(e,t)}bt(Oi),Tt(Oi,e)}function oo(){bt(Oi),bt(Ea),bt(Ta)}function v_(t){ss(Ta.current);var e=ss(Oi.current),n=Jf(e,t.type);e!==n&&(Tt(Ea,t),Tt(Oi,n))}function op(t){Ea.current===t&&(bt(Oi),bt(Ea))}var Lt=Xr(0);function Dc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ku=[];function ap(){for(var t=0;t<ku.length;t++)ku[t]._workInProgressVersionPrimary=null;ku.length=0}var rc=cr.ReactCurrentDispatcher,Hu=cr.ReactCurrentBatchConfig,fs=0,Dt=null,qt=null,jt=null,Uc=!1,oa=!1,Aa=0,gM=0;function dn(){throw Error(_e(321))}function lp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ti(t[n],e[n]))return!1;return!0}function cp(t,e,n,i,r,s){if(fs=s,Dt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rc.current=t===null||t.memoizedState===null?yM:SM,t=n(i,r),oa){s=0;do{if(oa=!1,Aa=0,25<=s)throw Error(_e(301));s+=1,jt=qt=null,e.updateQueue=null,rc.current=MM,t=n(i,r)}while(oa)}if(rc.current=Fc,e=qt!==null&&qt.next!==null,fs=0,jt=qt=Dt=null,Uc=!1,e)throw Error(_e(300));return t}function up(){var t=Aa!==0;return Aa=0,t}function Li(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Dt.memoizedState=jt=t:jt=jt.next=t,jt}function li(){if(qt===null){var t=Dt.alternate;t=t!==null?t.memoizedState:null}else t=qt.next;var e=jt===null?Dt.memoizedState:jt.next;if(e!==null)jt=e,qt=t;else{if(t===null)throw Error(_e(310));qt=t,t={memoizedState:qt.memoizedState,baseState:qt.baseState,baseQueue:qt.baseQueue,queue:qt.queue,next:null},jt===null?Dt.memoizedState=jt=t:jt=jt.next=t}return jt}function ba(t,e){return typeof e=="function"?e(t):e}function Gu(t){var e=li(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=qt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((fs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Dt.lanes|=u,hs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Ti(i,e.memoizedState)||(Fn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Dt.lanes|=s,hs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Vu(t){var e=li(),n=e.queue;if(n===null)throw Error(_e(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ti(s,e.memoizedState)||(Fn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function __(){}function x_(t,e){var n=Dt,i=li(),r=e(),s=!Ti(i.memoizedState,r);if(s&&(i.memoizedState=r,Fn=!0),i=i.queue,fp(M_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||jt!==null&&jt.memoizedState.tag&1){if(n.flags|=2048,Ra(9,S_.bind(null,n,i,r,e),void 0,null),nn===null)throw Error(_e(349));fs&30||y_(n,e,r)}return r}function y_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function S_(t,e,n,i){e.value=n,e.getSnapshot=i,w_(e)&&E_(t)}function M_(t,e,n){return n(function(){w_(e)&&E_(t)})}function w_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ti(t,n)}catch{return!0}}function E_(t){var e=or(t,1);e!==null&&wi(e,t,1,-1)}function n0(t){var e=Li();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},e.queue=t,t=t.dispatch=xM.bind(null,Dt,t),[e.memoizedState,t]}function Ra(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function T_(){return li().memoizedState}function sc(t,e,n,i){var r=Li();Dt.flags|=t,r.memoizedState=Ra(1|e,n,void 0,i===void 0?null:i)}function ru(t,e,n,i){var r=li();i=i===void 0?null:i;var s=void 0;if(qt!==null){var o=qt.memoizedState;if(s=o.destroy,i!==null&&lp(i,o.deps)){r.memoizedState=Ra(e,n,s,i);return}}Dt.flags|=t,r.memoizedState=Ra(1|e,n,s,i)}function i0(t,e){return sc(8390656,8,t,e)}function fp(t,e){return ru(2048,8,t,e)}function A_(t,e){return ru(4,2,t,e)}function b_(t,e){return ru(4,4,t,e)}function R_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function C_(t,e,n){return n=n!=null?n.concat([t]):null,ru(4,4,R_.bind(null,e,t),n)}function hp(){}function P_(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&lp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function L_(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&lp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function N_(t,e,n){return fs&21?(Ti(n,e)||(n=Ov(),Dt.lanes|=n,hs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Fn=!0),t.memoizedState=n)}function vM(t,e){var n=vt;vt=n!==0&&4>n?n:4,t(!0);var i=Hu.transition;Hu.transition={};try{t(!1),e()}finally{vt=n,Hu.transition=i}}function I_(){return li().memoizedState}function _M(t,e,n){var i=zr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},D_(t))U_(e,n);else if(n=m_(t,e,n,i),n!==null){var r=Rn();wi(n,t,i,r),F_(n,e,i)}}function xM(t,e,n){var i=zr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(D_(t))U_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ti(a,o)){var l=e.interleaved;l===null?(r.next=r,ip(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=m_(t,e,r,i),n!==null&&(r=Rn(),wi(n,t,i,r),F_(n,e,i))}}function D_(t){var e=t.alternate;return t===Dt||e!==null&&e===Dt}function U_(t,e){oa=Uc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function F_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Vd(t,n)}}var Fc={readContext:ai,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useInsertionEffect:dn,useLayoutEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useMutableSource:dn,useSyncExternalStore:dn,useId:dn,unstable_isNewReconciler:!1},yM={readContext:ai,useCallback:function(t,e){return Li().memoizedState=[t,e===void 0?null:e],t},useContext:ai,useEffect:i0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,sc(4194308,4,R_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return sc(4194308,4,t,e)},useInsertionEffect:function(t,e){return sc(4,2,t,e)},useMemo:function(t,e){var n=Li();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Li();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=_M.bind(null,Dt,t),[i.memoizedState,t]},useRef:function(t){var e=Li();return t={current:t},e.memoizedState=t},useState:n0,useDebugValue:hp,useDeferredValue:function(t){return Li().memoizedState=t},useTransition:function(){var t=n0(!1),e=t[0];return t=vM.bind(null,t[1]),Li().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Dt,r=Li();if(Ct){if(n===void 0)throw Error(_e(407));n=n()}else{if(n=e(),nn===null)throw Error(_e(349));fs&30||y_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,i0(M_.bind(null,i,s,t),[t]),i.flags|=2048,Ra(9,S_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Li(),e=nn.identifierPrefix;if(Ct){var n=Qi,i=Ji;n=(i&~(1<<32-Mi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Aa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=gM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},SM={readContext:ai,useCallback:P_,useContext:ai,useEffect:fp,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:Gu,useRef:T_,useState:function(){return Gu(ba)},useDebugValue:hp,useDeferredValue:function(t){var e=li();return N_(e,qt.memoizedState,t)},useTransition:function(){var t=Gu(ba)[0],e=li().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1},MM={readContext:ai,useCallback:P_,useContext:ai,useEffect:fp,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:Vu,useRef:T_,useState:function(){return Vu(ba)},useDebugValue:hp,useDeferredValue:function(t){var e=li();return qt===null?e.memoizedState=t:N_(e,qt.memoizedState,t)},useTransition:function(){var t=Vu(ba)[0],e=li().memoizedState;return[t,e]},useMutableSource:__,useSyncExternalStore:x_,useId:I_,unstable_isNewReconciler:!1};function gi(t,e){if(t&&t.defaultProps){e=Ft({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function _h(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var su={isMounted:function(t){return(t=t._reactInternals)?_s(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=zr(t),s=tr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Fr(t,s,r),e!==null&&(wi(e,t,r,i),ic(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=zr(t),s=tr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Fr(t,s,r),e!==null&&(wi(e,t,r,i),ic(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rn(),i=zr(t),r=tr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Fr(t,r,i),e!==null&&(wi(e,t,i,n),ic(e,t,i))}};function r0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ya(n,i)||!ya(r,s):!0}function O_(t,e,n){var i=!1,r=Gr,s=e.contextType;return typeof s=="object"&&s!==null?s=ai(s):(r=kn(e)?cs:yn.current,i=e.contextTypes,s=(i=i!=null)?io(t,r):Gr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=su,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function s0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&su.enqueueReplaceState(e,e.state,null)}function xh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},rp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ai(s):(s=kn(e)?cs:yn.current,r.context=io(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(_h(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&su.enqueueReplaceState(r,r.state,null),Ic(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ao(t,e){try{var n="",i=e;do n+=Zy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Wu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function yh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var wM=typeof WeakMap=="function"?WeakMap:Map;function z_(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){zc||(zc=!0,Ph=i),yh(t,e)},n}function B_(t,e,n){n=tr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){yh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){yh(t,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function o0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new wM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=OM.bind(null,t,e,n),e.then(t,t))}function a0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function l0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Fr(n,e,1))),n.lanes|=1),t)}var EM=cr.ReactCurrentOwner,Fn=!1;function Tn(t,e,n,i){e.child=t===null?p_(e,null,n,i):so(e,t.child,n,i)}function c0(t,e,n,i,r){n=n.render;var s=e.ref;return js(e,r),i=cp(t,e,n,i,s,r),n=up(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(Ct&&n&&Jd(e),e.flags|=1,Tn(t,e,i,r),e.child)}function u0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!yp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,k_(t,e,s,i,r)):(t=cc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ya,n(o,i)&&t.ref===e.ref)return ar(t,e,r)}return e.flags|=1,t=Br(s,i),t.ref=e.ref,t.return=e,e.child=t}function k_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ya(s,i)&&t.ref===e.ref)if(Fn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Fn=!0);else return e.lanes=t.lanes,ar(t,e,r)}return Sh(t,e,n,i,r)}function H_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt($s,qn),qn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Tt($s,qn),qn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Tt($s,qn),qn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Tt($s,qn),qn|=i;return Tn(t,e,r,n),e.child}function G_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Sh(t,e,n,i,r){var s=kn(n)?cs:yn.current;return s=io(e,s),js(e,r),n=cp(t,e,n,i,s,r),i=up(),t!==null&&!Fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ar(t,e,r)):(Ct&&i&&Jd(e),e.flags|=1,Tn(t,e,n,r),e.child)}function f0(t,e,n,i,r){if(kn(n)){var s=!0;Rc(e)}else s=!1;if(js(e,r),e.stateNode===null)oc(t,e),O_(e,n,i),xh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ai(c):(c=kn(n)?cs:yn.current,c=io(e,c));var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&s0(e,o,i,c),wr=!1;var h=e.memoizedState;o.state=h,Ic(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Bn.current||wr?(typeof u=="function"&&(_h(e,n,u,i),l=e.memoizedState),(a=wr||r0(e,n,a,i,h,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,g_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:gi(e.type,a),o.props=c,d=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ai(l):(l=kn(n)?cs:yn.current,l=io(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&s0(e,o,i,l),wr=!1,h=e.memoizedState,o.state=h,Ic(e,i,o,r);var v=e.memoizedState;a!==d||h!==v||Bn.current||wr?(typeof p=="function"&&(_h(e,n,p,i),v=e.memoizedState),(c=wr||r0(e,n,c,i,h,v,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Mh(t,e,n,i,s,r)}function Mh(t,e,n,i,r,s){G_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Zm(e,n,!1),ar(t,e,s);i=e.stateNode,EM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=so(e,t.child,null,s),e.child=so(e,null,a,s)):Tn(t,e,a,s),e.memoizedState=i.state,r&&Zm(e,n,!0),e.child}function V_(t){var e=t.stateNode;e.pendingContext?Km(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Km(t,e.context,!1),sp(t,e.containerInfo)}function h0(t,e,n,i,r){return ro(),jd(r),e.flags|=256,Tn(t,e,n,i),e.child}var wh={dehydrated:null,treeContext:null,retryLane:0};function Eh(t){return{baseLanes:t,cachePool:null,transitions:null}}function W_(t,e,n){var i=e.pendingProps,r=Lt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Tt(Lt,r&1),t===null)return gh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=lu(o,i,0,null),t=as(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Eh(n),e.memoizedState=wh,t):dp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return TM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Br(a,s):(s=as(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Eh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=wh,i}return s=t.child,t=s.sibling,i=Br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function dp(t,e){return e=lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function hl(t,e,n,i){return i!==null&&jd(i),so(e,t.child,null,n),t=dp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function TM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Wu(Error(_e(422))),hl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=lu({mode:"visible",children:i.children},r,0,null),s=as(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&so(e,t.child,null,o),e.child.memoizedState=Eh(o),e.memoizedState=wh,s);if(!(e.mode&1))return hl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(_e(419)),i=Wu(s,i,void 0),hl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Fn||a){if(i=nn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,or(t,r),wi(i,t,r,-1))}return xp(),i=Wu(Error(_e(421))),hl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=zM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Zn=Ur(r.nextSibling),Jn=e,Ct=!0,_i=null,t!==null&&(ii[ri++]=Ji,ii[ri++]=Qi,ii[ri++]=us,Ji=t.id,Qi=t.overflow,us=e),e=dp(e,i.children),e.flags|=4096,e)}function d0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),vh(t.return,e,n)}function Xu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function X_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Tn(t,e,i.children,n),i=Lt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&d0(t,n,e);else if(t.tag===19)d0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Tt(Lt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Dc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Xu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Dc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Xu(e,!0,n,null,s);break;case"together":Xu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function oc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ar(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),hs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(_e(153));if(e.child!==null){for(t=e.child,n=Br(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Br(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function AM(t,e,n){switch(e.tag){case 3:V_(e),ro();break;case 5:v_(e);break;case 1:kn(e.type)&&Rc(e);break;case 4:sp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Lc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Lt,Lt.current&1),e.flags|=128,null):n&e.child.childLanes?W_(t,e,n):(Tt(Lt,Lt.current&1),t=ar(t,e,n),t!==null?t.sibling:null);Tt(Lt,Lt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return X_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Lt,Lt.current),i)break;return null;case 22:case 23:return e.lanes=0,H_(t,e,n)}return ar(t,e,n)}var Y_,Th,q_,$_;Y_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Th=function(){};q_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ss(Oi.current);var s=null;switch(n){case"input":r=qf(t,r),i=qf(t,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=Zf(t,r),i=Zf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Ac)}Qf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(da.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(da.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&At("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Io(t,e){if(!Ct)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function pn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function bM(t,e,n){var i=e.pendingProps;switch(Qd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(e),null;case 1:return kn(e.type)&&bc(),pn(e),null;case 3:return i=e.stateNode,oo(),bt(Bn),bt(yn),ap(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ul(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(Ih(_i),_i=null))),Th(t,e),pn(e),null;case 5:op(e);var r=ss(Ta.current);if(n=e.type,t!==null&&e.stateNode!=null)q_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return pn(e),null}if(t=ss(Oi.current),ul(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Di]=e,i[wa]=s,t=(e.mode&1)!==0,n){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<$o.length;r++)At($o[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":Mm(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":Em(i,s),At("invalid",i)}Qf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&cl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&cl(i.textContent,a,t),r=["children",""+a]):da.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&At("scroll",i)}switch(n){case"input":tl(i),wm(i,s,!0);break;case"textarea":tl(i),Tm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ac)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Mv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Di]=e,t[wa]=i,Y_(t,e,!1,!1),e.stateNode=t;e:{switch(o=jf(n,i),n){case"dialog":At("cancel",t),At("close",t),r=i;break;case"iframe":case"object":case"embed":At("load",t),r=i;break;case"video":case"audio":for(r=0;r<$o.length;r++)At($o[r],t);r=i;break;case"source":At("error",t),r=i;break;case"img":case"image":case"link":At("error",t),At("load",t),r=i;break;case"details":At("toggle",t),r=i;break;case"input":Mm(t,i),r=qf(t,i),At("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),At("invalid",t);break;case"textarea":Em(t,i),r=Zf(t,i),At("invalid",t);break;default:r=i}Qf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Tv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&pa(t,l):typeof l=="number"&&pa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(da.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",t):l!=null&&Od(t,s,l,o))}switch(n){case"input":tl(t),wm(t,i,!1);break;case"textarea":tl(t),Tm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Hr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ks(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ks(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Ac)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return pn(e),null;case 6:if(t&&e.stateNode!=null)$_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(n=ss(Ta.current),ss(Oi.current),ul(e)){if(i=e.stateNode,n=e.memoizedProps,i[Di]=e,(s=i.nodeValue!==n)&&(t=Jn,t!==null))switch(t.tag){case 3:cl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&cl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Di]=e,e.stateNode=i}return pn(e),null;case 13:if(bt(Lt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ct&&Zn!==null&&e.mode&1&&!(e.flags&128))h_(),ro(),e.flags|=98560,s=!1;else if(s=ul(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[Di]=e}else ro(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;pn(e),s=!1}else _i!==null&&(Ih(_i),_i=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Lt.current&1?$t===0&&($t=3):xp())),e.updateQueue!==null&&(e.flags|=4),pn(e),null);case 4:return oo(),Th(t,e),t===null&&Sa(e.stateNode.containerInfo),pn(e),null;case 10:return np(e.type._context),pn(e),null;case 17:return kn(e.type)&&bc(),pn(e),null;case 19:if(bt(Lt),s=e.memoizedState,s===null)return pn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Io(s,!1);else{if($t!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Dc(t),o!==null){for(e.flags|=128,Io(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Tt(Lt,Lt.current&1|2),e.child}t=t.sibling}s.tail!==null&&kt()>lo&&(e.flags|=128,i=!0,Io(s,!1),e.lanes=4194304)}else{if(!i)if(t=Dc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Io(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ct)return pn(e),null}else 2*kt()-s.renderingStartTime>lo&&n!==1073741824&&(e.flags|=128,i=!0,Io(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,n=Lt.current,Tt(Lt,i?n&1|2:n&1),e):(pn(e),null);case 22:case 23:return _p(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?qn&1073741824&&(pn(e),e.subtreeFlags&6&&(e.flags|=8192)):pn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function RM(t,e){switch(Qd(e),e.tag){case 1:return kn(e.type)&&bc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return oo(),bt(Bn),bt(yn),ap(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return op(e),null;case 13:if(bt(Lt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));ro()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return bt(Lt),null;case 4:return oo(),null;case 10:return np(e.type._context),null;case 22:case 23:return _p(),null;case 24:return null;default:return null}}var dl=!1,vn=!1,CM=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function qs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){zt(t,e,i)}else n.current=null}function Ah(t,e,n){try{n()}catch(i){zt(t,e,i)}}var p0=!1;function PM(t,e){if(ch=wc,t=jv(),Zd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,d=t,h=null;t:for(;;){for(var p;d!==n||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===t)break t;if(h===n&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(uh={focusedElem:t,selectionRange:n},wc=!1,Oe=e;Oe!==null;)if(e=Oe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Oe=t;else for(;Oe!==null;){e=Oe;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var S=v.memoizedProps,g=v.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?S:gi(e.type,S),g);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(y){zt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}return v=p0,p0=!1,v}function aa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ah(e,n,s)}r=r.next}while(r!==i)}}function ou(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function bh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function K_(t){var e=t.alternate;e!==null&&(t.alternate=null,K_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Di],delete e[wa],delete e[dh],delete e[hM],delete e[dM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Z_(t){return t.tag===5||t.tag===3||t.tag===4}function m0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Z_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Rh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ac));else if(i!==4&&(t=t.child,t!==null))for(Rh(t,e,n),t=t.sibling;t!==null;)Rh(t,e,n),t=t.sibling}function Ch(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Ch(t,e,n),t=t.sibling;t!==null;)Ch(t,e,n),t=t.sibling}var sn=null,vi=!1;function hr(t,e,n){for(n=n.child;n!==null;)J_(t,e,n),n=n.sibling}function J_(t,e,n){if(Fi&&typeof Fi.onCommitFiberUnmount=="function")try{Fi.onCommitFiberUnmount(Qc,n)}catch{}switch(n.tag){case 5:vn||qs(n,e);case 6:var i=sn,r=vi;sn=null,hr(t,e,n),sn=i,vi=r,sn!==null&&(vi?(t=sn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):sn.removeChild(n.stateNode));break;case 18:sn!==null&&(vi?(t=sn,n=n.stateNode,t.nodeType===8?zu(t.parentNode,n):t.nodeType===1&&zu(t,n),_a(t)):zu(sn,n.stateNode));break;case 4:i=sn,r=vi,sn=n.stateNode.containerInfo,vi=!0,hr(t,e,n),sn=i,vi=r;break;case 0:case 11:case 14:case 15:if(!vn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Ah(n,e,o),r=r.next}while(r!==i)}hr(t,e,n);break;case 1:if(!vn&&(qs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){zt(n,e,a)}hr(t,e,n);break;case 21:hr(t,e,n);break;case 22:n.mode&1?(vn=(i=vn)||n.memoizedState!==null,hr(t,e,n),vn=i):hr(t,e,n);break;default:hr(t,e,n)}}function g0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new CM),e.forEach(function(i){var r=BM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function hi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:sn=a.stateNode,vi=!1;break e;case 3:sn=a.stateNode.containerInfo,vi=!0;break e;case 4:sn=a.stateNode.containerInfo,vi=!0;break e}a=a.return}if(sn===null)throw Error(_e(160));J_(s,o,r),sn=null,vi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Q_(e,t),e=e.sibling}function Q_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(hi(e,t),Ri(t),i&4){try{aa(3,t,t.return),ou(3,t)}catch(S){zt(t,t.return,S)}try{aa(5,t,t.return)}catch(S){zt(t,t.return,S)}}break;case 1:hi(e,t),Ri(t),i&512&&n!==null&&qs(n,n.return);break;case 5:if(hi(e,t),Ri(t),i&512&&n!==null&&qs(n,n.return),t.flags&32){var r=t.stateNode;try{pa(r,"")}catch(S){zt(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&yv(r,s),jf(a,o);var c=jf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],d=l[o+1];u==="style"?Tv(r,d):u==="dangerouslySetInnerHTML"?wv(r,d):u==="children"?pa(r,d):Od(r,u,d,c)}switch(a){case"input":$f(r,s);break;case"textarea":Sv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Ks(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?Ks(r,!!s.multiple,s.defaultValue,!0):Ks(r,!!s.multiple,s.multiple?[]:"",!1))}r[wa]=s}catch(S){zt(t,t.return,S)}}break;case 6:if(hi(e,t),Ri(t),i&4){if(t.stateNode===null)throw Error(_e(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){zt(t,t.return,S)}}break;case 3:if(hi(e,t),Ri(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{_a(e.containerInfo)}catch(S){zt(t,t.return,S)}break;case 4:hi(e,t),Ri(t);break;case 13:hi(e,t),Ri(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(gp=kt())),i&4&&g0(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(vn=(c=vn)||u,hi(e,t),vn=c):hi(e,t),Ri(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Oe=t,u=t.child;u!==null;){for(d=Oe=u;Oe!==null;){switch(h=Oe,p=h.child,h.tag){case 0:case 11:case 14:case 15:aa(4,h,h.return);break;case 1:qs(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(S){zt(i,n,S)}}break;case 5:qs(h,h.return);break;case 22:if(h.memoizedState!==null){_0(d);continue}}p!==null?(p.return=h,Oe=p):_0(d)}u=u.sibling}e:for(u=null,d=t;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Ev("display",o))}catch(S){zt(t,t.return,S)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(S){zt(t,t.return,S)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:hi(e,t),Ri(t),i&4&&g0(t);break;case 21:break;default:hi(e,t),Ri(t)}}function Ri(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Z_(n)){var i=n;break e}n=n.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(pa(r,""),i.flags&=-33);var s=m0(t);Ch(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=m0(t);Rh(t,a,o);break;default:throw Error(_e(161))}}catch(l){zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function LM(t,e,n){Oe=t,j_(t)}function j_(t,e,n){for(var i=(t.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||dl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||vn;a=dl;var c=vn;if(dl=o,(vn=l)&&!c)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?x0(r):l!==null?(l.return=o,Oe=l):x0(r);for(;s!==null;)Oe=s,j_(s),s=s.sibling;Oe=r,dl=a,vn=c}v0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):v0(t)}}function v0(t){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:vn||ou(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!vn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:gi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&t0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}t0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&_a(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}vn||e.flags&512&&bh(e)}catch(h){zt(e,e.return,h)}}if(e===t){Oe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function _0(t){for(;Oe!==null;){var e=Oe;if(e===t){Oe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Oe=n;break}Oe=e.return}}function x0(t){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ou(4,e)}catch(l){zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{bh(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{bh(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===t){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var NM=Math.ceil,Oc=cr.ReactCurrentDispatcher,pp=cr.ReactCurrentOwner,oi=cr.ReactCurrentBatchConfig,ft=0,nn=null,Yt=null,an=0,qn=0,$s=Xr(0),$t=0,Ca=null,hs=0,au=0,mp=0,la=null,Dn=null,gp=0,lo=1/0,$i=null,zc=!1,Ph=null,Or=null,pl=!1,Cr=null,Bc=0,ca=0,Lh=null,ac=-1,lc=0;function Rn(){return ft&6?kt():ac!==-1?ac:ac=kt()}function zr(t){return t.mode&1?ft&2&&an!==0?an&-an:mM.transition!==null?(lc===0&&(lc=Ov()),lc):(t=vt,t!==0||(t=window.event,t=t===void 0?16:Wv(t.type)),t):1}function wi(t,e,n,i){if(50<ca)throw ca=0,Lh=null,Error(_e(185));Xa(t,n,i),(!(ft&2)||t!==nn)&&(t===nn&&(!(ft&2)&&(au|=n),$t===4&&Ar(t,an)),Hn(t,i),n===1&&ft===0&&!(e.mode&1)&&(lo=kt()+500,iu&&Yr()))}function Hn(t,e){var n=t.callbackNode;mS(t,e);var i=Mc(t,t===nn?an:0);if(i===0)n!==null&&Rm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Rm(n),e===1)t.tag===0?pM(y0.bind(null,t)):c_(y0.bind(null,t)),uM(function(){!(ft&6)&&Yr()}),n=null;else{switch(zv(i)){case 1:n=Gd;break;case 4:n=Uv;break;case 16:n=Sc;break;case 536870912:n=Fv;break;default:n=Sc}n=ax(n,ex.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function ex(t,e){if(ac=-1,lc=0,ft&6)throw Error(_e(327));var n=t.callbackNode;if(eo()&&t.callbackNode!==n)return null;var i=Mc(t,t===nn?an:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=kc(t,i);else{e=i;var r=ft;ft|=2;var s=nx();(nn!==t||an!==e)&&($i=null,lo=kt()+500,os(t,e));do try{UM();break}catch(a){tx(t,a)}while(!0);tp(),Oc.current=s,ft=r,Yt!==null?e=0:(nn=null,an=0,e=$t)}if(e!==0){if(e===2&&(r=rh(t),r!==0&&(i=r,e=Nh(t,r))),e===1)throw n=Ca,os(t,0),Ar(t,i),Hn(t,kt()),n;if(e===6)Ar(t,i);else{if(r=t.current.alternate,!(i&30)&&!IM(r)&&(e=kc(t,i),e===2&&(s=rh(t),s!==0&&(i=s,e=Nh(t,s))),e===1))throw n=Ca,os(t,0),Ar(t,i),Hn(t,kt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ns(t,Dn,$i);break;case 3:if(Ar(t,i),(i&130023424)===i&&(e=gp+500-kt(),10<e)){if(Mc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Rn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=hh(ns.bind(null,t,Dn,$i),e);break}ns(t,Dn,$i);break;case 4:if(Ar(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Mi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*NM(i/1960))-i,10<i){t.timeoutHandle=hh(ns.bind(null,t,Dn,$i),i);break}ns(t,Dn,$i);break;case 5:ns(t,Dn,$i);break;default:throw Error(_e(329))}}}return Hn(t,kt()),t.callbackNode===n?ex.bind(null,t):null}function Nh(t,e){var n=la;return t.current.memoizedState.isDehydrated&&(os(t,e).flags|=256),t=kc(t,e),t!==2&&(e=Dn,Dn=n,e!==null&&Ih(e)),t}function Ih(t){Dn===null?Dn=t:Dn.push.apply(Dn,t)}function IM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ti(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ar(t,e){for(e&=~mp,e&=~au,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Mi(e),i=1<<n;t[n]=-1,e&=~i}}function y0(t){if(ft&6)throw Error(_e(327));eo();var e=Mc(t,0);if(!(e&1))return Hn(t,kt()),null;var n=kc(t,e);if(t.tag!==0&&n===2){var i=rh(t);i!==0&&(e=i,n=Nh(t,i))}if(n===1)throw n=Ca,os(t,0),Ar(t,e),Hn(t,kt()),n;if(n===6)throw Error(_e(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ns(t,Dn,$i),Hn(t,kt()),null}function vp(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(lo=kt()+500,iu&&Yr())}}function ds(t){Cr!==null&&Cr.tag===0&&!(ft&6)&&eo();var e=ft;ft|=1;var n=oi.transition,i=vt;try{if(oi.transition=null,vt=1,t)return t()}finally{vt=i,oi.transition=n,ft=e,!(ft&6)&&Yr()}}function _p(){qn=$s.current,bt($s)}function os(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,cM(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Qd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&bc();break;case 3:oo(),bt(Bn),bt(yn),ap();break;case 5:op(i);break;case 4:oo();break;case 13:bt(Lt);break;case 19:bt(Lt);break;case 10:np(i.type._context);break;case 22:case 23:_p()}n=n.return}if(nn=t,Yt=t=Br(t.current,null),an=qn=e,$t=0,Ca=null,mp=au=hs=0,Dn=la=null,rs!==null){for(e=0;e<rs.length;e++)if(n=rs[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}rs=null}return t}function tx(t,e){do{var n=Yt;try{if(tp(),rc.current=Fc,Uc){for(var i=Dt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Uc=!1}if(fs=0,jt=qt=Dt=null,oa=!1,Aa=0,pp.current=null,n===null||n.return===null){$t=1,Ca=e,Yt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=an,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=a0(o);if(p!==null){p.flags&=-257,l0(p,o,a,s,e),p.mode&1&&o0(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var S=new Set;S.add(l),e.updateQueue=S}else v.add(l);break e}else{if(!(e&1)){o0(s,c,e),xp();break e}l=Error(_e(426))}}else if(Ct&&a.mode&1){var g=a0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),l0(g,o,a,s,e),jd(ao(l,a));break e}}s=l=ao(l,a),$t!==4&&($t=2),la===null?la=[s]:la.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=z_(s,l,e);e0(s,f);break e;case 1:a=l;var m=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Or===null||!Or.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=B_(s,a,e);e0(s,y);break e}}s=s.return}while(s!==null)}rx(n)}catch(E){e=E,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function nx(){var t=Oc.current;return Oc.current=Fc,t===null?Fc:t}function xp(){($t===0||$t===3||$t===2)&&($t=4),nn===null||!(hs&268435455)&&!(au&268435455)||Ar(nn,an)}function kc(t,e){var n=ft;ft|=2;var i=nx();(nn!==t||an!==e)&&($i=null,os(t,e));do try{DM();break}catch(r){tx(t,r)}while(!0);if(tp(),ft=n,Oc.current=i,Yt!==null)throw Error(_e(261));return nn=null,an=0,$t}function DM(){for(;Yt!==null;)ix(Yt)}function UM(){for(;Yt!==null&&!oS();)ix(Yt)}function ix(t){var e=ox(t.alternate,t,qn);t.memoizedProps=t.pendingProps,e===null?rx(t):Yt=e,pp.current=null}function rx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=RM(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{$t=6,Yt=null;return}}else if(n=bM(n,e,qn),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);$t===0&&($t=5)}function ns(t,e,n){var i=vt,r=oi.transition;try{oi.transition=null,vt=1,FM(t,e,n,i)}finally{oi.transition=r,vt=i}return null}function FM(t,e,n,i){do eo();while(Cr!==null);if(ft&6)throw Error(_e(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(_e(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(gS(t,s),t===nn&&(Yt=nn=null,an=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||pl||(pl=!0,ax(Sc,function(){return eo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=oi.transition,oi.transition=null;var o=vt;vt=1;var a=ft;ft|=4,pp.current=null,PM(t,n),Q_(n,t),nM(uh),wc=!!ch,uh=ch=null,t.current=n,LM(n),aS(),ft=a,vt=o,oi.transition=s}else t.current=n;if(pl&&(pl=!1,Cr=t,Bc=r),s=t.pendingLanes,s===0&&(Or=null),uS(n.stateNode),Hn(t,kt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(zc)throw zc=!1,t=Ph,Ph=null,t;return Bc&1&&t.tag!==0&&eo(),s=t.pendingLanes,s&1?t===Lh?ca++:(ca=0,Lh=t):ca=0,Yr(),null}function eo(){if(Cr!==null){var t=zv(Bc),e=oi.transition,n=vt;try{if(oi.transition=null,vt=16>t?16:t,Cr===null)var i=!1;else{if(t=Cr,Cr=null,Bc=0,ft&6)throw Error(_e(331));var r=ft;for(ft|=4,Oe=t.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Oe=c;Oe!==null;){var u=Oe;switch(u.tag){case 0:case 11:case 15:aa(8,u,s)}var d=u.child;if(d!==null)d.return=u,Oe=d;else for(;Oe!==null;){u=Oe;var h=u.sibling,p=u.return;if(K_(u),u===c){Oe=null;break}if(h!==null){h.return=p,Oe=h;break}Oe=p}}}var v=s.alternate;if(v!==null){var S=v.child;if(S!==null){v.child=null;do{var g=S.sibling;S.sibling=null,S=g}while(S!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:aa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Oe=f;break e}Oe=s.return}}var m=t.current;for(Oe=m;Oe!==null;){o=Oe;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,Oe=_;else e:for(o=m;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ou(9,a)}}catch(E){zt(a,a.return,E)}if(a===o){Oe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Oe=y;break e}Oe=a.return}}if(ft=r,Yr(),Fi&&typeof Fi.onPostCommitFiberRoot=="function")try{Fi.onPostCommitFiberRoot(Qc,t)}catch{}i=!0}return i}finally{vt=n,oi.transition=e}}return!1}function S0(t,e,n){e=ao(n,e),e=z_(t,e,1),t=Fr(t,e,1),e=Rn(),t!==null&&(Xa(t,1,e),Hn(t,e))}function zt(t,e,n){if(t.tag===3)S0(t,t,n);else for(;e!==null;){if(e.tag===3){S0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){t=ao(n,t),t=B_(e,t,1),e=Fr(e,t,1),t=Rn(),e!==null&&(Xa(e,1,t),Hn(e,t));break}}e=e.return}}function OM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Rn(),t.pingedLanes|=t.suspendedLanes&n,nn===t&&(an&n)===n&&($t===4||$t===3&&(an&130023424)===an&&500>kt()-gp?os(t,0):mp|=n),Hn(t,e)}function sx(t,e){e===0&&(t.mode&1?(e=rl,rl<<=1,!(rl&130023424)&&(rl=4194304)):e=1);var n=Rn();t=or(t,e),t!==null&&(Xa(t,e,n),Hn(t,n))}function zM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),sx(t,n)}function BM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),sx(t,n)}var ox;ox=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Bn.current)Fn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Fn=!1,AM(t,e,n);Fn=!!(t.flags&131072)}else Fn=!1,Ct&&e.flags&1048576&&u_(e,Pc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;oc(t,e),t=e.pendingProps;var r=io(e,yn.current);js(e,n),r=cp(null,e,i,t,r,n);var s=up();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,kn(i)?(s=!0,Rc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,rp(e),r.updater=su,e.stateNode=r,r._reactInternals=e,xh(e,i,t,n),e=Mh(null,e,i,!0,s,n)):(e.tag=0,Ct&&s&&Jd(e),Tn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(oc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=HM(i),t=gi(i,t),r){case 0:e=Sh(null,e,i,t,n);break e;case 1:e=f0(null,e,i,t,n);break e;case 11:e=c0(null,e,i,t,n);break e;case 14:e=u0(null,e,i,gi(i.type,t),n);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Sh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),f0(t,e,i,r,n);case 3:e:{if(V_(e),t===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,g_(t,e),Ic(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ao(Error(_e(423)),e),e=h0(t,e,i,n,r);break e}else if(i!==r){r=ao(Error(_e(424)),e),e=h0(t,e,i,n,r);break e}else for(Zn=Ur(e.stateNode.containerInfo.firstChild),Jn=e,Ct=!0,_i=null,n=p_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ro(),i===r){e=ar(t,e,n);break e}Tn(t,e,i,n)}e=e.child}return e;case 5:return v_(e),t===null&&gh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,fh(i,r)?o=null:s!==null&&fh(i,s)&&(e.flags|=32),G_(t,e),Tn(t,e,o,n),e.child;case 6:return t===null&&gh(e),null;case 13:return W_(t,e,n);case 4:return sp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=so(e,null,i,n):Tn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),c0(t,e,i,r,n);case 7:return Tn(t,e,e.pendingProps,n),e.child;case 8:return Tn(t,e,e.pendingProps.children,n),e.child;case 12:return Tn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Tt(Lc,i._currentValue),i._currentValue=o,s!==null)if(Ti(s.value,o)){if(s.children===r.children&&!Bn.current){e=ar(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=tr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),vh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(_e(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),vh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Tn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,js(e,n),r=ai(r),i=i(r),e.flags|=1,Tn(t,e,i,n),e.child;case 14:return i=e.type,r=gi(i,e.pendingProps),r=gi(i.type,r),u0(t,e,i,r,n);case 15:return k_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),oc(t,e),e.tag=1,kn(i)?(t=!0,Rc(e)):t=!1,js(e,n),O_(e,i,r),xh(e,i,r,n),Mh(null,e,i,!0,t,n);case 19:return X_(t,e,n);case 22:return H_(t,e,n)}throw Error(_e(156,e.tag))};function ax(t,e){return Dv(t,e)}function kM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(t,e,n,i){return new kM(t,e,n,i)}function yp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function HM(t){if(typeof t=="function")return yp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Bd)return 11;if(t===kd)return 14}return 2}function Br(t,e){var n=t.alternate;return n===null?(n=si(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function cc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")yp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case zs:return as(n.children,r,s,e);case zd:o=8,r|=8;break;case Vf:return t=si(12,n,e,r|2),t.elementType=Vf,t.lanes=s,t;case Wf:return t=si(13,n,e,r),t.elementType=Wf,t.lanes=s,t;case Xf:return t=si(19,n,e,r),t.elementType=Xf,t.lanes=s,t;case vv:return lu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case mv:o=10;break e;case gv:o=9;break e;case Bd:o=11;break e;case kd:o=14;break e;case Mr:o=16,i=null;break e}throw Error(_e(130,t==null?t:typeof t,""))}return e=si(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function as(t,e,n,i){return t=si(7,t,i,e),t.lanes=n,t}function lu(t,e,n,i){return t=si(22,t,i,e),t.elementType=vv,t.lanes=n,t.stateNode={isHidden:!1},t}function Yu(t,e,n){return t=si(6,t,null,e),t.lanes=n,t}function qu(t,e,n){return e=si(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function GM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bu(0),this.expirationTimes=bu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Sp(t,e,n,i,r,s,o,a,l){return t=new GM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=si(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},rp(s),t}function VM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Os,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function lx(t){if(!t)return Gr;t=t._reactInternals;e:{if(_s(t)!==t||t.tag!==1)throw Error(_e(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(t.tag===1){var n=t.type;if(kn(n))return l_(t,n,e)}return e}function cx(t,e,n,i,r,s,o,a,l){return t=Sp(n,i,!0,t,r,s,o,a,l),t.context=lx(null),n=t.current,i=Rn(),r=zr(n),s=tr(i,r),s.callback=e??null,Fr(n,s,r),t.current.lanes=r,Xa(t,r,i),Hn(t,i),t}function cu(t,e,n,i){var r=e.current,s=Rn(),o=zr(r);return n=lx(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Fr(r,e,o),t!==null&&(wi(t,r,o,s),ic(t,r,o)),o}function Hc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function M0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Mp(t,e){M0(t,e),(t=t.alternate)&&M0(t,e)}function WM(){return null}var ux=typeof reportError=="function"?reportError:function(t){console.error(t)};function wp(t){this._internalRoot=t}uu.prototype.render=wp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(_e(409));cu(t,e,null,null)};uu.prototype.unmount=wp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ds(function(){cu(null,t,null,null)}),e[sr]=null}};function uu(t){this._internalRoot=t}uu.prototype.unstable_scheduleHydration=function(t){if(t){var e=Hv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Tr.length&&e!==0&&e<Tr[n].priority;n++);Tr.splice(n,0,t),n===0&&Vv(t)}};function Ep(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function fu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function w0(){}function XM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Hc(o);s.call(c)}}var o=cx(e,i,t,0,null,!1,!1,"",w0);return t._reactRootContainer=o,t[sr]=o.current,Sa(t.nodeType===8?t.parentNode:t),ds(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Hc(l);a.call(c)}}var l=Sp(t,0,!1,null,null,!1,!1,"",w0);return t._reactRootContainer=l,t[sr]=l.current,Sa(t.nodeType===8?t.parentNode:t),ds(function(){cu(e,l,n,i)}),l}function hu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Hc(o);a.call(l)}}cu(e,o,t,r)}else o=XM(n,e,t,r,i);return Hc(o)}Bv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qo(e.pendingLanes);n!==0&&(Vd(e,n|1),Hn(e,kt()),!(ft&6)&&(lo=kt()+500,Yr()))}break;case 13:ds(function(){var i=or(t,1);if(i!==null){var r=Rn();wi(i,t,1,r)}}),Mp(t,1)}};Wd=function(t){if(t.tag===13){var e=or(t,134217728);if(e!==null){var n=Rn();wi(e,t,134217728,n)}Mp(t,134217728)}};kv=function(t){if(t.tag===13){var e=zr(t),n=or(t,e);if(n!==null){var i=Rn();wi(n,t,e,i)}Mp(t,e)}};Hv=function(){return vt};Gv=function(t,e){var n=vt;try{return vt=t,e()}finally{vt=n}};th=function(t,e,n){switch(e){case"input":if($f(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=nu(i);if(!r)throw Error(_e(90));xv(i),$f(i,r)}}}break;case"textarea":Sv(t,n);break;case"select":e=n.value,e!=null&&Ks(t,!!n.multiple,e,!1)}};Rv=vp;Cv=ds;var YM={usingClientEntryPoint:!1,Events:[qa,Gs,nu,Av,bv,vp]},Do={findFiberByHostInstance:is,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qM={bundleType:Do.bundleType,version:Do.version,rendererPackageName:Do.rendererPackageName,rendererConfig:Do.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Nv(t),t===null?null:t.stateNode},findFiberByHostInstance:Do.findFiberByHostInstance||WM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{Qc=ml.inject(qM),Fi=ml}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=YM;jn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ep(e))throw Error(_e(200));return VM(t,e,null,n)};jn.createRoot=function(t,e){if(!Ep(t))throw Error(_e(299));var n=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Sp(t,1,!1,null,null,n,!1,i,r),t[sr]=e.current,Sa(t.nodeType===8?t.parentNode:t),new wp(e)};jn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(_e(188)):(t=Object.keys(t).join(","),Error(_e(268,t)));return t=Nv(e),t=t===null?null:t.stateNode,t};jn.flushSync=function(t){return ds(t)};jn.hydrate=function(t,e,n){if(!fu(e))throw Error(_e(200));return hu(null,t,e,!0,n)};jn.hydrateRoot=function(t,e,n){if(!Ep(t))throw Error(_e(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=ux;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=cx(e,null,t,1,n??null,r,!1,s,o),t[sr]=e.current,Sa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new uu(e)};jn.render=function(t,e,n){if(!fu(e))throw Error(_e(200));return hu(null,t,e,!1,n)};jn.unmountComponentAtNode=function(t){if(!fu(t))throw Error(_e(40));return t._reactRootContainer?(ds(function(){hu(null,null,t,!1,function(){t._reactRootContainer=null,t[sr]=null})}),!0):!1};jn.unstable_batchedUpdates=vp;jn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!fu(n))throw Error(_e(200));if(t==null||t._reactInternals===void 0)throw Error(_e(38));return hu(t,e,n,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function fx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fx)}catch(t){console.error(t)}}fx(),fv.exports=jn;var $M=fv.exports,hx,E0=$M;hx=E0.createRoot,E0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tp="187",KM=0,T0=1,ZM=2,uc=1,dx=2,Ko=3,ps=0,Gn=1,en=2,ls=0,ua=1,bn=2,A0=3,b0=4,JM=5,Fs=100,QM=101,jM=102,e1=103,t1=104,n1=200,i1=201,r1=202,s1=203,px=204,mx=205,o1=206,a1=207,l1=208,c1=209,u1=210,f1=211,h1=212,d1=213,p1=214,Dh=0,Uh=1,Fh=2,Pa=3,Oh=4,zh=5,Bh=6,kh=7,du=0,m1=1,g1=2,nr=0,Ap=1,bp=2,Rp=3,pu=4,Cp=5,Pp=6,Lp=7,gx=300,co=301,La=302,$u=303,Ku=304,Na=1e3,ji=1001,Hh=1002,on=1003,v1=1004,gl=1005,On=1006,Zu=1007,Pr=1008,Kn=1009,vx=1010,_x=1011,Ia=1012,Np=1013,zi=1014,yi=1015,Cn=1016,Ip=1017,Dp=1018,uo=1020,xx=35902,yx=35899,Sx=1021,Mx=1022,Ui=1023,Vr=1026,Lr=1027,Up=1028,Fp=1029,ms=1030,Op=1031,zp=1033,fc=33776,hc=33777,dc=33778,pc=33779,Gh=35840,Vh=35841,Wh=35842,Xh=35843,Yh=36196,qh=37492,$h=37496,Kh=37488,Zh=37489,Gc=37490,Jh=37491,Qh=37808,jh=37809,ed=37810,td=37811,nd=37812,id=37813,rd=37814,sd=37815,od=37816,ad=37817,ld=37818,cd=37819,ud=37820,fd=37821,hd=36492,dd=36494,pd=36495,md=36283,gd=36284,Vc=36285,vd=36286,_1=3200,fo=0,x1=1,br="",$n="srgb",Wc="srgb-linear",Xc="linear",mt="srgb",Ju=7680,y1=7681,S1=514,wx=519,M1=512,w1=513,E1=514,Ex=515,T1=516,A1=517,Tx=518,Ax=519,b1=35044,R0="300 es",Si=2e3,Da=2001;function R1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Yc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function C1(){const t=Yc("canvas");return t.style.display="block",t}const C0={};function P0(...t){const e="THREE."+t.shift();console.log(e,...t)}function bx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=bx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ht(...t){t=bx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function mc(...t){const e=t.join(" ");e in C0||(C0[e]=!0,Je(...t))}function P1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const L1={[Dh]:Dh,[Fh]:Bh,[Oh]:Oh,[Pa]:zh,[Uh]:Uh,[Bh]:Fh,[kh]:kh,[zh]:Pa};class xs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qu=Math.PI/180,qc=180/Math.PI;function So(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[t&255]+mn[t>>8&255]+mn[t>>16&255]+mn[t>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function rt(t,e,n){return Math.max(e,Math.min(n,t))}function N1(t,e){return(t%e+e)%e}function ju(t,e,n){return(1-n)*t+n*e}function I1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Bp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function D1(t,e){if(e.constructor===Float32Array)return t;const n=Bp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function U1(t,e){if(e.constructor===Float32Array)return t;const n=Bp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const sm=class sm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let pe=sm;class Mo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],v=s[o+2],S=s[o+3];if(d!==S||l!==h||c!==p||u!==v){let g=l*h+c*p+u*v+d*S;g<0&&(h=-h,p=-p,v=-v,S=-S,g=-g);let f=1-a;if(g<.9995){const m=Math.acos(g),_=Math.sin(m);f=Math.sin(f*m)/_,a=Math.sin(a*m)/_,l=l*f+h*a,c=c*f+p*a,u=u*f+v*a,d=d*f+S*a}else{l=l*f+h*a,c=c*f+p*a,u=u*f+v*a,d=d*f+S*a;const m=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=m,c*=m,u*=m,d*=m}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+u*d+l*p-c*h,e[n+1]=l*v+u*h+c*d-a*p,e[n+2]=c*v+u*p+a*h-l*d,e[n+3]=u*v-a*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d+h*p*v;break;case"YZX":this._x=h*u*d+c*p*v,this._y=c*p*d+h*u*v,this._z=c*u*v-h*p*d,this._w=c*u*d-h*p*v;break;case"XZY":this._x=h*u*d-c*p*v,this._y=c*p*d-h*u*v,this._z=c*u*v+h*p*d,this._w=c*u*d+h*p*v;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const om=class om{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(L0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(L0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ef.copy(this).projectOnVector(e),this.sub(ef)}reflect(e){return this.sub(ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};om.prototype.isVector3=!0;let V=om;const ef=new V,L0=new Mo,am=class am{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],v=i[8],S=r[0],g=r[3],f=r[6],m=r[1],_=r[4],y=r[7],E=r[2],w=r[5],x=r[8];return s[0]=o*S+a*m+l*E,s[3]=o*g+a*_+l*w,s[6]=o*f+a*y+l*x,s[1]=c*S+u*m+d*E,s[4]=c*g+u*_+d*w,s[7]=c*f+u*y+d*x,s[2]=h*S+p*m+v*E,s[5]=h*g+p*_+v*w,s[8]=h*f+p*y+v*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,p=c*s-o*l,v=n*d+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/v;return e[0]=d*S,e[1]=(r*c-u*i)*S,e[2]=(a*i-r*o)*S,e[3]=h*S,e[4]=(u*n-r*l)*S,e[5]=(r*s-a*n)*S,e[6]=p*S,e[7]=(i*l-c*n)*S,e[8]=(o*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tf.makeScale(e,n)),this}rotate(e){return mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tf.makeRotation(-e)),this}translate(e,n){return mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};am.prototype.isMatrix3=!0;let Qe=am;const tf=new Qe,N0=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F1(){const t={enabled:!0,workingColorSpace:Wc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=to(r.r),r.g=to(r.g),r.b=to(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===br?Xc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Wc]:{primaries:e,whitePoint:i,transfer:Xc,toXYZ:N0,fromXYZ:I0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:N0,fromXYZ:I0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),t}const lt=F1();function ir(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function to(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ss;class O1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Yc("canvas")),Ss.width=e.width,Ss.height=e.height;const r=Ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Yc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ir(n[i]/255)*255):n[i]=ir(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z1=0;class kp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nf(r[o].image)):s.push(nf(r[o]))}else s=nf(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function nf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?O1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let B1=0;const rf=new V;class xn extends xs{constructor(e=xn.DEFAULT_IMAGE,n=xn.DEFAULT_MAPPING,i=ji,r=ji,s=On,o=Pr,a=Ui,l=Kn,c=xn.DEFAULT_ANISOTROPY,u=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=So(),this.name="",this.source=new kp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rf).x}get height(){return this.source.getSize(rf).y}get depth(){return this.source.getSize(rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Na:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Na:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=gx;xn.DEFAULT_ANISOTROPY=1;const lm=class lm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],v=l[9],S=l[2],g=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(p+1)/2,E=(f+1)/2,w=(u+h)/4,x=(d+S)/4,M=(v+g)/4;return _>y&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=x/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=x/s,r=M/s),this.set(i,r,s,n),this}let m=Math.sqrt((g-v)*(g-v)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(d-S)/m,this.z=(h-u)/m,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=rt(this.x,e.x,n.x),this.y=rt(this.y,e.y,n.y),this.z=rt(this.z,e.z,n.z),this.w=rt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=rt(this.x,e,n),this.y=rt(this.y,e,n),this.z=rt(this.z,e,n),this.w=rt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;let Nt=lm;class k1 extends xs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Nt(0,0,e,n),this.scissorTest=!1,this.viewport=new Nt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new xn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new kp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends k1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Rx extends xn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class H1 extends xn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zc=class Zc{constructor(e,n,i,r,s,o,a,l,c,u,d,h,p,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,d,h,p,v,S,g)}set(e,n,i,r,s,o,a,l,c,u,d,h,p,v,S,g){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*d,v=a*u,S=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+v*c,n[5]=h-S*c,n[9]=-a*l,n[2]=S-h*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,v=c*u,S=c*d;n[0]=h+S*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*d,n[5]=o*u,n[9]=-a,n[2]=p*a-v,n[6]=S+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,v=c*u,S=c*d;n[0]=h-S*a,n[4]=-o*d,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*u,n[9]=S-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*d,v=a*u,S=a*d;n[0]=l*u,n[4]=v*c-p,n[8]=h*c+S,n[1]=l*d,n[5]=S*c+h,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*u,n[4]=S-h*d,n[8]=v*d+p,n[1]=d,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*d+v,n[10]=h-S*d}else if(e.order==="XZY"){const h=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+S,n[5]=o*u,n[9]=p*d-v,n[2]=v*d-p,n[6]=a*u,n[10]=S*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G1,e,V1)}lookAt(e,n,i){const r=this.elements;return Xn.subVectors(e,n),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),dr.crossVectors(i,Xn),dr.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),dr.crossVectors(i,Xn)),dr.normalize(),vl.crossVectors(Xn,dr),r[0]=dr.x,r[4]=vl.x,r[8]=Xn.x,r[1]=dr.y,r[5]=vl.y,r[9]=Xn.y,r[2]=dr.z,r[6]=vl.z,r[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],v=i[2],S=i[6],g=i[10],f=i[14],m=i[3],_=i[7],y=i[11],E=i[15],w=r[0],x=r[4],M=r[8],I=r[12],P=r[1],L=r[5],U=r[9],F=r[13],b=r[2],k=r[6],W=r[10],N=r[14],T=r[3],C=r[7],B=r[11],z=r[15];return s[0]=o*w+a*P+l*b+c*T,s[4]=o*x+a*L+l*k+c*C,s[8]=o*M+a*U+l*W+c*B,s[12]=o*I+a*F+l*N+c*z,s[1]=u*w+d*P+h*b+p*T,s[5]=u*x+d*L+h*k+p*C,s[9]=u*M+d*U+h*W+p*B,s[13]=u*I+d*F+h*N+p*z,s[2]=v*w+S*P+g*b+f*T,s[6]=v*x+S*L+g*k+f*C,s[10]=v*M+S*U+g*W+f*B,s[14]=v*I+S*F+g*N+f*z,s[3]=m*w+_*P+y*b+E*T,s[7]=m*x+_*L+y*k+E*C,s[11]=m*M+_*U+y*W+E*B,s[15]=m*I+_*F+y*N+E*z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],v=e[3],S=e[7],g=e[11],f=e[15],m=l*p-c*h,_=a*p-c*d,y=a*h-l*d,E=o*p-c*u,w=o*h-l*u,x=o*d-a*u;return n*(S*m-g*_+f*y)-i*(v*m-g*E+f*w)+r*(v*_-S*E+f*x)-s*(v*y-S*w+g*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],v=e[12],S=e[13],g=e[14],f=e[15],m=n*a-i*o,_=n*l-r*o,y=n*c-s*o,E=i*l-r*a,w=i*c-s*a,x=r*c-s*l,M=u*S-d*v,I=u*g-h*v,P=u*f-p*v,L=d*g-h*S,U=d*f-p*S,F=h*f-p*g,b=m*F-_*U+y*L+E*P-w*I+x*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/b;return e[0]=(a*F-l*U+c*L)*k,e[1]=(r*U-i*F-s*L)*k,e[2]=(S*x-g*w+f*E)*k,e[3]=(h*w-d*x-p*E)*k,e[4]=(l*P-o*F-c*I)*k,e[5]=(n*F-r*P+s*I)*k,e[6]=(g*y-v*x-f*_)*k,e[7]=(u*x-h*y+p*_)*k,e[8]=(o*U-a*P+c*M)*k,e[9]=(i*P-n*U-s*M)*k,e[10]=(v*w-S*y+f*m)*k,e[11]=(d*y-u*w-p*m)*k,e[12]=(a*I-o*L-l*M)*k,e[13]=(n*L-i*I+r*M)*k,e[14]=(S*_-v*E-g*m)*k,e[15]=(u*E-d*_+h*m)*k,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,d=a+a,h=s*c,p=s*u,v=s*d,S=o*u,g=o*d,f=a*d,m=l*c,_=l*u,y=l*d,E=i.x,w=i.y,x=i.z;return r[0]=(1-(S+f))*E,r[1]=(p+y)*E,r[2]=(v-_)*E,r[3]=0,r[4]=(p-y)*w,r[5]=(1-(h+f))*w,r[6]=(g+m)*w,r[7]=0,r[8]=(v+_)*x,r[9]=(g-m)*x,r[10]=(1-(h+S))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ms.set(r[0],r[1],r[2]).length();const a=Ms.set(r[4],r[5],r[6]).length(),l=Ms.set(r[8],r[9],r[10]).length();s<0&&(o=-o),di.copy(this);const c=1/o,u=1/a,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,n.setFromRotationMatrix(di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Si,l=!1){const c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r);let v,S;if(l)v=s/(o-s),S=o*s/(o-s);else if(a===Si)v=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===Da)v=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Si,l=!1){const c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r);let v,S;if(l)v=1/(o-s),S=o/(o-s);else if(a===Si)v=-2/(o-s),S=-(o+s)/(o-s);else if(a===Da)v=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Zc.prototype.isMatrix4=!0;let _t=Zc;const Ms=new V,di=new _t,G1=new V(0,0,0),V1=new V(1,1,1),dr=new V,vl=new V,Xn=new V,D0=new _t,U0=new Mo;class Bi{constructor(e=0,n=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return D0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(D0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return U0.setFromEuler(this),this.setFromQuaternion(U0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Cx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let W1=0;const F0=new V,ws=new Mo,Vi=new _t,_l=new V,Uo=new V,X1=new V,Y1=new Mo,O0=new V(1,0,0),z0=new V(0,1,0),B0=new V(0,0,1),k0={type:"added"},q1={type:"removed"},Es={type:"childadded",child:null},sf={type:"childremoved",child:null};class Ut extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ut.DEFAULT_UP.clone();const e=new V,n=new Bi,i=new Mo,r=new V(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Qe}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ws.setFromAxisAngle(e,n),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,n){return ws.setFromAxisAngle(e,n),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(O0,e)}rotateY(e){return this.rotateOnAxis(z0,e)}rotateZ(e){return this.rotateOnAxis(B0,e)}translateOnAxis(e,n){return F0.copy(e).applyQuaternion(this.quaternion),this.position.add(F0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(O0,e)}translateY(e){return this.translateOnAxis(z0,e)}translateZ(e){return this.translateOnAxis(B0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_l.copy(e):_l.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Uo,_l,this.up):Vi.lookAt(_l,Uo,this.up),this.quaternion.setFromRotationMatrix(Vi),r&&(Vi.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Vi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(k0),Es.child=e,this.dispatchEvent(Es),Es.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(q1),sf.child=e,this.dispatchEvent(sf),sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(k0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,e,X1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ut.DEFAULT_UP=new V(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class An extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $1={type:"move"};class of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const g=n.getJointPose(S,i),f=this._getHandJoint(c,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;c.inputState.pinching&&h>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new An;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},xl={h:0,s:0,l:0};function af(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=lt.workingColorSpace){return this.r=e,this.g=n,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=lt.workingColorSpace){if(e=N1(e,1),n=rt(n,0,1),i=rt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=af(o,s,e+1/3),this.g=af(o,s,e),this.b=af(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,n=$n){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$n){const i=Px[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return lt.workingToColorSpace(gn.copy(this),e),Math.round(rt(gn.r*255,0,255))*65536+Math.round(rt(gn.g*255,0,255))*256+Math.round(rt(gn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.workingToColorSpace(gn.copy(this),n);const i=gn.r,r=gn.g,s=gn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=lt.workingColorSpace){return lt.workingToColorSpace(gn.copy(this),n),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=$n){lt.workingToColorSpace(gn.copy(this),e);const n=gn.r,i=gn.g,r=gn.b;return e!==$n?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+n,pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pr),e.getHSL(xl);const i=ju(pr.h,xl.h,n),r=ju(pr.s,xl.s,n),s=ju(pr.l,xl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new He;He.NAMES=Px;class Hp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=n,this.far=i}clone(){return new Hp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gp extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const pi=new V,Wi=new V,lf=new V,Xi=new V,Ts=new V,As=new V,H0=new V,cf=new V,uf=new V,ff=new V,hf=new Nt,df=new Nt,pf=new Nt;class xi{constructor(e=new V,n=new V,i=new V){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),pi.subVectors(e,n),r.cross(pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){pi.subVectors(r,n),Wi.subVectors(i,n),lf.subVectors(e,n);const o=pi.dot(pi),a=pi.dot(Wi),l=pi.dot(lf),c=Wi.dot(Wi),u=Wi.dot(lf),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(c*l-a*u)*h,v=(o*u-a*l)*h;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return hf.setScalar(0),df.setScalar(0),pf.setScalar(0),hf.fromBufferAttribute(e,n),df.fromBufferAttribute(e,i),pf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(hf,s.x),o.addScaledVector(df,s.y),o.addScaledVector(pf,s.z),o}static isFrontFacing(e,n,i,r){return pi.subVectors(i,n),Wi.subVectors(e,n),pi.cross(Wi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),pi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return xi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ts.subVectors(r,i),As.subVectors(s,i),cf.subVectors(e,i);const l=Ts.dot(cf),c=As.dot(cf);if(l<=0&&c<=0)return n.copy(i);uf.subVectors(e,r);const u=Ts.dot(uf),d=As.dot(uf);if(u>=0&&d<=u)return n.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),n.copy(i).addScaledVector(Ts,o);ff.subVectors(e,s);const p=Ts.dot(ff),v=As.dot(ff);if(v>=0&&p<=v)return n.copy(s);const S=p*c-l*v;if(S<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(As,a);const g=u*v-p*d;if(g<=0&&d-u>=0&&p-v>=0)return H0.subVectors(s,r),a=(d-u)/(d-u+(p-v)),n.copy(r).addScaledVector(H0,a);const f=1/(g+S+h);return o=S*f,a=h*f,n.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qr{constructor(e=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(mi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(mi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=mi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(s,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),Sl.subVectors(this.max,Fo),bs.subVectors(e.a,Fo),Rs.subVectors(e.b,Fo),Cs.subVectors(e.c,Fo),mr.subVectors(Rs,bs),gr.subVectors(Cs,Rs),Zr.subVectors(bs,Cs);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Zr.z,Zr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Zr.z,0,-Zr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Zr.y,Zr.x,0];return!mf(n,bs,Rs,Cs,Sl)||(n=[1,0,0,0,1,0,0,0,1],!mf(n,bs,Rs,Cs,Sl))?!1:(Ml.crossVectors(mr,gr),n=[Ml.x,Ml.y,Ml.z],mf(n,bs,Rs,Cs,Sl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yi=[new V,new V,new V,new V,new V,new V,new V,new V],mi=new V,yl=new qr,bs=new V,Rs=new V,Cs=new V,mr=new V,gr=new V,Zr=new V,Fo=new V,Sl=new V,Ml=new V,Jr=new V;function mf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Jr.fromArray(t,s);const a=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=n.dot(Jr),u=i.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Wt=new V,wl=new pe;let K1=0;class ln extends xs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=b1,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=e!==void 0?Bp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wl.fromBufferAttribute(this,n),wl.applyMatrix3(e),this.setXY(n,wl.x,wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):D1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):U1(e,this.array)}}class Lx extends ln{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Nx extends ln{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class it extends ln{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Z1=new qr,Oo=new V,gf=new V;class wo{constructor(e=new V,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Z1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const n=Oo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Oo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(gf)),this.expandByPoint(Oo.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let J1=0;const ni=new _t,vf=new Ut,Ps=new V,Yn=new qr,zo=new qr,Qt=new V;class Ot extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R1(e)?Nx:Lx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,n,i){return ni.makeTranslation(e,n,i),this.applyMatrix4(ni),this}scale(e,n,i){return ni.makeScale(e,n,i),this.applyMatrix4(ni),this}lookAt(e){return vf.lookAt(e),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Yn.min,zo.min),Yn.expandByPoint(Qt),Qt.addVectors(Yn.max,zo.max),Yn.expandByPoint(Qt)):(Yn.expandByPoint(zo.min),Yn.expandByPoint(zo.max))}Yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Qt.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(e,c),Qt.add(Ps)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new V,l[I]=new V;const u=new V,d=new V,h=new V,p=new pe,v=new pe,S=new pe,g=new V,f=new V;function m(I,P,L){c[I]=c[P]=c[L]=1,u.fromBufferAttribute(i,I),d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,L),p.fromBufferAttribute(s,I),v.fromBufferAttribute(s,P),S.fromBufferAttribute(s,L),d.sub(u),h.sub(u),v.sub(p),S.sub(p);const U=1/(v.x*S.y-S.x*v.y);isFinite(U)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(h,-v.y).multiplyScalar(U),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(U),a[I].add(g),a[P].add(g),a[L].add(g),l[I].add(f),l[P].add(f),l[L].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,P=_.length;I<P;++I){const L=_[I],U=L.start,F=L.count;for(let b=U,k=U+F;b<k;b+=3)m(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const y=new V,E=new V,w=new V,x=new V;function M(I){w.fromBufferAttribute(r,I),x.copy(w);const P=a[I];y.copy(P),y.sub(w.multiplyScalar(w.dot(P))).normalize(),E.crossVectors(x,P);const U=E.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,U)}for(let I=0,P=i.count;I<P;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new ln(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,p=e.count;h<p;h+=3){const v=e.getX(h+0),S=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,S),o.fromBufferAttribute(n,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u);let p=0,v=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let f=0;f<u;f++)h[v++]=c[p++]}return new ln(h,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ot,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _f=new V,Q1=new V,j1=new Qe;class Er{constructor(e=new V(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=_f.subVectors(i,n).cross(Q1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(_f),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||j1.getNormalMatrix(e),r=this.coplanarPoint(_f).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ew=0;class ur extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=So(),this.name="",this.type="Material",this.blending=ua,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=px,this.blendDst=mx,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ju,this.stencilZFail=Ju,this.stencilZPass=Ju,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qi=new V,xf=new V,El=new V,Tl=new V;class Ix{constructor(e=new V,n=new V(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){xf.copy(e).add(n).multiplyScalar(.5),El.copy(n).sub(e).normalize(),Tl.copy(this.origin).sub(xf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(El),a=Tl.dot(this.direction),l=-Tl.dot(El),c=Tl.lengthSq(),u=Math.abs(1-o*o);let d,h,p,v;if(u>0)if(d=o*l-a,h=o*a-l,v=s*u,d>=0)if(h>=-v)if(h<=v){const S=1/u;d*=S,h*=S,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-v?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xf).addScaledVector(El,h),p}intersectSphere(e,n){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);const i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,v=n.x-o.x,S=n.y-o.y,g=n.z-o.z,f=i.x-o.x,m=i.y-o.y,_=i.z-o.z,y=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let x,M,I,P,L,U,F,b,k,W,N,T;if(y>=E&&y>=w?(I=l,U=d,k=v,T=f,l>=0?(x=c,M=u,P=h,L=p,F=S,b=g,W=m,N=_):(x=u,M=c,P=p,L=h,F=g,b=S,W=_,N=m)):E>=w?(I=c,U=h,k=S,T=m,c>=0?(x=u,M=l,P=p,L=d,F=g,b=v,W=_,N=f):(x=l,M=u,P=d,L=p,F=v,b=g,W=f,N=_)):(I=u,U=p,k=g,T=_,u>=0?(x=l,M=c,P=d,L=h,F=v,b=S,W=f,N=m):(x=c,M=l,P=h,L=d,F=S,b=v,W=m,N=f)),I===0)return null;const C=x/I,B=M/I,z=1/I,D=P-C*U,oe=L-B*U,q=F-C*k,ae=b-B*k,ue=W-C*T,de=N-B*T,J=ue*ae-de*q,ce=D*de-oe*ue,ze=q*oe-ae*D;if(r){if(J<0||ce<0||ze<0)return null}else if((J<0||ce<0||ze<0)&&(J>0||ce>0||ze>0))return null;const Ne=J+ce+ze;if(Ne===0)return null;const Ue=z*(J*U+ce*k+ze*T);return(Ne>0?Ue<0:Ue>0)?null:this.at(Ue/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const G0=new _t,Qr=new Ix,Al=new wo,V0=new V,bl=new V,Rl=new V,Cl=new V,yf=new V,Pl=new V,W0=new V,Ll=new V;class ct extends Ut{constructor(e=new Ot,n=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Pl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(yf.fromBufferAttribute(d,e),o?Pl.addScaledVector(yf,u):Pl.addScaledVector(yf.sub(n),u))}n.add(Pl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(Al.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Al,V0)===null||Qr.origin.distanceToSquared(V0)>(e.far-e.near)**2))&&(G0.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(G0),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Qr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=h.length;v<S;v++){const g=h[v],f=o[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){const w=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);r=Nl(this,f,e,i,c,u,d,w,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){const m=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);r=Nl(this,o,e,i,c,u,d,m,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,S=h.length;v<S;v++){const g=h[v],f=o[g.materialIndex],m=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,E=_;y<E;y+=3){const w=y,x=y+1,M=y+2;r=Nl(this,f,e,i,c,u,d,w,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){const m=g,_=g+1,y=g+2;r=Nl(this,o,e,i,c,u,d,m,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function tw(t,e,n,i,r,s,o,a){let l;if(e.side===Gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ps,a),l===null)return null;Ll.copy(a),Ll.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Ll);return c<n.near||c>n.far?null:{distance:c,point:Ll.clone(),object:t}}function Nl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,bl),t.getVertexPosition(l,Rl),t.getVertexPosition(c,Cl);const u=tw(t,e,n,i,bl,Rl,Cl,W0);if(u){const d=new V;xi.getBarycoord(W0,bl,Rl,Cl,d),r&&(u.uv=xi.getInterpolatedAttribute(r,a,l,c,d,new pe)),s&&(u.uv1=xi.getInterpolatedAttribute(s,a,l,c,d,new pe)),o&&(u.normal=xi.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new V,materialIndex:0};xi.getNormal(bl,Rl,Cl,h.normal),u.face=h,u.barycoord=d}return u}class Dx extends xn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=on,u=on,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class X0 extends ln{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new _t,Y0=new _t,Il=[],q0=new qr,nw=new _t,Bo=new ct,ko=new wo;class Ua extends ct{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new X0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,nw)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),q0.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(q0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),ko.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(ko)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ko.copy(this.boundingSphere),ko.applyMatrix4(i),e.ray.intersectsSphere(ko)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),Y0.multiplyMatrices(i,Ls),Bo.matrixWorld=Y0,Bo.raycast(e,Il);for(let o=0,a=Il.length;o<a;o++){const l=Il[o];l.instanceId=s,l.object=this,n.push(l)}Il.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new X0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dx(new Float32Array(r*this.count),r,this.count,Up,yi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const jr=new wo,iw=new pe(.5,.5),Dl=new V;class Fa{constructor(e=new Er,n=new Er,i=new Er,r=new Er,s=new Er,o=new Er){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Si,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],v=s[8],S=s[9],g=s[10],f=s[11],m=s[12],_=s[13],y=s[14],E=s[15];if(r[0].setComponents(c-o,p-u,f-v,E-m).normalize(),r[1].setComponents(c+o,p+u,f+v,E+m).normalize(),r[2].setComponents(c+a,p+d,f+S,E+_).normalize(),r[3].setComponents(c-a,p-d,f-S,E-_).normalize(),i)r[4].setComponents(l,h,g,y).normalize(),r[5].setComponents(c-l,p-h,f-g,E-y).normalize();else if(r[4].setComponents(c-l,p-h,f-g,E-y).normalize(),n===Si)r[5].setComponents(c+l,p+h,f+g,E+y).normalize();else if(n===Da)r[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);const n=iw.distanceTo(e.center);return jr.radius=.7071067811865476+n,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Dl.x=r.normal.x>0?e.max.x:e.min.x,Dl.y=r.normal.y>0?e.max.y:e.min.y,Dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $0=new _t;class Vp{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];$0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Fa),i[r].setFromProjectionMatrix($0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Fa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Vp().copy(this)}}class Ux extends ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const K0=new _t,_d=new Ix,Ul=new wo,Fl=new V;class rw extends Ut{constructor(e=new Ot,n=new Ux){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;K0.copy(r).invert(),_d.copy(e.ray).applyMatrix4(K0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=h,S=p;v<S;v++){const g=c.getX(v);Fl.fromBufferAttribute(d,g),Z0(Fl,g,l,r,e,n,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=h,S=p;v<S;v++)Fl.fromBufferAttribute(d,v),Z0(Fl,v,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Z0(t,e,n,i,r,s,o){const a=_d.distanceSqToPoint(t);if(a<n){const l=new V;_d.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fx extends xn{constructor(e=[],n=co,i,r,s,o,a,l,c,u){super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sw extends xn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ho extends xn{constructor(e,n,i=zi,r,s,o,a=on,l=on,c,u=Vr,d=1){if(u!==Vr&&u!==Lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Ox extends ho{constructor(e,n=zi,i=co,r,s,o=on,a=on,l,c=Vr){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,n,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class zx extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class tn extends Ot{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let h=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2));function v(S,g,f,m,_,y,E,w,x,M,I){const P=y/x,L=E/M,U=y/2,F=E/2,b=w/2,k=x+1,W=M+1;let N=0,T=0;const C=new V;for(let B=0;B<W;B++){const z=B*L-F;for(let D=0;D<k;D++){const oe=D*P-U;C[S]=oe*m,C[g]=z*_,C[f]=b,c.push(C.x,C.y,C.z),C[S]=0,C[g]=0,C[f]=w>0?1:-1,u.push(C.x,C.y,C.z),d.push(D/x),d.push(1-B/M),N+=1}}for(let B=0;B<M;B++)for(let z=0;z<x;z++){const D=h+z+k*B,oe=h+z+k*(B+1),q=h+(z+1)+k*(B+1),ae=h+(z+1)+k*B;l.push(D,oe,ae),l.push(oe,q,ae),T+=6}a.addGroup(p,T,I),p+=T,h+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $c extends Ot{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=n/2,d=Math.PI/2*e,h=n,p=2*d+h,v=i*2+s,S=r+1,g=new V,f=new V;for(let m=0;m<=v;m++){let _=0,y=0,E=0,w=0;if(m<=i){const I=m/i,P=I*Math.PI/2;y=-u-e*Math.cos(P),E=e*Math.sin(P),w=-e*Math.cos(P),_=I*d}else if(m<=i+s){const I=(m-i)/s;y=-u+I*n,E=e,w=0,_=d+I*h}else{const I=(m-i-s)/i,P=I*Math.PI/2;y=u+e*Math.sin(P),E=e*Math.cos(P),w=e*Math.sin(P),_=d+h+I*d}const x=Math.max(0,Math.min(1,_/p));let M=0;m===0?M=.5/r:m===v&&(M=-.5/r);for(let I=0;I<=r;I++){const P=I/r,L=P*Math.PI*2,U=Math.sin(L),F=Math.cos(L);f.x=-E*F,f.y=y,f.z=E*U,a.push(f.x,f.y,f.z),g.set(-E*F,w,E*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(P+M,x)}if(m>0){const I=(m-1)*S;for(let P=0;P<r;P++){const L=I+P,U=I+P+1,F=m*S+P,b=m*S+P+1;o.push(L,U,F),o.push(U,b,F)}}}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class mu extends Ot{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new V,u=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){const p=i+d/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class _n extends Ot{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],p=[];let v=0;const S=[],g=i/2;let f=0;m(),o===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function m(){const y=new V,E=new V;let w=0;const x=(n-e)/i;for(let M=0;M<=s;M++){const I=[],P=M/s,L=P*(n-e)+e;for(let U=0;U<=r;U++){const F=U/r,b=F*l+a,k=Math.sin(b),W=Math.cos(b);E.x=L*k,E.y=-P*i+g,E.z=L*W,d.push(E.x,E.y,E.z),y.set(k,x,W).normalize(),h.push(y.x,y.y,y.z),p.push(F,1-P),I.push(v++)}S.push(I)}for(let M=0;M<r;M++)for(let I=0;I<s;I++){const P=S[I][M],L=S[I+1][M],U=S[I+1][M+1],F=S[I][M+1];(e>0||I!==0)&&(u.push(P,L,F),w+=3),(n>0||I!==s-1)&&(u.push(L,U,F),w+=3)}c.addGroup(f,w,0),f+=w}function _(y){const E=v,w=new pe,x=new V;let M=0;const I=y===!0?e:n,P=y===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,g*P,0),h.push(0,P,0),p.push(.5,.5),v++;const L=v;for(let U=0;U<=r;U++){const b=U/r*l+a,k=Math.cos(b),W=Math.sin(b);x.x=I*W,x.y=g*P,x.z=I*k,d.push(x.x,x.y,x.z),h.push(0,P,0),w.x=k*.5+.5,w.y=W*.5*P+.5,p.push(w.x,w.y),v++}for(let U=0;U<r;U++){const F=E+U,b=L+U;y===!0?u.push(b,b+1,F):u.push(b+1,b,F),M+=3}c.addGroup(f,M,y===!0?1:2),f+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wp extends _n{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xp extends Ot{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(s.slice(),3)),this.setAttribute("uv",new it(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new V,y=new V,E=new V;for(let w=0;w<n.length;w+=3)p(n[w+0],_),p(n[w+1],y),p(n[w+2],E),l(_,y,E,m)}function l(m,_,y,E){const w=E+1,x=[];for(let M=0;M<=w;M++){x[M]=[];const I=m.clone().lerp(y,M/w),P=_.clone().lerp(y,M/w),L=w-M;for(let U=0;U<=L;U++)U===0&&M===w?x[M][U]=I:x[M][U]=I.clone().lerp(P,U/L)}for(let M=0;M<w;M++)for(let I=0;I<2*(w-M)-1;I++){const P=Math.floor(I/2);I%2===0?(h(x[M][P+1]),h(x[M+1][P]),h(x[M][P])):(h(x[M][P+1]),h(x[M+1][P+1]),h(x[M+1][P]))}}function c(m){const _=new V;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(m),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){const m=new V;for(let _=0;_<s.length;_+=3){m.x=s[_+0],m.y=s[_+1],m.z=s[_+2];const y=g(m)/2/Math.PI+.5,E=f(m)/Math.PI+.5;o.push(y,1-E)}v(),d()}function d(){for(let m=0;m<o.length;m+=6){const _=o[m+0],y=o[m+2],E=o[m+4],w=Math.max(_,y,E),x=Math.min(_,y,E);w>.9&&x<.1&&(_<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),E<.2&&(o[m+4]+=1))}}function h(m){s.push(m.x,m.y,m.z)}function p(m,_){const y=m*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function v(){const m=new V,_=new V,y=new V,E=new V,w=new pe,x=new pe,M=new pe;for(let I=0,P=0;I<s.length;I+=9,P+=6){m.set(s[I+0],s[I+1],s[I+2]),_.set(s[I+3],s[I+4],s[I+5]),y.set(s[I+6],s[I+7],s[I+8]),w.set(o[P+0],o[P+1]),x.set(o[P+2],o[P+3]),M.set(o[P+4],o[P+5]),E.copy(m).add(_).add(y).divideScalar(3);const L=g(E);S(w,P+0,m,L),S(x,P+2,_,L),S(M,P+4,y,L)}}function S(m,_,y,E){E<0&&m.x===1&&(o[_]=m.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xp(e.vertices,e.indices,e.radius,e.detail)}}class ki{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new pe:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new V,r=[],s=[],o=[],a=new V,l=new _t;for(let p=0;p<=e;p++){const v=p/e;r[p]=this.getTangentAt(v,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(rt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(rt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Yp extends ki{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new pe){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ow extends Yp{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qp(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const J0=new V,Q0=new V,Sf=new qp,Mf=new qp,wf=new qp;class aw extends ki{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new V){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Q0.subVectors(r[0],r[1]).add(r[0]),c=Q0);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(J0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=J0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),Sf.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,v,S,g),Mf.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,v,S,g),wf.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Mf.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),wf.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Sf.calc(l),Mf.calc(l),wf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function j0(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function lw(t,e){const n=1-t;return n*n*e}function cw(t,e){return 2*(1-t)*t*e}function uw(t,e){return t*t*e}function fa(t,e,n,i){return lw(t,e)+cw(t,n)+uw(t,i)}function fw(t,e){const n=1-t;return n*n*n*e}function hw(t,e){const n=1-t;return 3*n*n*t*e}function dw(t,e){return 3*(1-t)*t*t*e}function pw(t,e){return t*t*t*e}function ha(t,e,n,i,r){return fw(t,e)+hw(t,n)+dw(t,i)+pw(t,r)}class Bx extends ki{constructor(e=new pe,n=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new pe){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mw extends ki{constructor(e=new V,n=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new V){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y),ha(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kx extends ki{constructor(e=new pe,n=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new pe){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new pe){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gw extends ki{constructor(e=new V,n=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new V){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new V){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hx extends ki{constructor(e=new pe,n=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new pe){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vw extends ki{constructor(e=new V,n=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new V){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y),fa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gx extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new pe){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(j0(a,l.x,c.x,u.x,d.x),j0(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new pe().fromArray(r))}return this}}var xd=Object.freeze({__proto__:null,ArcCurve:ow,CatmullRomCurve3:aw,CubicBezierCurve:Bx,CubicBezierCurve3:mw,EllipseCurve:Yp,LineCurve:kx,LineCurve3:gw,QuadraticBezierCurve:Hx,QuadraticBezierCurve3:vw,SplineCurve:Gx});class _w extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xd[i](n,e))}return this}getPoint(e,n){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,n)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){const n=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){const r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){const r=e.curves[n];this.curves.push(new xd[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class yd extends _w{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){const i=new kx(this.currentPoint.clone(),new pe(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){const s=new Hx(this.currentPoint.clone(),new pe(e,n),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,o){const a=new Bx(this.currentPoint.clone(),new pe(e,n),new pe(i,r),new pe(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const n=[this.currentPoint.clone()].concat(e),i=new Gx(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,n+l,i,r,s,o),this}absarc(e,n,i,r,s,o){return this.absellipse(e,n,i,i,r,s,o),this}ellipse(e,n,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,o,a,l),this}absellipse(e,n,i,r,s,o,a,l){const c=new Yp(e,n,i,r,s,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Oa extends yd{constructor(e){super(e),this.uuid=So(),this.type="Shape",this.holes=[]}getPointsHoles(e){const n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){const r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){const r=e.holes[n];this.holes.push(new yd().fromJSON(r))}return this}}function xw(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Vx(t,0,r,n,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Ew(t,e,s,n)),t.length>80*n){a=t[0],l=t[1];let u=a,d=l;for(let h=n;h<r;h+=n){const p=t[h],v=t[h+1];p<a&&(a=p),v<l&&(l=v),p>u&&(u=p),v>d&&(d=v)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return za(s,o,n,a,l,c,0),o}function Vx(t,e,n,i,r){let s;if(r===Uw(t,e,n,i)>0)for(let o=e;o<n;o+=i)s=eg(o/i|0,t[o],t[o+1],s);else for(let o=n-i;o>=e;o-=i)s=eg(o/i|0,t[o],t[o+1],s);return s&&po(s,s.next)&&(ka(s),s=s.next),s}function gs(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(po(n,n.next)||It(n.prev,n,n.next)===0)){if(ka(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function za(t,e,n,i,r,s,o){if(!t)return;!o&&s&&Cw(t,i,r,s);let a=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?Sw(t,i,r,s):yw(t)){e.push(l.i,t.i,c.i),ka(t),t=c.next,a=c.next;continue}if(t=c,t===a){o?o===1?(t=Mw(gs(t),e),za(t,e,n,i,r,s,2)):o===2&&ww(t,e,n,i,r,s):za(gs(t),e,n,i,r,s,1);break}}}function yw(t){const e=t.prev,n=t,i=t.next;if(It(e,n,i)>=0)return!1;const r=e.x,s=n.x,o=i.x,a=e.y,l=n.y,c=i.y,u=Math.min(r,s,o),d=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=d&&v.y<=p&&Zo(r,a,s,l,o,c,v.x,v.y)&&It(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Sw(t,e,n,i){const r=t.prev,s=t,o=t.next;if(It(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,h=o.y,p=Math.min(a,l,c),v=Math.min(u,d,h),S=Math.max(a,l,c),g=Math.max(u,d,h),f=Sd(p,v,e,n,i),m=Sd(S,g,e,n,i);let _=t.prevZ,y=t.nextZ;for(;_&&_.z>=f&&y&&y.z<=m;){if(_.x>=p&&_.x<=S&&_.y>=v&&_.y<=g&&_!==r&&_!==o&&Zo(a,u,l,d,c,h,_.x,_.y)&&It(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=S&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&Zo(a,u,l,d,c,h,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=S&&_.y>=v&&_.y<=g&&_!==r&&_!==o&&Zo(a,u,l,d,c,h,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=m;){if(y.x>=p&&y.x<=S&&y.y>=v&&y.y<=g&&y!==r&&y!==o&&Zo(a,u,l,d,c,h,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mw(t,e){let n=t;do{const i=n.prev,r=n.next.next;!po(i,r)&&Xx(i,n,n.next,r)&&Ba(i,r)&&Ba(r,i)&&(e.push(i.i,n.i,r.i),ka(n),ka(n.next),n=t=r),n=n.next}while(n!==t);return gs(n)}function ww(t,e,n,i,r,s){let o=t;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nw(o,a)){let l=Yx(o,a);o=gs(o,o.next),l=gs(l,l.next),za(o,e,n,i,r,s,0),za(l,e,n,i,r,s,0);return}a=a.next}o=o.next}while(o!==t)}function Ew(t,e,n,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:t.length,c=Vx(t,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Lw(c))}r.sort(Tw);for(let s=0;s<r.length;s++)n=Aw(r[s],n);return n}function Tw(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function Aw(t,e){const n=bw(t,e);if(!n)return e;const i=Yx(n,t);return gs(i,i.next),gs(n,n.next)}function bw(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,o;if(po(t,n))return n;do{if(po(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const d=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>s&&(s=d,o=n.x<n.next.x?n:n.next,d===i))return o}n=n.next}while(n!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Wx(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const d=Math.abs(r-n.y)/(i-n.x);Ba(n,t)&&(d<u||d===u&&(n.x>o.x||n.x===o.x&&Rw(o,n)))&&(o=n,u=d)}n=n.next}while(n!==a);return o}function Rw(t,e){return It(t.prev,t,e.prev)<0&&It(e.next,t,t.next)<0}function Cw(t,e,n,i){let r=t;do r.z===0&&(r.z=Sd(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,Pw(r)}function Pw(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<n&&(a++,o=o.nextZ,!!o);c++);let l=n;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=o}s.nextZ=null,n*=2}while(e>1);return t}function Sd(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Lw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Wx(t,e,n,i,r,s,o,a){return(r-o)*(e-a)>=(t-o)*(s-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(s-a)>=(r-o)*(i-a)}function Zo(t,e,n,i,r,s,o,a){return!(t===o&&e===a)&&Wx(t,e,n,i,r,s,o,a)}function Nw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Iw(t,e)&&(Ba(t,e)&&Ba(e,t)&&Dw(t,e)&&(It(t.prev,t,e.prev)||It(t,e.prev,e))||po(t,e)&&It(t.prev,t,t.next)>0&&It(e.prev,e,e.next)>0)}function It(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function po(t,e){return t.x===e.x&&t.y===e.y}function Xx(t,e,n,i){const r=zl(It(t,e,n)),s=zl(It(t,e,i)),o=zl(It(n,i,t)),a=zl(It(n,i,e));return!!(r!==s&&o!==a||r===0&&Ol(t,n,e)||s===0&&Ol(t,i,e)||o===0&&Ol(n,t,i)||a===0&&Ol(n,e,i))}function Ol(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function zl(t){return t>0?1:t<0?-1:0}function Iw(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Xx(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ba(t,e){return It(t.prev,t,t.next)<0?It(t,e,t.next)>=0&&It(t,t.prev,e)>=0:It(t,e,t.prev)<0||It(t,t.next,e)<0}function Dw(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Yx(t,e){const n=Md(t.i,t.x,t.y),i=Md(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function eg(t,e,n,i){const r=Md(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ka(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Md(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Uw(t,e,n,i){let r=0;for(let s=e,o=n-i;s<n;s+=i)r+=(t[o]-t[s])*(t[s+1]+t[o+1]),o=s;return r}class Fw{static triangulate(e,n,i=2){return xw(e,n,i)}}class er{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return er.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];tg(e),ng(i,e);let o=e.length;n.forEach(tg);for(let l=0;l<n.length;l++)r.push(o),o+=n[l].length,ng(i,n[l]);const a=Fw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function tg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function ng(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class gu extends Ot{constructor(e=new Oa([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function o(a){const l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1;let h=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:p-.1,S=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3;const f=n.extrudePath,m=n.UVGenerator!==void 0?n.UVGenerator:Ow;let _,y=!1,E,w,x,M;if(f){_=f.getSpacedPoints(u),y=!0,h=!1;const ne=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(u,ne),w=new V,x=new V,M=new V}h||(g=0,p=0,v=0,S=0);const I=a.extractPoints(c);let P=I.shape;const L=I.holes;if(!er.isClockWise(P)){P=P.reverse();for(let ne=0,Me=L.length;ne<Me;ne++){const ve=L[ne];er.isClockWise(ve)&&(L[ne]=ve.reverse())}}function F(ne){const ve=10000000000000001e-36;let me=ne[0];for(let Ee=1;Ee<=ne.length;Ee++){const Ye=Ee%ne.length,Pe=ne[Ye],Ze=Pe.x-me.x,$e=Pe.y-me.y,et=Ze*Ze+$e*$e,X=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(me.x),Math.abs(me.y)),Mt=ve*X*X;if(et<=Mt){ne.splice(Ye,1),Ee--;continue}me=Pe}}F(P),L.forEach(F);const b=L.length,k=P;for(let ne=0;ne<b;ne++){const Me=L[ne];P=P.concat(Me)}function W(ne,Me,ve){return Me||ht("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Me,ve)}const N=P.length;function T(ne,Me,ve){let me,Ee,Ye;const Pe=ne.x-Me.x,Ze=ne.y-Me.y,$e=ve.x-ne.x,et=ve.y-ne.y,X=Pe*Pe+Ze*Ze,Mt=Pe*et-Ze*$e;if(Math.abs(Mt)>Number.EPSILON){const qe=Math.sqrt(X),pt=Math.sqrt($e*$e+et*et),be=Me.x-Ze/qe,gt=Me.y+Pe/qe,Fe=ve.x-et/pt,Ke=ve.y+$e/pt,O=((Fe-be)*et-(Ke-gt)*$e)/(Pe*et-Ze*$e);me=be+Pe*O-ne.x,Ee=gt+Ze*O-ne.y;const A=me*me+Ee*Ee;if(A<=2)return new pe(me,Ee);Ye=Math.sqrt(A/2)}else{let qe=!1;Pe>Number.EPSILON?$e>Number.EPSILON&&(qe=!0):Pe<-Number.EPSILON?$e<-Number.EPSILON&&(qe=!0):Math.sign(Ze)===Math.sign(et)&&(qe=!0),qe?(me=-Ze,Ee=Pe,Ye=Math.sqrt(X)):(me=Pe,Ee=Ze,Ye=Math.sqrt(X/2))}return new pe(me/Ye,Ee/Ye)}const C=[];for(let ne=0,Me=k.length,ve=Me-1,me=ne+1;ne<Me;ne++,ve++,me++)ve===Me&&(ve=0),me===Me&&(me=0),C[ne]=T(k[ne],k[ve],k[me]);const B=[];let z,D=C.concat();for(let ne=0,Me=b;ne<Me;ne++){const ve=L[ne];z=[];for(let me=0,Ee=ve.length,Ye=Ee-1,Pe=me+1;me<Ee;me++,Ye++,Pe++)Ye===Ee&&(Ye=0),Pe===Ee&&(Pe=0),z[me]=T(ve[me],ve[Ye],ve[Pe]);B.push(z),D=D.concat(z)}let oe;if(g===0)oe=er.triangulateShape(k,L);else{const ne=[],Me=[];for(let ve=0;ve<g;ve++){const me=ve/g,Ee=p*Math.cos(me*Math.PI/2),Ye=v*Math.sin(me*Math.PI/2)+S;for(let Pe=0,Ze=k.length;Pe<Ze;Pe++){const $e=W(k[Pe],C[Pe],Ye);ce($e.x,$e.y,-Ee),me===0&&ne.push($e)}for(let Pe=0,Ze=b;Pe<Ze;Pe++){const $e=L[Pe];z=B[Pe];const et=[];for(let X=0,Mt=$e.length;X<Mt;X++){const qe=W($e[X],z[X],Ye);ce(qe.x,qe.y,-Ee),me===0&&et.push(qe)}me===0&&Me.push(et)}}oe=er.triangulateShape(ne,Me)}const q=oe.length,ae=v+S;for(let ne=0;ne<N;ne++){const Me=h?W(P[ne],D[ne],ae):P[ne];y?(x.copy(E.normals[0]).multiplyScalar(Me.x),w.copy(E.binormals[0]).multiplyScalar(Me.y),M.copy(_[0]).add(x).add(w),ce(M.x,M.y,M.z)):ce(Me.x,Me.y,0)}for(let ne=1;ne<=u;ne++)for(let Me=0;Me<N;Me++){const ve=h?W(P[Me],D[Me],ae):P[Me];y?(x.copy(E.normals[ne]).multiplyScalar(ve.x),w.copy(E.binormals[ne]).multiplyScalar(ve.y),M.copy(_[ne]).add(x).add(w),ce(M.x,M.y,M.z)):ce(ve.x,ve.y,d/u*ne)}for(let ne=g-1;ne>=0;ne--){const Me=ne/g,ve=p*Math.cos(Me*Math.PI/2),me=v*Math.sin(Me*Math.PI/2)+S;for(let Ee=0,Ye=k.length;Ee<Ye;Ee++){const Pe=W(k[Ee],C[Ee],me);ce(Pe.x,Pe.y,d+ve)}for(let Ee=0,Ye=L.length;Ee<Ye;Ee++){const Pe=L[Ee];z=B[Ee];for(let Ze=0,$e=Pe.length;Ze<$e;Ze++){const et=W(Pe[Ze],z[Ze],me);y?ce(et.x,et.y+_[u-1].y,_[u-1].x+ve):ce(et.x,et.y,d+ve)}}}ue(),de();function ue(){const ne=r.length/3;if(h){let Me=0,ve=N*Me;for(let me=0;me<q;me++){const Ee=oe[me];ze(Ee[2]+ve,Ee[1]+ve,Ee[0]+ve)}Me=u+g*2,ve=N*Me;for(let me=0;me<q;me++){const Ee=oe[me];ze(Ee[0]+ve,Ee[1]+ve,Ee[2]+ve)}}else{for(let Me=0;Me<q;Me++){const ve=oe[Me];ze(ve[2],ve[1],ve[0])}for(let Me=0;Me<q;Me++){const ve=oe[Me];ze(ve[0]+N*u,ve[1]+N*u,ve[2]+N*u)}}i.addGroup(ne,r.length/3-ne,0)}function de(){const ne=r.length/3;let Me=0;J(k,Me),Me+=k.length;for(let ve=0,me=L.length;ve<me;ve++){const Ee=L[ve];J(Ee,Me),Me+=Ee.length}i.addGroup(ne,r.length/3-ne,1)}function J(ne,Me){let ve=ne.length;for(;--ve>=0;){const me=ve;let Ee=ve-1;Ee<0&&(Ee=ne.length-1);for(let Ye=0,Pe=u+g*2;Ye<Pe;Ye++){const Ze=N*Ye,$e=N*(Ye+1),et=Me+me+Ze,X=Me+Ee+Ze,Mt=Me+Ee+$e,qe=Me+me+$e;Ne(et,X,Mt,qe)}}}function ce(ne,Me,ve){l.push(ne),l.push(Me),l.push(ve)}function ze(ne,Me,ve){Ue(ne),Ue(Me),Ue(ve);const me=r.length/3,Ee=m.generateTopUV(i,r,me-3,me-2,me-1);We(Ee[0]),We(Ee[1]),We(Ee[2])}function Ne(ne,Me,ve,me){Ue(ne),Ue(Me),Ue(me),Ue(Me),Ue(ve),Ue(me);const Ee=r.length/3,Ye=m.generateSideWallUV(i,r,Ee-6,Ee-3,Ee-2,Ee-1);We(Ye[0]),We(Ye[1]),We(Ye[3]),We(Ye[1]),We(Ye[2]),We(Ye[3])}function Ue(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function We(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return zw(n,i,e)}static fromJSON(e,n){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=n[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xd[r.type]().fromJSON(r)),new gu(i,e.options)}}const Ow={generateTopUV:function(t,e,n,i,r){const s=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new pe(s,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){const o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[r*3],p=e[r*3+1],v=e[r*3+2],S=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-d),new pe(h,1-v),new pe(S,1-f)]:[new pe(a,1-l),new pe(u,1-d),new pe(p,1-v),new pe(g,1-f)]}};function zw(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){const s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}class $p extends Xp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new $p(e.radius,e.detail)}}class Kp extends Ot{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=rt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/n,d=new V,h=new pe,p=new V,v=new V,S=new V;let g=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(v)}for(let m=0;m<=n;m++){const _=i+m*u*r,y=Math.sin(_),E=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*E,o.push(d.x,d.y,d.z),h.x=m/n,h.y=w/(e.length-1),a.push(h.x,h.y);const x=l[3*w+0]*y,M=l[3*w+1],I=l[3*w+0]*E;c.push(x,M,I)}}for(let m=0;m<n;m++)for(let _=0;_<e.length-1;_++){const y=_+m*e.length,E=y,w=y+e.length,x=y+e.length+1,M=y+1;s.push(E,w,M),s.push(x,M,w)}this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kp(e.points,e.segments,e.phiStart,e.phiLength)}}class Bt extends Ot{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=n/l,p=[],v=[],S=[],g=[];for(let f=0;f<u;f++){const m=f*h-o;for(let _=0;_<c;_++){const y=_*d-s;v.push(y,-m,0),S.push(0,0,1),g.push(_/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const _=m+c*f,y=m+c*(f+1),E=m+1+c*(f+1),w=m+1+c*f;p.push(_,y,w),p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ha extends Ot{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let d=e;const h=(n-e)/r,p=new V,v=new pe;for(let S=0;S<=r;S++){for(let g=0;g<=i;g++){const f=s+g/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/n+1)/2,v.y=(p.y/n+1)/2,u.push(v.x,v.y)}d+=h}for(let S=0;S<r;S++){const g=S*(i+1);for(let f=0;f<i;f++){const m=f+g,_=m,y=m+i+1,E=m+i+2,w=m+1;a.push(_,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ha(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vu extends Ot{constructor(e=new Oa([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(s,3)),this.setAttribute("uv",new it(o,2));function c(u){const d=r.length/3,h=u.extractPoints(n);let p=h.shape;const v=h.holes;er.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=v.length;g<f;g++){const m=v[g];er.isClockWise(m)===!0&&(v[g]=m.reverse())}const S=er.triangulateShape(p,v);for(let g=0,f=v.length;g<f;g++){const m=v[g];p=p.concat(m)}for(let g=0,f=p.length;g<f;g++){const m=p[g];r.push(m.x,m.y,0),s.push(0,0,1),o.push(m.x,m.y)}for(let g=0,f=S.length;g<f;g++){const m=S[g],_=m[0]+d,y=m[1]+d,E=m[2]+d;i.push(_,y,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),n=this.parameters.shapes;return Bw(n,e)}static fromJSON(e,n){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=n[e.shapes[r]];i.push(o)}return new vu(i,e.curveSegments)}}function Bw(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){const r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return e}class Ni extends Ot{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],d=new V,h=new V,p=[],v=[],S=[],g=[];for(let f=0;f<=i;f++){const m=[],_=f/i,y=o+_*a,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E);let x=0;f===0&&o===0?x=.5/n:f===i&&l===Math.PI&&(x=-.5/n);for(let M=0;M<=n;M++){const I=M/n,P=r+I*s;d.x=-w*Math.cos(P),d.y=E,d.z=w*Math.sin(P),v.push(d.x,d.y,d.z),h.copy(d).normalize(),S.push(h.x,h.y,h.z),g.push(I+x,1-_),m.push(c++)}u.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const _=u[f][m+1],y=u[f][m],E=u[f+1][m],w=u[f+1][m+1];(f!==0||o>0)&&p.push(_,y,w),(f!==i-1||l<Math.PI)&&p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(S,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kr extends Ot{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],d=[],h=new V,p=new V,v=new V;for(let S=0;S<=i;S++){const g=o+S/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+n*Math.cos(g))*Math.cos(m),p.y=(e+n*Math.cos(g))*Math.sin(m),p.z=n*Math.sin(g),c.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),v.subVectors(p,h).normalize(),u.push(v.x,v.y,v.z),d.push(f/r),d.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=r;g++){const f=(r+1)*S+g-1,m=(r+1)*(S-1)+g-1,_=(r+1)*(S-1)+g,y=(r+1)*S+g;l.push(f,m,y),l.push(m,_,y)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function mo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(ig(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ig(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function En(t){const e={};for(let n=0;n<t.length;n++){const i=mo(t[n]);for(const r in i)e[r]=i[r]}return e}function ig(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function kw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function qx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const Ga={clone:mo,merge:En};var Hw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hw,this.fragmentShader=Gw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mo(e.uniforms),this.uniformsGroups=kw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new pe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class $x extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ei extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vw extends ur{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rg extends ur{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ww extends ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fo,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=du,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xw extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yw extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ka extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Kx extends Ka{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Ef=new _t,sg=new V,og=new V;class Zp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;sg.setFromMatrixPosition(e.matrixWorld),n.position.copy(sg),og.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(og),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ef,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Da||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(Ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Bl=new V,kl=new Mo,Ci=new V;class Zx extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,kl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Bl,kl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,kl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vr=new V,ag=new pe,lg=new pe;class Un extends Zx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=qc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qc*2*Math.atan(Math.tan(Qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,n){return this.getViewBounds(e,ag,lg),n.subVectors(lg,ag)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Qu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class qw extends Zp{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=qc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class $w extends Ka{constructor(e,n,i=0,r=Math.PI/3,s=0,o=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new qw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class Kw extends Zp{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}}class _u extends Ka{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Kw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Jp extends Zx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Zw extends Zp{constructor(){super(new Jp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Kc extends Ka{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Zw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ns=-90,Is=1;class wd extends Ut{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Un(Ns,Is,e,n);r.layers=this.layers,this.add(r);const s=new Un(Ns,Is,e,n);s.layers=this.layers,this.add(s);const o=new Un(Ns,Is,e,n);o.layers=this.layers,this.add(o);const a=new Un(Ns,Is,e,n);a.layers=this.layers,this.add(a);const l=new Un(Ns,Is,e,n);l.layers=this.layers,this.add(l);const c=new Un(Ns,Is,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(d,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Jw extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Qw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function jw(){this._document.hidden===!1&&this.reset()}function cg(t,e,n,i){const r=eE(i);switch(n){case Sx:return t*e;case Up:return t*e/r.components*r.byteLength;case Fp:return t*e/r.components*r.byteLength;case ms:return t*e*2/r.components*r.byteLength;case Op:return t*e*2/r.components*r.byteLength;case Mx:return t*e*3/r.components*r.byteLength;case Ui:return t*e*4/r.components*r.byteLength;case zp:return t*e*4/r.components*r.byteLength;case fc:case hc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case dc:case pc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Xh:return Math.max(t,16)*Math.max(e,8)/4;case Gh:case Wh:return Math.max(t,8)*Math.max(e,8)/2;case Yh:case qh:case Kh:case Zh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $h:case Gc:case Jh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ed:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case td:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case nd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case id:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case rd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case sd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case od:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ad:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ld:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case cd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ud:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case fd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case hd:case dd:case pd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case md:case gd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Vc:case vd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function eE(t){switch(t){case Kn:case vx:return{byteLength:1,components:1};case Ia:case _x:case Cn:return{byteLength:2,components:1};case Ip:case Dp:return{byteLength:2,components:4};case zi:case Np:case yi:return{byteLength:4,components:1};case xx:case yx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function tE(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,d=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,u);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){const v=d[h],S=d[p];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++h,d[h]=S)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){const S=d[p];t.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var nE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_E=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ME=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,EE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,TE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,AE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,bE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,RE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LE="gl_FragColor = linearToOutputTexel( gl_FragColor );",NE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,DE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,UE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,FE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,OE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,VE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,WE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,XE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,YE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,qE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,$E=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,rT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_T=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ST=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ET=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,TT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,RT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,CT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,PT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,LT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,IT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,UT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,zT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,BT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,HT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,VT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,XT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$T=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,KT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ZT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,JT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,QT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,eA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_A=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,yA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,SA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,MA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,TA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,AA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,RA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,CA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,PA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,LA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,IA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,DA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nt={alphahash_fragment:nE,alphahash_pars_fragment:iE,alphamap_fragment:rE,alphamap_pars_fragment:sE,alphatest_fragment:oE,alphatest_pars_fragment:aE,aomap_fragment:lE,aomap_pars_fragment:cE,batching_pars_vertex:uE,batching_vertex:fE,begin_vertex:hE,beginnormal_vertex:dE,bsdfs:pE,iridescence_fragment:mE,bumpmap_pars_fragment:gE,clipping_planes_fragment:vE,clipping_planes_pars_fragment:_E,clipping_planes_pars_vertex:xE,clipping_planes_vertex:yE,color_fragment:SE,color_pars_fragment:ME,color_pars_vertex:wE,color_vertex:EE,common:TE,defaultnormal_vertex:AE,displacementmap_pars_vertex:bE,displacementmap_vertex:RE,emissivemap_fragment:CE,emissivemap_pars_fragment:PE,colorspace_fragment:LE,colorspace_pars_fragment:NE,envmap_fragment:IE,envmap_common_pars_fragment:DE,envmap_pars_fragment:UE,envmap_pars_vertex:FE,envmap_physical_pars_fragment:qE,envmap_vertex:OE,fog_vertex:zE,fog_pars_vertex:BE,fog_fragment:kE,fog_pars_fragment:HE,gradientmap_pars_fragment:GE,lightmap_pars_fragment:VE,lights_lambert_fragment:WE,lights_lambert_pars_fragment:XE,lights_pars_begin:YE,lights_toon_fragment:$E,lights_toon_pars_fragment:KE,lights_phong_fragment:ZE,lights_phong_pars_fragment:JE,lights_physical_fragment:QE,lights_physical_pars_fragment:jE,lights_fragment_begin:eT,lights_fragment_maps:tT,lights_fragment_end:nT,lightprobes_pars_fragment:iT,logdepthbuf_fragment:rT,logdepthbuf_pars_fragment:sT,logdepthbuf_pars_vertex:oT,logdepthbuf_vertex:aT,map_fragment:lT,map_pars_fragment:cT,map_particle_fragment:uT,map_particle_pars_fragment:fT,metalnessmap_fragment:hT,metalnessmap_pars_fragment:dT,morphinstance_vertex:pT,morphcolor_vertex:mT,morphnormal_vertex:gT,morphtarget_pars_vertex:vT,morphtarget_vertex:_T,normal_fragment_begin:xT,normal_fragment_maps:yT,normal_pars_fragment:ST,normal_pars_vertex:MT,normal_vertex:wT,normalmap_pars_fragment:ET,clearcoat_normal_fragment_begin:TT,clearcoat_normal_fragment_maps:AT,clearcoat_pars_fragment:bT,iridescence_pars_fragment:RT,opaque_fragment:CT,packing:PT,premultiplied_alpha_fragment:LT,project_vertex:NT,dithering_fragment:IT,dithering_pars_fragment:DT,roughnessmap_fragment:UT,roughnessmap_pars_fragment:FT,shadowmap_pars_fragment:OT,shadowmap_pars_vertex:zT,shadowmap_vertex:BT,shadowmask_pars_fragment:kT,skinbase_vertex:HT,skinning_pars_vertex:GT,skinning_vertex:VT,skinnormal_vertex:WT,specularmap_fragment:XT,specularmap_pars_fragment:YT,tonemapping_fragment:qT,tonemapping_pars_fragment:$T,transmission_fragment:KT,transmission_pars_fragment:ZT,uv_pars_fragment:JT,uv_pars_vertex:QT,uv_vertex:jT,worldpos_vertex:eA,background_vert:tA,background_frag:nA,backgroundCube_vert:iA,backgroundCube_frag:rA,cube_vert:sA,cube_frag:oA,depth_vert:aA,depth_frag:lA,distance_vert:cA,distance_frag:uA,equirect_vert:fA,equirect_frag:hA,linedashed_vert:dA,linedashed_frag:pA,meshbasic_vert:mA,meshbasic_frag:gA,meshlambert_vert:vA,meshlambert_frag:_A,meshmatcap_vert:xA,meshmatcap_frag:yA,meshnormal_vert:SA,meshnormal_frag:MA,meshphong_vert:wA,meshphong_frag:EA,meshphysical_vert:TA,meshphysical_frag:AA,meshtoon_vert:bA,meshtoon_frag:RA,points_vert:CA,points_frag:PA,shadow_vert:LA,shadow_frag:NA,sprite_vert:IA,sprite_frag:DA},Ie={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Ii={basic:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:En([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:En([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:En([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:En([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:En([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:En([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:En([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:En([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:En([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:En([Ie.lights,Ie.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ii.physical={uniforms:En([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Hl={r:0,b:0,g:0},UA=new _t,Qx=new Qe;Qx.set(-1,0,0,0,1,0,0,0,1);function FA(t,e,n,i,r,s){const o=new He(0);let a=r===!0?0:1,l,c,u=null,d=0,h=null;function p(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){const y=m.backgroundBlurriness>0;_=e.get(_,y)}return _}function v(m){let _=!1;const y=p(m);y===null?g(o,a):y&&y.isColor&&(g(y,1),_=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(m,_){const y=p(_);y&&y.isCubeTexture?(c===void 0&&(c=new ct(new tn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:mo(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(UA.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qx),c.material.toneMapped=lt.getTransfer(y.colorSpace)!==mt,(u!==y||d!==y.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ct(new Bt(2,2),new zn({name:"BackgroundMaterial",uniforms:mo(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=lt.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,_){m.getRGB(Hl,qx(t)),n.buffers.color.setClear(Hl.r,Hl.g,Hl.b,_,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,_=1){o.set(m),a=_,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,g(o,a)},render:v,addToRenderList:S,dispose:f}}function OA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(L,U,F,b,k){let W=!1;const N=d(L,b,F,U);s!==N&&(s=N,c(s.object)),W=p(L,b,F,k),W&&v(L,b,F,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(L,U,F,b),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function u(L){return t.deleteVertexArray(L)}function d(L,U,F,b){const k=b.wireframe===!0;let W=i[U.id];W===void 0&&(W={},i[U.id]=W);const N=L.isInstancedMesh===!0?L.id:0;let T=W[N];T===void 0&&(T={},W[N]=T);let C=T[F.id];C===void 0&&(C={},T[F.id]=C);let B=C[k];return B===void 0&&(B=h(l()),C[k]=B),B}function h(L){const U=[],F=[],b=[];for(let k=0;k<n;k++)U[k]=0,F[k]=0,b[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:b,object:L,attributes:{},index:null}}function p(L,U,F,b){const k=s.attributes,W=U.attributes;let N=0;const T=F.getAttributes();for(const C in T)if(T[C].location>=0){const z=k[C];let D=W[C];if(D===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),z===void 0||z.attribute!==D||D&&z.data!==D.data)return!0;N++}return s.attributesNum!==N||s.index!==b}function v(L,U,F,b){const k={},W=U.attributes;let N=0;const T=F.getAttributes();for(const C in T)if(T[C].location>=0){let z=W[C];z===void 0&&(C==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),C==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));const D={};D.attribute=z,z&&z.data&&(D.data=z.data),k[C]=D,N++}s.attributes=k,s.attributesNum=N,s.index=b}function S(){const L=s.newAttributes;for(let U=0,F=L.length;U<F;U++)L[U]=0}function g(L){f(L,0)}function f(L,U){const F=s.newAttributes,b=s.enabledAttributes,k=s.attributeDivisors;F[L]=1,b[L]===0&&(t.enableVertexAttribArray(L),b[L]=1),k[L]!==U&&(t.vertexAttribDivisor(L,U),k[L]=U)}function m(){const L=s.newAttributes,U=s.enabledAttributes;for(let F=0,b=U.length;F<b;F++)U[F]!==L[F]&&(t.disableVertexAttribArray(F),U[F]=0)}function _(L,U,F,b,k,W,N){N===!0?t.vertexAttribIPointer(L,U,F,k,W):t.vertexAttribPointer(L,U,F,b,k,W)}function y(L,U,F,b){S();const k=b.attributes,W=F.getAttributes(),N=U.defaultAttributeValues;for(const T in W){const C=W[T];if(C.location>=0){let B=k[T];if(B===void 0&&(T==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),T==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){const z=B.normalized,D=B.itemSize,oe=e.get(B);if(oe===void 0)continue;const q=oe.buffer,ae=oe.type,ue=oe.bytesPerElement,de=ae===t.INT||ae===t.UNSIGNED_INT||B.gpuType===Np;if(B.isInterleavedBufferAttribute){const J=B.data,ce=J.isInterleavedBuffer===!0?J.stride:J.itemSize,ze=B.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let Ne=0;Ne<C.locationSize;Ne++)f(C.location+Ne,J.meshPerAttribute);L.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ne=0;Ne<C.locationSize;Ne++)g(C.location+Ne);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Ne=0;Ne<C.locationSize;Ne++)_(C.location+Ne,D/C.locationSize,ae,z,ce*ue,(ze+D/C.locationSize*Ne)*ue,de)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<C.locationSize;J++)f(C.location+J,B.meshPerAttribute);L.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<C.locationSize;J++)g(C.location+J);t.bindBuffer(t.ARRAY_BUFFER,q);for(let J=0;J<C.locationSize;J++)_(C.location+J,D/C.locationSize,ae,z,D*ue,D/C.locationSize*J*ue,de)}}else if(N!==void 0){const z=N[T];if(z!==void 0)switch(z.length){case 2:t.vertexAttrib2fv(C.location,z);break;case 3:t.vertexAttrib3fv(C.location,z);break;case 4:t.vertexAttrib4fv(C.location,z);break;default:t.vertexAttrib1fv(C.location,z)}}}}m()}function E(){I();for(const L in i){const U=i[L];for(const F in U){const b=U[F];for(const k in b){const W=b[k];for(const N in W)u(W[N].object),delete W[N];delete b[k]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;const U=i[L.id];for(const F in U){const b=U[F];for(const k in b){const W=b[k];for(const N in W)u(W[N].object),delete W[N];delete b[k]}}delete i[L.id]}function x(L){for(const U in i){const F=i[U];for(const b in F){const k=F[b];if(k[L.id]===void 0)continue;const W=k[L.id];for(const N in W)u(W[N].object),delete W[N];delete k[L.id]}}}function M(L){for(const U in i){const F=i[U],b=L.isInstancedMesh===!0?L.id:0,k=F[b];if(k!==void 0){for(const W in k){const N=k[W];for(const T in N)u(N[T].object),delete N[T];delete k[W]}delete F[b],Object.keys(F).length===0&&delete i[U]}}}function I(){P(),o=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:g,disableUnusedAttributes:m}}function zA(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Ui&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Kn&&x!==yi&&!M&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:w}}function kA(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Er,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,p){const v=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,f=t.get(d);if(!r||v===null||v.length===0||s&&!g)s?u(null):c();else{const m=s?0:i,_=m*4;let y=f.clippingState||null;l.value=y,y=u(v,h,_,p);for(let E=0;E!==_;++E)y[E]=n[E];f.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,v){const S=d!==null?d.length:0;let g=null;if(S!==0){if(g=l.value,v!==!0||g===null){const f=p+S*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,y=p;_!==S;++_,y+=4)o.copy(d[_]).applyMatrix4(m,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}class Qp extends Pn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new tn(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:ls});s.uniforms.tEquirect.value=n;const o=new ct(r,s),a=n.minFilter;return n.minFilter===Pr&&(n.minFilter=On),new wd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const ug=256,HA=3,GA=20,jx=256,ey=16,VA=3,WA=new V,XA=new He;class Va{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wd(1,10,null),this._boxMesh=new ct(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=WA}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(XA));const g=new wd(i,r,u);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=v,e.background=S,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(ug,I1(e))}_fromTexture(e,n){e.mapping===co||e.mapping===La?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=fg(e,!1,!1),i=Math.log2(e)-HA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===co||e.mapping===La?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=YA(),this._integrationMaterial=qA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ey);for(let o=0;o<=i;o++){const a=Va.lodToRoughness(o,i);if(o>i-VA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(jx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=$A());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function fg(t,e,n){return new Qp(t,{minFilter:Pr,generateMipmaps:e,type:Cn,colorSpace:Wc,depthBuffer:n})}function Za(t,e,n){return new zn({name:t,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:n,side:Gn,blending:ls,depthTest:!1,depthWrite:!1})}function YA(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qA(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ey}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $A(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${GA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hg(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dg(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function KA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===$u||p===Ku)if(e.has(h)){const v=e.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const S=new Qp(v.height);return S.fromEquirectangularTexture(t,h),e.set(h,S),h.addEventListener("dispose",c),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,v=p===$u||p===Ku,S=p===co||p===La;if(v||S){let g=n.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Va(t)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{const m=h.image;return v&&m&&m.height>0||S&&m&&l(m)?(i===null&&(i=new Va(t)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,p){return p===$u?h.mapping=co:p===Ku&&(h.mapping=La),h}function l(h){let p=0;const v=6;for(let S=0;S<v;S++)h[S]!==void 0&&p++;return p===v}function c(h){const p=h.target;p.removeEventListener("dispose",c);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const v=n.get(p);v!==void 0&&(n.delete(p),v.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function ZA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&mc("WebGLRenderer: "+i+" extension not supported."),r}}}function JA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const S=s.get(v);S&&(e.remove(S),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),n.memory.geometries++),S}function u(v){const S=v.attributes;for(const g in S)e.update(S[g],t.ARRAY_BUFFER)}function d(v){const S=v.index,g=v.attributes.position;let f=0;if(g===void 0)return;const m=S!==null?S.array.length:g.array.length/3-1,_=g.count>=65535?Nx:Lx,y=new _(Math.ceil(m/3)*6,1),E=y.array;if(S!==null){const x=S.array;f=S.version;for(let M=0,I=0;M<m;M+=3){const P=x[M+0],L=x[M+1],U=x[M+2];E[I++]=P,E[I++]=L,E[I++]=L,E[I++]=U,E[I++]=U,E[I++]=P}}else{f=g.version;for(let x=0,M=0;x<m;x+=3){const I=x+0,P=x+1,L=x+2;E[M++]=I,E[M++]=P,E[M++]=P,E[M++]=L,E[M++]=L,E[M++]=I}}y.version=f;const w=s.get(v);w&&e.remove(w),s.set(v,y)}function h(v){const S=s.get(v);if(S){const g=v.index;g!==null&&S.version<g.version&&d(v)}else d(v);return s.get(v)}function p(){for(const v in r){const S=r[v].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function QA(t,e,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){t.drawElements(i,h,s,d*o),n.update(h,i,1)}function c(d,h,p){p!==0&&(t.drawElementsInstanced(i,h,s,d*o,p),n.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let S=0;for(let g=0;g<p;g++)S+=h[g];n.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function e2(t,e,n){const i=new WeakMap,r=new Nt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};var p=P;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),S===!0&&(y=2),g===!0&&(y=3);let E=a.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*w*4*d),M=new Rx(x,E,w,d);M.type=yi,M.needsUpdate=!0;const I=y*4;for(let L=0;L<d;L++){const U=f[L],F=m[L],b=_[L],k=E*w*4*L;for(let W=0;W<U.count;W++){const N=W*I;v===!0&&(r.fromBufferAttribute(U,W),x[k+N+0]=r.x,x[k+N+1]=r.y,x[k+N+2]=r.z,x[k+N+3]=0),S===!0&&(r.fromBufferAttribute(F,W),x[k+N+4]=r.x,x[k+N+5]=r.y,x[k+N+6]=r.z,x[k+N+7]=0),g===!0&&(r.fromBufferAttribute(b,W),x[k+N+8]=r.x,x[k+N+9]=r.y,x[k+N+10]=r.z,x[k+N+11]=b.itemSize===4?r.w:1)}}h={count:d,texture:M,size:new pe(E,w)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const S=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function t2(t,e,n,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const n2={[Ap]:"LINEAR_TONE_MAPPING",[bp]:"REINHARD_TONE_MAPPING",[Rp]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[Pp]:"AGX_TONE_MAPPING",[Lp]:"NEUTRAL_TONE_MAPPING",[Cp]:"CUSTOM_TONE_MAPPING"};function i2(t,e,n,i,r,s){const o=new Pn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ot;u.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new it([0,2,0,0,2,0],2));const d=new $x({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ct(u,d),p=new Jp(-1,1,1,-1,0,1);let v=null,S=null,g=!1,f,m=null,_=[],y=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<_.length;x++){const M=_[x];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;const w=o.width,x=o.height;_.length>0&&a===null&&(a=new Pn(w,x,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(w,x,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&_.some(I=>I.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ho(w,x),s===!0&&(c.format=Lr,c.type=uo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let I=0;I<_.length;I++){const P=_[I];P.setSize&&P.setSize(w,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,w){if(g||E.toneMapping===nr&&_.length===0)return!1;if(m=w,w!==null){const x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=nr,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=f,g=!0;let x=o,M=a;for(let I=0;I<_.length;I++){const P=_[I];P.enabled!==!1&&(P.render(E,M,x,w),P.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(v!==E.outputColorSpace||S!==E.toneMapping){v=E.outputColorSpace,S=E.toneMapping,d.defines={},lt.getTransfer(v)===mt&&(d.defines.SRGB_TRANSFER="");const I=n2[S];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(m),E.render(h,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const ty=new xn,ny=new ho(1,1),iy=new Ox(1),ry=new Rx,sy=new H1,oy=new Fx,pg=[],mg=[],gg=new Float32Array(16),vg=new Float32Array(9),_g=new Float32Array(4);function Eo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=pg[r];if(s===void 0&&(s=new Float32Array(r),pg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xu(t,e){let n=mg[e];n===void 0&&(n=new Int32Array(e),mg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function r2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function o2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function l2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,i))return;_g.set(i),t.uniformMatrix2fv(this.addr,!1,_g),Zt(n,i)}}function c2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,i))return;vg.set(i),t.uniformMatrix3fv(this.addr,!1,vg),Zt(n,i)}}function u2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(Kt(n,i))return;gg.set(i),t.uniformMatrix4fv(this.addr,!1,gg),Zt(n,i)}}function f2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function d2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function p2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function m2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function v2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function yu(t){return t.version===0&&(t.compareFunction=Ax,t.needsUpdate=!0),t}function x2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=yu(ny):s=ty,n.setTexture2D(e||s,r)}function y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||sy,r)}function S2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=yu(iy):s=oy,n.setTextureCube(e||s,r)}function M2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ry,r)}function w2(t){switch(t){case 5126:return r2;case 35664:return s2;case 35665:return o2;case 35666:return a2;case 35674:return l2;case 35675:return c2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return h2;case 35668:case 35672:return d2;case 35669:case 35673:return p2;case 5125:return m2;case 36294:return g2;case 36295:return v2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return y2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return M2}}function E2(t,e){t.uniform1fv(this.addr,e)}function T2(t,e){const n=Eo(e,this.size,2);t.uniform2fv(this.addr,n)}function A2(t,e){const n=Eo(e,this.size,3);t.uniform3fv(this.addr,n)}function b2(t,e){const n=Eo(e,this.size,4);t.uniform4fv(this.addr,n)}function R2(t,e){const n=Eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function C2(t,e){const n=Eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function P2(t,e){const n=Eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function L2(t,e){t.uniform1iv(this.addr,e)}function N2(t,e){t.uniform2iv(this.addr,e)}function I2(t,e){t.uniform3iv(this.addr,e)}function D2(t,e){t.uniform4iv(this.addr,e)}function U2(t,e){t.uniform1uiv(this.addr,e)}function F2(t,e){t.uniform2uiv(this.addr,e)}function O2(t,e){t.uniform3uiv(this.addr,e)}function z2(t,e){t.uniform4uiv(this.addr,e)}function B2(t,e,n){const i=this.cache,r=e.length,s=xu(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=yu(ny):o=ty;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function k2(t,e,n){const i=this.cache,r=e.length,s=xu(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||sy,s[o])}function H2(t,e,n){const i=this.cache,r=e.length,s=xu(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=yu(iy):o=oy;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function G2(t,e,n){const i=this.cache,r=e.length,s=xu(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),Zt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ry,s[o])}function V2(t){switch(t){case 5126:return E2;case 35664:return T2;case 35665:return A2;case 35666:return b2;case 35674:return R2;case 35675:return C2;case 35676:return P2;case 5124:case 35670:return L2;case 35667:case 35671:return N2;case 35668:case 35672:return I2;case 35669:case 35673:return D2;case 5125:return U2;case 36294:return F2;case 36295:return O2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return B2;case 35679:case 36299:case 36307:return k2;case 35680:case 36300:case 36308:case 36293:return H2;case 36289:case 36303:case 36311:case 36292:return G2}}class W2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=w2(n.type)}}class X2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=V2(n.type)}}class Y2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Tf=/(\w+)(\])?(\[|\.)?/g;function xg(t,e){t.seq.push(e),t.map[e.id]=e}function q2(t,e,n){const i=t.name,r=i.length;for(Tf.lastIndex=0;;){const s=Tf.exec(i),o=Tf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){xg(n,c===void 0?new W2(a,t,e):new X2(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new Y2(a),xg(n,d)),n=d}}}class gc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);q2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function yg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const $2=37297;let K2=0;function Z2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Sg=new Qe;function J2(t){lt._getMatrix(Sg,lt.workingColorSpace,t);const e=`mat3( ${Sg.elements.map(n=>n.toFixed(4))} )`;switch(lt.getTransfer(t)){case Xc:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Mg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+Z2(t.getShaderSource(e),a)}else return s}function Q2(t,e){const n=J2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const j2={[Ap]:"Linear",[bp]:"Reinhard",[Rp]:"Cineon",[pu]:"ACESFilmic",[Pp]:"AgX",[Lp]:"Neutral",[Cp]:"Custom"};function eb(t,e){const n=j2[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Gl=new V;function tb(){lt.getLuminanceCoefficients(Gl);const t=Gl.x.toFixed(4),e=Gl.y.toFixed(4),n=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function ib(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function rb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Jo(t){return t!==""}function wg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(t){return t.replace(sb,ob)}function ob(t,e){const n=nt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ed(n)}const ab=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tg(t){return t.replace(ab,lb)}function lb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ag(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const cb={[uc]:"SHADOWMAP_TYPE_PCF",[Ko]:"SHADOWMAP_TYPE_VSM"};function ub(t){return cb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const fb={[La]:"ENVMAP_MODE_REFRACTION"};function hb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":fb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const db={[du]:"ENVMAP_BLENDING_MULTIPLY",[m1]:"ENVMAP_BLENDING_MIX",[g1]:"ENVMAP_BLENDING_ADD"};function pb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":db[t.combine]||"ENVMAP_BLENDING_NONE"}function mb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=ub(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hb(n),d=pb(n),h=nb(n),p=ib(s),v=r.createProgram();let S,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Jo).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Jo).join(`
`),g.length>0&&(g+=`
`)):(S=[Ag(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),g=[Ag(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==nr?"#define TONE_MAPPING":"",n.toneMapping!==nr?nt.tonemapping_pars_fragment:"",n.toneMapping!==nr?eb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Q2("linearToOutputTexel",n.outputColorSpace),tb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jo).join(`
`)),o=Ed(o),o=wg(o,n),o=Eg(o,n),a=Ed(a),a=wg(a,n),a=Eg(a,n),o=Tg(o),a=Tg(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=f+S+o,_=f+g+a,y=yg(r,r.VERTEX_SHADER,m),E=yg(r,r.FRAGMENT_SHADER,_);r.attachShader(v,y),r.attachShader(v,E),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(P){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",U=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(E)||"",b=L.trim(),k=U.trim(),W=F.trim();let N=!0,T=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,y,E);else{const C=Mg(r,y,"vertex"),B=Mg(r,E,"fragment");ht("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+b+`
`+C+`
`+B)}else b!==""?Je("WebGLProgram: Program Info Log:",b):(k===""||W==="")&&(T=!1);T&&(P.diagnostics={runnable:N,programLog:b,vertexShader:{log:k,prefix:S},fragmentShader:{log:W,prefix:g}})}r.deleteShader(y),r.deleteShader(E),x=new gc(r,v),M=rb(r,v)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,$2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=K2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=E,this}let gb=0;class vb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new _b(e),n.set(e,i)),i}}class _b{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}}function xb(t){return t===ms||t===Gc||t===Vc}function yb(t,e,n,i,r,s){const o=new Cx,a=new vb,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,M,I,P,L,U){const F=P.fog,b=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||k,W),T=h[x.type];let C=i.precision;x.precision!==null&&(C=i.getMaxPrecision(x.precision),C!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",C,"instead."));const B=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,z=B!==void 0?B.length:0;let D=0;b.morphAttributes.position!==void 0&&(D=1),b.morphAttributes.normal!==void 0&&(D=2),b.morphAttributes.color!==void 0&&(D=3);let oe,q,ae,ue;if(T){const ye=Ii[T];oe=ye.vertexShader,q=ye.fragmentShader}else{oe=x.vertexShader,q=x.fragmentShader;const ye=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,ye,tt),ae=ye.id,ue=tt.id}const de=t.getRenderTarget(),J=t.state.buffers.depth.getReversed(),ce=L.isInstancedMesh===!0,ze=L.isBatchedMesh===!0,Ne=!!x.map,Ue=!!x.matcap,We=!!N,ne=We&&N.isPMREMTexture===!0,Me=!!x.aoMap,ve=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Ye=!!x.displacementMap,Pe=!!x.emissiveMap,Ze=!!x.metalnessMap,$e=!!x.roughnessMap,et=x.anisotropy>0,X=x.clearcoat>0,Mt=x.diffuseRoughness>0,qe=x.dispersion>0,pt=x.retroreflectivity>0,be=x.iridescence>0,gt=x.sheen>0,Fe=x.transmission>0,Ke=et&&!!x.anisotropyMap,O=X&&!!x.clearcoatMap,A=X&&!!x.clearcoatNormalMap,K=X&&!!x.clearcoatRoughnessMap,he=Mt&&!!x.diffuseRoughnessMap,le=be&&!!x.iridescenceMap,we=be&&!!x.iridescenceThicknessMap,Te=gt&&!!x.sheenColorMap,ie=gt&&!!x.sheenRoughnessMap,se=!!x.specularMap,xe=!!x.specularColorMap,H=!!x.specularIntensityMap,re=Fe&&!!x.transmissionMap,te=Fe&&!!x.thicknessMap,Ae=!!x.gradientMap,Se=!!x.alphaMap,G=x.alphaTest>0,j=!!x.alphaHash,fe=!!x.extensions;let $=nr;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&($=t.toneMapping);const ge=ne?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Be={shaderID:T,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:q,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:C,batching:ze,batchingColor:ze&&L._colorsTexture!==null,instancing:ce,instancingColor:ce&&L.instanceColor!==null,instancingMorph:ce&&L.morphTexture!==null,outputColorSpace:de===null?t.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ne,matcap:Ue,envMap:We,envMapMode:We&&N.mapping,envMapPMREM:ne,envMapMaxLod:ne?ge.length-1:null,envMapSize:ne?ge[0].width:null,aoMap:Me,lightMap:ve,bumpMap:me,normalMap:Ee,displacementMap:Ye,emissiveMap:Pe,normalMapObjectSpace:Ee&&x.normalMapType===x1,normalMapTangentSpace:Ee&&x.normalMapType===fo,packedNormalMap:Ee&&x.normalMapType===fo&&xb(x.normalMap.format),metalnessMap:Ze,roughnessMap:$e,anisotropy:et,anisotropyMap:Ke,clearcoat:X,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Mt,diffuseRoughnessMap:he,dispersion:qe,retroreflection:pt,iridescence:be,iridescenceMap:le,iridescenceThicknessMap:we,sheen:gt,sheenColorMap:Te,sheenRoughnessMap:ie,specularMap:se,specularColorMap:xe,specularIntensityMap:H,transmission:Fe,transmissionMap:re,thicknessMap:te,gradientMap:Ae,opaque:x.transparent===!1&&x.blending===ua&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:G,alphaHash:j,combine:x.combine,mapUv:Ne&&p(x.map.channel),aoMapUv:Me&&p(x.aoMap.channel),lightMapUv:ve&&p(x.lightMap.channel),bumpMapUv:me&&p(x.bumpMap.channel),normalMapUv:Ee&&p(x.normalMap.channel),displacementMapUv:Ye&&p(x.displacementMap.channel),emissiveMapUv:Pe&&p(x.emissiveMap.channel),metalnessMapUv:Ze&&p(x.metalnessMap.channel),roughnessMapUv:$e&&p(x.roughnessMap.channel),anisotropyMapUv:Ke&&p(x.anisotropyMap.channel),clearcoatMapUv:O&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(x.sheenRoughnessMap.channel),specularMapUv:se&&p(x.specularMap.channel),specularColorMapUv:xe&&p(x.specularColorMap.channel),specularIntensityMapUv:H&&p(x.specularIntensityMap.channel),transmissionMapUv:re&&p(x.transmissionMap.channel),thicknessMapUv:te&&p(x.thicknessMap.channel),alphaMapUv:Se&&p(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Ee||et),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!b.attributes.uv&&(Ne||Se),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:D,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:$,decodeVideoTexture:Ne&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===mt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function S(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(M,x),f(M,x),M.push(t.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function f(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function m(x){const M=h[x.type];let I;if(M){const P=Ii[M];I=Ga.clone(P.uniforms)}else I=x.uniforms;return I}function _(x,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new mb(t,M,x,r),c.push(I),u.set(M,I)),I}function y(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:w}}function Sb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Mb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function bg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Rg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,v,S,g,f){let m=t[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:v,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:g,group:f},t[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=v,m.materialVariant=o(h),m.groupOrder=S,m.renderOrder=h.renderOrder,m.z=g,m.group=f),e++,m}function l(h,p,v,S,g,f,m){m.reversedDepth===!0&&(g=-g);const _=a(h,p,v,S,g,f);v.transmission>0?i.push(_):v.transparent===!0?r.push(_):n.push(_)}function c(h,p,v,S,g,f){const m=a(h,p,v,S,g,f);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):n.unshift(m)}function u(h,p){n.length>1&&n.sort(h||Mb),i.length>1&&i.sort(p||bg),r.length>1&&r.sort(p||bg)}function d(){for(let h=e,p=t.length;h<p;h++){const v=t[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function wb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new Rg,t.set(i,[o])):r>=s.length?(o=new Rg,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Eb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new He};break;case"SpotLight":n={position:new V,direction:new V,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new V,halfWidth:new V,halfHeight:new V};break}return t[e.id]=n,n}}}function Tb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Ab=0;function bb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Rb(t){const e=new Eb,n=Tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);const r=new V,s=new _t,o=new _t;function a(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,v=0,S=0,g=0,f=0,m=0,_=0,y=0,E=0,w=0,x=0,M=0,I=0,P=0;c.sort(bb);for(let U=0,F=c.length;U<F;U++){const b=c[U],k=b.color,W=b.intensity,N=b.distance;let T=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ms?T=b.shadow.map.texture:T=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=k.r*W,d+=k.g*W,h+=k.b*W;else if(b.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(b.sh.coefficients[C],W);P++}else if(b.isSunLight){const C=e.get(b);if(C.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const B=b.shadow,z=n.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[v]=z,i.sunShadowMap[v]=T;const D=B.getViewportCount();for(let oe=0;oe<D;oe++)i.sunShadowMatrix[S+oe]=B.getMatrix(oe),i.sunShadowCascade[S+oe]=B._cascadeData[oe];S+=D,v++}i.sun[p]=C,p++}else if(b.isDirectionalLight){const C=e.get(b);if(C.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const B=b.shadow,z=n.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,i.directionalShadow[g]=z,i.directionalShadowMap[g]=T,i.directionalShadowMatrix[g]=b.shadow.matrix,E++}i.directional[g]=C,g++}else if(b.isSpotLight){const C=e.get(b);C.position.setFromMatrixPosition(b.matrixWorld),C.color.copy(k).multiplyScalar(W),C.distance=N,C.coneCos=Math.cos(b.angle),C.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),C.decay=b.decay,i.spot[m]=C;const B=b.shadow;if(b.map&&(i.spotLightMap[M]=b.map,M++,B.updateMatrices(b),b.castShadow&&I++),i.spotLightMatrix[m]=B.matrix,b.castShadow){const z=n.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,i.spotShadow[m]=z,i.spotShadowMap[m]=T,x++}m++}else if(b.isRectAreaLight){const C=e.get(b);C.color.copy(k).multiplyScalar(W),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),i.rectArea[_]=C,_++}else if(b.isPointLight){const C=e.get(b);if(C.color.copy(b.color).multiplyScalar(b.intensity),C.distance=b.distance,C.decay=b.decay,b.castShadow){const B=b.shadow,z=n.get(b);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,i.pointShadow[f]=z,i.pointShadowMap[f]=T,i.pointShadowMatrix[f]=b.shadow.matrix,w++}i.point[f]=C,f++}else if(b.isHemisphereLight){const C=e.get(b);C.skyColor.copy(b.color).multiplyScalar(W),C.groundColor.copy(b.groundColor).multiplyScalar(W),i.hemi[y]=C,y++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const L=i.hash;(L.sunLength!==p||L.directionalLength!==g||L.pointLength!==f||L.spotLength!==m||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==v||L.numDirectionalShadows!==E||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=f,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=P,L.sunLength=p,L.directionalLength=g,L.pointLength=f,L.spotLength=m,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=v,L.numDirectionalShadows=E,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=P,i.version=Ab++)}function l(c,u){let d=0,h=0,p=0,v=0,S=0,g=0;const f=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){const y=c[m];if(y.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),d++}else if(y.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(y.isSpotLight){const E=i.spot[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),v++}else if(y.isRectAreaLight){const E=i.rectArea[S];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(y.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function Cg(t){const e=new Rb(t),n=[],i=[],r=[];function s(d){u.camera=d,n.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):n.push(d)}function a(d){i.push(d)}function l(){e.setup(n),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(n,d)}const u={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Cg(t),e.set(r,[a])):s>=o.length?(a=new Cg(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Nb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ib=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Pg=new _t,Ho=new V,Af=new V;function Db(t,e,n){let i=new Fa;const r=new pe,s=new pe,o=new Nt,a=new Xw,l=new Yw,c={},u=n.maxTextureSize,d={[ps]:Gn,[Gn]:ps,[en]:en},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Pb,fragmentShader:Lb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new Ot;v.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new ct(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let f=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===dx&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uc);const I=t.getRenderTarget(),P=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),U=t.state;U.setBlending(ls),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=f!==this.type;F&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(k=>k.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,k=w.length;b<k;b++){const W=w[b],N=W.shadow;if(N===void 0){Je("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const T=N.getFrameExtents();r.multiply(T),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/T.x),r.x=s.x*T.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/T.y),r.y=s.y*T.y,N.mapSize.y=s.y));const C=t.state.buffers.depth.getReversed();if(N.camera._reversedDepth=C,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ko){if(W.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Pn(r.x,r.y,{format:ms,type:Cn,minFilter:On,magFilter:On,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new ho(r.x,r.y,yi),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=Vr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on}else W.isPointLight?(N.map=new Qp(r.x),N.map.depthTexture=new Ox(r.x,zi)):(N.map=new Pn(r.x,r.y),N.map.depthTexture=new ho(r.x,r.y,zi)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=Vr,this.type===uc?(N.map.depthTexture.compareFunction=C?Tx:Ex,N.map.depthTexture.minFilter=On,N.map.depthTexture.magFilter=On):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=on,N.map.depthTexture.magFilter=on);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const B=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();W.isPointLight!==!0&&N.updateMatrices(W,M);const z=N.camera.layers.mask&4294967294?N.camera.layers:M.layers;for(let D=0;D<B;D++){const oe=N.getCamera(D);if(W.isPointLight){const q=N.camera,ae=N.matrix,ue=W.distance||q.far;ue!==q.far&&(q.far=ue,q.updateProjectionMatrix()),Ho.setFromMatrixPosition(W.matrixWorld),q.position.copy(Ho),Af.copy(q.position),Af.add(Nb[D]),q.up.copy(Ib[D]),q.lookAt(Af),q.updateMatrixWorld(),ae.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Pg.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Pg,q.coordinateSystem,q.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)t.setRenderTarget(N.map,D),t.clear();else{D===0&&(t.setRenderTarget(N.map),t.clear());const q=N.getViewport(D);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),U.viewport(o)}i=N.getFrustum(D),y(x,M,oe,W,z,this.type)}N.isPointLightShadow!==!0&&this.type===Ko&&m(N,M),N.needsUpdate=!1}f=this.type,g.needsUpdate=!1,t.setRenderTarget(I,P,L)};function m(w,x){const M=e.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pn(r.x,r.y,{format:ms,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(x,null,M,h,S,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(x,null,M,p,S,null)}function _(w,x,M,I){let P=null;const L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)P=L;else if(P=M.isPointLight===!0?l:a,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=P.uuid,F=x.uuid;let b=c[U];b===void 0&&(b={},c[U]=b);let k=b[F];k===void 0&&(k=P.clone(),b[F]=k,x.addEventListener("dispose",E)),P=k}if(P.visible=x.visible,P.wireframe=x.wireframe,I===Ko?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const U=t.properties.get(P);U.light=M}return P}function y(w,x,M,I,P,L){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ko)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const b=e.update(w),k=w.material;if(Array.isArray(k)){const W=b.groups;for(let N=0,T=W.length;N<T;N++){const C=W[N],B=k[C.materialIndex];if(B&&B.visible){const z=_(w,B,I,L);w.onBeforeShadow(t,w,x,M,b,z,C),t.renderBufferDirect(M,null,b,z,w,C),w.onAfterShadow(t,w,x,M,b,z,C)}}}else if(k.visible){const W=_(w,k,I,L);w.onBeforeShadow(t,w,x,M,b,W,null),t.renderBufferDirect(M,null,b,W,w,null),w.onAfterShadow(t,w,x,M,b,W,null)}}const F=w.children;for(let b=0,k=F.length;b<k;b++)y(F[b],x,M,I,P,L)}function E(w){w.target.removeEventListener("dispose",E);for(const M in c){const I=c[M],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Ub(t,e){function n(){let H=!1;const re=new Nt;let te=null;const Ae=new Nt(0,0,0,0);return{setMask:function(Se){te!==Se&&!H&&(t.colorMask(Se,Se,Se,Se),te=Se)},setLocked:function(Se){H=Se},setClear:function(Se,G,j,fe,$){$===!0&&(Se*=fe,G*=fe,j*=fe),re.set(Se,G,j,fe),Ae.equals(re)===!1&&(t.clearColor(Se,G,j,fe),Ae.copy(re))},reset:function(){H=!1,te=null,Ae.set(-1,0,0,0)}}}function i(){let H=!1,re=!1,te=null,Ae=null,Se=null;return{setReversed:function(G){if(re!==G){const j=e.get("EXT_clip_control");G?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),re=G;const fe=Se;Se=null,this.setClear(fe)}},getReversed:function(){return re},setTest:function(G){G?J(t.DEPTH_TEST):ce(t.DEPTH_TEST)},setMask:function(G){te!==G&&!H&&(t.depthMask(G),te=G)},setFunc:function(G){if(re&&(G=L1[G]),Ae!==G){switch(G){case Dh:t.depthFunc(t.NEVER);break;case Uh:t.depthFunc(t.ALWAYS);break;case Fh:t.depthFunc(t.LESS);break;case Pa:t.depthFunc(t.LEQUAL);break;case Oh:t.depthFunc(t.EQUAL);break;case zh:t.depthFunc(t.GEQUAL);break;case Bh:t.depthFunc(t.GREATER);break;case kh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ae=G}},setLocked:function(G){H=G},setClear:function(G){Se!==G&&(Se=G,re&&(G=1-G),t.clearDepth(G))},reset:function(){H=!1,te=null,Ae=null,Se=null,re=!1}}}function r(){let H=!1,re=null,te=null,Ae=null,Se=null,G=null,j=null,fe=null,$=null;return{setTest:function(ge){H||(ge?J(t.STENCIL_TEST):ce(t.STENCIL_TEST))},setMask:function(ge){re!==ge&&!H&&(t.stencilMask(ge),re=ge)},setFunc:function(ge,Be,ye){(te!==ge||Ae!==Be||Se!==ye)&&(t.stencilFunc(ge,Be,ye),te=ge,Ae=Be,Se=ye)},setOp:function(ge,Be,ye){(G!==ge||j!==Be||fe!==ye)&&(t.stencilOp(ge,Be,ye),G=ge,j=Be,fe=ye)},setLocked:function(ge){H=ge},setClear:function(ge){$!==ge&&(t.clearStencil(ge),$=ge)},reset:function(){H=!1,re=null,te=null,Ae=null,Se=null,G=null,j=null,fe=null,$=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let u={},d={},h={},p=new WeakMap,v=[],S=null,g=!1,f=null,m=null,_=null,y=null,E=null,w=null,x=null,M=new He(0,0,0),I=0,P=!1,L=null,U=null,F=null,b=null,k=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,T=0;const C=t.getParameter(t.VERSION);C.indexOf("WebGL")!==-1?(T=parseFloat(/^WebGL (\d)/.exec(C)[1]),N=T>=1):C.indexOf("OpenGL ES")!==-1&&(T=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),N=T>=2);let B=null,z={};const D=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),q=new Nt().fromArray(D),ae=new Nt().fromArray(oe);function ue(H,re,te,Ae){const Se=new Uint8Array(4),G=t.createTexture();t.bindTexture(H,G),t.texParameteri(H,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(H,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let j=0;j<te;j++)H===t.TEXTURE_3D||H===t.TEXTURE_2D_ARRAY?t.texImage3D(re,0,t.RGBA,1,1,Ae,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(re+j,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return G}const de={};de[t.TEXTURE_2D]=ue(t.TEXTURE_2D,t.TEXTURE_2D,1),de[t.TEXTURE_CUBE_MAP]=ue(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[t.TEXTURE_2D_ARRAY]=ue(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),de[t.TEXTURE_3D]=ue(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(t.DEPTH_TEST),o.setFunc(Pa),me(!1),Ee(T0),J(t.CULL_FACE),Me(ls);function J(H){u[H]!==!0&&(t.enable(H),u[H]=!0)}function ce(H){u[H]!==!1&&(t.disable(H),u[H]=!1)}function ze(H,re){return h[H]!==re?(t.bindFramebuffer(H,re),h[H]=re,H===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=re),H===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=re),!0):!1}function Ne(H,re){let te=v,Ae=!1;if(H){te=p.get(re),te===void 0&&(te=[],p.set(re,te));const Se=H.textures;if(te.length!==Se.length||te[0]!==t.COLOR_ATTACHMENT0){for(let G=0,j=Se.length;G<j;G++)te[G]=t.COLOR_ATTACHMENT0+G;te.length=Se.length,Ae=!0}}else te[0]!==t.BACK&&(te[0]=t.BACK,Ae=!0);Ae&&t.drawBuffers(te)}function Ue(H){return S!==H?(t.useProgram(H),S=H,!0):!1}const We={[Fs]:t.FUNC_ADD,[QM]:t.FUNC_SUBTRACT,[jM]:t.FUNC_REVERSE_SUBTRACT};We[e1]=t.MIN,We[t1]=t.MAX;const ne={[n1]:t.ZERO,[i1]:t.ONE,[r1]:t.SRC_COLOR,[px]:t.SRC_ALPHA,[u1]:t.SRC_ALPHA_SATURATE,[l1]:t.DST_COLOR,[o1]:t.DST_ALPHA,[s1]:t.ONE_MINUS_SRC_COLOR,[mx]:t.ONE_MINUS_SRC_ALPHA,[c1]:t.ONE_MINUS_DST_COLOR,[a1]:t.ONE_MINUS_DST_ALPHA,[f1]:t.CONSTANT_COLOR,[h1]:t.ONE_MINUS_CONSTANT_COLOR,[d1]:t.CONSTANT_ALPHA,[p1]:t.ONE_MINUS_CONSTANT_ALPHA};function Me(H,re,te,Ae,Se,G,j,fe,$,ge){if(H===ls){g===!0&&(ce(t.BLEND),g=!1);return}if(g===!1&&(J(t.BLEND),g=!0),H!==JM){if(H!==f||ge!==P){if((m!==Fs||E!==Fs)&&(t.blendEquation(t.FUNC_ADD),m=Fs,E=Fs),ge)switch(H){case ua:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bn:t.blendFunc(t.ONE,t.ONE);break;case A0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case b0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ht("WebGLState: Invalid blending: ",H);break}else switch(H){case ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case bn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case A0:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case b0:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",H);break}_=null,y=null,w=null,x=null,M.set(0,0,0),I=0,f=H,P=ge}return}Se=Se||re,G=G||te,j=j||Ae,(re!==m||Se!==E)&&(t.blendEquationSeparate(We[re],We[Se]),m=re,E=Se),(te!==_||Ae!==y||G!==w||j!==x)&&(t.blendFuncSeparate(ne[te],ne[Ae],ne[G],ne[j]),_=te,y=Ae,w=G,x=j),(fe.equals(M)===!1||$!==I)&&(t.blendColor(fe.r,fe.g,fe.b,$),M.copy(fe),I=$),f=H,P=!1}function ve(H,re){H.side===en?ce(t.CULL_FACE):J(t.CULL_FACE);let te=H.side===Gn;re&&(te=!te),me(te),H.blending===ua&&H.transparent===!1?Me(ls):Me(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Pe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?J(t.SAMPLE_ALPHA_TO_COVERAGE):ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function me(H){L!==H&&(H?t.frontFace(t.CW):t.frontFace(t.CCW),L=H)}function Ee(H){H!==KM?(J(t.CULL_FACE),H!==U&&(H===T0?t.cullFace(t.BACK):H===ZM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ce(t.CULL_FACE),U=H}function Ye(H){H!==F&&(N&&t.lineWidth(H),F=H)}function Pe(H,re,te){H?(J(t.POLYGON_OFFSET_FILL),(b!==re||k!==te)&&(b=re,k=te,o.getReversed()&&(re=-re,te=-te),t.polygonOffset(re,te))):ce(t.POLYGON_OFFSET_FILL)}function Ze(H){H?J(t.SCISSOR_TEST):ce(t.SCISSOR_TEST)}function $e(H){H===void 0&&(H=t.TEXTURE0+W-1),B!==H&&(t.activeTexture(H),B=H)}function et(H,re,te){te===void 0&&(B===null?te=t.TEXTURE0+W-1:te=B);let Ae=z[te];Ae===void 0&&(Ae={type:void 0,texture:void 0},z[te]=Ae),(Ae.type!==H||Ae.texture!==re)&&(B!==te&&(t.activeTexture(te),B=te),t.bindTexture(H,re||de[H]),Ae.type=H,Ae.texture=re)}function X(){const H=z[B];H!==void 0&&H.type!==void 0&&(t.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function qe(){try{t.compressedTexImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function pt(){try{t.texSubImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function be(){try{t.texSubImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function gt(){try{t.compressedTexSubImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function Ke(){try{t.texStorage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function O(){try{t.texStorage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function A(){try{t.texImage2D(...arguments)}catch(H){ht("WebGLState:",H)}}function K(){try{t.texImage3D(...arguments)}catch(H){ht("WebGLState:",H)}}function he(H){return d[H]!==void 0?d[H]:t.getParameter(H)}function le(H,re){d[H]!==re&&(t.pixelStorei(H,re),d[H]=re)}function we(H){q.equals(H)===!1&&(t.scissor(H.x,H.y,H.z,H.w),q.copy(H))}function Te(H){ae.equals(H)===!1&&(t.viewport(H.x,H.y,H.z,H.w),ae.copy(H))}function ie(H,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Ae=te.get(H);Ae===void 0&&(Ae=t.getUniformBlockIndex(re,H.name),t.uniformBlockBinding(re,Ae,Ae),te.set(H,Ae))}function se(H,re,te){const Se=c.get(re).get(H);l[Se]!==te&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,te),l[Se]=te)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},d={},B=null,z={},h={},l={},p=new WeakMap,v=[],S=null,g=!1,f=null,m=null,_=null,y=null,E=null,w=null,x=null,M=new He(0,0,0),I=0,P=!1,L=null,U=null,F=null,b=null,k=null,q.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:ce,bindFramebuffer:ze,drawBuffers:Ne,useProgram:Ue,setBlending:Me,setMaterial:ve,setFlipSided:me,setCullFace:Ee,setLineWidth:Ye,setPolygonOffset:Pe,setScissorTest:Ze,activeTexture:$e,bindTexture:et,unbindTexture:X,compressedTexImage2D:Mt,compressedTexImage3D:qe,texImage2D:A,texImage3D:K,pixelStorei:le,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ke,texStorage3D:O,texSubImage2D:pt,texSubImage3D:be,compressedTexSubImage2D:gt,compressedTexSubImage3D:Fe,scissor:we,viewport:Te,reset:xe}}function Fb(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,d=new Set;let h;const p=new WeakMap,v=new Set,S=new FinalizationRegistry(O=>v.delete(O));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,A){return g?new OffscreenCanvas(O,A):Yc("canvas")}function m(O,A,K){let he=1;const le=Ke(O);if((le.width>K||le.height>K)&&(he=K/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const we=Math.floor(he*le.width),Te=Math.floor(he*le.height);h===void 0&&(h=f(we,Te));const ie=A?f(we,Te):h;return ie.width=we,ie.height=Te,ie.getContext("2d").drawImage(O,0,0,we,Te),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Te+")."),ie}else return"data"in O&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),O;return O}function _(O){return O.generateMipmaps}function y(O){t.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?t.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(O,A,K,he,le,we=!1){if(O!==null){if(t[O]!==void 0)return t[O];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Te;he&&(Te=e.get("EXT_texture_norm16"),Te||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===t.RED&&(K===t.FLOAT&&(ie=t.R32F),K===t.HALF_FLOAT&&(ie=t.R16F),K===t.UNSIGNED_BYTE&&(ie=t.R8),K===t.UNSIGNED_SHORT&&Te&&(ie=Te.R16_EXT),K===t.SHORT&&Te&&(ie=Te.R16_SNORM_EXT)),A===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(ie=t.R8UI),K===t.UNSIGNED_SHORT&&(ie=t.R16UI),K===t.UNSIGNED_INT&&(ie=t.R32UI),K===t.BYTE&&(ie=t.R8I),K===t.SHORT&&(ie=t.R16I),K===t.INT&&(ie=t.R32I)),A===t.RG&&(K===t.FLOAT&&(ie=t.RG32F),K===t.HALF_FLOAT&&(ie=t.RG16F),K===t.UNSIGNED_BYTE&&(ie=t.RG8),K===t.UNSIGNED_SHORT&&Te&&(ie=Te.RG16_EXT),K===t.SHORT&&Te&&(ie=Te.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(ie=t.RG8UI),K===t.UNSIGNED_SHORT&&(ie=t.RG16UI),K===t.UNSIGNED_INT&&(ie=t.RG32UI),K===t.BYTE&&(ie=t.RG8I),K===t.SHORT&&(ie=t.RG16I),K===t.INT&&(ie=t.RG32I)),A===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),K===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),K===t.UNSIGNED_INT&&(ie=t.RGB32UI),K===t.BYTE&&(ie=t.RGB8I),K===t.SHORT&&(ie=t.RGB16I),K===t.INT&&(ie=t.RGB32I)),A===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),K===t.UNSIGNED_INT&&(ie=t.RGBA32UI),K===t.BYTE&&(ie=t.RGBA8I),K===t.SHORT&&(ie=t.RGBA16I),K===t.INT&&(ie=t.RGBA32I)),A===t.RGB&&(K===t.UNSIGNED_SHORT&&Te&&(ie=Te.RGB16_EXT),K===t.SHORT&&Te&&(ie=Te.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),A===t.RGBA){const se=we?Xc:lt.getTransfer(le);K===t.FLOAT&&(ie=t.RGBA32F),K===t.HALF_FLOAT&&(ie=t.RGBA16F),K===t.UNSIGNED_BYTE&&(ie=se===mt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&Te&&(ie=Te.RGBA16_EXT),K===t.SHORT&&Te&&(ie=Te.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(O,A){let K;return O?A===null||A===zi||A===uo?K=t.DEPTH24_STENCIL8:A===yi?K=t.DEPTH32F_STENCIL8:A===Ia&&(K=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===uo?K=t.DEPTH_COMPONENT24:A===yi?K=t.DEPTH_COMPONENT32F:A===Ia&&(K=t.DEPTH_COMPONENT16),K}function M(O,A){return _(O)===!0||O.isFramebufferTexture&&O.minFilter!==on&&O.minFilter!==On?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function I(O){const A=new WeakRef(O);i.get(O).__ref=A,v.add(A),S.register(O,A,A)}function P(O){const A=i.get(O).__ref;A!==void 0&&(v.delete(A),S.unregister(A))}function L(O){F(O.target)}function U(O){b(O.target)}function F(O){O.removeEventListener("dispose",L),P(O),W(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&d.delete(O)}function b(O){O.removeEventListener("dispose",U),P(O),T(O)}function k(){for(const O of v){const A=O.deref();A!==void 0&&(A.isRenderTarget===!0?b(A):F(A))}v.clear(),d.clear()}function W(O){const A=i.get(O);if(A.__webglInit===void 0)return;const K=O.source,he=p.get(K);if(he){const le=he[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(O),Object.keys(he).length===0&&p.delete(K)}i.remove(O)}function N(O){const A=i.get(O);t.deleteTexture(A.__webglTexture);const K=O.source,he=p.get(K);delete he[A.__cacheKey],o.memory.textures--}function T(O){const A=i.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();const K=O.depthTexture;if(K&&K.renderTarget===O&&F(K),O.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let we=0;we<A.__webglFramebuffer[le].length;we++)t.deleteFramebuffer(A.__webglFramebuffer[le][we]);else t.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)t.deleteFramebuffer(A.__webglFramebuffer[le]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=O.textures;for(let le=0,we=he.length;le<we;le++){const Te=i.get(he[le]);Te.__webglTexture&&(t.deleteTexture(Te.__webglTexture),o.memory.textures--),i.remove(he[le])}i.remove(O)}let C=0;function B(){C=0}function z(){return C}function D(O){C=O}function oe(){const O=C;return O>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,O}function q(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ae(O,A){const K=i.get(O);if(O.isVideoTexture&&gt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&K.__version!==O.version){const he=O.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(K,O,A);return}}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+A)}function ue(O,A){const K=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){ve(K,O,A);return}else O.isExternalTexture&&(K.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+A)}function de(O,A){const K=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){ve(K,O,A);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+A)}function J(O,A){const K=i.get(O);if(O.version>0&&K.__version!==O.version){me(K,O,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+A)}const ce={[Na]:t.REPEAT,[ji]:t.CLAMP_TO_EDGE,[Hh]:t.MIRRORED_REPEAT},ze={[on]:t.NEAREST,[v1]:t.NEAREST_MIPMAP_NEAREST,[gl]:t.NEAREST_MIPMAP_LINEAR,[On]:t.LINEAR,[Zu]:t.LINEAR_MIPMAP_NEAREST,[Pr]:t.LINEAR_MIPMAP_LINEAR},Ne={[M1]:t.NEVER,[Ax]:t.ALWAYS,[w1]:t.LESS,[Ex]:t.LEQUAL,[E1]:t.EQUAL,[Tx]:t.GEQUAL,[T1]:t.GREATER,[A1]:t.NOTEQUAL};function Ue(O,A){if(A.type===yi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===On||A.magFilter===Zu||A.magFilter===gl||A.magFilter===Pr||A.minFilter===On||A.minFilter===Zu||A.minFilter===gl||A.minFilter===Pr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(O,t.TEXTURE_WRAP_S,ce[A.wrapS]),t.texParameteri(O,t.TEXTURE_WRAP_T,ce[A.wrapT]),(O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY)&&t.texParameteri(O,t.TEXTURE_WRAP_R,ce[A.wrapR]),t.texParameteri(O,t.TEXTURE_MAG_FILTER,ze[A.magFilter]),t.texParameteri(O,t.TEXTURE_MIN_FILTER,ze[A.minFilter]),A.compareFunction&&(t.texParameteri(O,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(O,t.TEXTURE_COMPARE_FUNC,Ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==gl&&A.minFilter!==Pr||A.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function We(O,A){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",L),I(A));const he=A.source;let le=p.get(he);le===void 0&&(le={},p.set(he,le));const we=q(A);if(we!==O.__cacheKey){le[we]===void 0&&(le[we]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[we].usedTimes++;const Te=le[O.__cacheKey];Te!==void 0&&(le[O.__cacheKey].usedTimes--,Te.usedTimes===0&&N(A)),O.__cacheKey=we,O.__webglTexture=le[we].texture}return K}function ne(O,A,K){return Math.floor(Math.floor(O/K)/A)}function Me(O,A,K,he){const we=O.updateRanges;if(we.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,K,he,A.data);else{we.sort((H,re)=>H.start-re.start);let Te=0;for(let H=1;H<we.length;H++){const re=we[Te],te=we[H],Ae=re.start+re.count,Se=ne(te.start,A.width,4),G=ne(re.start,A.width,4);te.start<=Ae+1&&Se===G&&ne(te.start+te.count-1,A.width,4)===Se?re.count=Math.max(re.count,te.start+te.count-re.start):(++Te,we[Te]=te)}we.length=Te+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),xe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let H=0,re=we.length;H<re;H++){const te=we[H],Ae=Math.floor(te.start/4),Se=Math.ceil(te.count/4),G=Ae%A.width,j=Math.floor(Ae/A.width),fe=Se,$=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,G),n.pixelStorei(t.UNPACK_SKIP_ROWS,j),n.texSubImage2D(t.TEXTURE_2D,0,G,j,fe,$,K,he,A.data)}O.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,xe)}}function ve(O,A,K){let he=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=t.TEXTURE_3D);const le=We(O,A),we=A.source;n.bindTexture(he,O.__webglTexture,t.TEXTURE0+K);const Te=i.get(we);if(we.version!==Te.__version||le===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const $=lt.getPrimaries(lt.workingColorSpace),ge=A.colorSpace===br?null:lt.getPrimaries(A.colorSpace),Be=A.colorSpace===br||$===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let se=m(A.image,!1,r.maxTextureSize);se=Fe(A,se);const xe=s.convert(A.format,A.colorSpace),H=s.convert(A.type);let re=w(A.internalFormat,xe,H,A.normalized,A.colorSpace,A.isVideoTexture);Ue(he,A);let te;const Ae=A.mipmaps,Se=A.isVideoTexture!==!0,G=Te.__version===void 0||le===!0,j=we.dataReady,fe=M(A,se);if(A.isDepthTexture)re=x(A.format===Lr,A.type),G&&(Se?n.texStorage2D(t.TEXTURE_2D,1,re,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,re,se.width,se.height,0,xe,H,null));else if(A.isDataTexture)if(Ae.length>0){Se&&G&&n.texStorage2D(t.TEXTURE_2D,fe,re,Ae[0].width,Ae[0].height);for(let $=0,ge=Ae.length;$<ge;$++)te=Ae[$],Se?j&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,te.width,te.height,xe,H,te.data):n.texImage2D(t.TEXTURE_2D,$,re,te.width,te.height,0,xe,H,te.data);A.generateMipmaps=!1}else Se?(G&&n.texStorage2D(t.TEXTURE_2D,fe,re,se.width,se.height),j&&Me(A,se,xe,H)):n.texImage2D(t.TEXTURE_2D,0,re,se.width,se.height,0,xe,H,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&G&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,re,Ae[0].width,Ae[0].height,se.depth);for(let $=0,ge=Ae.length;$<ge;$++)if(te=Ae[$],A.format!==Ui)if(xe!==null)if(Se){if(j)if(A.layerUpdates.size>0){const Be=cg(te.width,te.height,A.format,A.type);for(const ye of A.layerUpdates){const tt=te.data.subarray(ye*Be/te.data.BYTES_PER_ELEMENT,(ye+1)*Be/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,ye,te.width,te.height,1,xe,tt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,te.width,te.height,se.depth,xe,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,$,re,te.width,te.height,se.depth,0,te.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?j&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,$,0,0,0,te.width,te.height,se.depth,xe,H,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,$,re,te.width,te.height,se.depth,0,xe,H,te.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Se&&G&&n.texStorage2D(t.TEXTURE_2D,fe,re,Ae[0].width,Ae[0].height);for(let $=0,ge=Ae.length;$<ge;$++)te=Ae[$],A.format!==Ui?xe!==null?Se?j&&n.compressedTexSubImage2D(t.TEXTURE_2D,$,0,0,te.width,te.height,xe,te.data):n.compressedTexImage2D(t.TEXTURE_2D,$,re,te.width,te.height,0,te.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?j&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,te.width,te.height,xe,H,te.data):n.texImage2D(t.TEXTURE_2D,$,re,te.width,te.height,0,xe,H,te.data)}else if(A.isDataArrayTexture)if(Se){if(G&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,re,se.width,se.height,se.depth),j)if(A.layerUpdates.size>0){const $=cg(se.width,se.height,A.format,A.type);for(const ge of A.layerUpdates){const Be=se.data.subarray(ge*$/se.data.BYTES_PER_ELEMENT,(ge+1)*$/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ge,se.width,se.height,1,xe,H,Be)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,H,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,xe,H,se.data);else if(A.isData3DTexture)Se?(G&&n.texStorage3D(t.TEXTURE_3D,fe,re,se.width,se.height,se.depth),j&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,H,se.data)):n.texImage3D(t.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,xe,H,se.data);else if(A.isFramebufferTexture){if(G)if(Se)n.texStorage2D(t.TEXTURE_2D,fe,re,se.width,se.height);else{let $=se.width,ge=se.height;for(let Be=0;Be<fe;Be++)n.texImage2D(t.TEXTURE_2D,Be,re,$,ge,0,xe,H,null),$>>=1,ge>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const $=t.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),se.parentNode!==$){$.appendChild(se),d.add(A),$.onpaint=ge=>{const Be=ge.changedElements;for(const ye of d)Be.includes(ye.image)&&(ye.needsUpdate=!0)},$.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const Be=t.RGBA,ye=t.RGBA,tt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Be,ye,tt,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Se&&G){const $=Ke(Ae[0]);n.texStorage2D(t.TEXTURE_2D,fe,re,$.width,$.height)}for(let $=0,ge=Ae.length;$<ge;$++)te=Ae[$],Se?j&&n.texSubImage2D(t.TEXTURE_2D,$,0,0,xe,H,te):n.texImage2D(t.TEXTURE_2D,$,re,xe,H,te);A.generateMipmaps=!1}else if(Se){if(G){const $=Ke(se);n.texStorage2D(t.TEXTURE_2D,fe,re,$.width,$.height)}j&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,xe,H,se)}else n.texImage2D(t.TEXTURE_2D,0,re,xe,H,se);_(A)&&A.mipmapsAutoUpdate===!0&&y(he),Te.__version=we.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function me(O,A,K){if(A.image.length!==6)return;const he=We(O,A),le=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+K);const we=i.get(le);if(le.version!==we.__version||he===!0){n.activeTexture(t.TEXTURE0+K);const Te=lt.getPrimaries(lt.workingColorSpace),ie=A.colorSpace===br?null:lt.getPrimaries(A.colorSpace),se=A.colorSpace===br||Te===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const xe=A.isCompressedTexture||A.image[0].isCompressedTexture,H=A.image[0]&&A.image[0].isDataTexture,re=[];for(let ye=0;ye<6;ye++)!xe&&!H?re[ye]=m(A.image[ye],!0,r.maxCubemapSize):re[ye]=H?A.image[ye].image:A.image[ye],re[ye]=Fe(A,re[ye]);const te=re[0],Ae=s.convert(A.format,A.colorSpace),Se=s.convert(A.type);let G=w(A.internalFormat,Ae,Se,A.normalized,A.colorSpace);const j=A.isVideoTexture!==!0,fe=we.__version===void 0||he===!0,$=le.dataReady;let ge=M(A,te);Ue(t.TEXTURE_CUBE_MAP,A);let Be;if(A.isDepthTexture){if(G=x(A.format===Lr,A.type),fe)if(j)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,G,te.width,te.height);else for(let ye=0;ye<6;ye++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,G,te.width,te.height,0,Ae,Se,null)}else if(xe){j&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,G,te.width,te.height);for(let ye=0;ye<6;ye++){Be=re[ye].mipmaps;for(let tt=0;tt<Be.length;tt++){const wt=Be[tt];A.format!==Ui?Ae!==null?j?$&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,wt.width,wt.height,Ae,wt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,G,wt.width,wt.height,0,wt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,0,0,wt.width,wt.height,Ae,Se,wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt,G,wt.width,wt.height,0,Ae,Se,wt.data)}}}else{if(Be=A.mipmaps,j&&fe){Be.length>0&&ge++;const ye=Ke(re[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ge,G,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(H){j?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re[ye].width,re[ye].height,Ae,Se,re[ye].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,G,re[ye].width,re[ye].height,0,Ae,Se,re[ye].data);for(let tt=0;tt<Be.length;tt++){const Rt=Be[tt].image[ye].image;j?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,Rt.width,Rt.height,Ae,Se,Rt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,G,Rt.width,Rt.height,0,Ae,Se,Rt.data)}}else{j?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ae,Se,re[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,G,Ae,Se,re[ye]);for(let tt=0;tt<Be.length;tt++){const wt=Be[tt];j?$&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,0,0,Ae,Se,wt.image[ye]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,tt+1,G,Ae,Se,wt.image[ye])}}}_(A)&&A.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),we.__version=le.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Ee(O,A,K,he,le,we){const Te=s.convert(K.format,K.colorSpace),ie=s.convert(K.type),se=w(K.internalFormat,Te,ie,K.normalized,K.colorSpace),xe=i.get(A),H=i.get(K);if(H.__renderTarget=A,!xe.__hasExternalTextures){const re=Math.max(1,A.width>>we),te=Math.max(1,A.height>>we);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,we,se,re,te,A.depth,0,Te,ie,null):n.texImage2D(le,we,se,re,te,0,Te,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,O),be(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,le,H.__webglTexture,0,pt(A)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,he,le,H.__webglTexture,we),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(O,A,K){if(t.bindRenderbuffer(t.RENDERBUFFER,O),A.depthBuffer){const he=A.depthTexture,le=he&&he.isDepthTexture?he.type:null,we=x(A.stencilBuffer,le),Te=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;be(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(A),we,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(A),we,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,we,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Te,t.RENDERBUFFER,O)}else{const he=A.textures;for(let le=0;le<he.length;le++){const we=he[le],Te=s.convert(we.format,we.colorSpace),ie=s.convert(we.type),se=w(we.internalFormat,Te,ie,we.normalized,we.colorSpace);be(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(A),se,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(A),se,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,se,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pe(O,A,K){const he=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(A.depthTexture);le.__renderTarget=A;const we=he?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||we.width!==A.width||we.height!==A.height)&&(we.width=A.width,we.height=A.height,A.depthTexture.needsUpdate=!0),he?J(A.depthTexture,0):ae(A.depthTexture,0);const Te=le.__webglTexture,ie=pt(A),se=he?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,xe=A.depthTexture.format===Lr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Vr)be(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,se,Te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,xe,se,Te,0);else if(A.depthTexture.format===Lr)be(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,se,Te,0,ie):t.framebufferTexture2D(t.FRAMEBUFFER,xe,se,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(O){const A=i.get(O),K=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const he=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){const le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=he}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let he=0;he<6;he++)Pe(A.__webglFramebuffer[he],O,he);else O.texture.mipmaps.length>0?Pe(A.__webglFramebuffer[0],O,0):Pe(A.__webglFramebuffer,O,0);else if(K){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=t.createRenderbuffer(),Ye(A.__webglDepthbuffer[he],O,!1);else{const le=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer[he];t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,we)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),Ye(A.__webglDepthbuffer,O,!1);else{const le=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,we=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,we),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,we)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function $e(O,A,K){const he=i.get(O);A!==void 0&&Ee(he.__webglFramebuffer,O,O.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Ze(O)}function et(O){const A=O.texture,K=i.get(O),he=i.get(A);O.addEventListener("dispose",U),I(O);const le=O.textures,we=O.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture()),he.__version=A.version,o.memory.textures++),we){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let se=0;se<A.mipmaps.length;se++)K.__webglFramebuffer[ie][se]=t.createFramebuffer()}else K.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)K.__webglFramebuffer[ie]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(Te)for(let ie=0,se=le.length;ie<se;ie++){const xe=i.get(le[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture(),o.memory.textures++)}if(O.samples>0&&be(O)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const se=le[ie];K.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);const xe=s.convert(se.format,se.colorSpace),H=s.convert(se.type),re=w(se.internalFormat,xe,H,se.normalized,se.colorSpace,O.isXRRenderTarget===!0),te=pt(O);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,re,O.width,O.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),Ye(K.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(we){n.bindTexture(t.TEXTURE_CUBE_MAP,he.__webglTexture),Ue(t.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Ee(K.__webglFramebuffer[ie][se],O,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Ee(K.__webglFramebuffer[ie],O,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(A)?y(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(Te){for(let ie=0,se=le.length;ie<se;ie++){const xe=le[ie],H=i.get(xe);let re=t.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(re=O.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,H.__webglTexture),Ue(re,xe),Ee(K.__webglFramebuffer,O,xe,t.COLOR_ATTACHMENT0+ie,re,0),_(xe)&&y(re)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ie=O.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,he.__webglTexture),Ue(ie,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Ee(K.__webglFramebuffer[se],O,A,t.COLOR_ATTACHMENT0,ie,se);else Ee(K.__webglFramebuffer,O,A,t.COLOR_ATTACHMENT0,ie,0);_(A)?y(ie):A.mipmaps.length>0&&t.texParameteri(ie,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&Ze(O)}function X(O){const A=O.textures;for(let K=0,he=A.length;K<he;K++){const le=A[K];if(_(le)&&le.mipmapsAutoUpdate===!0){const we=E(O),Te=i.get(le).__webglTexture;n.bindTexture(we,Te),y(we),n.unbindTexture()}}}const Mt=[];function qe(O){if(O.samples>0){if(be(O)===!1){const A=O.textures,K=O.width,he=O.height;let le=t.COLOR_BUFFER_BIT;const we=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Te=i.get(O),ie=A.length>1;if(ie)for(let xe=0;xe<A.length;xe++)n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let xe=0;xe<A.length;xe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const H=i.get(A[xe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,H,0)}t.blitFramebuffer(0,0,K,he,0,0,K,he,le,t.NEAREST),l===!0&&(Mt.length=0,Mt.push(t.COLOR_ATTACHMENT0+xe),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Mt.push(we),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<A.length;xe++){n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.RENDERBUFFER,Te.__webglColorRenderbuffer[xe]);const H=i.get(A[xe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Te.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+xe,t.TEXTURE_2D,H,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const A=O.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function pt(O){return Math.min(r.maxSamples,O.samples)}function be(O){const A=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(O){const A=o.render.frame;u.get(O)!==A&&(u.set(O,A),O.update())}function Fe(O,A){const K=O.colorSpace,he=O.format,le=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==Wc&&K!==br&&(lt.getTransfer(K)===mt?(he!==Ui||le!==Kn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",K)),A}function Ke(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=B,this.getTextureUnits=z,this.setTextureUnits=D,this.setTexture2D=ae,this.setTexture2DArray=ue,this.setTexture3D=de,this.setTextureCube=J,this.rebindTextures=$e,this.setupRenderTarget=et,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=be,this.dispose=k}function Ob(t,e){function n(i,r=br){let s;const o=lt.getTransfer(r);if(i===Kn)return t.UNSIGNED_BYTE;if(i===Ip)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Dp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===xx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===yx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===vx)return t.BYTE;if(i===_x)return t.SHORT;if(i===Ia)return t.UNSIGNED_SHORT;if(i===Np)return t.INT;if(i===zi)return t.UNSIGNED_INT;if(i===yi)return t.FLOAT;if(i===Cn)return t.HALF_FLOAT;if(i===Sx)return t.ALPHA;if(i===Mx)return t.RGB;if(i===Ui)return t.RGBA;if(i===Vr)return t.DEPTH_COMPONENT;if(i===Lr)return t.DEPTH_STENCIL;if(i===Up)return t.RED;if(i===Fp)return t.RED_INTEGER;if(i===ms)return t.RG;if(i===Op)return t.RG_INTEGER;if(i===zp)return t.RGBA_INTEGER;if(i===fc||i===hc||i===dc||i===pc)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gh||i===Vh||i===Wh||i===Xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Gh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yh||i===qh||i===$h||i===Kh||i===Zh||i===Gc||i===Jh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Yh||i===qh)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$h)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kh)return s.COMPRESSED_R11_EAC;if(i===Zh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gc)return s.COMPRESSED_RG11_EAC;if(i===Jh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qh||i===jh||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===cd||i===ud||i===fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jh)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ed)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===td)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===id)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===od)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ad)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ld)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ud)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hd||i===dd||i===pd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hd)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===md||i===gd||i===Vc||i===vd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===md)return s.COMPRESSED_RED_RGTC1_EXT;if(i===gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new zx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new zn({vertexShader:zb,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ct(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hb extends xs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,v=null;const S=typeof XRWebGLBinding<"u",g=new kb,f={},m=n.getContextAttributes();let _=null,y=null;const E=[],w=[],x=new pe;let M=null,I=null;const P=new Un;P.viewport=new Nt;const L=new Un;L.viewport=new Nt;const U=[P,L],F=new Jw;let b=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=E[q];return ae===void 0&&(ae=new of,E[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=E[q];return ae===void 0&&(ae=new of,E[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=E[q];return ae===void 0&&(ae=new of,E[q]=ae),ae.getHandSpace()};function W(q){const ae=w.indexOf(q.inputSource);if(ae===-1)return;const ue=E[ae];ue!==void 0&&(ue.update(q.inputSource,q.frame,c||o),ue.dispatchEvent({type:q.type,data:q.inputSource}))}function N(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",T);for(let q=0;q<E.length;q++){const ae=w[q];ae!==null&&(w[q]=null,E[q].disconnect(ae))}b=null,k=null,g.reset();for(const q in f)delete f[q];if(e.setRenderTarget(_),p=null,h=null,d=null,r=null,y=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),I!==null){const q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",N),r.addEventListener("inputsourceschange",T),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,de=null,J=null;m.depth&&(J=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ue=m.stencil?Lr:Vr,de=m.stencil?uo:zi);const ce={colorFormat:n.RGBA8,depthFormat:J,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(ce),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Pn(h.textureWidth,h.textureHeight,{format:Ui,type:Kn,depthTexture:new ho(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Pn(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function T(q){for(let ae=0;ae<q.removed.length;ae++){const ue=q.removed[ae],de=w.indexOf(ue);de>=0&&(w[de]=null,E[de].disconnect(ue))}for(let ae=0;ae<q.added.length;ae++){const ue=q.added[ae];let de=w.indexOf(ue);if(de===-1){for(let ce=0;ce<E.length;ce++)if(ce>=w.length){w.push(ue),de=ce;break}else if(w[ce]===null){w[ce]=ue,de=ce;break}if(de===-1)break}const J=E[de];J&&J.connect(ue)}}function C(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ae=q.near,ue=q.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),F.near=L.near=P.near=ae,F.far=L.far=P.far=ue,(b!==F.near||k!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),b=F.near,k=F.far),F.layers.mask=q.layers.mask|6,P.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;const de=q.parent,J=F.cameras;C(F,de);for(let ce=0;ce<J.length;ce++)C(J[ce],de);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),B(q,F,de)};function B(q,ae,ue){ue===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(ue.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=qc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return f[q]};let z=null;function D(q,ae){if(u=ae.getViewerPose(c||o),v=ae,u!==null){const ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let de=!1;ue.length!==F.cameras.length&&(F.cameras.length=0,de=!0);for(let Ne=0;Ne<ue.length;Ne++){const Ue=ue[Ne];let We=null;if(p!==null)We=p.getViewport(Ue);else{const Me=d.getViewSubImage(h,Ue);We=Me.viewport,Ne===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let ne=U[Ne];ne===void 0&&(ne=new Un,ne.layers.enable(Ne),ne.viewport=new Nt,U[Ne]=ne),ne.matrix.fromArray(Ue.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ue.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(We.x,We.y,We.width,We.height),Ne===0&&(F.matrix.copy(ne.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),de===!0&&F.cameras.push(ne)}const J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();const Ne=d.getDepthInformation(ue[0]);Ne&&Ne.isValid&&Ne.texture&&g.init(Ne,r.renderState)}if(J&&J.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Ne=0;Ne<ue.length;Ne++){const Ue=ue[Ne].camera;if(Ue){let We=f[Ue];We||(We=new zx,f[Ue]=We);const ne=d.getCameraImage(Ue);We.sourceTexture=ne}}}}for(let ue=0;ue<E.length;ue++){const de=w[ue],J=E[ue];de!==null&&J!==void 0&&J.update(de,ae,c||o)}z&&z(q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const oe=new Jx;oe.setAnimationLoop(D),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}}const Gb=new _t,ay=new Qe;ay.set(-1,0,0,0,1,0,0,0,1);function Vb(t,e){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,qx(t)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,m,_,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),S(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,m,_):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Gn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Gn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const m=e.get(f),_=m.envMap,y=m.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Gb.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ay),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=_*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){const m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wb(t,e,n,i){let r={},s={};function o(m,_){const y=_.program;i.uniformBlockBinding(m,y,r[m.id])}function a(m,_){let y=r[m.id];y===void 0&&(v(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",g));const E=_.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(c(m),s[m.id]=w)}function l(m){const _=t.createBuffer(),y=m.__size,E=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,y,E),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(m){const _=r[m.id],y=m.uniforms,E=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,x=y.length;w<x;w++){const M=y[w];if(Array.isArray(M))for(let I=0,P=M.length;I<P;I++)u(M[I],w,I,E);else u(M,w,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(m,_,y,E){if(h(m,_,y,E)===!0){const w=m.__offset,x=m.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){const P=x[I],L=S(P,!0);d(P,m.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,m.__data)}}function d(m,_,y){typeof m=="number"||typeof m=="boolean"?_[y]=m:m.isMatrix3?(_[y]=m.elements[0],_[y+1]=m.elements[1],_[y+2]=m.elements[2],_[y+3]=0,_[y+4]=m.elements[3],_[y+5]=m.elements[4],_[y+6]=m.elements[5],_[y+7]=0,_[y+8]=m.elements[6],_[y+9]=m.elements[7],_[y+10]=m.elements[8],_[y+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-y),y):m.toArray(_,y)}function h(m,_,y,E){const w=m.value,x=_+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const M=E[x];let I=!1;for(let P=0;P<w.length;P++)p(w[P],M,P)===!0&&(I=!0);return I}return p(w,E,x)}function p(m,_,y){if(_[y]===void 0)return typeof m=="number"||typeof m=="boolean"?_[y]=m:ArrayBuffer.isView(m)?_[y]=m.slice():_[y]=m.clone(),!0;{const E=_[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return _[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){const _=m.uniforms;let y=0;const E=16;for(let x=0,M=_.length;x<M;x++){const I=Array.isArray(_[x])?_[x]:[_[x]];for(let P=0,L=I.length;P<L;P++){const U=I[P],F=Array.isArray(U.value)?U.value:[U.value],b=Array.isArray(_[x])||Array.isArray(U.value);let k=y;for(let N=0,T=F.length;N<T;N++){const C=F[N],B=S(C,b),z=y%E,D=z%B.boundary,oe=z+D;y+=D,oe!==0&&E-oe<B.storage&&(y+=E-oe),N===0&&(k=y),y+=B.storage}const W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((y-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}const w=y%E;return w>0&&(y+=E-w),m.__size=y,m.__cache={},this}function S(m,_){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){const _=m.target;_.removeEventListener("dispose",g),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const Xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function Yb(){return Pi===null&&(Pi=new Dx(Xb,16,16,ms,Cn),Pi.name="DFG_LUT",Pi.minFilter=On,Pi.magFilter=On,Pi.wrapS=ji,Pi.wrapT=ji,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class qb{constructor(e={}){const{canvas:n=C1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Kn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const S=p,g=new Set([zp,Op,Fp]),f=new Set([Kn,zi,Ia,uo,Ip,Dp]),m=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const x=[],M=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,U=null,F=null,b=null,k=null;this._outputColorSpace=$n;let W=0,N=0,T=null,C=-1,B=null;const z=new Nt,D=new Nt;let oe=null;const q=new He(0);let ae=0,ue=n.width,de=n.height,J=1,ce=null,ze=null;const Ne=new Nt(0,0,ue,de),Ue=new Nt(0,0,ue,de);let We=!1;const ne=new Fa,Me=new Vp;let ve=!1,me=!1;const Ee=new _t,Ye=new V,Pe=new Nt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function et(){return T===null?J:1}let X=i;function Mt(R,Y){return n.getContext(R,Y)}let qe,pt,be,gt,Fe,Ke,O,A,K,he,le,we,Te,ie,se,xe,H,re,te,Ae,Se,G,j;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Tp}`),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",Be,!1),n.addEventListener("webglcontextcreationerror",ye,!1),X===null){const Y="webgl2";if(X=Mt(Y,R),X===null)throw Mt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(R){throw n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),ht("WebGLRenderer: "+R.message),R}function fe(){qe=new ZA(X),qe.init(),Se=new Ob(X,qe),pt=new BA(X,qe,e,Se),be=new Ub(X,qe),pt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),F=X.createFramebuffer(),b=X.createFramebuffer(),k=X.createFramebuffer(),gt=new jA(X),Fe=new Sb,Ke=new Fb(X,qe,be,Fe,pt,Se,gt),O=new KA(P),A=new tE(X),G=new OA(X,A),K=new JA(X,A,gt,G),he=new t2(X,K,A,G,gt),re=new e2(X,pt,Ke),se=new kA(Fe),le=new yb(P,O,qe,pt,G,se),we=new Vb(P,Fe),Te=new wb,ie=new Cb(qe),H=new FA(P,O,be,he,v,l),xe=new Db(P,he,pt),j=new Wb(X,gt,pt,be),te=new zA(X,qe,gt),Ae=new QA(X,qe,gt),gt.programs=le.programs,P.capabilities=pt,P.extensions=qe,P.properties=Fe,P.renderLists=Te,P.shadowMap=xe,P.state=be,P.info=gt}S!==Kn&&(I=new i2(S,n.width,n.height,a,r,s));const $=new Hb(P,X);this.xr=$,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=qe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=qe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize(ue,de,!1))},this.getSize=function(R){return R.set(ue,de)},this.setSize=function(R,Y,ee=!0){if($.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=R,de=Y,n.width=Math.floor(R*J),n.height=Math.floor(Y*J),ee===!0&&(n.style.width=R+"px",n.style.height=Y+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(ue*J,de*J).floor()},this.setDrawingBufferSize=function(R,Y,ee){ue=R,de=Y,J=ee,n.width=Math.floor(R*ee),n.height=Math.floor(Y*ee),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(S===Kn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(Ne)},this.setViewport=function(R,Y,ee,Z){R.isVector4?Ne.set(R.x,R.y,R.z,R.w):Ne.set(R,Y,ee,Z),be.viewport(z.copy(Ne).multiplyScalar(et()).round())},this.getScissor=function(R){return R.copy(Ue)},this.setScissor=function(R,Y,ee,Z){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,Y,ee,Z),be.scissor(D.copy(Ue).multiplyScalar(et()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(R){be.setScissorTest(We=R)},this.setOpaqueSort=function(R){ce=R},this.setTransparentSort=function(R){ze=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,ee=!0){let Z=0;if(R){let Q=!1;if(T!==null){const Ce=T.texture.format;Q=g.has(Ce)}if(Q){const Ce=T.texture.type,ke=f.has(Ce),Re=H.getClearColor(),De=H.getClearAlpha(),Xe=Re.r,je=Re.g,ot=Re.b;ke?(m[0]=Xe,m[1]=je,m[2]=ot,m[3]=De,X.clearBufferuiv(X.COLOR,0,m)):(_[0]=Xe,_[1]=je,_[2]=ot,_[3]=De,X.clearBufferiv(X.COLOR,0,_))}else Z|=X.COLOR_BUFFER_BIT}Y&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",Be,!1),n.removeEventListener("webglcontextcreationerror",ye,!1),H.dispose(),Te.dispose(),ie.dispose(),Ke.dispose(),Fe.dispose(),O.dispose(),he.dispose(),K.dispose(),G.dispose(),j.dispose(),le.dispose(),$.dispose(),$.removeEventListener("sessionstart",Hi),$.removeEventListener("sessionend",bi),Gt.stop()};function ge(R){R.preventDefault(),P0("WebGLRenderer: Context Lost."),L=!0}function Be(){P0("WebGLRenderer: Context Restored."),L=!1;const R=gt.autoReset,Y=xe.enabled,ee=xe.autoUpdate,Z=xe.needsUpdate,Q=xe.type;fe(),gt.autoReset=R,xe.enabled=Y,xe.autoUpdate=ee,xe.needsUpdate=Z,xe.type=Q}function ye(R){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function tt(R){const Y=R.target;Y.removeEventListener("dispose",tt),wt(Y)}function wt(R){Rt(R),Fe.remove(R)}function Rt(R){const Y=Fe.get(R).programs;Y!==void 0&&(Y.forEach(function(ee){le.releaseProgram(ee)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,ee,Z,Q,Ce){Y===null&&(Y=Ze);const ke=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Re=vy(R,Y,ee,Z,Q);be.setMaterial(Z,ke);let De=ee.index,Xe=1;if(Z.wireframe===!0){if(De=K.getWireframeAttribute(ee),De===void 0)return;Xe=2}const je=ee.drawRange,ot=ee.attributes.position;let Ge=je.start*Xe,at=(je.start+je.count)*Xe;Ce!==null&&(Ge=Math.max(Ge,Ce.start*Xe),at=Math.min(at,(Ce.start+Ce.count)*Xe)),De!==null?(Ge=Math.max(Ge,0),at=Math.min(at,De.count)):ot!=null&&(Ge=Math.max(Ge,0),at=Math.min(at,ot.count));const Vt=at-Ge;if(Vt<0||Vt===1/0)return;G.setup(Q,Z,Re,ee,De);let Et,xt=te;if(De!==null&&(Et=A.get(De),xt=Ae,xt.setIndex(Et)),Q.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*et()),xt.setMode(X.LINES)):xt.setMode(X.TRIANGLES);else if(Q.isLine){let un=Z.linewidth;un===void 0&&(un=1),be.setLineWidth(un*et()),Q.isLineSegments?xt.setMode(X.LINES):Q.isLineLoop?xt.setMode(X.LINE_LOOP):xt.setMode(X.LINE_STRIP)}else Q.isPoints?xt.setMode(X.POINTS):Q.isSprite&&xt.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))xt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const un=Q._multiDrawStarts,Ve=Q._multiDrawCounts,Mn=Q._multiDrawCount,dt=De?A.get(De).bytesPerElement:1,$r=Fe.get(Z).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)$r.setValue(X,"_gl_DrawID",fn),xt.render(un[fn]/dt,Ve[fn])}else if(Q.isInstancedMesh)xt.renderInstances(Ge,Vt,Q.count);else if(ee.isInstancedBufferGeometry){const un=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ve=Math.min(ee.instanceCount,un);xt.renderInstances(Ge,Vt,Ve)}else xt.render(Ge,Vt)};function Ht(R,Y,ee,Z){U!==null&&R.isNodeMaterial&&U.setObject(Z,R),ve===!0&&se.setState(R,ee,!1),R.transparent===!0&&R.side===en&&R.forceSinglePass===!1?(R.side=Gn,R.needsUpdate=!0,Ao(R,Y,Z),R.side=ps,R.needsUpdate=!0,Ao(R,Y,Z),R.side=en):Ao(R,Y,Z)}this.compile=function(R,Y,ee=null){ee===null&&(ee=R),U!==null&&U.renderStart(R,Y,ee),w=ie.get(ee),w.init(Y),M.push(w),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),R!==ee&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),me=this.localClippingEnabled,ve=se.init(this.clippingPlanes,me),ve===!0&&se.setGlobalState(this.clippingPlanes,Y),U!==null&&xe.render(w.state.shadowsArray,ee,Y);const Z=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ce=Q.material;if(Ce)if(Array.isArray(Ce))for(let ke=0;ke<Ce.length;ke++){const Re=Ce[ke];Ht(Re,ee,Y,Q),Z.add(Re)}else Ht(Ce,ee,Y,Q),Z.add(Ce)}),w=M.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(R,Y,ee=null){const Z=this.compile(R,Y,ee);return new Promise(Q=>{function Ce(){if(Z.forEach(function(ke){const De=Fe.get(ke).currentProgram;(De===void 0||De.isReady())&&Z.delete(ke)}),Z.size===0){Q(R);return}setTimeout(Ce,10)}qe.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Sn=null;function Vn(R){Sn&&Sn(R)}function Hi(){Gt.stop()}function bi(){Gt.start()}const Gt=new Jx;Gt.setAnimationLoop(Vn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(R){Sn=R,$.setAnimationLoop(R),R===null?Gt.stop():Gt.start()},$.addEventListener("sessionstart",Hi),$.addEventListener("sessionend",bi),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(R,Y);const ee=$.enabled===!0&&$.isPresenting===!0,Z=I!==null&&(T===null||ee)&&I.begin(P,T);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(Y),Y=$.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,Y,T),w=ie.get(R,M.length),w.init(Y),w.state.textureUnits=Ke.getTextureUnits(),M.push(w),Ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Me.setFromArrayCamera(Y):ne.setFromProjectionMatrix(Ee,Si,Y.reversedDepth),me=this.localClippingEnabled,ve=se.init(this.clippingPlanes,me),E=Te.get(R,x.length),E.init(),x.push(E),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const ke=P.xr.getDepthSensingMesh();ke!==null&&Wn(ke,Y,-1/0,P.sortObjects)}Wn(R,Y,0,P.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),P.sortObjects===!0&&E.sort(ce,ze),$e=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,$e&&H.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),ve===!0&&se.beginShadows();const Q=w.state.shadowsArray;if(xe.render(Q,R,Y),ve===!0&&se.endShadows(),(Z&&I.hasRenderPass())===!1){const ke=E.opaque,Re=E.transmissive;if(w.setupLights(),Y.isArrayCamera){const De=Y.cameras;if(Re.length>0)for(let Xe=0,je=De.length;Xe<je;Xe++){const ot=De[Xe];ti(ke,Re,R,ot)}$e&&H.render(R);for(let Xe=0,je=De.length;Xe<je;Xe++){const ot=De[Xe];ci(E,R,ot,ot.viewport)}}else Re.length>0&&ti(ke,Re,R,Y),$e&&H.render(R),ci(E,R,Y)}T!==null&&N===0&&(Ke.updateMultisampleRenderTarget(T),Ke.updateRenderTargetMipmap(T)),Z&&I.end(P),R.isScene===!0&&R.onAfterRender(P,R,Y),G.resetDefaultState(),C=-1,B=null,M.pop(),M.length>0?(w=M[M.length-1],Ke.setTextureUnits(w.state.textureUnits),ve===!0&&se.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function Wn(R,Y,ee,Z){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const ke=Y.isArrayCamera?Me:ne;if(!R.frustumCulled||R.intersectsFrustum(ke)){Z&&Pe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);const Re=he.update(R),De=R.material;De.visible&&E.push(R,Re,De,ee,Pe.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){const ke=Y.isArrayCamera?Me:ne;if(!R.frustumCulled||R.intersectsFrustum(ke)){const Re=he.update(R),De=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pe.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Pe.copy(Re.boundingSphere.center)),Pe.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(De)){const Xe=Re.groups;for(let je=0,ot=Xe.length;je<ot;je++){const Ge=Xe[je],at=De[Ge.materialIndex];at&&at.visible&&E.push(R,Re,at,ee,Pe.z,Ge,Y)}}else De.visible&&E.push(R,Re,De,ee,Pe.z,null,Y)}}}const Ce=R.children;for(let ke=0,Re=Ce.length;ke<Re;ke++)Wn(Ce[ke],Y,ee,Z)}function ci(R,Y,ee,Z){const{opaque:Q,transmissive:Ce,transparent:ke}=R;w.setupLightsView(ee),ve===!0&&se.setGlobalState(P.clippingPlanes,ee),Z&&be.viewport(z.copy(Z)),Q.length>0&&ui(Q,Y,ee),Ce.length>0&&ui(Ce,Y,ee),ke.length>0&&ui(ke,Y,ee),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ti(R,Y,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Ge=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Pn(1,1,{generateMipmaps:!0,type:Ge?Cn:Kn,minFilter:Pr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ce=w.state.transmissionRenderTarget[Z.id],ke=Z.viewport||z;Ce.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);const Re=P.getRenderTarget(),De=P.getActiveCubeFace(),Xe=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(q),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),$e&&H.render(ee);const je=P.toneMapping;P.toneMapping=nr;const ot=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),ve===!0&&se.setGlobalState(P.clippingPlanes,Z),ui(R,ee,Z),Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let at=0,Vt=Y.length;at<Vt;at++){const Et=Y[at],{object:xt,geometry:un,material:Ve,group:Mn}=Et;if(Ve.side===en&&xt.layers.test(Z.layers)){const dt=Ve.side;Ve.side=Gn,Ve.needsUpdate=!0,cm(xt,ee,Z,un,Ve,Mn),Ve.side=dt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Re,De,Xe),P.setClearColor(q,ae),ot!==void 0&&(Z.viewport=ot),P.toneMapping=je}function ui(R,Y,ee){const Z=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,Ce=R.length;Q<Ce;Q++){const ke=R[Q],{object:Re,geometry:De,group:Xe}=ke;let je=ke.material;je.allowOverride===!0&&Z!==null&&(je=Z),Re.layers.test(ee.layers)&&cm(Re,Y,ee,De,je,Xe)}}function cm(R,Y,ee,Z,Q,Ce){U!==null&&Q.isNodeMaterial&&U.setObject(R,Q),R.onBeforeRender(P,Y,ee,Z,Q,Ce),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(P,Y,ee,Z,R,Ce),Q.transparent===!0&&Q.side===en&&Q.forceSinglePass===!1?(Q.side=Gn,Q.needsUpdate=!0,P.renderBufferDirect(ee,Y,Z,Q,R,Ce),Q.side=ps,Q.needsUpdate=!0,P.renderBufferDirect(ee,Y,Z,Q,R,Ce),Q.side=en):P.renderBufferDirect(ee,Y,Z,Q,R,Ce),R.onAfterRender(P,Y,ee,Z,Q,Ce)}function um(R){let Y=0;for(const ee of R)ee.texture!==null&&Y++;return Y}function Ao(R,Y,ee){Y.isScene!==!0&&(Y=Ze);const Z=Fe.get(R),Q=w.state.lights,Ce=w.state.shadowsArray,ke=Q.state.version,Re=le.getParameters(R,Q.state,Ce,Y,ee,w.state.lightProbeGridArray),De=le.getProgramCacheKey(Re);let Xe=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,Z.fog=Y.fog;const je=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=O.get(R.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",tt),Xe=new Map,Z.programs=Xe,Z.programVariants=new Map);let ot=Xe.get(De);if(ot!==void 0){if(Z.currentProgram===ot&&Z.lightsStateVersion===ke)return hm(R,Re),ot}else Re.uniforms=le.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,ee,Re),R.onBeforeCompile(Re,P),ot=le.acquireProgram(Re,De),Xe.set(De,ot),Z.uniforms=Re.uniforms;const Ge=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=se.uniform),hm(R,Re),Z.needsLights=xy(R),Z.lightsStateVersion=ke,Z.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.lightProbe.value=Q.state.probe,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=um(w.state.lightProbeGridArray),Z.currentProgram=ot,Z.uniformsList=null,ot}function gy(R,Y,ee,Z,Q){const Ce=Fe.get(R),ke=Ce.currentProgram.id+","+Z+","+Q;let Re=Ce.programVariants.get(ke);return Re===void 0?(Re=Ao(R,Y,ee),Ce.programVariants.set(ke,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=Q),Re}function fm(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=gc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function hm(R,Y){const ee=Fe.get(R);ee.outputColorSpace=Y.outputColorSpace,ee.batching=Y.batching,ee.batchingColor=Y.batchingColor,ee.instancing=Y.instancing,ee.instancingColor=Y.instancingColor,ee.instancingMorph=Y.instancingMorph,ee.skinning=Y.skinning,ee.morphTargets=Y.morphTargets,ee.morphNormals=Y.morphNormals,ee.morphColors=Y.morphColors,ee.morphTargetsCount=Y.morphTargetsCount,ee.numClippingPlanes=Y.numClippingPlanes,ee.numIntersection=Y.numClipIntersection,ee.vertexAlphas=Y.vertexAlphas,ee.vertexTangents=Y.vertexTangents,ee.toneMapping=Y.toneMapping}function vy(R,Y,ee,Z,Q){Y.isScene!==!0&&(Y=Ze),Ke.resetTextureUnits();const Ce=Y.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?Y.environment:null,Re=T===null?P.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:lt.workingColorSpace,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Xe=O.get(Z.envMap||ke,De),je=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ot=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ge=!!ee.morphAttributes.position,at=!!ee.morphAttributes.normal,Vt=!!ee.morphAttributes.color;let Et=nr;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Et=P.toneMapping);const xt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,un=xt!==void 0?xt.length:0,Ve=Fe.get(Z),Mn=w.state.lights;if(ve===!0&&(me===!0||R!==B)){const Pt=R===B&&Z.id===C;se.setState(Z,R,Pt)}let dt=!1,$r=!1;Z.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Mn.state.version||Q.isBatchedMesh&&Ve.batching===!1||!Q.isBatchedMesh&&Ve.batching===!0||Q.isBatchedMesh&&Ve.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ve.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ve.instancing===!1||!Q.isInstancedMesh&&Ve.instancing===!0||Q.isSkinnedMesh&&Ve.skinning===!1||!Q.isSkinnedMesh&&Ve.skinning===!0||Q.isInstancedMesh&&Ve.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ve.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ve.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ve.instancingMorph===!1&&Q.morphTexture!==null||Ve.envMap!==Xe||Z.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==se.numPlanes||Ve.numIntersection!==se.numIntersection)||Ve.vertexAlphas!==je||Ve.vertexTangents!==ot||Ve.morphTargets!==Ge||Ve.morphNormals!==at||Ve.morphColors!==Vt||Ve.morphTargetsCount!==un||Ve.numLightProbeGrids!==um(w.state.lightProbeGridArray)?dt=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==Et)&&($r=!0):(dt=!0,Ve.__version=Z.version);let fn=Ve.currentProgram;(dt===!0||$r===!0)&&(fn=$r===!0?gy(Z,Y,Q,Re,Et):Ao(Z,Y,Q),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,fn,Ve));let Qa=!1,fr=!1,Kr=!1;const ut=fn.getUniforms(),rn=Ve.uniforms;if(be.useProgram(fn.program)&&(Qa=!0,fr=!0,Kr=!0),Z.id!==C&&(C=Z.id,fr=!0),Qa||B!==R){be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ut.setValue(X,"projectionMatrix",R.projectionMatrix),ut.setValue(X,"viewMatrix",R.matrixWorldInverse);const Jt=ut.map.cameraPosition;Jt!==void 0&&Jt.setValue(X,Ye.setFromMatrixPosition(R.matrixWorld)),pt.logarithmicDepthBuffer&&ut.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ut.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,fr=!0,Kr=!0)}if(Ve.needsLights&&(Mn.state.sunShadowMap.length>0&&ut.setValue(X,"sunShadowMap",Mn.state.sunShadowMap,Ke),Mn.state.directionalShadowMap.length>0&&ut.setValue(X,"directionalShadowMap",Mn.state.directionalShadowMap,Ke),Mn.state.spotShadowMap.length>0&&ut.setValue(X,"spotShadowMap",Mn.state.spotShadowMap,Ke),Mn.state.pointShadowMap.length>0&&ut.setValue(X,"pointShadowMap",Mn.state.pointShadowMap,Ke)),Q.isSkinnedMesh){ut.setOptional(X,Q,"bindMatrix"),ut.setOptional(X,Q,"bindMatrixInverse");const Pt=Q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),ut.setValue(X,"boneTexture",Pt.boneTexture,Ke))}Q.isBatchedMesh&&(ut.setOptional(X,Q,"batchingTexture"),ut.setValue(X,"batchingTexture",Q._matricesTexture,Ke),ut.setOptional(X,Q,"batchingIdTexture"),ut.setValue(X,"batchingIdTexture",Q._indirectTexture,Ke),ut.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ut.setValue(X,"batchingColorTexture",Q._colorsTexture,Ke));const fi=ee.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&re.update(Q,ee,fn),(fr||Ve.receiveShadow!==Q.receiveShadow)&&(Ve.receiveShadow=Q.receiveShadow,ut.setValue(X,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&Y.environment!==null&&(rn.envMapIntensity.value=Y.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Yb()),fr){if(ut.setValue(X,"toneMappingExposure",P.toneMappingExposure),Ve.needsLights&&_y(rn,Kr),Ce&&Z.fog===!0&&we.refreshFogUniforms(rn,Ce),we.refreshMaterialUniforms(rn,Z,J,de,w.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Pt=y;let Jt=0;for(const Gi of w.state.lightProbeGridArray)Gi.texture!==null&&(Pt.textures[Jt]=Gi.texture,Pt.min[Jt]=Gi.boundingBox.min,Pt.max[Jt]=Gi.boundingBox.max,Pt.resolution[Jt]=Gi.resolution,Jt++);for(const Gi in Pt)Pt[Gi].length=Jt;rn.probesSH.value=Pt.textures,rn.probesMin.value=Pt.min,rn.probesMax.value=Pt.max,rn.probesResolution.value=Pt.resolution}gc.upload(X,fm(Ve),rn,Ke)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(gc.upload(X,fm(Ve),rn,Ke),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ut.setValue(X,"center",Q.center),ut.setValue(X,"modelViewMatrix",Q.modelViewMatrix),ut.setValue(X,"normalMatrix",Q.normalMatrix),ut.setValue(X,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const Pt=Z.uniformsGroups;for(let Jt=0,Gi=Pt.length;Jt<Gi;Jt++){const pm=Pt[Jt];j.update(pm,fn),j.bind(pm,fn)}}return fn}function _y(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function xy(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,Y,ee){const Z=Fe.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Fe.get(R.texture).__webglTexture=Y,Fe.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const ee=Fe.get(R);ee.__webglFramebuffer=Y,ee.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ee=0){T=R,W=Y,N=ee;let Z=null,Q=!1,Ce=!1;if(R){const Re=Fe.get(R);if(Re.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(X.FRAMEBUFFER,Re.__webglFramebuffer),z.copy(R.viewport),D.copy(R.scissor),oe=R.scissorTest,be.viewport(z),be.scissor(D),be.setScissorTest(oe),C=-1;return}else if(Re.__webglFramebuffer===void 0)Ke.setupRenderTarget(R);else if(Re.__hasExternalTextures)Ke.rebindTextures(R,Fe.get(R.texture).__webglTexture,Fe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const je=R.depthTexture;if(Re.__boundDepthTexture!==je){if(je!==null&&Fe.has(je)&&(R.width!==je.image.width||R.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(R)}}const De=R.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ce=!0);const Xe=Fe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[Y])?Z=Xe[Y][ee]:Z=Xe[Y],Q=!0):R.samples>0&&Ke.useMultisampledRTT(R)===!1?Z=Fe.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?Z=Xe[ee]:Z=Xe,z.copy(R.viewport),D.copy(R.scissor),oe=R.scissorTest}else z.copy(Ne).multiplyScalar(J).floor(),D.copy(Ue).multiplyScalar(J).floor(),oe=We;if(ee!==0&&(Z=F),be.bindFramebuffer(X.FRAMEBUFFER,Z)&&be.drawBuffers(R,Z),be.viewport(z),be.scissor(D),be.setScissorTest(oe),Q){const Re=Fe.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Re.__webglTexture,ee)}else if(Ce){const Re=Y;for(let De=0;De<R.textures.length;De++){const Xe=Fe.get(R.textures[De]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+De,Xe.__webglTexture,ee,Re)}}else if(R!==null&&ee!==0){const Re=Fe.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Re.__webglTexture,ee)}C=-1};function dm(R){const Y=Fe.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=pt.textureFormatReadable(R.format),Y.__typeReadable=pt.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,ee,Z,Q,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De){be.bindFramebuffer(X.FRAMEBUFFER,De);try{const Xe=R.textures[Re],je=Xe.format,ot=Xe.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);const Ge=dm(Xe);if(Ge.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-Z&&ee>=0&&ee<=R.height-Q&&X.readPixels(Y,ee,Z,Q,Se.convert(je),Se.convert(ot),Ce)}finally{const Xe=T!==null?Fe.get(T).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,ee,Z,Q,Ce,ke,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Fe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(De=De[ke],Array.isArray(De)&&(De=De[0])),De)if(Y>=0&&Y<=R.width-Z&&ee>=0&&ee<=R.height-Q){be.bindFramebuffer(X.FRAMEBUFFER,De);const Xe=R.textures[Re],je=Xe.format,ot=Xe.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Re);const Ge=dm(Xe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,at),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(Y,ee,Z,Q,Se.convert(je),Se.convert(ot),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const Vt=T!==null?Fe.get(T).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,Vt);const Et=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await P1(X,Et,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,at),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(at),X.deleteSync(Et),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,ee=0){const Z=Math.pow(2,-ee),Q=Math.floor(R.image.width*Z),Ce=Math.floor(R.image.height*Z),ke=Y!==null?Y.x:0,Re=Y!==null?Y.y:0;Ke.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,ee,0,0,ke,Re,Q,Ce),be.unbindTexture()},this.copyTextureToTexture=function(R,Y,ee=null,Z=null,Q=0,Ce=0){let ke,Re,De,Xe,je,ot,Ge,at,Vt;const Et=R.isCompressedTexture?R.mipmaps[Ce]:R.image;if(ee!==null)ke=ee.max.x-ee.min.x,Re=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,Xe=ee.min.x,je=ee.min.y,ot=ee.isBox3?ee.min.z:0;else{const ut=Math.pow(2,-Q);ke=Math.floor(Et.width*ut),Re=Math.floor(Et.height*ut),R.isDataArrayTexture?De=Et.depth:R.isData3DTexture?De=Math.floor(Et.depth*ut):De=1,Xe=0,je=0,ot=0}Z!==null?(Ge=Z.x,at=Z.y,Vt=Z.z):(Ge=0,at=0,Vt=0);const xt=Se.convert(Y.format),un=Se.convert(Y.type);let Ve;Y.isData3DTexture?(Ke.setTexture3D(Y,0),Ve=X.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ke.setTexture2DArray(Y,0),Ve=X.TEXTURE_2D_ARRAY):(Ke.setTexture2D(Y,0),Ve=X.TEXTURE_2D),be.activeTexture(X.TEXTURE0),be.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Y.flipY),be.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),be.pixelStorei(X.UNPACK_ALIGNMENT,Y.unpackAlignment);const Mn=be.getParameter(X.UNPACK_ROW_LENGTH),dt=be.getParameter(X.UNPACK_IMAGE_HEIGHT),$r=be.getParameter(X.UNPACK_SKIP_PIXELS),fn=be.getParameter(X.UNPACK_SKIP_ROWS),Qa=be.getParameter(X.UNPACK_SKIP_IMAGES);be.pixelStorei(X.UNPACK_ROW_LENGTH,Et.width),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Et.height),be.pixelStorei(X.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(X.UNPACK_SKIP_ROWS,je),be.pixelStorei(X.UNPACK_SKIP_IMAGES,ot);const fr=R.isDataArrayTexture||R.isData3DTexture,Kr=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const ut=Fe.get(R),rn=Fe.get(Y),fi=Fe.get(ut.__renderTarget),Pt=Fe.get(rn.__renderTarget);be.bindFramebuffer(X.READ_FRAMEBUFFER,fi.__webglFramebuffer),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Jt=0;Jt<De;Jt++)fr&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Fe.get(R).__webglTexture,Q,ot+Jt),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Fe.get(Y).__webglTexture,Ce,Vt+Jt)),X.blitFramebuffer(Xe,je,Xe+ke,je+Re,Ge,at,Ge+ke,at+Re,X.DEPTH_BUFFER_BIT,X.NEAREST);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Fe.has(R)){const ut=Fe.get(R),rn=Fe.get(Y);be.bindFramebuffer(X.READ_FRAMEBUFFER,b),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,k);for(let fi=0;fi<De;fi++)fr?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ut.__webglTexture,Q,ot+fi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ut.__webglTexture,Q),Kr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,rn.__webglTexture,Ce,Vt+fi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,rn.__webglTexture,Ce),Q!==0?X.blitFramebuffer(Xe,je,Xe+ke,je+Re,Ge,at,Ge+ke,at+Re,X.COLOR_BUFFER_BIT,X.NEAREST):Kr?X.copyTexSubImage3D(Ve,Ce,Ge,at,Vt+fi,Xe,je,ke,Re):X.copyTexSubImage2D(Ve,Ce,Ge,at,Xe,je,ke,Re);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Kr?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ve,Ce,Ge,at,Vt,ke,Re,De,xt,un,Et.data):Y.isCompressedArrayTexture?X.compressedTexSubImage3D(Ve,Ce,Ge,at,Vt,ke,Re,De,xt,Et.data):X.texSubImage3D(Ve,Ce,Ge,at,Vt,ke,Re,De,xt,un,Et):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,Ge,at,ke,Re,xt,un,Et.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,Ge,at,Et.width,Et.height,xt,Et.data):X.texSubImage2D(X.TEXTURE_2D,Ce,Ge,at,ke,Re,xt,un,Et);be.pixelStorei(X.UNPACK_ROW_LENGTH,Mn),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,dt),be.pixelStorei(X.UNPACK_SKIP_PIXELS,$r),be.pixelStorei(X.UNPACK_SKIP_ROWS,fn),be.pixelStorei(X.UNPACK_SKIP_IMAGES,Qa),Ce===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&X.generateMipmap(Ve),be.unbindTexture()},this.initRenderTarget=function(R){Fe.get(R).__webglFramebuffer===void 0&&Ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ke.setTextureCube(R,0):R.isData3DTexture?Ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ke.setTexture2DArray(R,0):Ke.setTexture2D(R,0),be.unbindTexture()},this.resetState=function(){W=0,N=0,T=null,be.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=lt._getUnpackColorSpace()}}const bf=.2,$b=.07,Kb=7,Zb=.55;function Jb(){let t=0,e=0,n=0,i=!1;const r=(s,o)=>{const a=Math.abs(s),l=Math.abs(o);let c=a>=l;if(Math.min(a,l)>Math.max(a,l)*Zb){const u=t<2;c=i?u:!u,i=!0}else i=!1;c?t=s>0?0:1:t=o>0?2:3};return{get mould(){return t},reset(){t=0,e=0,n=0,i=!1},update(s,o){const{move:a,look:l}=o;if(Math.hypot(a.x,a.y)>.35){e=0,n=0,r(a.x,a.y);return}if(l.x===0&&l.y===0){const u=Math.exp(-s*Kb);e*=u,n*=u;return}e*l.x+n*l.y<0&&(e=0,n=0),e+=l.x,n+=l.y;const c=Math.hypot(e,n);c>bf&&(e*=bf/c,n*=bf/c),c>$b&&r(e,n)}}}function Ai(t){let e=t;return()=>(e=e*16807%2147483647,(e&268435455)/268435456)}function Ln(t,e,n,i){const r=new sw(t);return r.wrapS=Na,r.wrapT=Na,r.repeat.set(n,i),r.anisotropy=8,e&&(r.colorSpace=$n),r}function lr(t,e,n,i,r,s,o){for(let a=0;a<i;a+=1){t.fillStyle=n()<.5?r:s;const l=.5+n()*n()*o;t.beginPath(),t.arc(n()*e,n()*e,l,0,Math.PI*2),t.fill()}}function Qb(t){const n=Ai(11),i=t.canvas2d(512,512),r=t.canvas2d(512,512),s=i.getContext("2d"),o=r.getContext("2d");if(s&&o){s.fillStyle="#4a4643",s.fillRect(0,0,512,512),o.fillStyle="#909090",o.fillRect(0,0,512,512);const l=512/2;for(let c=0;c<4;c+=1){const u=c%2*l,d=Math.floor(c/2)*l,h=58+Math.floor(n()*16);s.fillStyle=`rgb(${h+6}, ${h+2}, ${h})`,s.fillRect(u+3,d+3,l-6,l-6)}lr(s,512,n,2600,"rgba(14, 11, 10, 0.16)","rgba(170, 150, 135, 0.07)",6),lr(o,512,n,2600,"rgba(60, 60, 60, 0.14)","rgba(215, 215, 215, 0.12)",5);for(let c=0;c<46;c+=1){const u=n()*512,d=n()*512,h=n()*Math.PI,p=12+n()*60;for(const[v,S]of[[s,"rgba(190, 172, 155, 0.10)"],[o,"rgba(40, 40, 40, 0.3)"]])v.strokeStyle=S,v.lineWidth=1,v.beginPath(),v.moveTo(u,d),v.lineTo(u+Math.cos(h)*p,d+Math.sin(h)*p),v.stroke()}for(let c=0;c<4;c+=1){const u=c%2*l,d=Math.floor(c/2)*l;s.strokeStyle="rgba(10, 8, 8, 0.9)",s.lineWidth=5,s.strokeRect(u,d,l,l),o.strokeStyle="rgb(16, 225, 16)",o.lineWidth=6,o.strokeRect(u,d,l,l);for(const[h,p]of[[22,22],[l-22,22],[22,l-22],[l-22,l-22]]){s.fillStyle="rgba(120, 110, 102, 0.8)",o.fillStyle="#c2c2c2";for(const v of[s,o])v.beginPath(),v.arc(u+h,d+p,7,0,Math.PI*2),v.fill()}}}const a={map:Ln(i,!0,6,6),relief:Ln(r,!1,6,6)};for(const l of[a.map,a.relief])l.offset.set(.25,.25);return a}function Rf(t,e,n){const r=Ai(29),s=t.canvas2d(512,512),o=t.canvas2d(512,512),a=s.getContext("2d"),l=o.getContext("2d");if(a&&l){a.fillStyle="#241d1b",a.fillRect(0,0,512,512),l.fillStyle="rgb(48, 225, 48)",l.fillRect(0,0,512,512);const c=12,u=512/c,d=512/6;for(let h=0;h<c;h+=1)for(let p=-1;p<7;p+=1){const v=p*d+h%2*(d/2),S=.75+r()*.5;a.fillStyle=`rgb(${Math.floor(88*S)}, ${Math.floor(66*S)}, ${Math.floor(56*S)})`,a.fillRect(v+2,h*u+2,d-4,u-4);const g=Math.floor(150+r()*60);l.fillStyle=`rgb(${g}, ${g}, ${g})`,l.fillRect(v+3,h*u+3,d-6,u-6)}lr(a,512,r,2200,"rgba(8, 6, 6, 0.22)","rgba(200, 160, 140, 0.05)",7),lr(l,512,r,1800,"rgba(30, 30, 30, 0.25)","rgba(230, 230, 230, 0.12)",4)}return{map:Ln(s,!0,e,n),relief:Ln(o,!1,e,n)}}function Td(t,e,n){const r=Ai(e),s=t.canvas2d(256,256),o=t.canvas2d(256,256),a=s.getContext("2d"),l=o.getContext("2d");if(a&&l)if(a.fillStyle="#d6d2cd",a.fillRect(0,0,256,256),l.fillStyle="#8a8a8a",l.fillRect(0,0,256,256),lr(a,256,r,900,"rgba(60, 50, 44, 0.16)","rgba(255, 255, 255, 0.12)",4),n)for(let c=0;c<130;c+=1){const u=r()*256,d=r()*256,h=8+r()*10,p=l.createRadialGradient(u,d,0,u,d,h);p.addColorStop(0,"rgba(40, 40, 40, 0.5)"),p.addColorStop(.8,"rgba(180, 180, 180, 0.25)"),p.addColorStop(1,"rgba(180, 180, 180, 0)"),l.fillStyle=p,l.fillRect(u-h,d-h,h*2,h*2)}else lr(l,256,r,2600,"rgba(20, 20, 20, 0.3)","rgba(240, 240, 240, 0.25)",3);return{map:Ln(s,!0,1,1),relief:Ln(o,!1,1,1)}}function Ja(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){const r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.48)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.11)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}return Ln(n,!0,1,1)}function ly(t){const n=t.canvas2d(256,256),i=n.getContext("2d");if(i){const s=i.createRadialGradient(128,128,0,128,128,138.24);s.addColorStop(0,"#ffffff"),s.addColorStop(.45,"#c8c8c8"),s.addColorStop(1,"#5a5a5a"),i.fillStyle=s,i.fillRect(0,0,256,256),lr(i,256,Ai(61),520,"rgba(20, 20, 20, 0.2)","rgba(255, 255, 255, 0.2)",9)}const r=Ln(n,!0,1,1);return r.offset.set(.5,.5),r}function jb(t){const n=Ai(29),i=t.canvas2d(256,256),r=i.getContext("2d");if(r){r.fillStyle="#0c0a09",r.fillRect(0,0,256,256),lr(r,256,n,700,"rgba(0, 0, 0, 0.4)","rgba(255, 255, 255, 0.07)",7);for(let s=0;s<15;s+=1){let o=n()*256,a=n()*256;r.beginPath(),r.moveTo(o,a);for(let l=0;l<5;l+=1)o+=(n()-.5)*70,a+=(n()-.5)*70,r.lineTo(o,a);r.strokeStyle="rgba(255, 255, 255, 0.28)",r.lineWidth=7,r.stroke(),r.strokeStyle="#ffffff",r.lineWidth=2,r.stroke()}}return Ln(i,!0,1,1)}function eR(t){const e=t.canvas2d(256,256),n=e.getContext("2d"),i=Ai(5);if(n){const r=n.createLinearGradient(0,256,0,0);r.addColorStop(0,"#fff0b8"),r.addColorStop(.35,"#ff9a2e"),r.addColorStop(.75,"#a82a08"),r.addColorStop(1,"#2a0803"),n.fillStyle=r,n.fillRect(0,0,256,256);for(let s=0;s<60;s+=1){const o=i()*256,a=8+i()*22,l=40+i()*150;n.fillStyle=`rgba(255, ${Math.floor(120+i()*110)}, 60, 0.16)`,n.beginPath(),n.moveTo(o-a,256),n.quadraticCurveTo(o-a*.4,(256+l)/2,o,l),n.quadraticCurveTo(o+a*.5,(256+l)/2,o+a,256),n.fill()}}return Ln(e,!0,1,1)}function tR(t){const n=t.canvas2d(128,128),i=n.getContext("2d"),r=Ai(17);if(i)for(let s=0;s<26;s+=1){const o=r()*128*.24,a=r()*Math.PI*2,l=128/2+Math.cos(a)*o,c=128/2+Math.sin(a)*o,u=128*(.1+r()*.16),d=i.createRadialGradient(l,c,0,l,c,u);d.addColorStop(0,"rgba(255, 255, 255, 0.16)"),d.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=d,i.fillRect(l-u,c-u,u*2,u*2)}return Ln(n,!0,1,1)}function nR(t){const e=t.canvas2d(64,128),n=e.getContext("2d");if(n)for(let i=0;i<64;i+=1){const r=Math.sin(i/63*Math.PI),s=.75+.25*Math.sin(i/63*Math.PI*6),o=n.createLinearGradient(0,0,0,128);o.addColorStop(0,`rgba(255, 255, 255, ${(r*r*s).toFixed(3)})`),o.addColorStop(1,"rgba(255, 255, 255, 0)"),n.fillStyle=o,n.fillRect(i,0,1,128)}return Ln(e,!0,1,1)}function iR(t){const e=t.canvas2d(128,256),n=e.getContext("2d");if(n)for(let i=0;i<4;i+=1)for(let r=0;r<3;r+=1)for(const[s,o]of[[5,.16],[2,.3],[-2,.5]])n.fillStyle=`rgba(255, 255, 255, ${o*(1-i*.17)})`,n.fillRect(18+r*33-s,22+i*55-s,25+s*2,46+s*2);return Ln(e,!0,1,1)}function rR(t){const n=Ai(83),i=t.canvas2d(512,512),r=i.getContext("2d");if(r){r.lineWidth=256*.115;for(let a=0;a<44;a+=1)r.strokeStyle=a%2===0?"rgba(206, 158, 66, 0.8)":"rgba(18, 15, 13, 0.8)",r.beginPath(),r.arc(256,256,256*.92,a/44*Math.PI*2,(a+1)/44*Math.PI*2),r.stroke();r.globalCompositeOperation="destination-out",lr(r,512,n,2600,"rgba(0, 0, 0, 0.55)","rgba(0, 0, 0, 0.25)",9),r.globalCompositeOperation="source-over"}return Ln(i,!0,1,1)}function sR(t){const n=Ai(47),i=t.canvas2d(128,128),r=i.getContext("2d");if(r){const s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(6, 4, 3, 0.92)"),s.addColorStop(.45,"rgba(10, 6, 5, 0.6)"),s.addColorStop(1,"rgba(12, 8, 6, 0)"),r.fillStyle=s,r.fillRect(0,0,128,128),r.fillStyle="rgba(8, 5, 4, 0.4)";for(let o=0;o<40;o+=1){const a=n()*Math.PI*2,l=128*(.18+n()*.24);r.beginPath(),r.arc(128/2+Math.cos(a)*l,128/2+Math.sin(a)*l,1+n()*5,0,Math.PI*2),r.fill()}}return Ln(i,!0,1,1)}function Su(t,e){const n=t.index?t.toNonIndexed():t,i=n.getAttribute("position"),r=n.getAttribute("normal"),s=n.getAttribute("uv");for(let o=0;o<i.count;o+=3){const a=Math.abs(r.getX(o)+r.getX(o+1)+r.getX(o+2)),l=Math.abs(r.getY(o)+r.getY(o+1)+r.getY(o+2)),c=Math.abs(r.getZ(o)+r.getZ(o+1)+r.getZ(o+2));for(let u=o;u<o+3;u+=1){const d=i.getX(u),h=i.getY(u),p=i.getZ(u);l>=a&&l>=c?s.setXY(u,d*e,p*e):a>=c?s.setXY(u,p*e,h*e):s.setXY(u,d*e,h*e)}}return n}const Ds=240,_r=48,Lg=6,Ng=9,oR=9;function aR(t,e){const n=Ai(101),i=new ln(new Float32Array(Ds*3),3),r=new ln(new Float32Array(Ds*3),3),s=new Float32Array(Ds),o=new Float32Array(Ds),a=(F,b)=>{const k=F%3!==0;i.setXYZ(F,k?(n()-.5)*6:(n()-.5)*20,b,k?-7+n()*5:-8+n()*13),s[F]=n()*Math.PI*2,o[F]=.35+n()*.9};for(let F=0;F<Ds;F+=1)a(F,n()*7);const l=new Ot;l.setAttribute("position",i),l.setAttribute("color",r);const c=new rw(l,new Ux({size:.075,vertexColors:!0,blending:bn,transparent:!0,depthWrite:!1}));c.frustumCulled=!1,e.add(c);const u=nR(t),d=iR(t),h=[];for(const[F,b,k]of[[-1,1.6,.86],[-1,5.4,.86],[1,3.4,.9]]){const W=new St({map:u,color:11451595,blending:bn,transparent:!0,depthWrite:!1,side:en,opacity:.1,fog:!1}),N=new ct(new Bt(1.9,11),W);N.position.set(F*10,3.9,b),N.rotation.set(-.35,0,F*-k,"ZXY"),e.add(N),h.push(W);const T=new St({map:d,color:9412528,blending:bn,transparent:!0,depthWrite:!1,opacity:.2}),C=new ct(new Bt(1.8,3.6),T);C.rotation.set(-Math.PI/2,0,F*1.25),C.position.set(F*7.2,.014,b+.3),e.add(C)}const p=tR(t),v=new Bt(1,1),S=new Ua(v,new St({map:p,color:5980980,transparent:!0,depthWrite:!1,opacity:.3}),Ng);S.frustumCulled=!1,e.add(S);const g=new Ua(v,new St({map:p,blending:bn,transparent:!0,depthWrite:!1}),_r);g.frustumCulled=!1,g.count=0,e.add(g);const f=new Float32Array(_r*3),m=new Float32Array(_r*3),_=new Float32Array(_r).fill(9),y=new Float32Array(_r).fill(1),E=new Float32Array(_r);let w=0;const x=new Ut,M=new He;g.setColorAt(0,M);const I=sR(t),P=Array.from({length:Lg},()=>{const F=new St({map:I,transparent:!0,depthWrite:!1,opacity:0}),b=new ct(new Bt(1.7,1.7),F);return b.rotation.x=-Math.PI/2,b.position.y=.008,b.visible=!1,e.add(b),{mesh:b,material:F,left:0}});let L=0,U=0;return{steam(F,b,k,W,N,T){const C=t.quality==="low"?Math.ceil(W/3):W;for(let B=0;B<C;B+=1){const z=w;w=(w+1)%_r,f[z*3]=F+(Math.random()-.5)*.7,f[z*3+1]=b,f[z*3+2]=k+(Math.random()-.5)*.7,m[z*3]=.3+N.r*.5,m[z*3+1]=.3+N.g*.5,m[z*3+2]=.3+N.b*.5,_[z]=-Math.random()*.12,y[z]=.7+Math.random()*.8,E[z]=T*(.7+Math.random()*.6)}},scorch(F,b){const k=P[L];L=(L+1)%Lg,k.mesh.position.x=F,k.mesh.position.z=b,k.mesh.rotation.z=Math.random()*6,k.left=oR},clear(){_.fill(9);for(const F of P)F.left=0},update(F,b,k){U+=F;const W=t.reducedMotion,N=Math.floor(Ds*(t.quality==="high"?1:t.quality==="medium"?.6:.3)*(.45+b*.55));l.setDrawRange(0,N);for(let C=0;C<N;C+=1){const B=i.getY(C)+o[C]*F*(W?.3:.8+b*1.3);if(B>7.5){a(C,0);continue}i.setXYZ(C,i.getX(C)+Math.sin(U*.9+s[C])*F*.35,B,i.getZ(C)+Math.cos(U*.7+s[C])*F*.25);const z=(W?.7:.6+.4*Math.sin(U*5+s[C]*7))*Math.min(1,B*2)*(1-B/7.5);r.setXYZ(C,1.9*z,.72*z,.22*z)}if(i.needsUpdate=!0,r.needsUpdate=!0,h.forEach((C,B)=>{C.opacity=W?.1:.1+Math.sin(U*.4+B*2)*.025}),S.visible=t.quality!=="low",S.visible){for(let C=0;C<Ng;C+=1){const B=W?0:Math.sin(U*.07+C*2.1)*1.8;x.position.set(-10+C*2.5+B,1.1+C%3*.5,-6.4-C%4*.8),x.quaternion.copy(k.quaternion),x.scale.set(6.5,3.4,1),x.updateMatrix(),S.setMatrixAt(C,x.matrix)}S.instanceMatrix.needsUpdate=!0}let T=0;for(let C=0;C<_r;C+=1){if(_[C]+=F,_[C]<0||_[C]>=y[C])continue;const B=_[C]/y[C];f[C*3+1]+=F*(1.9-B*1.2),x.position.set(f[C*3],f[C*3+1],f[C*3+2]),x.quaternion.copy(k.quaternion),x.rotateZ(C*1.7+B*.8);const z=E[C]*(.5+B*1.4);x.scale.set(z,z,1),x.updateMatrix(),g.setMatrixAt(T,x.matrix);const D=Math.sin(Math.min(1,B*5)*Math.PI/2)*(1-B)*.42;g.setColorAt(T,M.setRGB(m[C*3]*D,m[C*3+1]*D,m[C*3+2]*D)),T+=1}g.count=T,g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0);for(const C of P)C.left=Math.max(0,C.left-F),C.mesh.visible=C.left>0,C.material.opacity=Math.min(.85,C.left/3)}}}const Ad=110,Ig=[0,3,5,7,10,12,15,17,19,22,24],lR=[{bass:0,notes:[0,3,7]},{bass:0,notes:[0,5,7]},{bass:-4,notes:[-4,0,3]},{bass:-2,notes:[-2,2,5]}],cR=[0,1,2,1,0,2,1,2],Us=4,yt=t=>Ad*Math.pow(2,t/12);function uR(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,i.connect(n);const r=e.createBuffer(2,Math.floor(e.sampleRate*1.7),e.sampleRate);for(let L=0;L<2;L+=1){const U=r.getChannelData(L);for(let F=0;F<U.length;F+=1)U[F]=(Math.random()*2-1)*Math.pow(1-F/U.length,3.4)}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.26,s.connect(o).connect(i);const a=e.createBuffer(1,e.sampleRate*2,e.sampleRate),l=a.getChannelData(0);for(let L=0;L<l.length;L+=1)l[L]=Math.random()*2-1;const c=(L,U,F)=>{const b=e.createBufferSource();b.buffer=a,b.loop=!0;const k=e.createBiquadFilter();k.type=L,k.frequency.value=U;const W=e.createGain();return W.gain.value=F,b.connect(k).connect(W).connect(i),b.start(),W},u=c("lowpass",150,.24);c("bandpass",700,.018);const d=e.createOscillator();d.type="sawtooth",d.frequency.value=Ad/2;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=170;const p=e.createGain();p.gain.value=.05,d.connect(h).connect(p).connect(i),d.start();const v=[-.7,-.35,0,.35,.7].map(L=>{const U=e.createStereoPanner();return U.pan.value=L,U.connect(i),U});let S=v[2];const g=L=>{S=v[2+Math.round(Math.max(-1,Math.min(1,L/4))*2)]},f=(L,U,F,b,k,W,N)=>{const T=e.createOscillator(),C=e.createGain();if(T.type=L,T.frequency.setValueAtTime(U,b),F!==U&&T.frequency.exponentialRampToValueAtTime(Math.max(20,F),b+k),C.gain.setValueAtTime(1e-4,b),C.gain.exponentialRampToValueAtTime(W,b+.004),C.gain.exponentialRampToValueAtTime(1e-4,b+k),T.connect(C).connect(S),N>0){const B=e.createGain();B.gain.value=N,C.connect(B).connect(s)}T.start(b),T.stop(b+k+.03)},m=(L,U,F,b,k,W,N)=>{const T=e.createBufferSource();T.buffer=a,T.loop=!0;const C=e.createBiquadFilter();C.type=L,C.frequency.setValueAtTime(U,b),C.frequency.exponentialRampToValueAtTime(F,b+k);const B=e.createGain();if(B.gain.setValueAtTime(1e-4,b),B.gain.exponentialRampToValueAtTime(W,b+.006),B.gain.exponentialRampToValueAtTime(1e-4,b+k),T.connect(C).connect(B).connect(S),N>0){const z=e.createGain();z.gain.value=N,B.connect(z).connect(s)}T.start(b,Math.random()),T.stop(b+k+.03)},_=(L,U,F)=>{const b=e.currentTime,k=[[1,1],[2.76,.6],[5.4,.34],[8.93,.16]];for(const[W,N]of k)f("sine",L*W,L*W*.995,b,F/Math.sqrt(W),U*N,.5);m("highpass",3200,1800,b,.05,U*.9,.2)},y=(L,U,F,b,k)=>{const W=e.createBiquadFilter();W.type="lowpass",W.frequency.setValueAtTime(k*.6,U),W.frequency.linearRampToValueAtTime(k,U+F*.5),W.frequency.linearRampToValueAtTime(k*.6,U+F*1.2);const N=e.createGain();N.gain.setValueAtTime(1e-4,U),N.gain.linearRampToValueAtTime(b,U+F*.35),N.gain.linearRampToValueAtTime(1e-4,U+F*1.25),W.connect(N).connect(i),N.connect(s);for(const T of L)for(const C of[-6,6]){const B=e.createOscillator();B.type="sawtooth",B.frequency.value=yt(T),B.detune.value=C,B.connect(W),B.start(U),B.stop(U+F*1.3)}},E=L=>{const U=Math.random();if(S=v[Math.floor(Math.random()*5)],U<.4)for(let F=0;F<3;F+=1)f("triangle",2100+Math.random()*900,1500,L+F*(.05+Math.random()*.05),.05,.012,.8);else U<.75?(f("sine",310,300,L,.9,.02,1),f("sine",853,840,L,.6,.012,1)):m("highpass",2600,5200,L,.7,.018,.5)};let w=0,x=0,M=0,I=0,P=0;return{get phase(){return P},update(L,U,F){const b=e.currentTime;if(S=v[2],u.gain.setTargetAtTime(.2+Math.min(.16,(L-1)*.04),b,.5),p.gain.setTargetAtTime(U?.05+F*.05:.035,b,.3),d.frequency.setTargetAtTime(Ad/2*(F>.6?1.059:1),b,.2),e.state!=="running"){P=performance.now()/3640%1;return}w<b&&(w=b+.05);const k=30/((U?92:66)*Math.pow(L,.35));for(;w<b+.12;){const N=x%8,T=lR[Math.floor(x/8)%4];if(N===0&&y(T.notes,w,k*8,U?.021:.03,420+Math.min(1500,L*360)),U?L>1.05:N%2===0){const B=T.notes[cR[N]]+12;S=v[N%2===0?1:3],f("triangle",yt(B),yt(B),w,.22,U?.034:.026,.7),U&&L>1.6&&f("sine",yt(B+12),yt(B+12),w+k/2,.14,.022,.7),S=v[2]}U&&F>.6&&N%4===2&&(f("square",466,466,w,.09,.022,.5),f("square",440,440,w+.1,.09,.022,.5)),!U&&N%Us===0&&f("sine",88,40,w,.18,.12,.5),U&&((N===0||N===4||N===7&&L>2)&&(f("sine",104,42,w,.16,.34,.12),m("lowpass",700,160,w,.07,.14,.1)),(N===2||N===6)&&f("triangle",1960,1950,w,.07,.028,.7),L>1.36&&N%2===1&&m("highpass",6e3,5e3,w,.03,.03,0),(N===0||N===3||N===6)&&f("sawtooth",yt(T.bass-12),yt(T.bass-12),w,.2,.055,0)),x+=1,w+=k}P=1-((w-b)/k+(Us-x%Us)%Us)%Us/Us,M<b&&(M=b+(.08+Math.random()*.5)/Math.sqrt(L),S=v[1+Math.floor(Math.random()*3)],m("bandpass",1400+Math.random()*2600,900,b,.025+Math.random()*.03,.02+Math.random()*.045,.3)),I<b&&(I>0&&E(b),I=b+3+Math.random()*5)},hit(L,U){g(U),_(L?540:430,L?.26:.2,L?.75:.45),f("sine",170,60,e.currentTime,.12,.3,0)},whiff(){g(0),m("bandpass",500,1500,e.currentTime,.16,.12,0)},pour(L,U){g(U);const F=e.currentTime,b=Ig[Math.min(Ig.length-1,(L-1)%12)];f("triangle",yt(12+b),yt(12+b),F,.5,.17,.6),f("sine",yt(24+b),yt(24+b),F,.3,.06,.6),m("bandpass",2600,700,F,.35,.09,.2)},casting(){g(0);const L=e.currentTime;[0,7,12,16].forEach((U,F)=>f("triangle",yt(24+U),yt(24+U),L+.05+F*.055,.5,.09,.8)),f("sine",90,45,L,.3,.35,.3)},refuse(L){g(L);const U=e.currentTime;f("square",150,92,U,.2,.09,.2),f("square",159,97,U,.2,.09,.2)},bounce(L){g(L),_(760,.2,.6),f("triangle",620,1240,e.currentTime,.34,.06,.6)},slag(){g(0);const L=e.currentTime;f("square",118,52,L,.24,.16,.2),m("lowpass",1500,200,L,.22,.32,.2)},spoil(L){g(L);const U=e.currentTime;m("highpass",1800,5200,U,.6,.12,.3),[3,2,1].forEach((F,b)=>f("triangle",yt(F),yt(F-.4),U+b*.08,.24,.12,.3))},crumble(L){g(L),m("bandpass",420,180,e.currentTime,.22,.16,.2)},step(L){g(0);const U=e.currentTime;[0,7].forEach((F,b)=>f("triangle",yt(22+L+F),yt(22+L+F),U+b*.07,.36,.1,.7))},heat(L){g(0);const U=e.currentTime,F=Math.min(12,L-1);f("sawtooth",yt(12+F),yt(12+F),U,.2,.05,.7),f("sawtooth",yt(17+F),yt(17+F),U+.17,.42,.06,.7),m("lowpass",240,1700,U,.75,.24,.3)},clear(){g(0);const L=e.currentTime;m("bandpass",500,3600,L,.4,.14,.4),[12,15,19,24].forEach((U,F)=>f("sine",yt(12+U),yt(12+U),L+F*.06,.5,.09,.8))},floor(L,U){g(U);const F=e.currentTime;f("sine",96,34,F,.42,.55,.3),m("lowpass",900,120,F,.3,.4,.3),m("highpass",5200,2600,F+.05,.7,.07,.3),L===2&&(f("sawtooth",220,220,F+.12,.16,.07,.3),f("sawtooth",220,220,F+.34,.16,.07,.3))},drop(L){g(0);const U=e.currentTime;for(let F=0;F<L;F+=1)f("sine",1250-F*130,420,U+F*.07,.3,.022,.5)},begin(){g(0),x=0;const L=e.currentTime;_(330,.18,.9),[0,7,12].forEach((U,F)=>f("triangle",yt(U),yt(U),L+F*.09,.6,.1,.6))},fail(){g(0);const L=e.currentTime;[12,7,3,0].forEach((U,F)=>f("triangle",yt(U),yt(U-.3),L+F*.2,.9,.13,.8)),f("sine",70,28,L,1.4,.45,.5)}}}const Xt=[{name:"gold",hex:16749576,css:"#ffc14d",x:1,z:0},{name:"crimson",hex:16716848,css:"#ff6b7c",x:-1,z:0},{name:"blue",hex:35071,css:"#6bb8ff",x:0,z:-1},{name:"green",hex:1364048,css:"#66ec94",x:0,z:1}],Zi=Xt.length;function cy(t){const e=new Oa;return t===0?e.moveTo(-.5,-.27).lineTo(.5,-.27).lineTo(.36,.27).lineTo(-.36,.27).closePath():t===1?e.moveTo(0,.5).lineTo(-.5,-.36).lineTo(.5,-.36).closePath():t===2?e.absarc(0,0,.42,0,Math.PI*2,!1):(e.moveTo(-.17,.48).lineTo(-.17,.17).lineTo(-.48,.17).lineTo(-.48,-.17).lineTo(-.17,-.17).lineTo(-.17,-.48),e.lineTo(.17,-.48).lineTo(.17,-.17).lineTo(.48,-.17).lineTo(.48,.17).lineTo(.17,.17).lineTo(.17,.48).closePath()),e}function fR(t){const e=new gu(cy(t),{depth:.2,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:20});return e.center(),e}function hR(){const t=new $p(.52,1),e=t.getAttribute("position"),n=new V;for(let i=0;i<e.count;i+=1){n.fromBufferAttribute(e,i);const r=Math.sin(n.x*23.1+n.y*17.7+n.z*29.3);n.multiplyScalar(1+r*.24),e.setXYZ(i,n.x*1.12,n.y*.88,n.z)}return t.computeVertexNormals(),t}function dR(t){const e=new vu(cy(t),20);return e.rotateX(-Math.PI/2),e}const pR=.2,uy=.14,mR=.065,fy=.11,Qo=3,bd=4,gR=3,vR={from:1,heatSeconds:10,base:.92,rise:.18,window:1.12,points:10},_R={from:1,heatSeconds:12,base:.75,rise:.15,window:1.35,points:5},xR={from:4,heatSeconds:10,base:.92,rise:.24,window:.85,points:15},yR=[{id:"normal",label:"Normal"},{id:"easy",label:"Easy"},{id:"hard",label:"Hard"}];function hy(t){return t==="easy"?_R:t==="hard"?xR:vR}const SR=(t,e)=>e.from+Math.floor(t/e.heatSeconds),Dg=(t,e)=>t/e.heatSeconds%1,Ug=(t,e)=>e.base+Math.pow(t-1,.72)*e.rise,Cf=t=>2.3/Math.pow(t,.6),MR=t=>2.2/Math.pow(t,.9),wR=t=>.66/Math.pow(t,.6),ER=t=>Math.min(4,t+1),jp=3,go=4,em=5;function Rd(t){return t<jp?1:t<em?2:3}function TR(t,e){const n=Rd(t);return n===1?1:n===2?e<.4+(t-jp)*.15?2:1:e<Math.min(.85,.25+(t-em)*.05)?3:e<.92?2:1}const AR=t=>t<go?0:Math.min(.5,.3+(t-go)*.015);function Cd(t){return Math.min(8,1+Math.floor(t/6))}const Pf=11,tm=1.95,Vl=.17,bR=.36,RR=.24,CR=.46,PR=.42,LR=.09,NR=.3,IR=.42,DR=.14,UR=1.1,FR=.3,Fg=.32,Lf=[[1.75,1.75],[-1.75,1.75],[1.9,-1.5]],dy=t=>t%2===0?t+1:t-1;function Wl(t,e=hy("normal"),n=Math.random){const i=pR*e.window,r=uy*e.window,s=mR*e.window,o=fy*e.window,a=Ug(e.from,e);let l=0,c=Cf(a)+.2,u=0,d=0,h=0,p=!1,v=Rd(e.from),S=e.from>=go,g=-1,f=0,m=0,_=0;const y=()=>{const T=ER(N.heat);if(T>m){const B=m===0?0:T-1;return m=T,g=B,f=0,B}let C=Math.floor(n()*T)%T;return C===g&&f>=1&&(C=(C+1+Math.floor(n()*(T-1)))%T),f=C===g?f+1:0,g=C,C},E=(T,C,B)=>{_+=Math.PI*(.65+n()*.7);const z=Math.sin(_)*1.2,D=Math.cos(_)*.75+.15;l+=1,N.ingots.push({id:l,metal:T,state:"falling",x:z,y:Pf+6,z:D,hitAt:C,fall:B,spotX:z,spotZ:D,fromX:0,fromY:0,fromZ:0,toX:0,toZ:0,flight:0,target:-1,bank:-1,banked:!1,perfect:!1,slot:-1,lain:0})},w=()=>{const T=Rd(N.heat),C=T>v;C&&(v=T);const B=!S&&N.heat>=go,z=B?0:C?T:TR(N.heat,n()),D=B?0:n()<AR(N.heat)&&S?Math.floor(n()*(z+1)):-1;B&&(S=!0);const oe=z+(D>=0?1:0),q=Cf(N.speed),ae=wR(N.speed);for(let ue=0;ue<oe;ue+=1)E(ue===D?Zi:y(),c+ue*ae,q);c+=(oe-1)*ae+MR(N.speed),t.dropped(oe)},x=(T,C,B)=>{T.fromX=T.x,T.fromY=T.y,T.fromZ=T.z,T.toX=C,T.toZ=B,T.flight=0},M=()=>{for(let T=0;T<Lf.length;T+=1)if(!N.ingots.some(C=>C.slot===T&&(C.state==="floor"||C.state==="spilled")))return T;return 0},I=()=>{const T=N.ingots.find(C=>C.state==="floor");T&&(T.state="gone",N.onFloor-=1,t.cleared(T,N.onFloor))},P=(T,C)=>{N.streak=0,N.lostBy=C,N.lostMetal=T.metal},L=T=>{if(T.state="floor",T.lain=0,N.onFloor+=1,t.floored(T,N.onFloor),!(N.onFloor<Qo)){N.failing=UR;for(const C of N.ingots)C.state!=="falling"&&C.state!=="spilled"||(C.state="gone",t.snuffed(C))}},U=()=>{let T=null;for(const C of N.ingots){const B=C.hitAt-N.time;C.metal!==Zi||C.state!=="falling"||B>i*.7||B<-r||(!T||Math.abs(B)<Math.abs(T.hitAt-N.time))&&(T=C)}return T},F=(T,C,B,z)=>{T.perfect=Math.abs(T.hitAt-N.time)<=s,T.state="batted",T.target=B?dy(C):C,T.bank=B?C:-1,T.banked=B;const D=B?.8:1;x(T,Xt[C].x*N.reachX*D,Xt[C].z*N.reachZ*D),t.hit(T,C,z)},b=(T,C)=>{const B=N.next(),z=B?B.hitAt-N.time:1/0,D=U();if(D&&Math.abs(D.hitAt-N.time)<Math.abs(z)){u=IR,F(D,T,C,!1);return}if(!B||z>i||C&&Math.abs(z)>o){u=NR,t.whiffed(z<.6?z:null,C);return}u=LR;const oe=N.ingots.filter(q=>q===B||q.state==="falling"&&q.metal===B.metal&&q.hitAt-N.time<=i);for(const q of oe)F(q,T,C,oe.length>1)},k=T=>{if(T.bank>=0){const D=T.bank;return T.bank=-1,x(T,Xt[T.target].x*N.reachX,Xt[T.target].z*N.reachZ),t.bounced(T,D),!0}if(T.metal===Zi){const D=N.filled[T.target];return N.filled[T.target]=0,N.spoils+=1,t.spoiled(T,D),N.streak=0,!1}if(T.target!==T.metal){T.slot=M(),T.state="spilled";const[D,oe]=Lf[T.slot];return T.x=T.toX,T.y=.6,T.z=T.toZ,x(T,D,oe),P(T,"wrong mould"),t.refused(T),!0}N.streak+=1,N.bestStreak=Math.max(N.bestStreak,N.streak),N.poured+=1,T.perfect&&(N.perfects+=1),T.banked&&(N.ricochets+=1),N.filled[T.metal]+=1;const C=N.filled[T.metal]>=bd;C&&(N.filled[T.metal]=0,N.castings+=1);const B=(T.perfect?2:1)*(T.banked?gR:1)+(C?5:0),z=e.points*B*Cd(N.streak);return N.score+=z,t.poured(T,z,C),C&&T.banked&&N.failing<=0&&I(),!1},W=(T,C)=>{if(T.state==="gone")return!1;if(T.state==="falling"){const D=1-(T.hitAt-N.time)/T.fall;if(T.y=Pf-(Pf-tm)*(.5*D+.5*D*Math.abs(D)),T.metal===Zi&&T.y<=Fg)return T.y=Fg,t.crumbled(T),!1;if(T.y<=Vl){T.y=Vl,T.slot=M();const[oe,q]=Lf[T.slot];x(T,oe,q),P(T,"missed"),L(T)}return!0}if(T.state==="batted"){const D=T.banked&&T.bank<0;if(T.flight=Math.min(1,T.flight+C/(T.bank>=0?RR:D?CR:bR)),N.failing>0&&T.bank<0&&T.target!==T.metal&&T.flight>=1)return t.snuffed(T),!1;const oe=T.flight;T.x=T.fromX+(T.toX-T.fromX)*oe,T.z=T.fromZ+(T.toZ-T.fromZ)*oe;const q=T.bank>=0?.75:.45;return T.y=T.fromY+(q-T.fromY)*oe+Math.sin(oe*Math.PI)*(T.bank>=0?.25:D?2.9:1.1),oe<1||k(T)}if(T.state==="spilled"){T.flight=Math.min(1,T.flight+C/PR);const D=T.flight;return T.x=T.fromX+(T.toX-T.fromX)*D,T.z=T.fromZ+(T.toZ-T.fromZ)*D,T.y=T.fromY+(Vl-T.fromY)*D+Math.sin(D*Math.PI)*1.5,D>=1&&(T.fromX=T.x,T.fromZ=T.z,L(T)),!0}T.lain+=C;const B=Math.min(1,T.lain/.4),z=1-(1-B)*(1-B);return T.x=T.fromX+(T.toX-T.fromX)*z,T.z=T.fromZ+(T.toZ-T.fromZ)*z,T.y=Vl+Math.sin(B*Math.PI)*.35*(1-B),!0},N={ingots:[],difficulty:e,time:0,heat:e.from,speed:a,score:0,streak:0,bestStreak:0,onFloor:0,poured:0,perfects:0,castings:0,ricochets:0,spoils:0,filled:Xt.map(()=>0),failing:0,over:!1,lostBy:"missed",lostMetal:0,reachX:4.4,reachZ:4.2,next(){let T=null;for(const C of N.ingots)C.state!=="falling"||C.metal===Zi||N.time-C.hitAt>r||(!T||C.hitAt<T.hitAt)&&(T=C);return T},swing(T,C){if(!(N.over||N.failing>0)){if(u>0){d=DR,h=T,p=C;return}b(T,C)}},update(T){if(!N.over){if(N.time+=T,N.failing>0){if(N.failing-=T,N.failing<=0){N.over=!0,t.failed();return}}else{const C=SR(N.time,e);for(C>N.heat&&(N.heat=C,N.speed=Ug(C,e),c+=FR,t.heated(C));N.time>=c-Cf(N.speed);)w();u=Math.max(0,u-T),d=Math.max(0,d-T),d>0&&u<=0&&(d=0,b(h,p))}for(let C=N.ingots.length-1;C>=0;C-=1)W(N.ingots[C],T)||N.ingots.splice(C,1)}}};return N}const Xl=.22;function Nf(t,e){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function OR(t,e,n){const i=Td(t,97,!1),r=(J,ce,ze=0)=>new Ei({color:J,map:i.map,bumpMap:i.relief,bumpScale:.7,roughness:ce,metalness:ze}),s=r(10115632,.8),o=r(6123656,.95),a=r(2760989,.7),l=r(13208138,.85),c=r(12165508,.95),u=r(14197308,.45,.4),d=new Ei({color:1314830,roughness:.15,metalness:.7,bumpMap:i.relief,bumpScale:.1,emissive:16742954,emissiveIntensity:.12}),h=new An;h.position.y=.07,e.add(h);const p=new An;h.add(p);const v=(J,ce,ze,Ne,Ue,We)=>{const ne=new ct(ce,ze);return ne.position.set(Ne,Ue,We),ne.castShadow=!0,ne.receiveShadow=!0,J.add(ne),ne},S=[];for(const J of[-1,1]){const ce=new An;ce.position.set(J*.2,.72,0),v(ce,new $c(.135,.42,6,14),o,0,-.26,0),v(ce,new Ni(.17,16,12),a,0,-.61,.07).scale.set(.9,.62,1.45),h.add(ce),S.push(ce)}v(p,new $c(.33,.42,8,22),o,0,1.08,0).scale.set(1,1,.8);const f=v(p,new _n(.33,.45,.95,22,1,!0,-1.15,2.3),s,0,.92,.03);f.material=s,s.side=en,v(p,new kr(.335,.03,8,28),a,0,.98,0).rotation.x=Math.PI/2;const m=new An;m.position.y=1.67,p.add(m),v(m,new Ni(.255,24,18),u,0,.03,0),v(m,new _n(.33,.35,.035,28),u,0,.08,.02),v(m,new Ni(.262,24,14,Math.PI*.12,Math.PI*.76,Math.PI*.42,Math.PI*.36),d,0,.02,.02),v(m,new _n(.07,.085,.08,16).rotateX(Math.PI/2),a,0,.17,.24),v(m,new mu(.06,18),new St({color:new He(2.4,2,1.4)}),0,.17,.285).castShadow=!1,v(p,new kr(.19,.07,10,22),c,0,1.47,.02).rotation.x=Math.PI/2;for(const J of[-1,1]){const ce=v(p,new Ni(.16,18,10,0,Math.PI*2,0,Math.PI*.55),s,J*.34,1.33,0);ce.rotation.z=-J*.5;const ze=v(p,new tn(.07,.5,.03),s,J*.15,1.25,.265);ze.rotation.x=-.12}const _=new An;h.add(_);const y=new An;_.add(y);const E=[[0,.17],[.12,.165],[.17,.1],[.4,.07],[.62,0]].map(([J,ce])=>new pe(J,ce)),w=n.clone();w.side=en,w.emissive=new He(0);const x=v(y,new Kp(E,44),w,0,0,0);x.rotation.x=Math.PI/2,v(y,new kr(.62,.045,10,48),n,0,0,0);for(let J=0;J<8;J+=1){const ce=J/8*Math.PI*2;v(y,new Ni(.032,10,8),n,Math.cos(ce)*.5,Math.sin(ce)*.5,.06)}const M=[-1,1].map(J=>{const ce=v(h,new _n(.075,.09,1,12),o,0,0,0),ze=v(h,new Ni(.115,14,10),l,0,0,0);return{s:J,arm:ce,hand:ze}}),I=new Ot,P=28,L=new ln(new Float32Array((P+1)*6),3),U=new ln(new Float32Array((P+1)*6),3),F=[];for(let J=0;J<P;J+=1)F.push(J*2,J*2+1,J*2+2,J*2+1,J*2+3,J*2+2);I.setAttribute("position",L),I.setAttribute("color",U),I.setIndex(F);const b=new ct(I,new St({vertexColors:!0,blending:bn,transparent:!0,depthWrite:!1,side:en}));b.frustumCulled=!1,e.add(b);const k=new He;let W=Math.PI/2,N=W,T=Xl,C=0,B=0,z=0,D=0,oe=0,q=1;const ae=new V,ue=new V,de=new V(0,1,0);return{swing(J,ce){T=0,q=-q,C=J===null?W-q*1.3:J,D=J===null?0:1,k.copy(ce).multiplyScalar(J===null?.12:.9),w.emissive.copy(ce)},reset(){T=Xl,D=0,W=Math.PI/2,N=W},update(J,ce,ze,Ne){z+=J,T=Math.min(Xl,T+J);const Ue=T/Xl;D=Math.max(0,D-J*4),w.emissiveIntensity=D*.9;let We=.62,ne=1.12;if(Ue<1){const Ye=1-Math.pow(1-Ue,3),Pe=Nf(C,ce);B=Pe,W=C+Pe*Ye,We=.62+.62*(1-Ye*Ye),ne=1.12+(tm-1.12)*(1-Ye*Ye)}else W+=Nf(W,ce)*(1-Math.exp(-J*26));N+=Nf(N,W)*(1-Math.exp(-J*22));const Me=t.reducedMotion?0:Math.sin(z*2.6)*.012,ve=ze*.28,me=t.reducedMotion?0:(1-Ue)*(.4+D*.6);oe+=(Ne-oe)*(1-Math.exp(-J*10)),p.rotation.set(ve+me*.12,N,q*me*.16,"YXZ"),p.position.y=Me-ve*.3-me*.09,m.rotation.x=ve*1.4-oe*.5*(1-ze),m.rotation.z=t.reducedMotion?0:Math.sin(z*.9)*.05;const Ee=Math.sin(N)*.09;S[0].rotation.set(Ee,N*.25,0),S[1].rotation.set(-Ee,N*.25,0),_.rotation.y=W,y.position.set(0,ne+Me-ve*1.6,We),y.rotation.set(-.42-(1-Ue)*.5+ve*2.2,0,0);for(const{s:Ye,arm:Pe,hand:Ze}of M){ae.set(Math.cos(N)*Ye*.36,1.34+p.position.y,-Math.sin(N)*Ye*.36);const $e=Ye*.24,et=We-.08;ue.set(Math.cos(W)*$e+Math.sin(W)*et,y.position.y-.05,-Math.sin(W)*$e+Math.cos(W)*et),Ze.position.copy(ue),Pe.position.copy(ae).add(ue).multiplyScalar(.5),ue.sub(ae),Pe.scale.set(1,Math.max(.2,ue.length()),1),Pe.quaternion.setFromUnitVectors(de,ue.normalize())}if(b.visible=Ue<1,b.visible){const Ye=B*(1-Math.pow(1-Ue,3));for(let Pe=0;Pe<=P;Pe+=1){const Ze=Pe/P,$e=W-Ye*Ze,et=.75,X=.75+.85*(1-Ze*.4),Mt=ne+.05;L.setXYZ(Pe*2,Math.sin($e)*et,Mt,Math.cos($e)*et),L.setXYZ(Pe*2+1,Math.sin($e)*X,Mt,Math.cos($e)*X);const qe=(1-Ze)*(1-Ue);U.setXYZ(Pe*2,0,0,0),U.setXYZ(Pe*2+1,k.r*qe,k.g*qe,k.b*qe)}L.needsUpdate=!0,U.needsUpdate=!0}}}}const Og=38;function zR(){const t=new Un(Og,1.7777777777777777,.5,80),e=Math.tan(Og*Math.PI/360);let n=4.4,i=4.2,r=null,s=!1,o="",a=0,l=0,c=0;const u=new V,d=new V,h=new V;let p=.65;const v=(S,g)=>{const{width:f,height:m,free:_,shape:y}=S,E=f/Math.max(1,m),w=E<.8;n=w?3:4.4,i=w?4.3:4.2,p=w?.8:.65;let x=_.left+10;const M=_.right-(g?28:10),I=g&&y==="upright",P=I?-30:_.top+6;let L=_.bottom;g?(y!=="upright"&&(x=f*.46),L=I?m*.68:m-10):y==="wide"&&S.say&&(L=Math.min(m-60,(S.say.top+S.say.bottom)/2));const U=x/f*2-1,F=Math.max(M,x+40)/f*2-1,b=1-P/m*2,k=1-Math.max(L,P+40)/m*2,W=[[-n-1.05,0,.6],[n+1.05,0,.6],[0,0,i+1.05],[0,0,-i-1],[0,w?7.5:5.6,0]],N=Math.sin(p),T=Math.cos(p);let C=20,B=0,z=1;for(let D=0;D<40;D+=1){let oe=9,q=-9,ae=9,ue=-9;for(const[J,ce,ze]of W){const Ne=Math.max(.5,C-ce*N-ze*T),Ue=(J-B)/(Ne*e*E),We=(ce*T-ze*N-z)/(Ne*e);oe=Math.min(oe,Ue),q=Math.max(q,Ue),ae=Math.min(ae,We),ue=Math.max(ue,We)}const de=Math.max((q-oe)/(F-U),(ue-ae)/(b-k));B+=((oe+q)/2-(U+F)/2)*C*e*E,z+=((ae+ue)/2-(k+b)/2)*C*e,C*=1+(de-1)*.8}u.set(B,N*C+T*z,T*C-N*z)};return{camera:t,get reachX(){return n},get reachZ(){return i},shake(S){a=Math.max(a,S)},punch(S){l=Math.max(l,S)},update(S,g,f,m){c+=S;const _=`${g.width}x${g.height}`;(g!==r||f!==s)&&(v(g,f),r=g,s=f,_!==o&&d.copy(u),o=_),d.lerp(u,1-Math.exp(-S*6)),a*=Math.exp(-S*9),l*=Math.exp(-S*8),h.copy(d),h.x+=Math.sin(c*71)*a*.22,h.y+=Math.sin(c*83+1)*a*.22,h.y-=Math.sin(p)*l*.5,h.z-=Math.cos(p)*l*.5,f&&!m&&(h.x+=Math.sin(c*.23)*.35,h.y+=Math.sin(c*.31)*.16),t.position.copy(h),t.rotation.set(-p,0,0)}}}const vc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class To{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const BR=new Jp(-1,1,1,-1,0,1);class kR extends Ot{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const HR=new kR;class nm{constructor(e){this._mesh=new ct(HR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,BR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class py extends To{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ga.clone(e.uniforms),this.material=new zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class zg extends To{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class GR extends To{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class VR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new pe);this._width=i.width,this._height=i.height,n=new Pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new py(vc),this.copyPass.material.blending=ls,this.timer=new Qw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zg!==void 0&&(o instanceof zg?i=!0:o instanceof GR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Yl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class WR extends To{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ga.clone(Yl.uniforms),this.material=new $x({name:Yl.name,uniforms:this.uniforms,vertexShader:Yl.vertexShader,fragmentShader:Yl.fragmentShader}),this._fsQuad=new nm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ap?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Cp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class XR extends To{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const YR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vo extends To{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new pe(e.x,e.y):new pe(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Pn(s,o,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Pn(s,o,{type:Cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Pn(s,o,{type:Cn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=YR;this.highPassUniforms=Ga.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ga.clone(vc.uniforms),this.blendMaterial=new zn({uniforms:this.copyUniforms,vertexShader:vc.vertexShader,fragmentShader:vc.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new nm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}vo.BlurDirectionX=new pe(1,0);vo.BlurDirectionY=new pe(0,1);const qR=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,$R=`
uniform sampler2D tDiffuse;
varying vec2 vUv;
void main() {
  vec4 seen = texture2D(tDiffuse, vUv);
  vec2 off = vUv - 0.5;
  float rim = 1.0 - smoothstep(0.18, 0.62, dot(off, off) * 1.35) * 0.62;
  gl_FragColor = vec4(seen.rgb * rim, seen.a);
}`;function KR(t,e,n){let i=null,r="",s="";const o=new pe,a=l=>{const c=new Pn(o.x,o.y,{type:Cn,samples:t.quality==="high"?4:0,stencilBuffer:!0}),u=new VR(l,c);return u.addPass(new XR(e,n)),u.addPass(new vo(new pe(o.x/2,o.y/2),.46,.55,.95)),u.addPass(new py(new zn({uniforms:{tDiffuse:{value:null}},vertexShader:qR,fragmentShader:$R}))),u.addPass(new WR),u};return{render(l){if(t.quality==="low"){l.render(e,n);return}if(l.getDrawingBufferSize(o),!i||r!==t.quality){if(i){for(const u of i.passes)u.dispose();i.dispose()}i=a(l),r=t.quality,s=""}const c=`${o.x}x${o.y}`;c!==s&&(s=c,i.setSize(o.x,o.y)),i.render()}}}const my=1,ZR=10;function JR(t,e){t.renderOrder=1,e.stencilWrite=!0,e.stencilRef=my,e.stencilFunc=wx,e.stencilZPass=y1}function QR(t,e){const n=new An;e.add(n);const i=Ja(t),r={blending:bn,transparent:!0,depthWrite:!1,depthTest:!1,stencilWrite:!0,stencilRef:my,stencilFunc:S1},s=new Bt(1,1),o=new _t().makeScale(1,-1,1),a=Array.from({length:ZR},()=>{const u=new St({...r}),d=new ct(s,u);d.matrixAutoUpdate=!1,d.frustumCulled=!1,d.renderOrder=-2;const h=new St({...r,map:i}),p=new ct(s,h);return p.renderOrder=-2,n.add(d,p),{mirror:d,sharp:u,streak:p,blur:h}}),l=new St({...r,map:i,color:16743728}),c=new ct(new Bt(3.4,8.5),l);return c.position.set(0,-1.9,-7.1),c.renderOrder=-2,n.add(c),{update(u,d,h,p){n.visible=t.quality!=="low",n.visible&&(l.opacity=.3*p,a.forEach((v,S)=>{const g=S<u.ingots.length?u.ingots[S]:null,f=g?1-g.y/7.5:0,m=g!==null&&f>0;if(v.mirror.visible=m,v.streak.visible=m,!g||!m)return;const _=d[S];_.updateMatrix();const{mirror:y,streak:E,sharp:w,blur:x}=v;y.geometry=_.geometry,y.matrix.multiplyMatrices(o,_.matrix);const M=g.metal===Zi?.12:g.state==="floor"?.55:1;w.color.copy(h[g.metal]),w.opacity=.26*f*M,x.color.copy(h[g.metal]),x.opacity=.5*f*M,E.position.set(g.x,-g.y-.35,g.z),E.scale.set(1.5,3.6,1)}))}}}const Bg=14,jR=new He(16777215);function eC(t,e){const n=new Ha(.8,1,64,1).rotateX(-Math.PI/2),i=n.getAttribute("position"),r=new Float32Array(i.count*3);for(let p=0;p<i.count;p+=1)r.fill(Math.hypot(i.getX(p),i.getZ(p))>.9?1:0,p*3,p*3+3);n.setAttribute("color",new ln(r,3));const s=[];for(let p=0;p<Bg;p+=1){const v=new St({vertexColors:!0,blending:bn,transparent:!0,depthWrite:!1,side:en}),S=new ct(n,v);S.visible=!1,e.add(S),s.push({mesh:S,material:v,age:1,seconds:1,size:1})}let o=0;const a=new _u(16777215,0,9,1.5);e.add(a);let l=0;const c=new St({map:Ja(t),blending:bn,transparent:!0,depthWrite:!1}),u=new ct(new Bt(1,1),c);u.visible=!1,e.add(u);let d=0,h=1;return{ring(p,v,S,g,f,m){const _=s[o];o=(o+1)%Bg,_.mesh.position.set(p,v,S),_.material.color.copy(g),_.age=0,_.size=f,_.seconds=m},flare(p,v,S,g,f){a.position.set(p,v,S),a.color.copy(g),l=t.reducedMotion?f*.3:f,u.position.set(p,v-.3,S),c.color.copy(g).lerp(jR,.35),d=t.reducedMotion?0:1,h=1.2+f*.015},clear(){l=0,d=0;for(const p of s)p.age=p.seconds},update(p,v){d=Math.max(0,d-p*7),u.visible=d>0,u.quaternion.copy(v.quaternion),u.scale.setScalar(h*(1.25-d*.25)),c.opacity=d*d*.6,l*=Math.exp(-p*11),a.intensity=l;for(const S of s){if(S.mesh.visible=S.age<S.seconds,!S.mesh.visible)continue;const g=S.age/S.seconds;S.mesh.scale.setScalar((t.reducedMotion?.7:.15+.85*(1-(1-g)*(1-g)))*S.size*.5),S.material.opacity=(1-g)*(t.reducedMotion?.5:.9),S.age+=p}}}}const tC=16,kg=.95,nC=3,Hg=.62;function iC(t,e,n){const i=[...Xt.map(_=>new He(_.hex)),new He(12731932)],r=[...Xt.map((_,y)=>fR(y)),hR()],s=Ja(t),o=ly(t),a=jb(t),l=new Ha(.93,1,56).rotateX(-Math.PI/2),c=new Ha(.93,1,48).rotateX(-Math.PI/2),u=new Ot;u.setAttribute("position",new ln(new Float32Array([-.36,0,0,.36,0,0,0,1,0]),3)),u.setAttribute("color",new ln(new Float32Array([1,1,1,1,1,1,0,0,0]),3));const d=new Bt(1,1).rotateX(-Math.PI/2),h={blending:bn,transparent:!0,depthWrite:!1},p=[];for(let _=0;_<tC;_+=1){const y=new Ei({color:2761504,roughness:.55,metalness:.3,bumpMap:n,bumpScale:.8,emissiveMap:o}),E=new ct(r[0],y);E.castShadow=!0;const w=new St({...h,vertexColors:!0,side:en,opacity:.4}),x=new ct(u,w),M=new St({...h,side:en}),I=new ct(l,M),P=new St({...h,side:en}),L=new ct(c,P),U=new St({...h,map:s}),F=new ct(d,U),b={mesh:E,material:y,streak:x,streakMaterial:w,ring:I,ringMaterial:M,mark:L,markMaterial:P,pool:F,poolMaterial:U};for(const k of[E,x,I,L,F])k.visible=!1,e.add(k);p.push(b)}const v=[];for(let _=0;_<nC;_+=1){const y=new _u(16777215,0,6,1.7);e.add(y),v.push(y)}const S=new He(16777215),g=new He(3806216);let f=0;const m=(_,y,E,w)=>{const x=i[y.metal],{mesh:M,material:I,streak:P,ring:L,pool:U}=_;M.geometry!==r[y.metal]&&(M.geometry=r[y.metal]),M.visible=y.y<14,M.position.set(y.x,y.y,y.z),I.emissive.copy(x);const F=y.metal===Zi;I.emissiveMap=F?a:o,I.roughness=F?.95:.55,I.emissiveIntensity=F?2.4:1.9;let b=0;if(F&&y.state==="falling")M.rotation.set(f*2.1+y.id,f*1.3,y.id);else if(y.state==="falling")M.rotation.set(-.45,Math.sin(f*3+y.id)*.3,Math.sin(f*2.3+y.id*2)*.22);else if(y.state==="floor"){b=Math.min(1,y.lain/.4),M.rotation.set(-.45-(Math.PI/2-.45)*b,0,y.id*1.3*b);const C=Math.min(1,y.lain/5);I.emissive.lerp(g,C*.75),I.emissiveIntensity=1.9-C*1.1}else M.rotation.set(y.flight*9,0,y.flight*7);const k=y.state==="falling";P.visible=k&&M.visible,P.visible&&(P.position.set(y.x,y.y+.1,y.z-.1),P.scale.set(1,1.1+E.speed*.55,1),_.streakMaterial.color.copy(x).multiplyScalar(F?.35:1));const W=y.hitAt-E.time;if(L.visible=k&&!F&&W<kg&&W>-uy*E.difficulty.window,_.mark.visible=L.visible&&w,L.visible){const C=Math.max(0,W/kg);L.position.set(y.spotX,tm,y.spotZ),L.scale.setScalar(Hg+C*1.7);const B=W<=fy*E.difficulty.window;_.ringMaterial.color.copy(x),B&&_.ringMaterial.color.lerp(S,.75),_.ringMaterial.opacity=B?1:(.3+(1-C)*.6)*(w?1:.5),_.mark.position.copy(L.position),_.mark.scale.setScalar(Hg),_.markMaterial.color.copy(x).lerp(S,.5),_.markMaterial.opacity=B?0:.55}const N=Math.max(0,1-y.y/9);U.visible=N>0,U.position.set(y.x,.085+y.id%7*.002,y.z+.12);const T=1.5+(1-N)*3;U.scale.set(T,1,T*1.35),_.poolMaterial.color.copy(x),_.poolMaterial.opacity=(.1+N*.5)*(1-b*.45)*(F?.3:1)};return{colors:i,meshes:p.map(_=>_.mesh),update(_,y){f+=_;const E=y.next();for(let x=0;x<p.length;x+=1){const M=p[x],I=x<y.ingots.length?y.ingots[x]:null;if(I)m(M,I,y,I===E);else for(const P of[M.mesh,M.streak,M.ring,M.mark,M.pool])P.visible=!1}const w=y.ingots.filter(x=>x.state!=="floor"&&x.metal!==Zi&&x.y<8).sort((x,M)=>x.y-M.y);v.forEach((x,M)=>{if(M>=w.length){x.intensity=0;return}x.color.copy(i[w[M].metal]),x.position.set(w[M].x,Math.max(.5,w[M].y-.25),w[M].z+.3),x.intensity=11*Math.max(.1,1-w[M].y/9)})}}}function im(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let u=0;u<t.length;++u){const d=t[u];let h=0,p=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==t[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(d.morphAttributes[v]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(n)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,u),c+=v}}if(n){let u=0;const d=[];for(let h=0;h<t.length;++h){const p=t[h].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+u);u+=t[h].attributes.position.count}l.setIndex(d)}for(const u in s){const d=Gg(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in o){const d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const p=[];for(let S=0;S<o[u].length;++S)p.push(o[u][S][h]);const v=Gg(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}}return l}function Gg(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const u=t[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=u.itemSize),n!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*n}const o=new e(s),a=new ln(o,n,i);let l=0;for(let c=0;c<t.length;++c){const u=t[c];if(u.isInterleavedBufferAttribute){const d=l/n;for(let h=0,p=u.count;h<p;h++)for(let v=0;v<n;v++){const S=u.getComponent(h,v);a.setComponent(h+d,v,S)}}else o.set(u.array,l);l+=u.count*n}return r!==void 0&&(a.gpuType=r),a}const xr=(t,e,n,i,r,s)=>Su(new tn(t,e,n).translate(i,r,s),.8),If=t=>im(t.map(e=>e.index?e.toNonIndexed():e));function rC(t){if(t>.86)return 1-Math.pow((t-.86)/.14,2);if(t<.12)return 0;const e=(t-.12)/.74;return e*e*(3-2*e)}function sC(t,e,n,i,r,s){const o=(S,g,f,m,_)=>{const y=new ct(S,g);return y.position.set(f,m,_),y.castShadow=!0,y.receiveShadow=!0,e.add(y),y},a=If([xr(1.5,.3,1.2,0,.15,0),xr(.75,.45,.75,0,.5,0),xr(.16,2.5,.2,-.6,1.4,0),xr(.16,2.5,.2,.6,1.4,0),xr(1.5,.24,.5,0,2.66,0)]),l=If([xr(.8,.55,.7,0,.28,0),Su(new _n(.11,.11,1.5,14).translate(0,1.2,0),1)]),c=new Ei({color:3809304,roughness:.8,bumpMap:n.bumpMap,bumpScale:1,emissive:12075802,emissiveIntensity:.55}),u=[-1,1].map(S=>(o(a,n,S*6.6,0,-4.6),o(xr(.5,.13,.42,0,0,0),c,S*6.6,.79,-4.6),{x:S*6.6,head:o(l,i,S*6.6,.86,-4.6)})),d=If([new kr(1.25,.13,10,48),new _n(.24,.24,.4,18).rotateX(Math.PI/2),...[0,1,2].map(S=>new tn(2.4,.13,.1).rotateZ(S*Math.PI/3))]),h=[-1,1].map(S=>(o(xr(.5,1.3,.4,0,0,0),n,S*7.6,.65,-10.1),{side:S,wheel:o(d,S<0?r:i,S*7.6,1.5,-9.75)})),p=new St({color:new He(2.2,1.5,.85)});for(const S of[-1,1])o(new Wp(.34,.24,20,1,!0),r,S*8.85,2.75,-1.5),o(new Ni(.13,14,10),p,S*8.85,2.6,-1.5).castShadow=!1,o(new tn(.5,.06,.06),n,S*9.1,2.88,-1.5);let v=0;return{update(S,g,f){const m=t.reducedMotion?.25:.95;for(const{head:_}of u)_.position.y=.86+rC(f)*m;if(f<v-.5&&!t.reducedMotion)for(const{x:_}of u)s(_,.88,-4.3);if(v=f,!t.reducedMotion)for(const{side:_,wheel:y}of h)y.rotation.z+=_*S*(.5+g*.9)}}}function oC(t,e,n){const i=Ja(t),r=ly(t),s=new St({color:328450,map:i,transparent:!0,depthWrite:!1,opacity:.9}),o=[new _n(1.02,1.14,.5,4,1).rotateY(Math.PI/4).toNonIndexed(),new tn(1.8,.12,1.8).translate(0,-.19,0)];o[0].computeVertexNormals();for(let p=0;p<4;p+=1){const v=p*Math.PI/2;for(const S of[-.45,0,.45])o.push(new tn(.12,.42,.12).translate(S,0,.78).rotateY(v));o.push(new _n(.13,.15,.5,14).translate(.77,.06,.77).rotateY(v))}const a=im(o.map(p=>Su(p,.9))),l=new tn(1.62,.12,.14),c=new Bt(1.36,1.36).rotateX(-Math.PI/2),u=new Bt(.9,1,1,1).rotateX(-Math.PI/2).translate(0,0,.5);u.setAttribute("color",new ln(new Float32Array([.1,.1,.1,.1,.1,.1,1,1,1,1,1,1]),3));const d=Xt.map((p,v)=>{const S=new He(p.hex),g=new An,f=new An;g.add(f),e.add(g);const m=(W,N,T)=>{const C=new ct(W,N);return C.position.y=T,C.castShadow=!0,C.receiveShadow=!0,f.add(C),C};m(a,n,.25);const _=n.clone();_.emissive=S.clone();for(let W=0;W<4;W+=1){const N=m(l,_,.55);N.position.x=W%2===0?0:(W-2)*.74,N.position.z=W%2===0?(W-1)*.74:0,N.rotation.y=W%2===0?0:Math.PI/2}const y=new Ei({color:1775124,roughness:1,bumpMap:n.bumpMap,bumpScale:2});m(c,y,.507).castShadow=!1;const E=dR(v),w=new Ei({color:1051658,emissive:S,emissiveIntensity:.5,emissiveMap:r,roughness:1,bumpMap:n.bumpMap,bumpScale:1}),x=m(E,w,.52);x.castShadow=!1,x.scale.set(1.18,1,1.18);const M=new Ei({color:1051658,emissive:S,emissiveIntensity:2,emissiveMap:r,roughness:.5,bumpMap:n.bumpMap,bumpScale:.6}),I=m(E,M,.54);I.castShadow=!1;const P=new St({map:i,color:S,blending:bn,transparent:!0,depthWrite:!1,opacity:.3}),L=new ct(new Bt(4.6,4.6).rotateX(-Math.PI/2),P);L.position.y=.012,g.add(L);const U=new ct(new Bt(3.3,3.3).rotateX(-Math.PI/2),s);U.position.y=.01,U.renderOrder=-1,g.add(U);const F=new _u(p.hex,4,5,1.8);F.position.set(0,.95,1),g.add(F);const b=new St({color:S,vertexColors:!0,blending:bn,transparent:!0,depthWrite:!1,opacity:0}),k=new ct(u,b);return k.position.y=.02,k.rotation.y=Math.atan2(p.x,p.z),e.add(k),{group:g,box:f,cavity:w,metal:I,rim:_,glow:P,lane:k,laneMaterial:b,light:F,color:S,lit:0,refused:0,faced:0,level:0,knocked:0,spoilt:0}});let h=0;return{setReach(p,v){d.forEach((S,g)=>{const{x:f,z:m}=Xt[g];S.group.position.set(f*p,0,m*v);const _=1.42;S.lane.position.set(f*_,.02,m*_),S.lane.scale.z=Math.abs(f)*p+Math.abs(m)*v-_-.86})},pour(p,v){d[p].lit=v?1.8:1,v&&(d[p].level=1)},refuse(p){d[p].refused=1},knock(p){d[p].knocked=1,d[p].lit=Math.max(d[p].lit,.7)},spoil(p){d[p].spoilt=1,d[p].refused=1},reset(){for(const p of d)p.lit=0,p.refused=0,p.level=0,p.knocked=0,p.spoilt=0},update(p,v,S){h+=p,d.forEach((g,f)=>{g.lit=Math.max(0,g.lit-p*2.6),g.refused=Math.max(0,g.refused-p*3),g.knocked=Math.max(0,g.knocked-p*4.5),g.spoilt=Math.max(0,g.spoilt-p*.9);const m=S[f]===bd-1?t.reducedMotion?.5:.45+.35*Math.sin(h*7):0,_=1-g.spoilt;g.faced+=((f===v?1:0)-g.faced)*(1-Math.exp(-p*30)),g.level+=(S[f]/bd-g.level)*(1-Math.exp(-p*9));const y=Math.max(.001,.35+g.level*.85);g.metal.visible=g.level>.04,g.metal.scale.set(y,1,y);const E=t.reducedMotion?g.lit*.4:g.lit;g.cavity.emissiveIntensity=(.85+g.faced*.6+E*1.6)*_,g.rim.emissiveIntensity=g.faced*.75+E*.7+m*.55,g.glow.opacity=(.2+g.faced*.2+g.level*.12+m*.15+E*.5)*(.25+_*.75),g.light.visible=t.quality!=="low",g.light.intensity=(3+g.faced*4+g.level*3+E*26)*(.2+_*.8),g.laneMaterial.opacity=g.faced*.42,g.box.rotation.z=t.reducedMotion?0:Math.sin(g.refused*34)*g.refused*.07;const w=t.reducedMotion?0:g.knocked*g.knocked*.28;g.box.position.set(Xt[f].x*w,0,Xt[f].z*w)})}}}const Vg=.95,aC='ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';function lC(t){const e=[],n=new V;let i=0,r=0;return{pop(s,o,a,l,c,u){e.length>7&&e.shift(),e.push({x:s,y:o,z:a,text:l,css:c,large:u,age:0})},hurt(){i=1},clear(){var o;e.length=0,i=0;const s=t.hud.canvas;(o=s.getContext("2d"))==null||o.clearRect(0,0,s.width,s.height)},draw(s,o,a,l){const c=t.hud.canvas,u=c.getContext("2d");if(!u)return;const d=c.width,h=c.height;r+=s,i=Math.max(0,i-s*2.2),u.clearRect(0,0,d,h);const p=t.reducedMotion?.75:.65+.35*Math.sin(r*6),v=Math.min(.6,(l>=2?.3*p:0)+(t.reducedMotion?0:i*.42));if(v>.01){const m=u.createRadialGradient(d/2,h/2,Math.min(d,h)*.36,d/2,h/2,Math.hypot(d,h)*.54);m.addColorStop(0,"rgba(210, 36, 20, 0)"),m.addColorStop(1,`rgba(210, 36, 20, ${v.toFixed(3)})`),u.fillStyle=m,u.fillRect(0,0,d,h)}const{free:S,shape:g}=a,f=g==="wide"?20:16;u.textAlign="center",u.textBaseline="middle",u.lineJoin="round";for(let m=e.length-1;m>=0;m-=1){const _=e[m];if(_.age+=s,_.age>=Vg){e.splice(m,1);continue}const y=_.age/Vg;n.set(_.x,_.y,_.z).project(o);const E=_.large?f*1.4:f;u.font=`800 ${Math.round(E)}px ${aC}`;const w=u.measureText(_.text).width/2+8,x=t.reducedMotion?0:(1-(1-y)*(1-y))*E*1.8,M=Math.min(S.right-w,Math.max(S.left+w,(n.x+1)/2*d)),I=Math.min(S.bottom-E,Math.max(S.top+E,(1-n.y)/2*h-x));u.globalAlpha=y<.6?1:(1-y)/.4,u.lineWidth=5,u.strokeStyle="rgba(14, 8, 6, 0.85)",u.strokeText(_.text,M,I),u.fillStyle=_.css,u.fillText(_.text,M,I)}u.globalAlpha=1}}}const yr=520;function cC(t,e){const n=new St({color:16777215,blending:bn,transparent:!0,depthWrite:!1}),i=new Ua(new tn(1,1,1),n,yr);i.frustumCulled=!1,i.count=0,e.add(i);const r=new Float32Array(yr*3),s=new Float32Array(yr*3),o=new Float32Array(yr),a=new Float32Array(yr),l=new Float32Array(yr*3);let c=0;const u=new Ut,d=new V,h=new He;return i.setColorAt(0,h),{burst(p,v,S,g,f,m,_,y,E){const w=t.quality==="high"?1:t.quality==="medium"?.65:.4,x=Math.max(1,Math.round(g*w));for(let M=0;M<x;M+=1){const I=c;c=(c+1)%yr;const P=.35+Math.random()*.9,L=Math.random()*Math.PI*2,U=Math.random()*2-1,F=Math.sqrt(1-U*U);r[I*3]=p,r[I*3+1]=v,r[I*3+2]=S,s[I*3]=m*P+Math.cos(L)*F*E*(.4+Math.random()),s[I*3+1]=_*P+U*E*(.4+Math.random()),s[I*3+2]=y*P+Math.sin(L)*F*E*(.4+Math.random()),a[I]=.3+Math.random()*.55,o[I]=a[I];const b=Math.random()*.6;l[I*3]=f.r+b,l[I*3+1]=f.g+b*.8,l[I*3+2]=f.b+b*.5}},clear(){o.fill(0),i.count=0},update(p){let v=0;for(let S=0;S<yr;S+=1){if(o[S]<=0||(o[S]-=p,o[S]<=0))continue;s[S*3+1]-=13*p;for(let m=0;m<3;m+=1)r[S*3+m]+=s[S*3+m]*p;r[S*3+1]<.03&&s[S*3+1]<0&&(r[S*3+1]=.03,s[S*3+1]*=-.4,s[S*3]*=.6,s[S*3+2]*=.6);const g=o[S]/a[S];d.set(s[S*3],s[S*3+1],s[S*3+2]);const f=d.length();u.position.set(r[S*3],r[S*3+1],r[S*3+2]),d.add(u.position),u.lookAt(d),u.scale.set(.03*g+.008,.03*g+.008,.05+f*.045),u.updateMatrix(),i.setMatrixAt(v,u.matrix),i.setColorAt(v,h.setRGB(l[S*3]*g*2.4,l[S*3+1]*g*2.4,l[S*3+2]*g*2.4)),v+=1}i.count=v,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}}}function uC(t){const e=new Gp,n=(o,a,l)=>{const c=new St({side:en});return c.color.setRGB(o,a,l),c};e.add(new ct(new Ni(20,24,12),n(.05,.04,.045)));const i=(o,a,l,c,u,d)=>{const h=new ct(new Bt(c,u),d);h.position.set(o,a,l),h.lookAt(0,0,0),e.add(h)};i(0,3,-14,9,6,n(7,2.6,.7)),i(3,15,4,8,5,n(2.6,2.4,2.3)),i(-14,7,4,3,9,n(.7,.9,1.5)),i(13,6,8,3,8,n(1.6,.9,.5));const r=new Va(t.renderer),s=r.fromScene(e,.04).texture;return r.dispose(),s}function fC(t,e){e.background=new He(722951),e.fog=new Hp(1708300,15,44),e.environment=uC(t),e.environmentIntensity=.55;const n=(J,ce,ze,Ne,Ue)=>new Ei({map:J.map,bumpMap:J.relief,bumpScale:Ue,roughnessMap:J.relief,color:ce,roughness:ze,metalness:Ne}),i=Td(t,41,!1),r=Td(t,73,!0),s=n(i,6709340,.9,.6,1.6),o=n(r,12173512,.55,.95,1.4),a=n(r,11041082,.6,.85,1),l=(J,ce,ze,Ne,Ue,We=!0)=>{const ne=new ct(J,ce);return ne.position.set(ze,Ne,Ue),ne.castShadow=We,ne.receiveShadow=!0,e.add(ne),ne},c=Qb(t),u=n(c,16777215,.64,.4,1.5),d=l(new Bt(36,36),u,0,0,0,!1);d.rotation.x=-Math.PI/2,JR(d,u);const h=l(new _n(1.3,1.36,.07,56),s,0,.035,0,!1);h.receiveShadow=!0;const p=l(new Bt(3.7,3.7),new Ei({map:rR(t),bumpMap:c.relief,bumpScale:1,roughness:.75,transparent:!0,depthWrite:!1}),0,.006,0,!1);p.rotation.x=-Math.PI/2,p.renderOrder=-1;const v=l(new kr(1.3,.045,10,72),a,0,.07,0,!1);v.rotation.x=Math.PI/2;const S=Rf(t,9,4),g=Rf(t,9,4),f=-10.5;l(new Bt(36,16),n(S,16777215,1,0,3),0,8,f,!1);for(const J of[-1,1]){const ce=l(new Bt(36,16),n(g,14209228,1,0,3),J*13.5,8,0,!1);ce.rotation.y=-J*Math.PI/2}const m=l(new _n(2.5,3.1,9,28),n(Rf(t,5,2),15259856,1,0,3),0,4.5,f+.2);m.castShadow=!1;for(const J of[.6,3.6,6.4]){const ce=l(new kr(3.05-J*.065,.13,8,48),s,0,J,f+.2);ce.rotation.x=Math.PI/2}const _=new Oa;_.moveTo(-1,0).lineTo(-1,1).absarc(0,1,1,Math.PI,0,!0).lineTo(1,0).closePath();const y=eR(t);y.repeat.set(.5,.5),y.offset.set(.5,0);const E=new St({map:y}),w=l(new vu(_,24),E,0,.85,f+3.32,!1);w.receiveShadow=!1;const x=new Oa;x.moveTo(-1.3,-.15).lineTo(-1.3,1).absarc(0,1,1.3,Math.PI,0,!0).lineTo(1.3,-.15).closePath();const M=new yd;M.moveTo(-1,0).lineTo(-1,1).absarc(0,1,1,Math.PI,0,!0).lineTo(1,0).closePath(),x.holes.push(M),l(new gu(x,{depth:.6,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2,curveSegments:24}),s,0,.85,f+2.95);const I=new _u(16750152,34,18,1.4);I.position.set(0,3,f+4),e.add(I);const P=[new tn(.72,14,.14).translate(0,7,.28),new tn(.72,14,.14).translate(0,7,-.28),new tn(.16,14,.5).translate(0,7,0),new tn(1.3,.3,1.3).translate(0,.15,0)];for(let J=0;J<12;J+=1)for(const ce of[-.26,.26])P.push(new _n(.05,.05,.04,8).rotateX(Math.PI/2).translate(ce,.6+J*.5,.36));const L=im(P.map(J=>Su(J,.6)));for(const J of[-1,1]){for(const ze of[-8.4,-1.5])l(L,s,J*9.4,0,ze);const ce=l(new _n(.26,.26,12,16),a,J*4.8,6,f+.45);ce.castShadow=!1;for(const ze of[2.4,6.2])l(new _n(.36,.36,.22,16),s,J*4.8,ze,f+.45,!1)}const U=Ai(3),F=new Ua(new tn(1.05,.26,.42),o,80),b=new Ut;let k=0;for(const[J,ce]of[[-9.6,-5.6],[9.7,-5.4],[-10.6,2.4],[10.8,1.2]])for(let ze=0;ze<4;ze+=1)for(let Ne=0;Ne<6-ze;Ne+=1){const Ue=ze%2===0,We=(Ne-(5-ze)/2)*.5;b.position.set(J+(Ue?0:We),.14+ze*.27,ce+(Ue?We:0)),b.rotation.set(0,(Ue?0:Math.PI/2)+(U()-.5)*.12,0),b.updateMatrix(),F.setMatrixAt(k,b.matrix),k+=1}F.count=k,F.castShadow=!0,F.receiveShadow=!0,e.add(F);const W=Ja(t),N=new Ua(new Bt(1,1).rotateX(-Math.PI/2),new St({color:328450,map:W,transparent:!0,depthWrite:!1,opacity:.8}),16);N.renderOrder=-1;const T=[[0,f+.2,10],[-9.4,-8.4,3.4],[9.4,-8.4,3.4],[-9.4,-1.5,3.4],[9.4,-1.5,3.4],[-6.6,-4.6,4],[6.6,-4.6,4],[-9.6,-5.6,5],[9.7,-5.4,5],[-10.6,2.4,5],[10.8,1.2,5],[0,0,4.4]];T.forEach(([J,ce,ze],Ne)=>{b.position.set(J,.004,ce),b.rotation.set(0,0,0),b.scale.set(ze,1,ze),b.updateMatrix(),N.setMatrixAt(Ne,b.matrix)}),N.count=T.length,e.add(N);const C=new Kx(16769740,1840660,.7);e.add(C);const B=new Kc(16770767,2.5);B.position.set(3.5,13,5.5),B.castShadow=!0;const z=t.quality==="high"?2048:1024;B.shadow.mapSize.set(z,z),B.shadow.camera.left=-11,B.shadow.camera.right=11,B.shadow.camera.top=9,B.shadow.camera.bottom=-9,B.shadow.camera.near=2,B.shadow.camera.far=30,B.shadow.bias=-6e-4,B.shadow.normalBias=.03,e.add(B);const D=new Kc(9416944,.8);D.position.set(-9,5,3),e.add(D);const oe=new $w(16773341,90,14,.3,.7,1.7);oe.position.set(-1.5,7.5,6),oe.target.position.set(0,1.1,0),e.add(oe,oe.target);let q=0,ae=0,ue=0,de=1;return{iron:s,steel:o,brass:a,get fire(){return de},surge(){ae=1},update(J,ce,ze){q+=J,ue+=((ze?1:0)-ue)*(1-Math.exp(-J*3)),B.intensity=2.5-ue*1.5,oe.intensity=90-ue*45,C.intensity=.7-ue*.25,ae=Math.max(0,ae-J*.9);const Ne=ae*ae*(t.reducedMotion?.35:1),Ue=t.reducedMotion?0:Math.sin(q*9.7)*.05+Math.sin(q*23.1)*.035;E.color.setScalar(1.15+ce*.7+Ue+Ne*2.2),de=(.9+ce*.5+Ue+Ne)*(1-ue*.35),y.offset.y=t.reducedMotion?0:(Math.sin(q*2.3)+1)*.02,I.intensity=(28+ce*30+Ue*80+Ne*190)*(1-ue*.4)}}}const Wg="best",Xg="finished",Yg="played",Df="ricocheted",Sr="#fff0dc",Go=t=>t.toLocaleString("en-US");function hC(t){const e=new Gp,n=fC(t,e),i=oC(t,e,n.iron),r=OR(t,e,n.steel),s=iC(t,e,n.iron.bumpMap),o=cC(t,e),a=eC(t,e),l=aR(t,e),c=QR(t,e),u=zR(),d=lC(t),h=uR(t),p=Jb(),{camera:v}=u,S=KR(t,e,v),g=new He(12735004),f=sC(t,e,n.iron,n.steel,n.brass,(z,D,oe)=>o.burst(z,D,oe,7,g,0,1.6,.6,1.5)),m=z=>Math.atan2(Xt[z].x,Xt[z].z),_=new He(16773340),y=new He(6969936);let E=0,w=!1,x=!1,M=0,I="keyboard",P=1,L=0;const U=z=>z===2&&t.store.get(Df)!==!0?`Heat 2. For triple points, face the opposite mould and ${I==="touch"?"tap Ricochet":I==="gamepad"?"press B":"right-click or press G"}.`:z===jp?`Heat ${z}. They come in pairs now.`:z===go?`Heat ${z}. Black slag falls too. Let it pass.`:z===em?`Heat ${z}. Threes now. Take the lowest first.`:`Heat ${z}. Faster.`,F=z=>({heated(D){n.surge(),o.burst(0,1.8,-7,60,s.colors[0],0,6,5,3.4),!z&&(h.heat(D),t.hud.say(U(D),D===2?5:2.4))},dropped(D){z||h.drop(D)},hit(D,oe,q){const ae=s.colors[D.metal],ue=D.metal===Zi,de=D.perfect||D.banked,{x:J,z:ce}=Xt[oe];if(r.swing(Math.atan2(D.x,D.z),ae),o.burst(D.x,D.y,D.z,de?46:26,ue?y:ae,J*6,3.4,ce*6,de?4.2:3),a.ring(D.x,D.y,D.z,ue?y:ae,de?4.4:2.8,.32),a.flare(D.x,D.y+.4,D.z+.6,ue?y:ae,de?58:36),t.reducedMotion||u.punch(de?.5:.22),de&&!ue&&o.burst(D.x,D.y,D.z,12,_,0,2,0,5),!z){if(ue){h.slag(),t.reducedMotion||u.shake(.5),d.pop(D.x,D.y+.5,D.z,"Slag",Sr,!1);return}h.hit(de,Xt[oe].x*2),t.reducedMotion||u.shake(de?.34:.18),(q||D.perfect)&&d.pop(D.x,D.y+.5,D.z,q?"Pair":"Perfect",Sr,!1)}},whiffed(D,oe){r.swing(null,y),!z&&(h.whiff(),D!==null&&d.pop(0,2.3,0,D<0?"Too late":oe?"Too early: wait for white":"Too early",Sr,!1))},bounced(D,oe){const q=s.colors[D.metal];i.knock(oe),o.burst(D.x,D.y,D.z,34,q,-Xt[oe].x*4,4.5,-Xt[oe].z*4,3),o.burst(D.x,D.y,D.z,10,_,0,3,0,4),a.ring(D.x,D.y,D.z,q,3.6,.34),a.flare(D.x,D.y+.6,D.z+.5,q,50),!z&&(h.bounce(D.x),t.reducedMotion||u.shake(.26))},poured(D,oe,q){const{x:ae,z:ue,css:de}=Xt[D.metal],J=s.colors[D.metal],ce=q||D.banked;i.pour(D.metal,q),l.steam(D.x,.8,D.z,q?12:5,J,q?2.1:1.4),o.burst(D.x,.7,D.z,ce?60:22,J,ae*.5,4.2,ue*.5,ce?3.6:1.9),a.ring(D.x,.62,D.z,J,q?6.4:D.banked?4.6:3,q?.55:.36),!z&&(h.pour(b.streak,D.x),q&&h.casting(),d.pop(D.x,1.1,D.z,`${D.banked?"Ricochet ":q?"Casting ":""}+${Go(oe)}`,de,ce),D.banked&&t.store.get(Df)!==!0&&t.store.set(Df,!0),!(b.score<=E)&&(t.store.set(Wg,b.score),!(w||E===0)&&(w=!0,t.hud.say("New best. Keep it going.",2.5))))},refused(D){i.refuse(D.target),o.burst(D.x,.8,D.z,16,y,0,3,0,2.6),!z&&(h.refuse(D.x),d.pop(D.x,1.1,D.z,"Wrong mould",Sr,!1))},spoiled(D,oe){i.spoil(D.target),l.steam(D.x,.7,D.z,10,y,2),o.burst(D.x,.7,D.z,40,y,0,4,0,3),a.ring(D.x,.62,D.z,y,4,.45),!z&&(h.spoil(D.x),d.pop(D.x,1.1,D.z,oe>0?"Casting spoiled":"Slag in the mould",Sr,!1))},crumbled(D){l.steam(D.x,.3,D.z,3,y,1.1),o.burst(D.x,.35,D.z,26,y,0,1.6,0,2.2),a.ring(D.x,.12,D.z,y,1.9,.3),z||h.crumble(D.x)},floored(D,oe){const q=s.colors[D.metal];o.burst(D.x,.2,D.z,34,q,0,2.6,0,3.4),a.ring(D.x,.1,D.z,q,5.5,.5),l.scorch(D.toX,D.toZ),l.steam(D.toX,.3,D.toZ,9,q,1.8),!z&&(h.floor(oe,D.x),d.hurt(),t.reducedMotion||u.shake(.8),oe===2&&t.hud.say("Two on the floor. One more ends the run.",3))},cleared(D,oe){const q=s.colors[D.metal];o.burst(D.x,.3,D.z,60,q,0,8,0,1.6),o.burst(D.x,.3,D.z,20,_,0,6,0,2.4),a.ring(D.x,.1,D.z,_,5,.55),!z&&(l.steam(D.x,.3,D.z,8,_,1.6),h.clear(),d.pop(D.x,.8,D.z,"Cleared",Sr,!0),t.hud.say(oe===0?"The floor is clear.":"One off the floor.",2))},snuffed(D){o.burst(D.x,D.y,D.z,14,s.colors[D.metal],0,0,0,2.4)},failed(){if(z)return;h.fail();const D=Math.floor(b.time/60),oe=String(Math.floor(b.time%60)).padStart(2,"0"),q=Xt[b.lostMetal].name;E=Math.max(E,b.score),t.store.set(Yg,!0);const ae=Math.max(Number(t.store.get(Xg))||0,b.score);t.store.set(Xg,ae);const ue=E>ae?` Your best is still ${Go(E)}, from a run you left early.`:"";t.end({won:!1,title:"The floor is full",reason:`Three ingots on the floor. The last was ${q}, ${b.lostBy==="missed"?"and the shield missed it":"sent to the wrong mould"}.${ue}`,results:[{label:"Ingots poured",value:String(b.poured)},{label:"Perfect hits",value:String(b.perfects)},{label:"Ricochets",value:String(b.ricochets)},{label:"Best streak",value:String(b.bestStreak)},{label:"Heat reached",value:String(b.heat)},{label:"Time",value:`${D}:${oe}`}]})}});let b=Wl(F(!1)),k=Wl(F(!0)),W=0;const N=(z,D,oe,q)=>{u.update(z,t.hud.layout(),q,t.reducedMotion),D.reachX=u.reachX,D.reachZ=u.reachZ,i.setReach(u.reachX,u.reachZ),i.update(z,oe,D.filled);const ae=D.failing>0||D.over,ue=ae?null:D.next();if(r.update(z,m(oe),ae?1:0,ue?Math.min(1,Math.max(0,(ue.y-2.5)/5)):0),s.update(z,D),n.update(z,M,ae),f.update(z,q?1:D.speed,h.phase),l.update(z,M,v),c.update(D,s.meshes,s.colors,n.fire),z>0)for(const de of D.ingots)de.banked&&de.state==="batted"&&o.burst(de.x,de.y,de.z,2,s.colors[de.metal],0,0,0,.7);o.update(z),a.update(z,v)},T=z=>z.device==="touch"?"Drag on the left to face the mould of the same colour. Tap Swing as the ring closes.":z.device==="gamepad"?"Face the mould of the same colour with the left stick. Press A as the ring closes.":"Face the mould of the same colour with the arrow keys or the mouse. Click or press Space as the ring closes.",C=()=>{const{hud:z}=t,D=w?"New best: keep it going":E>0?`Beat ${Go(E)}`:"Match the mould";z.objective(b.onFloor>0?"Casting by ricochet clears one":D),L!==b.heat&&(z.meter("heat","",null),L=b.heat),z.meter("heat",`Heat ${b.heat}`,Dg(b.time,b.difficulty)),z.counter("floor","On floor",`${b.onFloor} / ${Qo}`),z.counter("streak","Multiplier",`x${P}`),z.counter("best","Best",Go(Math.max(E,b.score))),z.counter("score","Score",Go(b.score))},B=()=>{const z=Cd(b.streak);z!==P&&(z>P?(h.step(z),a.ring(0,.12,0,_,5.4,.5),d.pop(0,2.6,0,`x${z}`,Sr,!0)):d.pop(0,2.6,0,"Streak lost",Sr,!1),P=z)};return{scene:e,camera:v,render(z){S.render(z)},start(z){b=Wl(F(!1),hy(z.difficulty)),E=Number(t.store.get(Wg))||0,w=!1,x=!0,P=1,L=0,M=0,p.reset(),r.reset(),i.reset(),o.clear(),a.clear(),l.clear(),d.clear(),h.begin()},update(z,D){if(I=D.device,x&&(x=!1,t.store.get(Yg)!==!0?t.hud.say(T(D),5):b.heat>=go&&t.hud.say(`Heat ${b.heat} already. Let the black slag pass.`,3)),p.update(z,D),D.pressed("secondary")||D.pressed("dash")?b.swing(p.mould,!0):(D.pressed("primary")||D.pressed("jump"))&&b.swing(p.mould,!1),b.update(z),M=Math.max(M,1-1/(1+(b.heat-1+Dg(b.time,b.difficulty))*.14)),N(z,b,p.mould,!1),b.over){d.clear();return}B(),C(),d.draw(z,v,t.hud.layout(),b.onFloor),h.update(b.speed,b.failing<=0,b.onFloor/Qo)},idle(z){if(b.over){for(const D of b.ingots)D.state==="floor"&&(D.lain+=z);N(z,b,p.mould,!0)}else{const D=k.next(),oe=D!==null&&D.id%4===0;D&&D.hitAt-k.time<.5&&(W=oe?dy(D.metal):D.metal),D&&k.time>=D.hitAt-.02&&k.swing(W,oe),k.time>40&&(k=Wl(F(!0))),k.update(z),N(z,k,W,!0)}h.update(1,!1,0)},snapshot(){return{score:b.score,progress:M,health:Math.max(0,1-b.onFloor/Qo),stats:{heat:b.heat,speed:Math.round(b.speed*100)/100,lives:Math.max(0,Qo-b.onFloor),multiplier:Cd(b.streak),streak:b.streak,bestStreak:b.bestStreak,poured:b.poured,perfects:b.perfects,castings:b.castings,ricochets:b.ricochets,spoils:b.spoils,facing:p.mould}}}}}const dC={title:"Ricochet Foundry",tagline:"Match the metal. Swing on the ring.",briefing:"Bat each falling ingot into the mould of its own colour: face the mould and swing as the ring closes. They come faster, in pairs, then in threes. Three ingots on the floor end the run.",theme:{accent:"#ff7d3a",ink:"#f7ebdf",surface:"#120b08"},actions:{primary:"Swing",secondary:"Ricochet"},options:[{id:"difficulty",label:"Level",choices:yR}],setup:hC},pC=["primary","secondary","jump","dash","use"],qg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],$g={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},ql={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},mC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Uf=56,gC=.16;class vC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Uf);this.stickVector={x:s/a*(l/Uf),y:-o/a*(l/Uf)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of n)ql[v]&&a.add(ql[v]);for(const v of this.tapped)ql[v]&&a.add(ql[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const v of l){if(!v||!v.connected)continue;const S=E=>Math.abs(v.axes[E]??0)>gC?v.axes[E]:0,g=S(0),f=S(1),m=S(2),_=S(3);let y=g!==0||f!==0||m!==0||_!==0;i+=g,r-=f,s+=m*2.6*e,o-=_*1.8*e;for(const[E,w]of Object.entries(mC))(h=v.buttons[Number(E)])!=null&&h.pressed&&(a.add(w),y=!0);(p=v.buttons[9])!=null&&p.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const _C=[],Ff={items:_C},Kg=Ff==null?void 0:Ff.items,rm=(Array.isArray(Kg)?Kg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),xC=new Set(rm.map(t=>t.id)),Zg=rm.some(t=>t.kind==="coin"),$l={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},yC={low:1,medium:1.5,high:2},SC={low:1e6,medium:16e5,high:16e5},Pd=new Set,wn=t=>(t&&Pd.size<4e3&&Pd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...Pd],writable:!1,configurable:!1});function Le(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function MC(t,e){var Se;await Vy();let n={...$l},i={},r=0;try{const G=JSON.parse(hn.loadSaved()||"{}");if(G&&typeof G=="object"){const j=G.settings||{};n={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):$l.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):$l.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:$l.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},G.store&&typeof G.store=="object"&&(i=G.store),typeof G.best=="number"&&Number.isFinite(G.best)&&(r=Math.max(0,Math.floor(G.best)))}}catch{}const s=()=>hn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Le("canvas",{id:"toki-view",tabindex:0}),u=Le("canvas",{id:"toki-hud-canvas"}),d=Le("div",{class:"toki-objective"}),h=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),v=Le("div",{class:"toki-say",role:"status"}),S=Le("div",{class:"toki-crosshair",hidden:!0}),g=Le("div",{class:"toki-say-room"},[v]),f=Le("div",{id:"toki-hud"},[d,h,p,g,S]),m=Le("div",{class:"toki-safe"}),_=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),y=Le("div",{class:"toki-touch-buttons",hidden:!0}),E=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>$e()}),w=Le("div",{id:"toki-screen",hidden:!0}),x=Le("div",{id:"toki-shell"},[c,u,f,_,y,E,w,m]);x.style.setProperty("--accent",t.theme.accent),x.style.setProperty("--ink",t.theme.ink),x.style.setProperty("--surface",t.theme.surface),e.replaceChildren(x),document.title=t.title;const M=new qb({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=n.quality!=="low",M.shadowMap.type=dx,M.toneMapping=pu,M.info.autoReset=!1;let I=1,P=0,L=!1;const U=()=>{const G=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(SC[n.quality]/G),fe=Math.min(window.devicePixelRatio||1,yC[n.quality],j)*I;Math.abs(fe-M.getPixelRatio())>.01&&M.setPixelRatio(fe)};U();const F=new AudioContext,b=F.createGain(),k=F.createAnalyser();k.fftSize=512,b.gain.value=n.volume,b.connect(k),k.connect(F.destination);const W=new Float32Array(k.fftSize);let N=0;const T=new Map,C=new Map;let B=0,z=null,D=!1;const oe=[],q=()=>{const G=x.getBoundingClientRect(),j=e.clientWidth||1,fe=e.clientHeight||1,$=ti=>{const ui=ti.getBoundingClientRect();return ui.width<1||ui.height<1?null:Object.freeze({left:Math.floor(ui.left-G.left),top:Math.floor(ui.top-G.top),right:Math.ceil(ui.right-G.left),bottom:Math.ceil(ui.bottom-G.top)})},ge=window.getComputedStyle(m),Be=ti=>Math.max(0,Math.round(parseFloat(ti)||0)),ye=Object.freeze({top:Be(ge.paddingTop),right:Be(ge.paddingRight),bottom:Be(ge.paddingBottom),left:Be(ge.paddingLeft)}),tt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),wt=$(d),Rt=$(h),Ht=$(p),Sn=$(g),Vn=$(y),Hi=$(E);let bi=ye.left,Gt=ye.top,Wn=j-ye.right,ci=fe-ye.bottom;for(const ti of[wt,Hi,Ht,Rt,Sn])ti&&(ti.top+ti.bottom<fe?Gt=Math.max(Gt,ti.bottom):ci=Math.min(ci,ti.top));return Vn&&Vn.top<ci&&Vn.bottom>Gt&&((Vn.left-bi)*(ci-Gt)>=(Wn-bi)*(Vn.top-Gt)?Wn=Math.min(Wn,Vn.left):ci=Vn.top),Wn=Math.max(bi,Wn),ci=Math.max(Gt,ci),Object.freeze({width:j,height:fe,shape:tt==="upright"||tt==="short"?tt:"wide",touch:!E.hidden,inset:ye,objective:wt,meters:Rt,counters:Ht,say:Sn,actions:Vn,pause:Hi,free:Object.freeze({left:bi,top:Gt,right:Wn,bottom:ci})})},ae={layout(){return z??(z=q())},onLayout(G){typeof G=="function"&&oe.length<8&&oe.push(G)},objective(G){d.textContent!==G&&(z=null),d.textContent=wn(G),d.hidden=!G},meter(G,j,fe){let $=T.get(G);if(fe===null){$==null||$.row.remove(),T.delete(G),z=null;return}if(!$){z=null;const ge=Le("div",{class:"toki-meter-fill"}),Be=Le("div",{class:"toki-meter"},[Le("span",{text:wn(j)}),Le("div",{class:"toki-meter-track"},[ge])]);h.append(Be),$={row:Be,fill:ge},T.set(G,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(G,j,fe){let $=C.get(G);if(fe===null){$==null||$.row.remove(),C.delete(G),z=null;return}if(!$){z=null;const ge=Le("strong"),Be=Le("div",{class:"toki-counter"},[Le("span",{text:wn(j)}),ge]);p.append(Be),$={row:Be,value:ge},C.set(G,$)}$.value.textContent!==fe&&(($.value.textContent||"").length!==fe.length&&(z=null),$.value.textContent=wn(fe))},say(G,j=4){v.textContent=wn(G),v.hidden=!G,z=null,window.clearTimeout(B),G&&(B=window.setTimeout(()=>{v.hidden=!0,z=null},j*1e3))},crosshair(G){S.hidden=!G},canvas:u},ue=()=>{var G;ae.objective("");for(const j of[...T.keys()])ae.meter(j,"",null);for(const j of[...C.keys()])ae.counter(j,"",null);ae.say(""),ae.crosshair(!1),(G=u.getContext("2d"))==null||G.clearRect(0,0,u.width,u.height)};let de=a?"preview":"title",J=!1,ce={title:"",reason:"",results:[],newBest:!1};const ze=(G,j)=>typeof G=="string"||typeof G=="number"?String(G).replace(/\s+/g," ").trim().slice(0,j):"",Ne={renderer:M,audio:{ctx:F,out:b},hud:ae,owns:G=>xC.has(G)&&hn.owns(G),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(G,j){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(G))),fe.height=Math.max(1,Math.min(4096,Math.floor(j))),fe},end(G){if(de!=="playing")return;de="ended",J=!!(G!=null&&G.won),We.releaseAll(),ve();const j=Math.max(0,Math.floor(me.snapshot().score||0)),fe=(Array.isArray(G==null?void 0:G.results)?G.results:[]).slice(0,6).map(ge=>({label:ze(ge==null?void 0:ge.label,24),value:ze(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),$=j>r;$&&(r=j,s()),ce={title:ze(G==null?void 0:G.title,40),reason:ze(G==null?void 0:G.reason,160),results:fe,newBest:$},hn.gameOver(j,J),he("ended")},store:{get:G=>i[G],set(G,j){G.length>32||Object.keys(i).length>=16&&!(G in i)||(i[G]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const G=(o.get("preview")||"").split(",").filter(Boolean);hn.setOwnedForPreview(G),f.hidden=!0;const j=new Gp;j.background=new He(1645345),j.add(new Kx(14673663,2105898,1.1));const fe=new Kc(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,j.add(fe);const $=new Kc(10467327,1.2);$.position.set(-4,2,-3),j.add($);const ge=new ct(new mu(1.6,48),new Ei({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,j.add(ge);const Be=t.preview?t.preview(Ne,G):new An,ye=new qr().setFromObject(Be),tt=ye.getSize(new V),wt=ye.getCenter(new V),Rt=1.5/Math.max(tt.x,tt.y,tt.z,.001),Ht=new An;Be.position.sub(wt),Ht.add(Be),Ht.scale.setScalar(Rt),Ht.position.y=tt.y*Rt/2+.02,j.add(Ht);const Sn=new Un(38,1,.1,50);Sn.position.set(2.1,1.5,2.6),Sn.lookAt(0,.7,0);const Vn=()=>{const Gt=e.clientWidth||1,Wn=e.clientHeight||1;M.setSize(Gt,Wn,!1),Sn.aspect=Gt/Wn,Sn.updateProjectionMatrix()};new ResizeObserver(Vn).observe(e),Vn();let Hi=0;const bi=Gt=>{l||(Ht.rotation.y=Gt*6e-4),M.info.reset(),M.render(j,Sn),Hi+=1,hn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Hi,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,look:Jl,audioPeak:0,camera:[Sn.position.x,Sn.position.y,Sn.position.z],yaw:0,pitch:0,device:"keyboard"}),Hi===3&&hn.ready(),window.requestAnimationFrame(bi)};window.requestAnimationFrame(bi);return}const Ue=pC.filter(G=>typeof t.actions[G]=="string"),We=new vC({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{de==="playing"?$e():de==="paused"&&qe==="pause"&&et()},onTouch:()=>{pt=!0,be()},onStick:G=>{_.hidden=!G,G&&(_.style.left=`${G.x}px`,_.style.top=`${G.y}px`,_.firstElementChild.style.transform=`translate(${G.dx}px, ${G.dy}px)`)}});for(const G of Ue){const j=Le("button",{type:"button",class:`toki-touch toki-touch-${G}`,text:wn(t.actions[G])}),fe=$=>ge=>{ge.preventDefault(),We.setTouchAction(G,$)};j.addEventListener("pointerdown",fe(!0));for(const $ of["pointerup","pointercancel","pointerleave"])j.addEventListener($,fe(!1));y.append(j)}let ne=!1;const Me=()=>{var G;if(We.device==="keyboard")try{const j=c.requestPointerLock();(G=j==null?void 0:j.catch)==null||G.call(j,()=>{})}catch{}},ve=()=>{document.pointerLockElement&&document.exitPointerLock(),ne=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ne=!0:ne&&de==="playing"&&(ne=!1,$e())}),document.addEventListener("visibilitychange",()=>{document.hidden&&de==="playing"&&$e()}),c.addEventListener("pointerdown",G=>{window.focus(),de==="playing"&&G.pointerType==="mouse"&&Me()});const me=t.setup(Ne),Ee={};for(const G of t.options||[])Ee[G.id]=((Se=G.choices[0])==null?void 0:Se.id)??"";let Ye=0,Pe=0;const Ze=()=>{ue(),We.releaseAll(),me.start({...Ee}),Ye=0,Pe=0,N=0,de="playing",he(null),F.resume(),hn.gameplayStart(),Me(),L=!1,P=0},$e=()=>{de==="playing"&&(de="paused",We.releaseAll(),ve(),F.suspend(),he("pause"))},et=()=>{de==="paused"&&(de="playing",he(null),F.resume(),Me())},X=()=>{ue(),de="title",F.resume(),he("title")};hn.onPause(()=>$e()),hn.onContinue(()=>{de!=="ended"||J||!Zg||!me.resume||(We.releaseAll(),me.resume(),de="playing",he(null),F.resume())}),window.addEventListener("keydown",G=>{G.code!=="Enter"||G.repeat||qe!=="title"&&qe!=="ended"&&qe!=="pause"||(G.preventDefault(),qe==="pause"?et():Ze())});const Mt=G=>{var j;G&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&G.focus({preventScroll:!0})};let qe=null,pt=!1;function be(){const G=pt&&qe===null;y.hidden===G&&(z=null,D=!0),y.hidden=!G,E.hidden=!G}let gt="title";const Fe=(G,j,fe,$=!1)=>Le("button",{id:G,type:"button",class:$?"toki-button toki-primary":"toki-button",text:j,onclick:fe}),Ke=(G,j,fe,$)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:G}),Le("div",{class:"toki-segmented",role:"group","aria-label":G},j.map(ge=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===ge.id),text:ge.label,onclick:()=>{$(ge.id),he(qe)}})))]),O=(G,j,fe,$,ge,Be)=>{const ye=Le("input",{type:"range",min:j,max:fe,step:$,value:ge,"aria-label":G,oninput:()=>{Be(Number(ye.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:G}),ye])},A=(G,j,fe)=>{const $=Le("input",{type:"checkbox","aria-label":G,oninput:()=>{fe($.checked),s()}});return $.checked=j,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:G}),$])},K=()=>rm.length>0&&hn.hasStore()?Fe("toki-store","Store",()=>hn.openStore()):null;function he(G){if(qe=G,be(),w.hidden=G===null,w.dataset.screen=G??"",f.hidden=de!=="playing"&&de!=="paused",z=null,G===null){w.replaceChildren(),Mt(c);return}let j;if(G==="title")j=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:wn(t.title)}),Le("p",{class:"toki-tagline",text:wn(t.tagline)}),Le("p",{class:"toki-briefing",text:wn(t.briefing)}),...(t.options||[]).map(fe=>Ke(wn(fe.label),fe.choices.map($=>({id:$.id,label:wn($.label)})),()=>Ee[fe.id],$=>{Ee[fe.id]=$})),Le("div",{class:"toki-row"},[Fe("toki-play","Play",Ze,!0),K(),Fe("toki-settings","Settings",()=>{gt="title",he("settings")}),Fe("toki-controls","Controls",()=>{gt="title",he("controls")})])]);else if(G==="pause")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[Fe("toki-resume","Resume",et,!0),K(),Fe("toki-settings","Settings",()=>{gt="pause",he("settings")}),Fe("toki-controls","Controls",()=>{gt="pause",he("controls")}),Fe("toki-restart","Restart",Ze),Fe("toki-title","Quit to title",X)])]);else if(G==="ended"){const fe=Math.max(0,Math.floor(me.snapshot().score||0)),$=ge=>ge.toLocaleString("en-US");j=Le("div",{class:`toki-panel toki-ended ${J?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:J?"Run complete":"Run over"}),Le("h2",{text:wn(ce.title)||(J?"You made it":"Not this time")}),ce.reason?Le("p",{class:"toki-briefing",text:wn(ce.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:$(fe)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:ce.newBest?"New best":"Best"}),Le("strong",{text:$(Math.max(r,fe))})])]),ce.results.length?Le("dl",{class:"toki-results"},ce.results.flatMap(ge=>[Le("dt",{text:wn(ge.label)}),Le("dd",{text:wn(ge.value)})])):null,Le("div",{class:"toki-row"},[Fe("toki-again","Play again",Ze,!0),!J&&Zg&&me.resume&&hn.hasContinue()?Fe("toki-continue","Continue",()=>hn.offerContinue()):null,K(),Fe("toki-title","Title",X)])])}else if(G==="settings")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),O("Volume",0,1,.05,n.volume,fe=>{n.volume=fe,b.gain.value=fe}),O("Look sensitivity",.2,3,.1,n.sensitivity,fe=>{n.sensitivity=fe}),A("Invert look up and down",n.invertY,fe=>{n.invertY=fe}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,fe=>{n.quality=fe,M.shadowMap.enabled=fe!=="low",I=1,L=!1,P=0,U(),s()}),A("Reduce motion",n.reducedMotion,fe=>{n.reducedMotion=fe}),Le("div",{class:"toki-row"},[Fe("toki-back","Back",()=>he(gt),!0)])]);else{const fe=[["Move",qg[0][1],"Left stick"],["Look",qg[1][1],"Right stick"],...Ue.map($=>[t.actions[$],$g[$].keyboard,$g[$].controller]),["Pause","Esc or P","Start"]];j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},fe.map(([$,ge,Be])=>Le("tr",{},[Le("th",{text:$}),Le("td",{text:ge}),Le("td",{text:Be})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[Fe("toki-back","Back",()=>he(gt),!0)])])}w.replaceChildren(j),w.scrollTop=0,Mt(j.querySelector(".toki-primary"))}const le=()=>{var fe;const G=e.clientWidth||1,j=e.clientHeight||1;U(),M.setSize(G,j,!1),me.camera.aspect=G/j,me.camera.updateProjectionMatrix(),u.width=G,u.height=j,z=null,D=!0,(fe=me.resize)==null||fe.call(me,G,j)};new ResizeObserver(le).observe(e),le();const we=new V,Te=new V;let ie=Jl;const se=()=>{const G=me.scene,j={...Jl,environment:G.environment!==null,fog:G.fog!==null,post:typeof me.render=="function"};return G.traverseVisible(fe=>{if(fe instanceof Ka){j.lights+=1,fe.castShadow&&(j.shadowLights+=1);return}if(!(fe instanceof ct))return;j.meshes+=1,fe.castShadow&&(j.casters+=1);const $=Array.isArray(fe.material)?fe.material[0]:fe.material;$&&($ instanceof Ei?(j.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(j.textured+=1),($.bumpMap||$.normalMap)&&(j.relief+=1),(j.environment||$.envMap)&&(j.reflecting+=1)):$ instanceof Ww||$ instanceof Vw||$ instanceof rg?(j.lit+=1,($.map||$.bumpMap||$.normalMap)&&(j.textured+=1),($.bumpMap||$.normalMap)&&(j.relief+=1),!($ instanceof rg)&&$.envMap&&(j.reflecting+=1)):$ instanceof St?j.unlit+=1:j.custom+=1)}),j},xe=[];let H=performance.now(),re=0,te=0;const Ae=G=>{var wt;const j=(G-H)/1e3;H=G;const fe=Math.min(Math.max(j,0),1/20);if(te+=1,D){D=!1;const Rt=ae.layout();for(const Ht of oe)Ht(Rt)}de==="playing"?(We.beginFrame(fe),me.update(fe,We),Ye+=1,Pe+=fe):(de==="title"||de==="ended")&&((wt=me.idle)==null||wt.call(me,fe)),M.info.reset(),me.render?me.render(M):M.render(me.scene,me.camera);const $=j>.25;de!=="paused"&&!$&&(xe.push(j),xe.length>90&&xe.shift());const ge=xe.reduce((Rt,Ht)=>Rt+Ht,0)/Math.max(1,xe.length),Be=ge>0?1/ge:0;if(te%6===0&&F.state==="running"){k.getFloatTimeDomainData(W);let Rt=0;for(let Ht=0;Ht<W.length;Ht+=1)Rt+=W[Ht]*W[Ht];N=Math.max(N,Math.sqrt(Rt/W.length))}if($)re=0;else if(de!=="paused"&&xe.length>=45&&!L){if(P>0)Be<P*1.1&&(L=!0,I=1,U(),xe.length=0),P=0,re=0;else if(re=Be<50?re+j:0,re>1.5&&I>.5){const Rt=I===1;Rt&&(P=Be),I=Math.max(.5,I*(Rt?.7:.85)),U(),re=0,xe.length=0}}(te===2||te%60===0)&&(ie=se());const ye=me.snapshot();me.camera.getWorldPosition(Te),me.camera.getWorldDirection(we);const tt={phase:de,score:Math.max(0,Math.floor(ye.score||0)),progress:Math.min(1,Math.max(0,ye.progress||0)),health:Math.min(1,Math.max(0,ye.health??1)),stats:ye.stats||{},tick:Ye,runSeconds:Pe,fps:Be,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,look:ie,audioPeak:N,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(we.x,we.z),pitch:Math.asin(Math.max(-1,Math.min(1,we.y))),device:We.device};hn.report(tt),te===2&&hn.ready(),window.requestAnimationFrame(Ae)};he("title"),window.requestAnimationFrame(Ae)}function wC(){const t=jo.useRef(null),e=jo.useRef(!1);return jo.useEffect(()=>{e.current||!t.current||(e.current=!0,MC(dC,t.current))},[]),lv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}hx(document.getElementById("root")).render(lv.jsx(wC,{}));
